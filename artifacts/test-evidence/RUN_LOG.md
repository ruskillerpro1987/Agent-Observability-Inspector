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

### RUN-127 — step-0.3-ipc-shell
- Время: 2026-10-21T04:33:31.997Z · длительность 4.4s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit && npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-127.log` (sha256 20dfd2e69d077692)

```text
   × App and IPC bridge (Step 0.3) > T2: пока промис invoke не завершён, виден role="status" с текстом «Загрузка…», role="alert" и текста EmptyState нет 89ms
   × App and IPC bridge (Step 0.3) > T4: invoke резолвится { app_version: "0.1.0", session_count: 2 }: виден «Сессий обнаружено: 2», текста EmptyState нет 11ms
   × App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 18ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 7ms
AssertionError: expected <div></div> to be null
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют
AssertionError: expected 'Ошибка бэкенда: missing required fiel…' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 4 passed (8)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/App.test.tsx:70:19
     68|       "Ошибка бэкенда: missing required field 'cascade_id' on entity '…
     69|     );
     70|     expect(screen.queryByRole('status')).toBeNull();
       |                   ^
     71|     expect(
     72|       screen.queryByText(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом
AssertionError: expected 'Ошибка бэкенда: missing required fiel…' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
Expected: "Ошибка бэкенда: raw error from rust"
Received: "Ошибка бэкенда: missing required field 'cascade_id' on entity 'trajectory_meta'"
 ❯ src/App.test.tsx:82:33
     80|     render(<App />);
     81|     const alertEl = await screen.findByRole('alert');
     82|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
       |                                 ^
     83|     expect(screen.queryByRole('status')).toBeNull();
     84|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 4 passed (8)
   Start at  06:33:34
   Duration  1.58s (transform 73ms, setup 0ms, collect 214ms, tests 156ms, environment 835ms, prepare 146ms)
```

### RUN-128 — step-0.3-ipc-shell
- Время: 2026-10-21T04:33:46.514Z · длительность 4.2s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit && npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-128.log` (sha256 4f81851d6cee82e6)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 162ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:33:49
   Duration  1.48s (transform 55ms, setup 0ms, collect 191ms, tests 162ms, environment 799ms, prepare 104ms)
```

### RUN-129 — step-0.3-vitest-all
- Время: 2026-10-21T04:33:55.373Z · длительность 2.6s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-129.log` (sha256 d2e973c54828240c)

```text
 Test Files  5 passed (5)
      Tests  24 passed (24)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (8 tests) 151ms
 Test Files  5 passed (5)
      Tests  24 passed (24)
   Start at  06:33:56
   Duration  1.59s (transform 173ms, setup 0ms, collect 489ms, tests 167ms, environment 902ms, prepare 735ms)
```

### RUN-130 — step-0.3-cargo-ipc
- Время: 2026-10-21T04:34:03.894Z · длительность 6.3s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-130.log` (sha256 f2d364d95d85787a)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.20s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_app_version_matches_cargo_toml ... ok
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-131 — step-0.3-cargo-all
- Время: 2026-10-21T04:34:15.296Z · длительность 6.5s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-131.log` (sha256 b8bcc973933f5e90)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-132 — step-0.3-cargo-check
- Время: 2026-10-21T04:34:25.914Z · длительность 1.0s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-132.log` (sha256 3693eb43107c29ea)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.90s
```

### MUT-028 — ipc-app-version (начат)
### RUN-133 — MUT-028 baseline
- Время: 2026-10-21T04:35:18.227Z · длительность 6.3s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-133.log` (sha256 8e9ce5621ce8b668)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.11s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-134 — MUT-028 mutant
- Время: 2026-10-21T04:35:24.587Z · длительность 6.3s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-134.log` (sha256 00ce41c4cc0b3882)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... FAILED
thread 'ipc_get_system_status_reports_zero_sessions' (23460) panicked at tests\ipc_test.rs:64:5:
thread 'ipc_app_version_matches_cargo_toml' (23096) panicked at tests\ipc_test.rs:55:5:
test result: FAILED. 2 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... FAILED
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_get_system_status_reports_zero_sessions stdout ----
thread 'ipc_get_system_status_reports_zero_sessions' (23460) panicked at tests\ipc_test.rs:64:5:
assertion `left == right` failed
  left: "0.0.0"
 right: "0.1.0"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- ipc_app_version_matches_cargo_toml stdout ----
thread 'ipc_app_version_matches_cargo_toml' (23096) panicked at tests\ipc_test.rs:55:5:
assertion `left == right` failed
  left: "0.0.0"
 right: "0.1.0"
failures:
    ipc_app_version_matches_cargo_toml
    ipc_get_system_status_reports_zero_sessions
test result: FAILED. 2 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-135 — MUT-028 restored
- Время: 2026-10-21T04:35:30.987Z · длительность 6.4s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-135.log` (sha256 f2c92112bdc05564)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.29s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-028 — итог: ipc-app-version
- HEAD: `6ea95c6`
- blob: `HEAD:src-tauri/src/interfaces/ipc_commands.rs`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `env!("CARGO_PKG_VERSION").to_string()` → `"0.0.0".to_string()`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-133 (exit 0) · mutant RUN-134 (exit 101) · restored RUN-135 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 4 failed)**

### MUT-029 — ipc-session-count (начат)
### RUN-136 — MUT-029 baseline
- Время: 2026-10-21T04:35:55.091Z · длительность 6.8s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-136.log` (sha256 73fa5399be77c576)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.67s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-137 — MUT-029 mutant
- Время: 2026-10-21T04:36:02.006Z · длительность 7.2s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-137.log` (sha256 a936a65723eb52f0)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_get_system_status_reports_zero_sessions ... FAILED
thread 'ipc_get_system_status_reports_zero_sessions' (23644) panicked at tests\ipc_test.rs:63:5:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_get_system_status_reports_zero_sessions stdout ----
thread 'ipc_get_system_status_reports_zero_sessions' (23644) panicked at tests\ipc_test.rs:63:5:
assertion `left == right` failed
  left: 1
 right: 0
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_get_system_status_reports_zero_sessions
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-138 — MUT-029 restored
- Время: 2026-10-21T04:36:09.285Z · длительность 6.8s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-138.log` (sha256 b308bef3f8919d06)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.68s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-029 — итог: ipc-session-count
- HEAD: `6ea95c6`
- blob: `HEAD:src-tauri/src/interfaces/ipc_commands.rs`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `session_count: 0` → `session_count: 1`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-136 (exit 0) · mutant RUN-137 (exit 101) · restored RUN-138 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-030 — ipc-rename-field-count (начат)
### RUN-139 — MUT-030 baseline
- Время: 2026-10-21T04:36:57.311Z · длительность 6.2s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-139.log` (sha256 2cf6fab5ac3bc613)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.07s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-140 — MUT-030 mutant
- Время: 2026-10-21T04:37:03.598Z · длительность 7.0s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-140.log` (sha256 08b53a2386b25c98)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_system_status_golden_roundtrip ... FAILED
thread 'ipc_system_status_golden_roundtrip' (16480) panicked at tests\ipc_test.rs:26:73:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... FAILED
failures:
---- ipc_system_status_golden_roundtrip stdout ----
thread 'ipc_system_status_golden_roundtrip' (16480) panicked at tests\ipc_test.rs:26:73:
parse SystemStatus: Error("missing field `count`", line: 0, column: 0)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_system_status_golden_roundtrip
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-141 — MUT-030 restored
- Время: 2026-10-21T04:37:10.666Z · длительность 7.0s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-141.log` (sha256 d39857e7379d2687)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.82s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-030 — итог: ipc-rename-field-count
- HEAD: `6ea95c6`
- blob: `HEAD:src-tauri/src/interfaces/ipc_commands.rs`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `    pub session_count: u64,` → `    #[serde(rename = "count")]
    pub session_count: u64,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-139 (exit 0) · mutant RUN-140 (exit 101) · restored RUN-141 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-031 — ipc-error-internal (начат)
### RUN-142 — MUT-031 baseline
- Время: 2026-10-21T04:37:22.899Z · длительность 6.2s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-142.log` (sha256 1415f8ed69127e65)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.04s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-143 — MUT-031 mutant
- Время: 2026-10-21T04:37:29.147Z · длительность 6.9s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-143.log` (sha256 868e0d24f0faefaf)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_error_preserves_domain_error_display ... FAILED
thread 'ipc_error_preserves_domain_error_display' (23168) panicked at tests\ipc_test.rs:74:5:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_error_preserves_domain_error_display ... FAILED
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_error_preserves_domain_error_display stdout ----
thread 'ipc_error_preserves_domain_error_display' (23168) panicked at tests\ipc_test.rs:74:5:
assertion `left == right` failed
  left: "Internal Error"
 right: "missing required field 'cascade_id' on entity 'trajectory_meta'"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_error_preserves_domain_error_display
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-144 — MUT-031 restored
- Время: 2026-10-21T04:37:36.120Z · длительность 6.8s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-144.log` (sha256 73fa5399be77c576)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.67s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-031 — итог: ipc-error-internal
- HEAD: `6ea95c6`
- blob: `HEAD:src-tauri/src/interfaces/ipc_commands.rs`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `message: err.to_string(),` → `message: "Internal Error".to_string(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-142 (exit 0) · mutant RUN-143 (exit 101) · restored RUN-144 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-032 — ipcClient-cmd-rename (начат)
### RUN-145 — MUT-032 baseline
- Время: 2026-10-21T04:37:51.105Z · длительность 2.5s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-145.log` (sha256 88d832ccd736f60f)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 160ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:37:51
   Duration  1.51s (transform 59ms, setup 0ms, collect 200ms, tests 160ms, environment 807ms, prepare 127ms)
```

### RUN-146 — MUT-032 mutant
- Время: 2026-10-21T04:37:53.661Z · длительность 2.5s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-146.log` (sha256 5fcb7f89224048fb)

```text
   × App and IPC bridge (Step 0.3) > T1: invoke вызван ровно один раз с аргументом "get_system_status" 27ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 8ms
AssertionError: expected "spy" to be called with arguments: [ 'get_system_status' ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 16ms
   ✓ App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 1ms
   ✓ App and IPC bridge (Step 0.3) > T8: проверка типов без as-приведений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T1: invoke вызван ровно один раз с аргументом "get_system_status"
AssertionError: expected "spy" to be called with arguments: [ 'get_system_status' ]
Received: 
  1st spy call:
  [
-   "get_system_status",
+   "get_status",
  ]
Number of calls: 1
 ❯ src/App.test.tsx:24:20
     22|     render(<App />);
     23|     expect(invoke).toHaveBeenCalledTimes(1);
     24|     expect(invoke).toHaveBeenCalledWith('get_system_status');
       |                    ^
     25|   });
     26| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  06:37:54
   Duration  1.52s (transform 55ms, setup 0ms, collect 194ms, tests 167ms, environment 793ms, prepare 123ms)
```

### RUN-147 — MUT-032 restored
- Время: 2026-10-21T04:37:56.239Z · длительность 2.4s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-147.log` (sha256 072c16f96ee93681)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 145ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:37:57
   Duration  1.49s (transform 54ms, setup 0ms, collect 193ms, tests 145ms, environment 813ms, prepare 124ms)
```

### MUT-032 — итог: ipcClient-cmd-rename
- HEAD: `6ea95c6`
- blob: `HEAD:src/services/ipcClient.ts`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `'get_system_status'` → `'get_status'`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-145 (exit 0) · mutant RUN-146 (exit 1) · restored RUN-147 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-033 — ipcClient-swallow-error (начат)
### RUN-148 — MUT-033 baseline
- Время: 2026-10-21T04:38:06.854Z · длительность 2.4s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-148.log` (sha256 464e4c877c98482c)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 155ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:38:07
   Duration  1.48s (transform 54ms, setup 0ms, collect 191ms, tests 155ms, environment 793ms, prepare 114ms)
```

### RUN-149 — MUT-033 mutant
- Время: 2026-10-21T04:38:09.372Z · длительность 4.5s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-149.log` (sha256 0581136cb0895331)

```text
   × App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 1018ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 1002ms
   × App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 5ms
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют
AssertionError: promise resolved "{ app_version: '0.1.0', …(1) }" instead of rejecting
 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
--- tail ---
     83|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
     84|     expect(screen.queryByRole('status')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message})
AssertionError: promise resolved "{ app_version: '0.1.0', …(1) }" instead of rejecting
- Expected
+ Received
- Error {
-   "message": "rejected promise",
+ {
+   "app_version": "0.1.0",
+   "session_count": 0,
  }
 ❯ src/App.test.tsx:98:35
     96| 
     97|     vi.mocked(invoke).mockRejectedValueOnce('raw error from rust');
     98|     await expect(getSystemStatus()).rejects.toThrow('raw error from ru…
       |                                   ^
     99| 
    100|     vi.mocked(invoke).mockRejectedValueOnce(golden.ipc_error);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  06:38:10
   Duration  3.51s (transform 61ms, setup 0ms, collect 202ms, tests 2.15s, environment 812ms, prepare 127ms)
```

### RUN-150 — MUT-033 restored
- Время: 2026-10-21T04:38:13.975Z · длительность 2.4s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-150.log` (sha256 0ade80cd5fc70e90)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 160ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:38:14
   Duration  1.47s (transform 53ms, setup 0ms, collect 201ms, tests 160ms, environment 788ms, prepare 105ms)
```

### MUT-033 — итог: ipcClient-swallow-error
- HEAD: `6ea95c6`
- blob: `HEAD:src/services/ipcClient.ts`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `  } catch (err: unknown) {
    if (typeof err === 'string') {
      throw new Error(err);
    }
    if (
      err !== null &&
      typeof err === 'object' &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    ) {
      throw new Error((err as { message: string }).message);
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error( …` → `  } catch (_err: unknown) {
    return { app_version: '0.1.0', session_count: 0 };
  }`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-148 (exit 0) · mutant RUN-149 (exit 1) · restored RUN-150 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-034 — ipcClient-type-mismatch (начат)
### RUN-151 — MUT-034 baseline
- Время: 2026-10-21T04:38:37.636Z · длительность 1.8s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-151.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-152 — MUT-034 mutant
- Время: 2026-10-21T04:38:39.486Z · длительность 1.9s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-152.log` (sha256 a5370e6d5cd38888)

```text
src/App.test.tsx(107,11): error TS2322: Type '{ app_version: string; session_count: number; }' is not assignable to type 'SystemStatus'.
  Types of property 'session_count' are incompatible.
    Type 'number' is not assignable to type 'string'.
src/App.tsx(51,36): error TS2367: This comparison appears to be unintentional because the types 'string' and 'number' have no overlap.
src/App.tsx(52,36): error TS2365: Operator '>' cannot be applied to types 'string' and 'number'.
```

### RUN-153 — MUT-034 restored
- Время: 2026-10-21T04:38:41.510Z · длительность 1.8s
- HEAD: `6ea95c6` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-153.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-034 — итог: ipcClient-type-mismatch
- HEAD: `6ea95c6`
- blob: `HEAD:src/services/ipcClient.ts`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `session_count: number;` → `session_count: string;`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-151 (exit 0) · mutant RUN-152 (exit 2) · restored RUN-153 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-035 — ipc-app-version (начат)
### RUN-154 — MUT-035 baseline
- Время: 2026-10-21T04:39:40.414Z · длительность 7.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-154.log` (sha256 5dba70ae36ca1beb)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.24s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-155 — MUT-035 mutant
- Время: 2026-10-21T04:39:47.887Z · длительность 8.9s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-155.log` (sha256 78bdc1733881bdea)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... FAILED
thread 'ipc_get_system_status_reports_zero_sessions' (22816) panicked at tests\ipc_test.rs:64:5:
thread 'ipc_app_version_matches_cargo_toml' (3064) panicked at tests\ipc_test.rs:55:5:
test result: FAILED. 2 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... FAILED
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_get_system_status_reports_zero_sessions stdout ----
thread 'ipc_get_system_status_reports_zero_sessions' (22816) panicked at tests\ipc_test.rs:64:5:
assertion `left == right` failed
  left: "0.0.0"
 right: "0.1.0"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- ipc_app_version_matches_cargo_toml stdout ----
thread 'ipc_app_version_matches_cargo_toml' (3064) panicked at tests\ipc_test.rs:55:5:
assertion `left == right` failed
  left: "0.0.0"
 right: "0.1.0"
failures:
    ipc_app_version_matches_cargo_toml
    ipc_get_system_status_reports_zero_sessions
test result: FAILED. 2 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-156 — MUT-035 restored
- Время: 2026-10-21T04:39:56.862Z · длительность 7.7s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-156.log` (sha256 e0fddd181dd49587)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.57s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-035 — итог: ipc-app-version
- HEAD: `e4bbda8`
- blob: `3e0927e27c891fb5b456528db928a0c4f7f57904`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `env!("CARGO_PKG_VERSION").to_string()` → `"0.0.0".to_string()`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-154 (exit 0) · mutant RUN-155 (exit 101) · restored RUN-156 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 4 failed)**

### MUT-036 — ipc-session-count (начат)
### RUN-157 — MUT-036 baseline
- Время: 2026-10-21T04:40:09.252Z · длительность 6.3s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-157.log` (sha256 27cb462191acf139)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.14s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-158 — MUT-036 mutant
- Время: 2026-10-21T04:40:15.610Z · длительность 6.3s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-158.log` (sha256 49f82130cb7f8122)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_get_system_status_reports_zero_sessions ... FAILED
thread 'ipc_get_system_status_reports_zero_sessions' (12924) panicked at tests\ipc_test.rs:63:5:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... FAILED
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_get_system_status_reports_zero_sessions stdout ----
thread 'ipc_get_system_status_reports_zero_sessions' (12924) panicked at tests\ipc_test.rs:63:5:
assertion `left == right` failed
  left: 1
 right: 0
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_get_system_status_reports_zero_sessions
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-159 — MUT-036 restored
- Время: 2026-10-21T04:40:22.020Z · длительность 6.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-159.log` (sha256 f2b30795a0acb8d7)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.37s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-036 — итог: ipc-session-count
- HEAD: `e4bbda8`
- blob: `3e0927e27c891fb5b456528db928a0c4f7f57904`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `session_count: 0` → `session_count: 1`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-157 (exit 0) · mutant RUN-158 (exit 101) · restored RUN-159 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-037 — ipc-rename-field-count (начат)
### RUN-160 — MUT-037 baseline
- Время: 2026-10-21T04:40:33.226Z · длительность 6.8s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-160.log` (sha256 90b4894ac7335336)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.69s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-161 — MUT-037 mutant
- Время: 2026-10-21T04:40:40.152Z · длительность 7.0s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-161.log` (sha256 9afec8621a2a67f0)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_system_status_golden_roundtrip ... FAILED
thread 'ipc_system_status_golden_roundtrip' (10212) panicked at tests\ipc_test.rs:26:73:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... FAILED
failures:
---- ipc_system_status_golden_roundtrip stdout ----
thread 'ipc_system_status_golden_roundtrip' (10212) panicked at tests\ipc_test.rs:26:73:
parse SystemStatus: Error("missing field `count`", line: 0, column: 0)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_system_status_golden_roundtrip
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-162 — MUT-037 restored
- Время: 2026-10-21T04:40:47.235Z · длительность 7.0s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-162.log` (sha256 b62055ebbc018467)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.85s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-037 — итог: ipc-rename-field-count
- HEAD: `e4bbda8`
- blob: `3e0927e27c891fb5b456528db928a0c4f7f57904`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `    pub session_count: u64,` → `    #[serde(rename = "count")]
    pub session_count: u64,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-160 (exit 0) · mutant RUN-161 (exit 101) · restored RUN-162 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-038 — ipc-error-internal (начат)
### RUN-163 — MUT-038 baseline
- Время: 2026-10-21T04:40:58.724Z · длительность 7.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-163.log` (sha256 6aefb876d26575f4)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.36s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-164 — MUT-038 mutant
- Время: 2026-10-21T04:41:06.308Z · длительность 7.9s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-164.log` (sha256 4452e3662ca921f8)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_error_preserves_domain_error_display ... FAILED
thread 'ipc_error_preserves_domain_error_display' (12592) panicked at tests\ipc_test.rs:74:5:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_error_preserves_domain_error_display ... FAILED
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
failures:
---- ipc_error_preserves_domain_error_display stdout ----
thread 'ipc_error_preserves_domain_error_display' (12592) panicked at tests\ipc_test.rs:74:5:
assertion `left == right` failed
  left: "Internal Error"
 right: "missing required field 'cascade_id' on entity 'trajectory_meta'"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_error_preserves_domain_error_display
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-165 — MUT-038 restored
- Время: 2026-10-21T04:41:14.322Z · длительность 7.7s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-165.log` (sha256 50c570d48ef26c25)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.58s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-038 — итог: ipc-error-internal
- HEAD: `e4bbda8`
- blob: `3e0927e27c891fb5b456528db928a0c4f7f57904`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `message: err.to_string(),` → `message: "Internal Error".to_string(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-163 (exit 0) · mutant RUN-164 (exit 101) · restored RUN-165 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-039 — ipcClient-cmd-rename (начат)
### RUN-166 — MUT-039 baseline
- Время: 2026-10-21T04:41:26.495Z · длительность 2.8s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-166.log` (sha256 56a6beebf273fd75)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 203ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:41:27
   Duration  1.72s (transform 68ms, setup 0ms, collect 255ms, tests 203ms, environment 903ms, prepare 121ms)
```

### RUN-167 — MUT-039 mutant
- Время: 2026-10-21T04:41:29.400Z · длительность 2.7s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-167.log` (sha256 d4f4ebadac4dcf41)

```text
   × App and IPC bridge (Step 0.3) > T1: invoke вызван ровно один раз с аргументом "get_system_status" 24ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 23ms
AssertionError: expected "spy" to be called with arguments: [ 'get_system_status' ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 14ms
   ✓ App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 1ms
   ✓ App and IPC bridge (Step 0.3) > T8: проверка типов без as-приведений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T1: invoke вызван ровно один раз с аргументом "get_system_status"
AssertionError: expected "spy" to be called with arguments: [ 'get_system_status' ]
Received: 
  1st spy call:
  [
-   "get_system_status",
+   "get_status",
  ]
Number of calls: 1
 ❯ src/App.test.tsx:24:20
     22|     render(<App />);
     23|     expect(invoke).toHaveBeenCalledTimes(1);
     24|     expect(invoke).toHaveBeenCalledWith('get_system_status');
       |                    ^
     25|   });
     26| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  06:41:30
   Duration  1.67s (transform 60ms, setup 0ms, collect 210ms, tests 164ms, environment 923ms, prepare 118ms)
```

### RUN-168 — MUT-039 restored
- Время: 2026-10-21T04:41:32.169Z · длительность 2.7s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-168.log` (sha256 1d1992fecbe44757)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 148ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:41:33
   Duration  1.62s (transform 57ms, setup 0ms, collect 199ms, tests 148ms, environment 907ms, prepare 124ms)
```

### MUT-039 — итог: ipcClient-cmd-rename
- HEAD: `e4bbda8`
- blob: `8b55e9d9f0179f580081c841cdc225d3982f5a88`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `'get_system_status'` → `'get_status'`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-166 (exit 0) · mutant RUN-167 (exit 1) · restored RUN-168 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-040 — ipcClient-swallow-error (начат)
### RUN-169 — MUT-040 baseline
- Время: 2026-10-21T04:41:40.393Z · длительность 2.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-169.log` (sha256 2db9194f7c424c62)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 158ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:41:41
   Duration  1.49s (transform 56ms, setup 0ms, collect 197ms, tests 158ms, environment 799ms, prepare 117ms)
```

### RUN-170 — MUT-040 mutant
- Время: 2026-10-21T04:41:42.938Z · длительность 4.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-170.log` (sha256 54ba3b5052a5efc2)

```text
   × App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 1015ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 1008ms
   × App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 5ms
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют
AssertionError: promise resolved "{ app_version: '0.1.0', …(1) }" instead of rejecting
 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
--- tail ---
     83|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
     84|     expect(screen.queryByRole('status')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message})
AssertionError: promise resolved "{ app_version: '0.1.0', …(1) }" instead of rejecting
- Expected
+ Received
- Error {
-   "message": "rejected promise",
+ {
+   "app_version": "0.1.0",
+   "session_count": 0,
  }
 ❯ src/App.test.tsx:98:35
     96| 
     97|     vi.mocked(invoke).mockRejectedValueOnce('raw error from rust');
     98|     await expect(getSystemStatus()).rejects.toThrow('raw error from ru…
       |                                   ^
     99| 
    100|     vi.mocked(invoke).mockRejectedValueOnce(golden.ipc_error);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  06:41:43
   Duration  3.47s (transform 62ms, setup 0ms, collect 210ms, tests 2.15s, environment 801ms, prepare 105ms)
```

### RUN-171 — MUT-040 restored
- Время: 2026-10-21T04:41:47.482Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-171.log` (sha256 c5194f49813d6f32)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 170ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:41:48
   Duration  1.57s (transform 58ms, setup 0ms, collect 201ms, tests 170ms, environment 855ms, prepare 117ms)
```

### MUT-040 — итог: ipcClient-swallow-error
- HEAD: `e4bbda8`
- blob: `8b55e9d9f0179f580081c841cdc225d3982f5a88`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `  } catch (err: unknown) {
    if (typeof err === 'string') {
      throw new Error(err);
    }
    if (
      err !== null &&
      typeof err === 'object' &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    ) {
      throw new Error((err as { message: string }).message);
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error( …` → `  } catch (_err: unknown) {
    return { app_version: '0.1.0', session_count: 0 };
  }`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-169 (exit 0) · mutant RUN-170 (exit 1) · restored RUN-171 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-041 — app-error-banner-static (начат)
### RUN-172 — MUT-041 baseline
- Время: 2026-10-21T04:42:00.451Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-172.log` (sha256 62885de4d7733194)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 161ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:01
   Duration  1.50s (transform 51ms, setup 0ms, collect 185ms, tests 161ms, environment 803ms, prepare 98ms)
```

### RUN-173 — MUT-041 mutant
- Время: 2026-10-21T04:42:02.994Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-173.log` (sha256 33ff198724d356b7)

```text
   × App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 19ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 10ms
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют
AssertionError: expected 'Ошибка бэкенда: Произошла ошибка' to be 'Ошибка бэкенда: missing required fiel…' // Object.is equality
AssertionError: expected 'Ошибка бэкенда: Произошла ошибка' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
Received: "Ошибка бэкенда: Произошла ошибка"
 ❯ src/App.test.tsx:68:33
     66|     render(<App />);
     67|     const alertEl = await screen.findByRole('alert');
     68|     expect(alertEl.textContent).toBe(
       |                                 ^
     69|       "Ошибка бэкенда: missing required field 'cascade_id' on entity '…
     70|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом
AssertionError: expected 'Ошибка бэкенда: Произошла ошибка' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
Expected: "Ошибка бэкенда: raw error from rust"
Received: "Ошибка бэкенда: Произошла ошибка"
 ❯ src/App.test.tsx:83:33
     81|     render(<App />);
     82|     const alertEl = await screen.findByRole('alert');
     83|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
       |                                 ^
     84|     expect(screen.queryByRole('status')).toBeNull();
     85|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  06:42:03
   Duration  1.56s (transform 54ms, setup 0ms, collect 194ms, tests 162ms, environment 861ms, prepare 130ms)
```

### RUN-174 — MUT-041 restored
- Время: 2026-10-21T04:42:05.607Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-174.log` (sha256 73218e5a04175347)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 162ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:06
   Duration  1.54s (transform 60ms, setup 0ms, collect 206ms, tests 162ms, environment 817ms, prepare 111ms)
```

### MUT-041 — итог: app-error-banner-static
- HEAD: `e4bbda8`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `<div role="alert">Ошибка бэкенда: {message}</div>` → `<div role="alert">Ошибка бэкенда: Произошла ошибка</div>`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-172 (exit 0) · mutant RUN-173 (exit 1) · restored RUN-174 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-042 — app-empty-state-demo (начат)
### RUN-175 — MUT-042 baseline
- Время: 2026-10-21T04:42:14.037Z · длительность 2.6s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-175.log` (sha256 fde7bc60b361efc3)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 160ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:14
   Duration  1.59s (transform 55ms, setup 0ms, collect 198ms, tests 160ms, environment 795ms, prepare 116ms)
```

### RUN-176 — MUT-042 mutant
- Время: 2026-10-21T04:42:16.736Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-176.log` (sha256 dfe5f12ecaeebc1c)

```text
   × App and IPC bridge (Step 0.3) > T3: invoke резолвится golden.system_status: виден точный текст EmptyState, нет ни одного listitem, нет текста «Demo/Демо», нет role="alert" 42ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 15ms
AssertionError: expected [ <li></li> ] to have a length of +0 but got 1
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
     → expected [ <li></li> ] to have a length of +0 but got 1
   ✓ App and IPC bridge (Step 0.3) > T4: invoke резолвится { app_version: "0.1.0", session_count: 2 }: виден «Сессий обнаружено: 2», текста EmptyState нет 16ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 15ms
   ✓ App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 16ms
   ✓ App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 2ms
   ✓ App and IPC bridge (Step 0.3) > T8: проверка типов без as-приведений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T3: invoke резолвится golden.system_status: виден точный текст EmptyState, нет ни одного listitem, нет текста «Demo/Демо», нет role="alert"
AssertionError: expected [ <li></li> ] to have a length of +0 but got 1
- Expected
+ Received
- 0
+ 1
 ❯ src/App.test.tsx:46:47
     44|       'Сессии не загружены. Поиск сессий Antigravity будет добавлен на…
     45|     );
     46|     expect(screen.queryAllByRole('listitem')).toHaveLength(0);
       |                                               ^
     47|     expect(screen.queryByText(/demo/i)).toBeNull();
     48|     expect(screen.queryByText(/демо/i)).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  06:42:17
   Duration  1.52s (transform 56ms, setup 0ms, collect 193ms, tests 191ms, environment 798ms, prepare 103ms)
```

### RUN-177 — MUT-042 restored
- Время: 2026-10-21T04:42:19.310Z · длительность 2.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-177.log` (sha256 91c412ec4cfb0478)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 166ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:20
   Duration  1.47s (transform 53ms, setup 0ms, collect 196ms, tests 166ms, environment 795ms, prepare 105ms)
```

### MUT-042 — итог: app-empty-state-demo
- HEAD: `e4bbda8`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `return <div>Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.</div>;` → `return <div>Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.<ul><li>Demo Session</li></ul></div>;`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-175 (exit 0) · mutant RUN-176 (exit 1) · restored RUN-177 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-043 — app-loading-state-role (начат)
### RUN-178 — MUT-043 baseline
- Время: 2026-10-21T04:42:25.883Z · длительность 2.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-178.log` (sha256 58936f1ebee86345)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 150ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:26
   Duration  1.48s (transform 55ms, setup 0ms, collect 200ms, tests 150ms, environment 796ms, prepare 112ms)
```

### RUN-179 — MUT-043 mutant
- Время: 2026-10-21T04:42:28.383Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-179.log` (sha256 324519725603d901)

```text
   × App and IPC bridge (Step 0.3) > T2: пока промис invoke не завершён, виден role="status" с текстом «Загрузка…», role="alert" и текста EmptyState нет 100ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 20ms
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
      <p>
        Pure Antigravity Edition
      </p>
      <div>
        Загрузка…
      </div>
    </main>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/App.test.tsx:30:29
     28|     vi.mocked(invoke).mockReturnValue(new Promise(() => {}));
     29|     render(<App />);
     30|     const statusEl = screen.getByRole('status');
       |                             ^
     31|     expect(statusEl.textContent).toBe('Загрузка…');
     32|     expect(screen.queryByRole('alert')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  06:42:29
   Duration  1.48s (transform 52ms, setup 0ms, collect 196ms, tests 172ms, environment 795ms, prepare 109ms)
```

### RUN-180 — MUT-043 restored
- Время: 2026-10-21T04:42:30.916Z · длительность 2.4s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-180.log` (sha256 384c9aa918995e43)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (8 tests) 164ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  06:42:31
   Duration  1.52s (transform 56ms, setup 0ms, collect 192ms, tests 164ms, environment 791ms, prepare 124ms)
```

### MUT-043 — итог: app-loading-state-role
- HEAD: `e4bbda8`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `<div role="status">Загрузка…</div>;` → `<div>Загрузка…</div>;`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-178 (exit 0) · mutant RUN-179 (exit 1) · restored RUN-180 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-044 — ipcClient-type-mismatch (начат)
### RUN-181 — MUT-044 baseline
- Время: 2026-10-21T04:42:37.613Z · длительность 1.9s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-181.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-182 — MUT-044 mutant
- Время: 2026-10-21T04:42:39.634Z · длительность 2.0s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-182.log` (sha256 a5370e6d5cd38888)

```text
src/App.test.tsx(107,11): error TS2322: Type '{ app_version: string; session_count: number; }' is not assignable to type 'SystemStatus'.
  Types of property 'session_count' are incompatible.
    Type 'number' is not assignable to type 'string'.
src/App.tsx(51,36): error TS2367: This comparison appears to be unintentional because the types 'string' and 'number' have no overlap.
src/App.tsx(52,36): error TS2365: Operator '>' cannot be applied to types 'string' and 'number'.
```

### RUN-183 — MUT-044 restored
- Время: 2026-10-21T04:42:41.760Z · длительность 1.8s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-183.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-044 — итог: ipcClient-type-mismatch
- HEAD: `e4bbda8`
- blob: `8b55e9d9f0179f580081c841cdc225d3982f5a88`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `session_count: number;` → `session_count: string;`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-181 (exit 0) · mutant RUN-182 (exit 2) · restored RUN-183 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### RUN-184 — UNIT
- Время: 2026-10-21T04:42:55.869Z · длительность 2.6s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-184.log` (sha256 9bc2795151af34e1)

```text
 Test Files  5 passed (5)
      Tests  24 passed (24)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (8 tests) 168ms
 Test Files  5 passed (5)
      Tests  24 passed (24)
   Start at  06:42:56
   Duration  1.58s (transform 201ms, setup 0ms, collect 476ms, tests 186ms, environment 894ms, prepare 711ms)
```

### RUN-185 — capture UNIT_RESULTS.md
- Время: 2026-10-21T04:43:01.961Z · длительность 2.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-185.log` (sha256 13250d4f28fa7fc0)

```text
 Test Files  5 passed (5)
      Tests  24 passed (24)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (8 tests) 165ms
 Test Files  5 passed (5)
      Tests  24 passed (24)
   Start at  06:43:02
   Duration  1.57s (transform 153ms, setup 0ms, collect 472ms, tests 183ms, environment 904ms, prepare 640ms)
```

### RUN-186 — step-0.3 verify
- Время: 2026-10-21T04:43:16.116Z · длительность 0.5s
- HEAD: `e4bbda8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 6ea95c6 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-186.log` (sha256 5a6999396f0f6aaa)

```text
Задача 6ea95c6..e4bbda8 · последний коммит с кодом e4bbda8 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-184 на e4bbda8: 24 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-185 на e4bbda8: 24 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-041, MUT-042, MUT-043 KILLED на e4bbda8
✔ Мутации [src/services/ipcClient.ts]: MUT-039, MUT-040, MUT-044 KILLED на e4bbda8
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 185
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-187 — step-0.3 verify final
- Время: 2026-10-21T04:44:30.555Z · длительность 0.8s
- HEAD: `bace6b9` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 6ea95c6 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-187.log` (sha256 35161781d3b925a4)

```text
Задача 6ea95c6..bace6b9 · последний коммит с кодом e4bbda8 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-184 на e4bbda8: 24 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-185 на e4bbda8: 24 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-041, MUT-042, MUT-043 KILLED на e4bbda8
✔ Мутации [src/services/ipcClient.ts]: MUT-039, MUT-040, MUT-044 KILLED на e4bbda8
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 186
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-188 — step-0.3-testfix-plan
- Время: 2026-10-21T04:55:24.312Z · длительность 4.7s
- HEAD: `748d459` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit && npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-188.log` (sha256 19159443f4c5a071)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 336ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:55:27
   Duration  1.78s (transform 65ms, setup 0ms, collect 218ms, tests 336ms, environment 861ms, prepare 118ms)
```

### RUN-189 — step-0.3-testfix-vitest-all
- Время: 2026-10-21T04:55:32.853Z · длительность 2.9s
- HEAD: `748d459` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-189.log` (sha256 6acdf03f3b746a63)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 341ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  06:55:33
   Duration  1.88s (transform 246ms, setup 0ms, collect 559ms, tests 360ms, environment 955ms, prepare 728ms)
```

### RUN-190 — step-0.3-testfix-cargo-ipc
- Время: 2026-10-21T04:55:47.412Z · длительность 6.9s
- HEAD: `748d459` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-190.log` (sha256 bbf0d75876dc8354)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.76s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-191 — step-0.3-testfix-cargo-all
- Время: 2026-10-21T04:55:59.164Z · длительность 7.1s
- HEAD: `748d459` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-191.log` (sha256 b1dcc642239b8493)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-045 — app-empty-state-lte-1 (начат)
### RUN-192 — MUT-045 baseline
- Время: 2026-10-21T04:56:25.209Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-192.log` (sha256 78f11c5c5f2846ba)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 332ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:56:26
   Duration  1.78s (transform 63ms, setup 0ms, collect 214ms, tests 332ms, environment 865ms, prepare 113ms)
```

### RUN-193 — MUT-045 mutant
- Время: 2026-10-21T04:56:28.101Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-193.log` (sha256 2a11a365911f6992)

```text
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 16ms
   × App and IPC bridge (Step 0.3) > T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState 18ms
AssertionError: expected <div></div> to be null
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
--- tail ---
   × App and IPC bridge (Step 0.3) > T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState 18ms
     → expected <div></div> to be null
   ✓ App and IPC bridge (Step 0.3) > T10: после ответа (успех и ошибка) invoke остаётся вызванным ровно один раз (нет повторных запросов к бэкенду) 151ms
   ✓ App and IPC bridge (Step 0.3) > T8: проверка типов без as-приведений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState
AssertionError: expected <div></div> to be null
- Expected: 
null
+ Received: 
<div>
  Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.
</div>
 ❯ src/App.test.tsx:115:7
    113|         'Сессии не загружены. Поиск сессий Antigravity будет добавлен …
    114|       ),
    115|     ).toBeNull();
       |       ^
    116|   });
    117| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  06:56:28
   Duration  1.84s (transform 75ms, setup 0ms, collect 233ms, tests 348ms, environment 905ms, prepare 118ms)
```

### RUN-194 — MUT-045 restored
- Время: 2026-10-21T04:56:31.022Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-194.log` (sha256 3fac9ebc8ba059f9)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 328ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:56:31
   Duration  1.77s (transform 62ms, setup 0ms, collect 220ms, tests 328ms, environment 871ms, prepare 114ms)
```

### MUT-045 — итог: app-empty-state-lte-1
- HEAD: `c991b02`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `state.status.session_count === 0` → `state.status.session_count <= 1`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-192 (exit 0) · mutant RUN-193 (exit 1) · restored RUN-194 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-046 — app-useeffect-no-deps (начат)
### RUN-195 — MUT-046 baseline
- Время: 2026-10-21T04:56:49.204Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-195.log` (sha256 0fd392bdbe7c36ad)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 340ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:56:50
   Duration  1.76s (transform 62ms, setup 0ms, collect 215ms, tests 340ms, environment 848ms, prepare 116ms)
```

### RUN-196 — MUT-046 mutant
- Время: 2026-10-21T04:56:52.062Z · длительность 2.6s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-196.log` (sha256 03294142aadaad08)

```text
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 8ms
   × App and IPC bridge (Step 0.3) > T10: после ответа (успех и ошибка) invoke остаётся вызванным ровно один раз (нет повторных запросов к бэкенду) 56ms
AssertionError: expected "spy" to be called 1 times, but got 237 times
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
--- tail ---
   ✓ App and IPC bridge (Step 0.3) > T2: пока промис invoke не завершён, виден role="status" с текстом «Загрузка…», role="alert" и текста EmptyState нет 86ms
   ✓ App and IPC bridge (Step 0.3) > T3: invoke резолвится golden.system_status: виден точный текст EmptyState, нет ни одного listitem, нет текста «Demo/Демо», нет role="alert" 12ms
   ✓ App and IPC bridge (Step 0.3) > T4: invoke резолвится { app_version: "0.1.0", session_count: 2 }: виден «Сессий обнаружено: 2», текста EmptyState нет 5ms
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 8ms
   ✓ App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 7ms
   ✓ App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 1ms
   ✓ App and IPC bridge (Step 0.3) > T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState 3ms
   × App and IPC bridge (Step 0.3) > T10: после ответа (успех и ошибка) invoke остаётся вызванным ровно один раз (нет повторных запросов к бэкенду) 56ms
     → expected "spy" to be called 1 times, but got 237 times
   ✓ App and IPC bridge (Step 0.3) > T8: проверка типов без as-приведений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T10: после ответа (успех и ошибка) invoke остаётся вызванным ровно один раз (нет повторных запросов к бэкенду)
AssertionError: expected "spy" to be called 1 times, but got 237 times
 ❯ src/App.test.tsx:125:20
    123|     );
    124|     await new Promise((resolve) => setTimeout(resolve, 50));
    125|     expect(invoke).toHaveBeenCalledTimes(1);
       |                    ^
    126|     ok.unmount();
    127| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  06:56:52
   Duration  1.61s (transform 60ms, setup 0ms, collect 216ms, tests 198ms, environment 852ms, prepare 114ms)
```

### RUN-197 — MUT-046 restored
- Время: 2026-10-21T04:56:54.765Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-197.log` (sha256 e1c65eec08bdeb6b)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 354ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:56:55
   Duration  1.80s (transform 66ms, setup 0ms, collect 217ms, tests 354ms, environment 845ms, prepare 113ms)
```

### MUT-046 — итог: app-useeffect-no-deps
- HEAD: `c991b02`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `  }, []);` → `  });`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-195 (exit 0) · mutant RUN-196 (exit 1) · restored RUN-197 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-047 — app-session-count-gt-1 (начат)
### RUN-198 — MUT-047 baseline
- Время: 2026-10-21T04:57:06.555Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-198.log` (sha256 6a51397eafeccd26)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 318ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:57:07
   Duration  1.73s (transform 66ms, setup 0ms, collect 215ms, tests 318ms, environment 828ms, prepare 130ms)
```

### RUN-199 — MUT-047 mutant
- Время: 2026-10-21T04:57:09.391Z · длительность 3.7s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-199.log` (sha256 3d594764a9916696)

```text
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 15ms
   × App and IPC bridge (Step 0.3) > T9: граница: session_count = 1 показывает «Сессий обнаружено: 1», а не EmptyState 1014ms
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
--- tail ---
      class="container"
    >
      <h1>
        Agent Observability Inspector
      </h1>
      <p>
        Pure Antigravity Edition
      </p>
    </main>
  </div>
</body>
 ❯ waitForWrapper node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/App.test.tsx:110:18
    108|     vi.mocked(invoke).mockResolvedValue({ app_version: '0.1.0', sessio…
    109|     render(<App />);
    110|     await screen.findByText('Сессий обнаружено: 1');
       |                  ^
    111|     expect(
    112|       screen.queryByText(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  06:57:10
   Duration  2.74s (transform 58ms, setup 0ms, collect 203ms, tests 1.34s, environment 843ms, prepare 110ms)
```

### RUN-200 — MUT-047 restored
- Время: 2026-10-21T04:57:13.222Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-200.log` (sha256 96dc1198aaf10763)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 362ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:57:14
   Duration  1.80s (transform 61ms, setup 0ms, collect 217ms, tests 362ms, environment 866ms, prepare 100ms)
```

### MUT-047 — итог: app-session-count-gt-1
- HEAD: `c991b02`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `state.status.session_count > 0 && (` → `state.status.session_count > 1 && (`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-198 (exit 0) · mutant RUN-199 (exit 1) · restored RUN-200 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-048 — ipcClient-exact-string-err (начат)
### RUN-201 — MUT-048 baseline
- Время: 2026-10-21T04:57:35.319Z · длительность 2.7s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-201.log` (sha256 356c19327438c5c3)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 327ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:57:36
   Duration  1.73s (transform 60ms, setup 0ms, collect 213ms, tests 327ms, environment 849ms, prepare 115ms)
```

### RUN-202 — MUT-048 mutant
- Время: 2026-10-21T04:57:38.146Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-202.log` (sha256 c57c0d1eac5c10ac)

```text
   ✓ App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 16ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 19ms
   × App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message}) 2ms
AssertionError: expected 'Ошибка бэкенда: raw error from rust.' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
AssertionError: expected Error: raw error from rust. to have property "message" with value 'raw error from rust'
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
--- tail ---
Received: "Ошибка бэкенда: raw error from rust."
 ❯ src/App.test.tsx:83:33
     81|     render(<App />);
     82|     const alertEl = await screen.findByRole('alert');
     83|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
       |                                 ^
     84|     expect(screen.queryByRole('status')).toBeNull();
     85|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T7: getSystemStatus (ipcClient): при успехе возвращает объект, deep-equal golden.system_status; при отклонении выбрасывает Error с message, равным точной причине (оба формата: строка и {message})
AssertionError: expected Error: raw error from rust. to have property "message" with value 'raw error from rust'
Expected: "raw error from rust"
Received: "raw error from rust."
 ❯ src/App.test.tsx:98:5
     96| 
     97|     vi.mocked(invoke).mockRejectedValueOnce('raw error from rust');
     98|     await expect(getSystemStatus()).rejects.toHaveProperty('message', …
       |     ^
     99| 
    100|     vi.mocked(invoke).mockRejectedValueOnce(golden.ipc_error);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
   Start at  06:57:38
   Duration  1.78s (transform 59ms, setup 0ms, collect 201ms, tests 342ms, environment 848ms, prepare 117ms)
```

### RUN-203 — MUT-048 restored
- Время: 2026-10-21T04:57:41.012Z · длительность 3.0s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-203.log` (sha256 4b07b6a665f2e7c3)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 353ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:57:41
   Duration  1.96s (transform 67ms, setup 0ms, collect 223ms, tests 353ms, environment 962ms, prepare 104ms)
```

### MUT-048 — итог: ipcClient-exact-string-err
- HEAD: `c991b02`
- blob: `8b55e9d9f0179f580081c841cdc225d3982f5a88`
- Файл: `src/services/ipcClient.ts` (sha256: d37787b844642dd427c1bcc75459a03cb4c9790b5f708436336dda63ef12675b · sha256 до/после: d37787b84464 / d37787b84464)
- Мутация: `throw new Error(err);` → `throw new Error(err + '.');`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-201 (exit 0) · mutant RUN-202 (exit 1) · restored RUN-203 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 10 failed)**

### MUT-049 — ipc-from-value-domain-error (начат)
### RUN-204 — MUT-049 baseline
- Время: 2026-10-21T04:57:52.735Z · длительность 6.9s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-204.log` (sha256 ae4d1d6370414cca)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.75s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-205 — MUT-049 mutant
- Время: 2026-10-21T04:57:59.726Z · длительность 7.3s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-205.log` (sha256 1e8a3196430b9e0e)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test ipc_error_preserves_domain_error_display ... FAILED
thread 'ipc_error_preserves_domain_error_display' (20816) panicked at tests\ipc_test.rs:106:5:
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... FAILED
failures:
---- ipc_error_preserves_domain_error_display stdout ----
thread 'ipc_error_preserves_domain_error_display' (20816) panicked at tests\ipc_test.rs:106:5:
assertion `left == right` failed
  left: ""
 right: "invalid file read range: start_line=5, end_line=4, total_lines=10 (requires 1 <= start_line <= end_line <= total_lines)"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_error_preserves_domain_error_display
test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test ipc_test`
```

### RUN-206 — MUT-049 restored
- Время: 2026-10-21T04:58:07.097Z · длительность 6.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-206.log` (sha256 927dbab029f0c550)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.71s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-049 — итог: ipc-from-value-domain-error
- HEAD: `c991b02`
- blob: `3e0927e27c891fb5b456528db928a0c4f7f57904`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: cfd99c3f8da25a7470105c5561f8aca6782fda180509931897cc48bdc8a52049 · sha256 до/после: cfd99c3f8da2 / cfd99c3f8da2)
- Мутация: `Self::from(&err)` → `Self { message: String::new() }`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml ipc`
- Прогоны: baseline RUN-204 (exit 0) · mutant RUN-205 (exit 101) · restored RUN-206 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-050 — app-error-banner-prefix (начат)
### RUN-207 — MUT-050 baseline
- Время: 2026-10-21T04:58:22.177Z · длительность 2.8s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-207.log` (sha256 2e7204de84c6dd42)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 326ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:58:23
   Duration  1.76s (transform 62ms, setup 0ms, collect 209ms, tests 326ms, environment 861ms, prepare 117ms)
```

### RUN-208 — MUT-050 mutant
- Время: 2026-10-21T04:58:25.091Z · длительность 2.9s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-208.log` (sha256 b9b97e21a3f5a954)

```text
   × App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют 27ms
   × App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом 10ms
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T5: invoke отклоняется объектом golden.ipc_error: role="alert" содержит «Ошибка бэкенда: » + точное сообщение golden; EmptyState и «Загрузка…» отсутствуют
AssertionError: expected 'Ошибка: missing required field \'casc…' to be 'Ошибка бэкенда: missing required fiel…' // Object.is equality
AssertionError: expected 'Ошибка: raw error from rust' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
--- tail ---
Received: "Ошибка: missing required field 'cascade_id' on entity 'trajectory_meta'"
 ❯ src/App.test.tsx:68:33
     66|     render(<App />);
     67|     const alertEl = await screen.findByRole('alert');
     68|     expect(alertEl.textContent).toBe(
       |                                 ^
     69|       "Ошибка бэкенда: missing required field 'cascade_id' on entity '…
     70|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.test.tsx > App and IPC bridge (Step 0.3) > T6: invoke отклоняется СТРОКОЙ «raw error from rust»: тот же role="alert" с этим точным текстом
AssertionError: expected 'Ошибка: raw error from rust' to be 'Ошибка бэкенда: raw error from rust' // Object.is equality
Expected: "Ошибка бэкенда: raw error from rust"
Received: "Ошибка: raw error from rust"
 ❯ src/App.test.tsx:83:33
     81|     render(<App />);
     82|     const alertEl = await screen.findByRole('alert');
     83|     expect(alertEl.textContent).toBe('Ошибка бэкенда: raw error from r…
       |                                 ^
     84|     expect(screen.queryByRole('status')).toBeNull();
     85|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
   Start at  06:58:25
   Duration  1.85s (transform 62ms, setup 0ms, collect 216ms, tests 342ms, environment 872ms, prepare 110ms)
```

### RUN-209 — MUT-050 restored
- Время: 2026-10-21T04:58:28.121Z · длительность 2.9s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-209.log` (sha256 f8dec7e6e8e56b94)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.test.tsx (10 tests) 335ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  06:58:29
   Duration  1.82s (transform 70ms, setup 0ms, collect 221ms, tests 335ms, environment 866ms, prepare 143ms)
```

### MUT-050 — итог: app-error-banner-prefix
- HEAD: `c991b02`
- blob: `e48b7b4b3366c845fad4027382afa931e15baae6`
- Файл: `src/App.tsx` (sha256: 21989162bfe07fd71f66a429b57fc32a114de81b686e0c8036784721545f3d29 · sha256 до/после: 21989162bfe0 / 21989162bfe0)
- Мутация: `Ошибка бэкенда: {message}` → `Ошибка: {message}`
- Команда: `npm test -- --run src/App.test.tsx`
- Прогоны: baseline RUN-207 (exit 0) · mutant RUN-208 (exit 1) · restored RUN-209 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 10 failed)**

### RUN-210 — UNIT
- Время: 2026-10-21T04:58:40.082Z · длительность 2.9s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-210.log` (sha256 48b30471fce5228f)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (10 tests) 340ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  06:58:40
   Duration  1.87s (transform 158ms, setup 0ms, collect 488ms, tests 360ms, environment 974ms, prepare 707ms)
```

### RUN-211 — capture UNIT_RESULTS.md
- Время: 2026-10-21T04:58:48.812Z · длительность 2.9s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-211.log` (sha256 546ce9f6ed781d8e)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 334ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  06:58:49
   Duration  1.86s (transform 183ms, setup 0ms, collect 502ms, tests 352ms, environment 972ms, prepare 688ms)
```

### RUN-212 — step-0.3 retest verify
- Время: 2026-10-21T04:58:59.545Z · длительность 1.1s
- HEAD: `c991b02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 6ea95c6 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-212.log` (sha256 93357ab2ff2c14d6)

```text
Задача 6ea95c6..c991b02 · последний коммит с кодом c991b02 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-210 на c991b02: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-211 на c991b02: 26 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-045, MUT-046, MUT-047, MUT-050 KILLED на c991b02
✔ Мутации [src/services/ipcClient.ts]: MUT-048 KILLED на c991b02
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 211
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-213 — step-1.1-sqlite-ro
- Время: 2026-10-21T11:34:56.909Z · длительность 15.4s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-213.log` (sha256 2e9dd2ee9fd175bd)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 15.25s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-214 — step-1.1 full cargo test
- Время: 2026-10-21T11:35:20.014Z · длительность 8.2s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-214.log` (sha256 4b04ca38ecf54c89)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-215 — step-1.1 cargo check
- Время: 2026-10-21T11:35:32.776Z · длительность 1.0s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-215.log` (sha256 12bdbb5942d6933d)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.95s
```

### RUN-216 — step-1.1 tsc
- Время: 2026-10-21T11:35:42.012Z · длительность 1.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-216.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-217 — step-1.1 npm test
- Время: 2026-10-21T11:35:48.398Z · длительность 2.9s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-217.log` (sha256 b8642c6878edbe8b)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 346ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  13:35:49
   Duration  1.87s (transform 160ms, setup 0ms, collect 492ms, tests 364ms, environment 966ms, prepare 759ms)
```

### MUT-051 — MUT-a steps order by desc (начат)
### RUN-218 — MUT-051 baseline
- Время: 2026-10-21T11:36:04.297Z · длительность 5.6s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-218.log` (sha256 7699fd8311b78c3a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.48s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-219 — MUT-051 mutant
- Время: 2026-10-21T11:36:09.991Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-219.log` (sha256 44bab3730e11ecf9)

```text
test db_reader_maps_step_columns ... FAILED
test db_reader_reads_all_steps_in_order ... FAILED
test db_reader_reads_uncheckpointed_wal_data ... FAILED
thread 'db_reader_maps_step_columns' (17396) panicked at tests\db_reader_test.rs:74:5:
thread 'db_reader_reads_all_steps_in_order' (14908) panicked at tests\db_reader_test.rs:47:9:
thread 'db_reader_reads_uncheckpointed_wal_data' (4676) panicked at tests\db_reader_test.rs:355:5:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_reads_uncheckpointed_wal_data ... FAILED
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_maps_step_columns stdout ----
thread 'db_reader_maps_step_columns' (17396) panicked at tests\db_reader_test.rs:74:5:
assertion `left == right` failed
  left: 102
 right: 0
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- db_reader_reads_all_steps_in_order stdout ----
thread 'db_reader_reads_all_steps_in_order' (14908) panicked at tests\db_reader_test.rs:47:9:
assertion `left == right` failed: step at 0 has idx 102
  left: 102
 right: 0
---- db_reader_reads_uncheckpointed_wal_data stdout ----
thread 'db_reader_reads_uncheckpointed_wal_data' (4676) panicked at tests\db_reader_test.rs:355:5:
assertion `left == right` failed
  left: 0
 right: 103
failures:
    db_reader_maps_step_columns
    db_reader_reads_all_steps_in_order
    db_reader_reads_uncheckpointed_wal_data
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-220 — MUT-051 restored
- Время: 2026-10-21T11:36:15.743Z · длительность 5.9s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-220.log` (sha256 5edd763063ad1300)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-051 — итог: MUT-a steps order by desc
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `FROM steps ORDER BY idx ASC` → `FROM steps ORDER BY idx DESC`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-218 (exit 0) · mutant RUN-219 (exit 101) · restored RUN-220 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-052 — MUT-b swap permissions col (начат)
### RUN-221 — MUT-052 baseline
- Время: 2026-10-21T11:36:49.474Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-221.log` (sha256 5fdf73353eecbd44)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.64s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-222 — MUT-052 mutant
- Время: 2026-10-21T11:36:55.345Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-222.log` (sha256 c4659655a8ba3b53)

```text
test db_reader_maps_step_columns ... FAILED
thread 'db_reader_maps_step_columns' (18044) panicked at tests\db_reader_test.rs:95:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_maps_step_columns ... FAILED
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_maps_step_columns stdout ----
thread 'db_reader_maps_step_columns' (18044) panicked at tests\db_reader_test.rs:95:5:
assertion `left == right` failed
  left: None
 right: Some(76)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_maps_step_columns
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-223 — MUT-052 restored
- Время: 2026-10-21T11:37:01.151Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-223.log` (sha256 b9e81bf629f45817)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.51s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-052 — итог: MUT-b swap permissions col
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `let permissions: Option<Vec<u8>> = row.get(6)` → `let permissions: Option<Vec<u8>> = row.get(5)`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-221 (exit 0) · mutant RUN-222 (exit 101) · restored RUN-223 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-053 — MUT-c do not copy wal (начат)
### RUN-224 — MUT-053 baseline
- Время: 2026-10-21T11:37:19.293Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-224.log` (sha256 8d28e6b40b92f88e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.58s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-225 — MUT-053 mutant
- Время: 2026-10-21T11:37:25.118Z · длительность 6.4s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-225.log` (sha256 d285f54097c88aa8)

```text
test db_reader_reads_uncheckpointed_wal_data ... FAILED
thread 'db_reader_reads_uncheckpointed_wal_data' (4428) panicked at tests\db_reader_test.rs:354:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... FAILED
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_reads_uncheckpointed_wal_data stdout ----
thread 'db_reader_reads_uncheckpointed_wal_data' (4428) panicked at tests\db_reader_test.rs:354:5:
assertion `left == right` failed
  left: 103
 right: 104
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_reads_uncheckpointed_wal_data
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-226 — MUT-053 restored
- Время: 2026-10-21T11:37:31.596Z · длительность 6.4s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-226.log` (sha256 409013c008a5835b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.23s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-053 — итог: MUT-c do not copy wal
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `if wal_src.exists() && wal_src.is_file()` → `if false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-224 (exit 0) · mutant RUN-225 (exit 101) · restored RUN-226 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-054 — MUT-d read original directly (начат)
### RUN-227 — MUT-054 baseline
- Время: 2026-10-21T11:37:54.697Z · длительность 5.6s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-227.log` (sha256 6c375add5e4bff7d)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.52s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_errors_on_missing_file ... ok
test db_reader_error_display_exact ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-228 — MUT-054 mutant
- Время: 2026-10-21T11:38:00.450Z · длительность 6.3s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-228.log` (sha256 ebb871f6b5902dc7)

```text
test db_reader_leaves_no_sidecar_files ... FAILED
thread 'db_reader_leaves_no_sidecar_files' (17452) panicked at tests\db_reader_test.rs:268:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... FAILED
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_cleans_up_snapshot_dir ... ok
failures:
---- db_reader_leaves_no_sidecar_files stdout ----
thread 'db_reader_leaves_no_sidecar_files' (17452) panicked at tests\db_reader_test.rs:268:5:
assertion `left == right` failed
  left: ["1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db", "4e1543fd-4ce5-4034-8430-ae487152a9f7.db", "7363ff4a-5f34-40b5-85c8-0b899c254816.db", "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db", "a82eeb88-6993-4ddc-b480-60184910fb1b.db", "f9c94f6c-6520-4766-a10f-9340f645b258.db"]
 right: ["1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db", "1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db-shm", "1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db-wal", "4e1543fd-4ce5-4034-8430-ae487152a9f7.db", "4e1543fd-4ce5-4034-8430-ae487152a9f7.db-shm", "4e1543fd-4ce5-4034-8430-ae487152a9f7.db-wal", "7363ff4a-5f34-40b5-85c8-0b899c254816.db", "7363ff4a-5f34-40b5-85c8-0b899c254816.db-shm", "7363ff4a-5f34-40b5-85c8-0b899c254816.db-wal", "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db", "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db-shm", "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db-wal", "a82eeb88-6993-4ddc-b480-60184910fb1b.db", "a82eeb88-6993-4ddc-b480-60184910fb1b.db-shm", "a82eeb88-6993-4ddc-b480-60184910fb1b.db-wal", "f9c94f6c-6520-4766-a10f-9340f645b258.db"]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_leaves_no_sidecar_files
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-229 — MUT-054 restored
- Время: 2026-10-21T11:38:06.865Z · длительность 6.3s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-229.log` (sha256 c3d348b6fe288ed2)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.16s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-054 — итог: MUT-d read original directly
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `&snapshot.db_path,` → `original_path,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-227 (exit 0) · mutant RUN-228 (exit 101) · restored RUN-229 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-055 — MUT-e drop snapshot no-op (начат)
### RUN-230 — MUT-055 baseline
- Время: 2026-10-21T11:38:32.938Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-230.log` (sha256 30ffe11cd8fdfffc)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.56s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-231 — MUT-055 mutant
- Время: 2026-10-21T11:38:38.715Z · длительность 7.0s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-231.log` (sha256 ddb0a7793fc0ae4d)

```text
test db_reader_cleans_up_snapshot_dir ... FAILED
thread 'db_reader_cleans_up_snapshot_dir' (24120) panicked at tests\db_reader_test.rs:290:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_cleans_up_snapshot_dir ... FAILED
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
failures:
---- db_reader_cleans_up_snapshot_dir stdout ----
thread 'db_reader_cleans_up_snapshot_dir' (24120) panicked at tests\db_reader_test.rs:290:5:
temp_root must be empty after success, found [Ok(DirEntry("C:\\Users\\Admin\\AppData\\Local\\Temp\\test-snapshot-clean-9344\\ag-snapshot-9344-1792582725681858500-2"))]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_cleans_up_snapshot_dir
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-232 — MUT-055 restored
- Время: 2026-10-21T11:38:45.809Z · длительность 7.1s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-232.log` (sha256 cb98748d00629955)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.96s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-055 — итог: MUT-e drop snapshot no-op
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `let _ = std::fs::remove_dir_all(&self.dir);` → `// let _ = std::fs::remove_dir_all(&self.dir);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-230 (exit 0) · mutant RUN-231 (exit 101) · restored RUN-232 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-056 — MUT-e no delay doubling (начат)
### RUN-233 — MUT-056 baseline
- Время: 2026-10-21T11:39:03.517Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-233.log` (sha256 3707bf0037292b5a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.60s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-234 — MUT-056 mutant
- Время: 2026-10-21T11:39:09.342Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-234.log` (sha256 3a1165afec145a59)

```text
test db_reader_retry_gives_up_after_max_attempts ... FAILED
test db_reader_retry_recovers_after_transient_failures ... FAILED
thread 'db_reader_retry_gives_up_after_max_attempts' (10572) panicked at tests\db_reader_test.rs:478:5:
thread 'db_reader_retry_recovers_after_transient_failures' (11068) panicked at tests\db_reader_test.rs:453:5:
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_retry_gives_up_after_max_attempts ... FAILED
test db_reader_retry_recovers_after_transient_failures ... FAILED
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_retry_gives_up_after_max_attempts stdout ----
thread 'db_reader_retry_gives_up_after_max_attempts' (10572) panicked at tests\db_reader_test.rs:478:5:
assertion `left == right` failed
  left: [50ms, 50ms]
 right: [50ms, 100ms]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- db_reader_retry_recovers_after_transient_failures stdout ----
thread 'db_reader_retry_recovers_after_transient_failures' (11068) panicked at tests\db_reader_test.rs:453:5:
assertion `left == right` failed
  left: [50ms, 50ms]
 right: [50ms, 100ms]
failures:
    db_reader_retry_gives_up_after_max_attempts
    db_reader_retry_recovers_after_transient_failures
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-235 — MUT-056 restored
- Время: 2026-10-21T11:39:15.094Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-235.log` (sha256 4e27137cc03feb3f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.71s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-056 — итог: MUT-e no delay doubling
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `let delay_ms = base_delay_ms.saturating_mul(delay_factor);` → `let delay_ms = base_delay_ms;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-233 (exit 0) · mutant RUN-234 (exit 101) · restored RUN-235 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-057 — MUT-g treat all errors as transient (начат)
### RUN-236 — MUT-057 baseline
- Время: 2026-10-21T11:39:47.593Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-236.log` (sha256 7c1345b684b8f83b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.55s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-237 — MUT-057 mutant
- Время: 2026-10-21T11:39:53.354Z · длительность 6.4s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-237.log` (sha256 fce9de37e2614a30)

```text
test db_reader_retry_does_not_retry_permanent_errors ... FAILED
thread 'db_reader_retry_does_not_retry_permanent_errors' (4804) panicked at tests\db_reader_test.rs:502:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... FAILED
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_errors_on_missing_table ... ok
failures:
---- db_reader_retry_does_not_retry_permanent_errors stdout ----
thread 'db_reader_retry_does_not_retry_permanent_errors' (4804) panicked at tests\db_reader_test.rs:502:5:
assertion `left == right` failed
  left: 5
 right: 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_retry_does_not_retry_permanent_errors
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-238 — MUT-057 restored
- Время: 2026-10-21T11:39:59.865Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-238.log` (sha256 e00272d2f74387cb)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.69s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-057 — итог: MUT-g treat all errors as transient
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `if is_transient(&err) {` → `if true {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-236 (exit 0) · mutant RUN-237 (exit 101) · restored RUN-238 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-058 — MUT-h max_attempts plus 1 (начат)
### RUN-239 — MUT-058 baseline
- Время: 2026-10-21T11:40:17.810Z · длительность 5.6s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-239.log` (sha256 3c6cd5c1e06f9e75)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.50s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-240 — MUT-058 mutant
- Время: 2026-10-21T11:40:23.530Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-240.log` (sha256 6779343f9518aafd)

```text
test db_reader_retry_gives_up_after_max_attempts ... FAILED
thread 'db_reader_retry_gives_up_after_max_attempts' (19956) panicked at tests\db_reader_test.rs:477:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... FAILED
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_retry_gives_up_after_max_attempts stdout ----
thread 'db_reader_retry_gives_up_after_max_attempts' (19956) panicked at tests\db_reader_test.rs:477:5:
assertion `left == right` failed
  left: 4
 right: 3
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_retry_gives_up_after_max_attempts
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-241 — MUT-058 restored
- Время: 2026-10-21T11:40:29.325Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-241.log` (sha256 289b01a745a06633)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.59s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-058 — итог: MUT-h max_attempts plus 1
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `for attempt in 1..=max_attempts {` → `for attempt in 1..=(max_attempts + 1) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-239 (exit 0) · mutant RUN-240 (exit 101) · restored RUN-241 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-059 — MUT-i notadb map to sqlite (начат)
### RUN-242 — MUT-059 baseline
- Время: 2026-10-21T11:40:45.845Z · длительность 5.7s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-242.log` (sha256 acb1df6a48ed340d)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.57s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-243 — MUT-059 mutant
- Время: 2026-10-21T11:40:51.630Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-243.log` (sha256 a396d19f94af1832)

```text
test db_reader_errors_on_non_sqlite_file ... FAILED
thread 'db_reader_errors_on_non_sqlite_file' (1216) panicked at tests\db_reader_test.rs:391:18:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... FAILED
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_errors_on_non_sqlite_file stdout ----
thread 'db_reader_errors_on_non_sqlite_file' (1216) panicked at tests\db_reader_test.rs:391:18:
expected NotSqlite, got Err(Sqlite { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\bad_db_12744.txt", detail: "file is not a database" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_errors_on_non_sqlite_file
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-244 — MUT-059 restored
- Время: 2026-10-21T11:40:57.467Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-244.log` (sha256 1cee623d2d00e34e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.71s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-059 — итог: MUT-i notadb map to sqlite
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `return InternalAttemptError::Permanent(DbReaderError::NotSqlite {` → `return InternalAttemptError::Permanent(DbReaderError::Sqlite {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-242 (exit 0) · mutant RUN-243 (exit 101) · restored RUN-244 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-060 — MUT-k empty gen_metadata (начат)
### RUN-245 — MUT-060 baseline
- Время: 2026-10-21T11:41:15.060Z · длительность 5.9s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-245.log` (sha256 536606d3d64d7cbd)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.77s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-246 — MUT-060 mutant
- Время: 2026-10-21T11:41:21.044Z · длительность 6.2s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-246.log` (sha256 5afb386bf845c9fd)

```text
test db_reader_reads_every_fixture ... FAILED
test db_reader_reads_gen_and_executor_metadata ... FAILED
thread 'db_reader_reads_every_fixture' (10592) panicked at tests\db_reader_test.rs:222:9:
thread 'db_reader_reads_gen_and_executor_metadata' (1112) panicked at tests\db_reader_test.rs:138:5:
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_gen_and_executor_metadata ... FAILED
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
failures:
---- db_reader_reads_every_fixture stdout ----
thread 'db_reader_reads_every_fixture' (10592) panicked at tests\db_reader_test.rs:222:9:
assertion `left == right` failed: gen on 7363ff4a-5f34-40b5-85c8-0b899c254816
  left: 0
 right: 23
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- db_reader_reads_gen_and_executor_metadata stdout ----
thread 'db_reader_reads_gen_and_executor_metadata' (1112) panicked at tests\db_reader_test.rs:138:5:
assertion `left == right` failed
  left: 0
 right: 23
failures:
    db_reader_reads_every_fixture
    db_reader_reads_gen_and_executor_metadata
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-247 — MUT-060 restored
- Время: 2026-10-21T11:41:27.348Z · длительность 6.6s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-247.log` (sha256 f3cec57d84d57c9d)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.49s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-060 — итог: MUT-k empty gen_metadata
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `gen_metadata,` → `gen_metadata: Vec::new(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-245 (exit 0) · mutant RUN-246 (exit 101) · restored RUN-247 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-061 — MUT-l display notfound no path (начат)
### RUN-248 — MUT-061 baseline
- Время: 2026-10-21T11:42:10.094Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-248.log` (sha256 2fc23cf6c9221a2b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.65s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-249 — MUT-061 mutant
- Время: 2026-10-21T11:42:15.963Z · длительность 5.9s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-249.log` (sha256 050cf64fbe30aa76)

```text
test db_reader_error_display_exact ... FAILED
thread 'db_reader_error_display_exact' (14116) panicked at tests\db_reader_test.rs:512:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
failures:
---- db_reader_error_display_exact stdout ----
thread 'db_reader_error_display_exact' (14116) panicked at tests\db_reader_test.rs:512:5:
assertion `left == right` failed
  left: "database file not found"
 right: "database file not found: /path/to/db"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_error_display_exact
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-250 — MUT-061 restored
- Время: 2026-10-21T11:42:21.925Z · длительность 5.8s
- HEAD: `f6ae32b` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-250.log` (sha256 40be7d4f34d8bb42)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.63s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 16 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_maps_step_columns ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-061 — итог: MUT-l display notfound no path
- HEAD: `f6ae32b`
- blob: `HEAD:src-tauri/src/engine/db_reader.rs`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: b73aae53eb504d57f755b75c480032deaa24f761a72ccf58c482ba054cf6e14a · sha256 до/после: b73aae53eb50 / b73aae53eb50)
- Мутация: `database file not found: {path}` → `database file not found`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-248 (exit 0) · mutant RUN-249 (exit 101) · restored RUN-250 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### RUN-251 — capture UNIT_RESULTS.md
- Время: 2026-10-21T11:43:00.596Z · длительность 2.8s
- HEAD: `2dfe4a7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-251.log` (sha256 50b63310a0c3d2bb)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/App.test.tsx (10 tests) 344ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  13:43:01
   Duration  1.85s (transform 195ms, setup 0ms, collect 518ms, tests 363ms, environment 939ms, prepare 656ms)
```

### RUN-252 — step-1.1 verify
- Время: 2026-10-21T11:43:15.674Z · длительность 0.6s
- HEAD: `2dfe4a7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base f6ae32b --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-252.log` (sha256 d1485d817153c0e0)

```text
Задача f6ae32b..2dfe4a7 · последний коммит с кодом 2dfe4a7 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-251 на 2dfe4a7: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-251 на 2dfe4a7: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 251
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

### RUN-253 — step-1.1 verifier tests cargo test
- Время: 2026-10-22T03:49:14.229Z · длительность 9.1s
- HEAD: `5faf1b2` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-253.log` (sha256 5db8386b0bb62192)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-b85a953a962cebad.exe)
running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_app_version_matches_cargo_toml ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-062 — MUT-a read original directly (начат)
### RUN-254 — MUT-062 baseline
- Время: 2026-10-22T03:51:15.721Z · длительность 7.0s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-254.log` (sha256 27f676cb6b1548f5)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.79s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-255 — MUT-062 mutant
- Время: 2026-10-22T03:51:22.818Z · длительность 6.9s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-255.log` (sha256 1d4d4c52b0be0578)

```text
test db_reader_leaves_no_sidecar_files ... FAILED
thread 'db_reader_leaves_no_sidecar_files' (7588) panicked at tests\db_reader_test.rs:273:5:
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_leaves_no_sidecar_files ... FAILED
test db_reader_reads_all_steps_in_order ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
failures:
---- db_reader_leaves_no_sidecar_files stdout ----
thread 'db_reader_leaves_no_sidecar_files' (7588) panicked at tests\db_reader_test.rs:273:5:
assertion `left == right` failed
  left: ["7363ff4a-5f34-40b5-85c8-0b899c254816.db", "7363ff4a-5f34-40b5-85c8-0b899c254816.db-shm", "7363ff4a-5f34-40b5-85c8-0b899c254816.db-wal"]
 right: ["7363ff4a-5f34-40b5-85c8-0b899c254816.db"]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_leaves_no_sidecar_files
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-256 — MUT-062 restored
- Время: 2026-10-22T03:51:29.780Z · длительность 6.7s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-256.log` (sha256 74dcaf113b45635c)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.53s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### MUT-062 — итог: MUT-a read original directly
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `&snapshot.db_path,` → `original_path,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-254 (exit 0) · mutant RUN-255 (exit 101) · restored RUN-256 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 17 failed)**

### MUT-063 — MUT-b has_subtrajectory false (начат)
### RUN-257 — MUT-063 baseline
- Время: 2026-10-22T03:52:09.807Z · длительность 6.2s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-257.log` (sha256 21b2f796f3bd090e)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.00s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-258 — MUT-063 mutant
- Время: 2026-10-22T03:52:16.094Z · длительность 6.0s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-258.log` (sha256 681cd20c556e6317)

```text
test db_reader_reads_uncheckpointed_wal_data ... FAILED
thread 'db_reader_reads_uncheckpointed_wal_data' (23604) panicked at tests\db_reader_test.rs:365:5:
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... FAILED
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
failures:
---- db_reader_reads_uncheckpointed_wal_data stdout ----
thread 'db_reader_reads_uncheckpointed_wal_data' (23604) panicked at tests\db_reader_test.rs:365:5:
assertion failed: data.steps[103].has_subtrajectory
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_reads_uncheckpointed_wal_data
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-259 — MUT-063 restored
- Время: 2026-10-22T03:52:22.221Z · длительность 6.2s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-259.log` (sha256 d8dd504081655390)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.03s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### MUT-063 — итог: MUT-b has_subtrajectory false
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `rusqlite::types::Value::Integer(v) => v != 0,` → `rusqlite::types::Value::Integer(_) => false,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-257 (exit 0) · mutant RUN-258 (exit 101) · restored RUN-259 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 17 failed)**

### MUT-064 — MUT-c count less than 1 (начат)
### RUN-260 — MUT-064 baseline
- Время: 2026-10-22T03:52:40.460Z · длительность 6.2s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-260.log` (sha256 deb40cdefaa94030)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.97s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_maps_step_columns ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-261 — MUT-064 mutant
- Время: 2026-10-22T03:52:46.739Z · длительность 6.5s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-261.log` (sha256 c767b59569acb016)

```text
test db_reader_errors_on_wrong_trajectory_meta_rows ... FAILED
thread 'db_reader_errors_on_wrong_trajectory_meta_rows' (25852) panicked at tests\db_reader_test.rs:585:22:
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
error: test failed, to rerun pass `--test db_reader_test`
--- tail ---
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... FAILED
failures:
---- db_reader_errors_on_wrong_trajectory_meta_rows stdout ----
thread 'db_reader_errors_on_wrong_trajectory_meta_rows' (25852) panicked at tests\db_reader_test.rs:585:22:
expected Schema error for "C:\\Users\\Admin\\AppData\\Local\\Temp\\test-meta-rows-17700\\two.db", got Ok(RawSessionData { trajectory_meta: TrajectoryMeta { trajectory_id: "a", cascade_id: "b", trajectory_type: 4, source: 1 }, steps: [], gen_metadata: [], executor_metadata: [] })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    db_reader_errors_on_wrong_trajectory_meta_rows
test result: FAILED. 16 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
error: test failed, to rerun pass `--test db_reader_test`
```

### RUN-262 — MUT-064 restored
- Время: 2026-10-22T03:52:53.360Z · длительность 6.5s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-262.log` (sha256 d790a214e9b00c4c)

```text
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.26s
     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-eba17345780eabc9.exe)
running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_maps_step_columns ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
```

### MUT-064 — итог: MUT-c count less than 1
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `if count != 1 {` → `if count < 1 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test`
- Прогоны: baseline RUN-260 (exit 0) · mutant RUN-261 (exit 101) · restored RUN-262 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 17 failed)**

### MUT-065 — MUT-d remove PermissionDenied (начат)
### RUN-263 — MUT-065 baseline
- Время: 2026-10-22T03:53:25.693Z · длительность 2.1s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-263.log` (sha256 c00d34e00231db3b)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.96s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-264 — MUT-065 mutant
- Время: 2026-10-22T03:53:27.893Z · длительность 2.0s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-264.log` (sha256 9001d8a8d5a6688a)

```text
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... FAILED
thread 'engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent' (19460) panicked at src\engine\db_reader.rs:442:13:
test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--lib`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.85s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... FAILED
failures:
---- engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent stdout ----
thread 'engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent' (19460) panicked at src\engine\db_reader.rs:442:13:
PermissionDenied must be transient
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent
test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--lib`
```

### RUN-265 — MUT-065 restored
- Время: 2026-10-22T03:53:29.957Z · длительность 2.0s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-265.log` (sha256 1f45213a7234d37f)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.89s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-065 — итог: MUT-d remove PermissionDenied
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `match err.kind() {
        std::io::ErrorKind::PermissionDenied
        |` → `match err.kind() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Прогоны: baseline RUN-263 (exit 0) · mutant RUN-264 (exit 101) · restored RUN-265 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-066 — MUT-e finish_attempts sqlite (начат)
### RUN-266 — MUT-066 baseline
- Время: 2026-10-22T03:53:49.427Z · длительность 2.0s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-266.log` (sha256 b8e2d3c288e4dfa6)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.92s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-267 — MUT-066 mutant
- Время: 2026-10-22T03:53:51.557Z · длительность 1.1s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-267.log` (sha256 5456c7b4871f5f60)

```text
error[E0425]: cannot find value `locked` in this scope
error: could not compile `antigravity-inspector` (lib test) due to 1 previous error
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error[E0425]: cannot find value `locked` in this scope
   --> src\engine\db_reader.rs:422:21
    |
422 |             detail: locked.to_string(),
    |                     ^^^^^^ not found in this scope
For more information about this error, try `rustc --explain E0425`.
error: could not compile `antigravity-inspector` (lib test) due to 1 previous error
```

### RUN-268 — MUT-066 restored
- Время: 2026-10-22T03:53:52.709Z · длительность 1.8s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-268.log` (sha256 8a864ba7b367cf59)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.70s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-066 — итог: MUT-e finish_attempts sqlite
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `Err(InternalAttemptError::Transient(_)) => Err(DbReaderError::LockTimeout {
            path: path.display().to_string(),
            attempts,
        }),` → `Err(InternalAttemptError::Transient(_)) => Err(DbReaderError::Sqlite {
            path: path.display().to_string(),
            detail: locked.to_string(),
        }),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Прогоны: baseline RUN-266 (exit 0) · mutant RUN-267 (exit 101) · restored RUN-268 (exit 0)
- **Вердикт: INVALID (мутант упал не на проверках: не удалось распарсить итог тестов — сборка/импорт/краш раннера)**

### MUT-067 — MUT-e finish_attempts sqlite (начат)
### RUN-269 — MUT-067 baseline
- Время: 2026-10-22T03:54:46.085Z · длительность 1.8s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-269.log` (sha256 48f1b29afcae62bd)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.75s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-270 — MUT-067 mutant
- Время: 2026-10-22T03:54:48.011Z · длительность 1.7s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-270.log` (sha256 50237166c7b5066d)

```text
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... FAILED
thread 'engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout' (26532) panicked at src\engine\db_reader.rs:478:9:
test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--lib`
--- tail ---
warning: unused variable: `attempts`
   --> src\engine\db_reader.rs:415:5
    |
415 |     attempts: u32,
    |     ^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_attempts`
    |
    = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default
warning: `antigravity-inspector` (lib test) generated 1 warning (run `cargo fix --lib -p antigravity-inspector --tests` to apply 1 suggestion)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.61s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... FAILED
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
failures:
---- engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout stdout ----
thread 'engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout' (26532) panicked at src\engine\db_reader.rs:478:9:
assertion `left == right` failed
  left: Err(Sqlite { path: "x.db", detail: "" })
 right: Err(LockTimeout { path: "x.db", attempts: 5 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout
test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--lib`
```

### RUN-271 — MUT-067 restored
- Время: 2026-10-22T03:54:49.787Z · длительность 1.7s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-271.log` (sha256 8caf8a179519b45b)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 1.60s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 3 tests
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-067 — итог: MUT-e finish_attempts sqlite
- HEAD: `4a92942`
- blob: `a63c28bd72920dcd9cc48e2c8f26bd4bd3567a19`
- Файл: `src-tauri/src/engine/db_reader.rs` (sha256: 550b3246f9a41b15c06b206929a5cea9405873f5c92cb4679a8860d7d5e771ab · sha256 до/после: 550b3246f9a4 / 550b3246f9a4)
- Мутация: `DbReaderError::LockTimeout {
            path: path.display().to_string(),
            attempts,
        }` → `DbReaderError::Sqlite {
            path: path.display().to_string(),
            detail: String::new(),
        }`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib`
- Прогоны: baseline RUN-269 (exit 0) · mutant RUN-270 (exit 101) · restored RUN-271 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### RUN-272 — capture UNIT_RESULTS.md
- Время: 2026-10-22T03:56:09.727Z · длительность 2.7s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-272.log` (sha256 eec15fec63486820)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 334ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  05:56:10
   Duration  1.76s (transform 159ms, setup 0ms, collect 509ms, tests 350ms, environment 920ms, prepare 639ms)
```

### RUN-273 — step-1.1 verifier verify
- Время: 2026-10-22T03:56:52.113Z · длительность 0.5s
- HEAD: `4a92942` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 5faf1b2 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-273.log` (sha256 dd54d9f511bccfa6)

```text
Задача 5faf1b2..4a92942 · последний коммит с кодом 4a92942 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-272 на 4a92942: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-272 на 4a92942: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 272
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

