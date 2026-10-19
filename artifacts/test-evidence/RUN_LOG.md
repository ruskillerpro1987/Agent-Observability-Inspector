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

