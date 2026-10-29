# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-28T18:55:45.004Z, HEAD `6144cb7`

### RUN-1358 — baseline
- Время: 2026-10-28T18:57:31.439Z · длительность 7.7s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1358.log` (sha256 d1e5f315b962930e)

```text
 Test Files  2 failed | 23 passed (25)
      Tests  317 passed (317)
--- tail ---
Caused by: Error: Failed to load url ./estimateStepHeight (resolved id: ./estimateStepHeight) in F:/AI/Antigravity/src/components/stream/estimateStepHeight.test.ts. Does the file exist?
 ❯ loadAndTransform node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:36043:17
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/StepCard.style.test.tsx [ src/components/stream/StepCard.style.test.tsx ]
Error: Failed to resolve import "./estimateStepHeight" from "src/components/stream/StepCard.style.test.tsx". Does the file exist?
  Plugin: vite:import-analysis
  File: F:/AI/Antigravity/src/components/stream/StepCard.style.test.tsx:66:18
  80 |      const list = screen.getByRole("list", { name: "Лента шагов" });
  81 |      const inner = list.firstElementChild;
  82 |      return import("./estimateStepHeight").then(({ estimateStepHeight }) => {
     |                    ^
  83 |        const rest = steps.slice(n).reduce((s, st) => s + estimateStepHeight(st), 0);
  84 |        expect(parseFloat(inner.style.height)).toBe(n * 100 + rest);
 ❯ TransformPluginContext._formatLog node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:42846:41
 ❯ TransformPluginContext.error node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:42843:16
 ❯ normalizeUrl node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:40820:23
 ❯ node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:40939:37
 ❯ TransformPluginContext.transform node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:40866:7
 ❯ EnvironmentPluginContainer.transform node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:42641:18
 ❯ loadAndTransform node_modules/vite/dist/node/chunks/dep-3O3b9SCF.js:36053:27
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 23 passed (25)
      Tests  317 passed (317)
   Start at  19:57:32
   Duration  6.62s (transform 1.55s, setup 0ms, collect 5.93s, tests 8.69s, environment 17.31s, prepare 4.13s)
```

### RUN-1359 — test-style
- Время: 2026-10-28T18:59:02.104Z · длительность 2.9s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test -- --run src/components/stream/StepCard.style.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1359.log` (sha256 ed6e193ef4155dee)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/StepCard.style.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 305ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  19:59:03
   Duration  1.86s (transform 65ms, setup 0ms, collect 227ms, tests 305ms, environment 907ms, prepare 145ms)
```

### RUN-1360 — test-all
- Время: 2026-10-28T18:59:11.448Z · длительность 8.0s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1360.log` (sha256 0c9a5dcf841fc379)

```text
 Test Files  25 passed (25)
      Tests  343 passed (343)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1825ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  390ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 373ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 392ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 685ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  367ms
 Test Files  25 passed (25)
      Tests  343 passed (343)
   Start at  19:59:12
   Duration  6.98s (transform 1.32s, setup 0ms, collect 6.46s, tests 9.80s, environment 17.14s, prepare 4.27s)
```

### RUN-1361 — typecheck
- Время: 2026-10-28T18:59:23.548Z · длительность 2.8s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1361.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1362 — cargo-test
- Время: 2026-10-28T18:59:30.865Z · длительность 2.4s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1362.log` (sha256 329d9c41c5a96f03)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-60ae87b8c8a3c59e.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1363 — build
- Время: 2026-10-28T18:59:37.537Z · длительность 3.7s
- HEAD: `6144cb7` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1363.log` (sha256 c4f1a2b67f1b92bb)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 53 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-_gYoa35y.css    0.16 kB │ gzip:  0.14 kB
dist/assets/index-DOZZrl_D.js   273.99 kB │ gzip: 85.00 kB
✓ built in 990ms
```

### RUN-1364 — capture UNIT_RESULTS.md
- Время: 2026-10-28T19:00:34.334Z · длительность 8.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1364.log` (sha256 33b505e5efb57c8b)

```text
 Test Files  25 passed (25)
      Tests  343 passed (343)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  450ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 463ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 487ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  314ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 900ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  423ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  25 passed (25)
      Tests  343 passed (343)
   Start at  20:00:35
   Duration  7.38s (transform 1.83s, setup 0ms, collect 7.21s, tests 10.42s, environment 17.54s, prepare 4.94s)
```

### MUT-001 — (a) StepStream: estimateStepHeight -> 160 (начат)
### RUN-1365 — MUT-001 baseline
- Время: 2026-10-28T19:01:08.689Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1365.log` (sha256 3a59c28e33b6a7bc)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 368ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 710ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  335ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 817ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 852ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  388ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1189ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  376ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:01:09
   Duration  3.39s (transform 338ms, setup 0ms, collect 1.95s, tests 3.94s, environment 6.99s, prepare 998ms)
```

### RUN-1366 — MUT-001 mutant
- Время: 2026-10-28T19:01:13.247Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1366.log` (sha256 fdeb519128a382cd)

```text
   × StepStream: зазор и оценка высоты > Y5: высота общей области = измеренные (по 100) + оценки остальных шагов, а не фиксированные 160 на шаг 167ms
   × StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна 52ms
AssertionError: expected 1260 to be 1318 // Object.is equality
AssertionError: expected 5740 to be greater than 5740
 Test Files  1 failed | 5 passed (6)
      Tests  2 failed | 92 passed (94)
--- tail ---
+ Received
- 1318
+ 1260
 ❯ src/components/stream/StepCard.style.test.tsx:68:46
     66|     return import('./estimateStepHeight').then(({ estimateStepHeight }…
     67|       const rest = steps.slice(n).reduce((s, st) => s + estimateStepHe…
     68|       expect(parseFloat(inner.style.height)).toBe(n * 100 + rest);
       |                                              ^
     69|       expect(parseFloat(inner.style.height)).not.toBe(n * 100 + (steps…
     70|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна
AssertionError: expected 5740 to be greater than 5740
 ❯ src/components/stream/StepCard.style.test.tsx:81:16
     79|     render(<StepStream steps={long} />);
     80|     const hl = parseFloat((screen.getByRole('list').firstElementChild …
     81|     expect(hl).toBeGreaterThan(hs);
       |                ^
     82|   });
     83| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  2 failed | 92 passed (94)
   Start at  20:01:14
   Duration  3.33s (transform 371ms, setup 0ms, collect 1.99s, tests 3.53s, environment 7.28s, prepare 988ms)
```

### RUN-1367 — MUT-001 restored
- Время: 2026-10-28T19:01:17.771Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1367.log` (sha256 e1fa320593f47004)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 366ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 735ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  350ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 821ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 854ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  367ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1213ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  321ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:01:18
   Duration  3.36s (transform 315ms, setup 0ms, collect 1.90s, tests 4.00s, environment 6.99s, prepare 884ms)
```

### MUT-001 — итог: (a) StepStream: estimateStepHeight -> 160
- HEAD: `1f1605f`
- blob: `8664cae17f3004a6387ec88d8447d860df43fd40`
- Файл: `src/components/stream/StepStream.tsx` (sha256: 66b2682cfbda6ad5656f144fe42c758b5e7429318b14f45030cd71d92a9e7fa1 · sha256 до/после: 66b2682cfbda / 66b2682cfbda)
- Мутация: `estimateStepHeight(steps[index])` → `160`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1365 (exit 0) · mutant RUN-1366 (exit 1) · restored RUN-1367 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 94 failed)**

### MUT-002 — (b) StepStream: paddingBottom -> marginBottom (начат)
### RUN-1368 — MUT-002 baseline
- Время: 2026-10-28T19:01:34.235Z · длительность 4.3s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1368.log` (sha256 84acfb6b57fc64c4)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 346ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 622ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 751ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 756ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  320ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1110ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:01:35
   Duration  3.23s (transform 286ms, setup 0ms, collect 1.96s, tests 3.59s, environment 6.82s, prepare 1.03s)
```

### RUN-1369 — MUT-002 mutant
- Время: 2026-10-28T19:01:38.630Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1369.log` (sha256 a39a21711262a9d8)

```text
   × StepStream: зазор и оценка высоты > Y4: у каждого элемента ленты нижний отступ 8px (зазор входит в измеряемую высоту, а не в margin) 91ms
AssertionError: expected '' to be '8px' // Object.is equality
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
--- tail ---
   ✓ StepStream: зазор и оценка высоты > Y5: высота общей области = измеренные (по 100) + оценки остальных шагов, а не фиксированные 160 на шаг 171ms
   ✓ StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна 86ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 721ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 751ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  309ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1134ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepStream: зазор и оценка высоты > Y4: у каждого элемента ленты нижний отступ 8px (зазор входит в измеряемую высоту, а не в margin)
AssertionError: expected '' to be '8px' // Object.is equality
- Expected
+ Received
- 8px
 ❯ src/components/stream/StepCard.style.test.tsx:53:38
     51|     expect(items.length).toBeGreaterThan(0);
     52|     items.forEach((li) => {
     53|       expect(li.style.paddingBottom).toBe('8px');
       |                                      ^
     54|       expect(li.style.boxSizing).toBe('border-box');
     55|       expect(li.style.marginBottom).toBe('');
 ❯ src/components/stream/StepCard.style.test.tsx:52:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
   Start at  20:01:39
   Duration  3.32s (transform 268ms, setup 0ms, collect 1.90s, tests 3.58s, environment 6.87s, prepare 1.01s)
```

### RUN-1370 — MUT-002 restored
- Время: 2026-10-28T19:01:43.114Z · длительность 4.3s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1370.log` (sha256 9af9ca0b285a70d7)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 379ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 761ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  353ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 780ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 857ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  361ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1163ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:01:43
   Duration  3.31s (transform 323ms, setup 0ms, collect 2.18s, tests 3.95s, environment 6.92s, prepare 870ms)
```

### MUT-002 — итог: (b) StepStream: paddingBottom -> marginBottom
- HEAD: `1f1605f`
- blob: `8664cae17f3004a6387ec88d8447d860df43fd40`
- Файл: `src/components/stream/StepStream.tsx` (sha256: 66b2682cfbda6ad5656f144fe42c758b5e7429318b14f45030cd71d92a9e7fa1 · sha256 до/после: 66b2682cfbda / 66b2682cfbda)
- Мутация: `paddingBottom: 8` → `marginBottom: 8`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1368 (exit 0) · mutant RUN-1369 (exit 1) · restored RUN-1370 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 94 failed)**

### MUT-003 — (v) StepCard: whiteSpace pre-wrap -> pre (начат)
### RUN-1371 — MUT-003 baseline
- Время: 2026-10-28T19:01:59.573Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1371.log` (sha256 59be07d7950e36cf)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 348ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 645ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 722ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 803ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  334ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1154ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:02:00
   Duration  3.29s (transform 236ms, setup 0ms, collect 1.83s, tests 3.68s, environment 7.05s, prepare 1.00s)
```

### RUN-1372 — MUT-003 mutant
- Время: 2026-10-28T19:02:04.094Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1372.log` (sha256 2b4e73a4130d66cb)

```text
   × StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат) 246ms
AssertionError: expected 'pre' to be 'pre-wrap' // Object.is equality
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
--- tail ---
   ✓ StepStream: зазор и оценка высоты > Y5: высота общей области = измеренные (по 100) + оценки остальных шагов, а не фиксированные 160 на шаг 166ms
   ✓ StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна 115ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 774ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 799ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  347ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1142ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  332ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)
AssertionError: expected 'pre' to be 'pre-wrap' // Object.is equality
Expected: "pre-wrap"
Received: "pre"
 ❯ src/components/stream/StepCard.style.test.tsx:22:38
     20|       expect(pres.length).toBeGreaterThan(0);
     21|       pres.forEach((pre) => {
     22|         expect(pre.style.whiteSpace).toBe('pre-wrap');
       |                                      ^
     23|         expect(pre.style.overflowWrap).toBe('anywhere');
     24|         expect(pre.style.maxHeight).toBe('240px');
 ❯ src/components/stream/StepCard.style.test.tsx:21:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
   Start at  20:02:05
   Duration  3.34s (transform 333ms, setup 0ms, collect 2.24s, tests 3.72s, environment 6.80s, prepare 1.02s)
```

### RUN-1373 — MUT-003 restored
- Время: 2026-10-28T19:02:08.635Z · длительность 4.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1373.log` (sha256 553298bd3e9a86a3)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 413ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 856ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  419ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 929ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 985ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  401ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1374ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  345ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:02:09
   Duration  3.62s (transform 364ms, setup 0ms, collect 2.22s, tests 4.56s, environment 7.33s, prepare 877ms)
```

### MUT-003 — итог: (v) StepCard: whiteSpace pre-wrap -> pre
- HEAD: `1f1605f`
- blob: `0d46c672440763c675c97bd6d296c3cf49aa6c49`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 4aea5290466ed6a238220e7e40273f724b2be6e76b5109da05bb538ed65df1eb · sha256 до/после: 4aea5290466e / 4aea5290466e)
- Мутация: `whiteSpace: 'pre-wrap'` → `whiteSpace: 'pre'`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1371 (exit 0) · mutant RUN-1372 (exit 1) · restored RUN-1373 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 94 failed)**

### MUT-004 — (g) StepCard: remove overflowWrap (начат)
### RUN-1374 — MUT-004 baseline
- Время: 2026-10-28T19:02:24.016Z · длительность 4.9s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1374.log` (sha256 df20f5e9f3826f08)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 403ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 753ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  365ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 875ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 921ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  403ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1335ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  361ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:02:25
   Duration  3.71s (transform 291ms, setup 0ms, collect 1.98s, tests 4.30s, environment 7.81s, prepare 1.09s)
```

### RUN-1375 — MUT-004 mutant
- Время: 2026-10-28T19:02:29.021Z · длительность 4.9s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1375.log` (sha256 703e406720f05709)

```text
   × StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат) 212ms
AssertionError: expected '' to be 'anywhere' // Object.is equality
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
--- tail ---
   ✓ StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна 84ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 740ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 835ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  366ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1271ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  311ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)
AssertionError: expected '' to be 'anywhere' // Object.is equality
- Expected
+ Received
- anywhere
 ❯ src/components/stream/StepCard.style.test.tsx:23:40
     21|       pres.forEach((pre) => {
     22|         expect(pre.style.whiteSpace).toBe('pre-wrap');
     23|         expect(pre.style.overflowWrap).toBe('anywhere');
       |                                        ^
     24|         expect(pre.style.maxHeight).toBe('240px');
     25|         expect(pre.style.overflow).toBe('auto');
 ❯ src/components/stream/StepCard.style.test.tsx:21:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
   Start at  20:02:30
   Duration  3.78s (transform 405ms, setup 0ms, collect 2.35s, tests 3.76s, environment 7.97s, prepare 1.17s)
```

### RUN-1376 — MUT-004 restored
- Время: 2026-10-28T19:02:34.061Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1376.log` (sha256 e2f88ed482cfbca3)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 342ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 703ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  320ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 791ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 882ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  361ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1208ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:02:35
   Duration  3.39s (transform 303ms, setup 0ms, collect 2.04s, tests 3.93s, environment 6.94s, prepare 1.01s)
```

### MUT-004 — итог: (g) StepCard: remove overflowWrap
- HEAD: `1f1605f`
- blob: `0d46c672440763c675c97bd6d296c3cf49aa6c49`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 4aea5290466ed6a238220e7e40273f724b2be6e76b5109da05bb538ed65df1eb · sha256 до/после: 4aea5290466e / 4aea5290466e)
- Мутация: `overflowWrap: 'anywhere',` → ``
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1374 (exit 0) · mutant RUN-1375 (exit 1) · restored RUN-1376 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 94 failed)**

### MUT-005 — (d) StepCard: remove maxHeight (начат)
### RUN-1377 — MUT-005 baseline
- Время: 2026-10-28T19:03:01.397Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1377.log` (sha256 782699424e77e9df)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 340ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 653ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  309ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 722ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 818ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  335ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1160ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  326ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:03:02
   Duration  3.38s (transform 333ms, setup 0ms, collect 2.01s, tests 3.70s, environment 6.95s, prepare 1.03s)
```

### RUN-1378 — MUT-005 mutant
- Время: 2026-10-28T19:03:05.994Z · длительность 4.6s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1378.log` (sha256 800ad4f1f07c8a88)

```text
   × StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат) 216ms
   × StepCard: стили > Y3: промпт и ответ (user_prompt/final_response) тоже в ограниченных pre 24ms
AssertionError: expected '' to be '240px' // Object.is equality
AssertionError: expected '' to be '240px' // Object.is equality
 Test Files  1 failed | 5 passed (6)
      Tests  2 failed | 92 passed (94)
--- tail ---
     23|         expect(pre.style.overflowWrap).toBe('anywhere');
     24|         expect(pre.style.maxHeight).toBe('240px');
       |                                     ^
     25|         expect(pre.style.overflow).toBe('auto');
     26|       });
 ❯ src/components/stream/StepCard.style.test.tsx:21:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepCard: стили > Y3: промпт и ответ (user_prompt/final_response) тоже в ограниченных pre
AssertionError: expected '' to be '240px' // Object.is equality
- Expected
+ Received
- 240px
 ❯ src/components/stream/StepCard.style.test.tsx:43:51
     41|     const pres = Array.from(screen.getByRole('article').querySelectorA…
     42|     expect(pres).toHaveLength(2);
     43|     pres.forEach((p) => expect(p.style.maxHeight).toBe('240px'));
       |                                                   ^
     44|   });
     45| });
 ❯ src/components/stream/StepCard.style.test.tsx:43:10
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  2 failed | 92 passed (94)
   Start at  20:03:06
   Duration  3.43s (transform 303ms, setup 0ms, collect 1.96s, tests 3.68s, environment 7.46s, prepare 946ms)
```

### RUN-1379 — MUT-005 restored
- Время: 2026-10-28T19:03:10.645Z · длительность 4.4s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1379.log` (sha256 2a6926aef90dbdef)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 382ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 746ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  320ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 755ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 831ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  350ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1231ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:03:11
   Duration  3.32s (transform 273ms, setup 0ms, collect 2.03s, tests 3.95s, environment 6.88s, prepare 895ms)
```

### MUT-005 — итог: (d) StepCard: remove maxHeight
- HEAD: `1f1605f`
- blob: `0d46c672440763c675c97bd6d296c3cf49aa6c49`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 4aea5290466ed6a238220e7e40273f724b2be6e76b5109da05bb538ed65df1eb · sha256 до/после: 4aea5290466e / 4aea5290466e)
- Мутация: `maxHeight: PRE_MAX_HEIGHT,` → ``
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1377 (exit 0) · mutant RUN-1378 (exit 1) · restored RUN-1379 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 94 failed)**

### MUT-006 — (e) StepCard: remove border (начат)
### RUN-1380 — MUT-006 baseline
- Время: 2026-10-28T19:03:29.425Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1380.log` (sha256 16af2a82a4e11234)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 369ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 675ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  344ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 735ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 809ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  340ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1146ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  330ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:03:30
   Duration  3.40s (transform 333ms, setup 0ms, collect 2.17s, tests 3.74s, environment 7.06s, prepare 1.03s)
```

### RUN-1381 — MUT-006 mutant
- Время: 2026-10-28T19:03:33.991Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1381.log` (sha256 8f2e1b772a02d9f9)

```text
   × StepCard: стили > Y2: у карточки есть рамка 1px solid и внутренний отступ 8px, размер считается с учётом рамки 17ms
AssertionError: expected '' to contain '1px solid'
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
--- tail ---
   ✓ StepStream: зазор и оценка высоты > Y4: у каждого элемента ленты нижний отступ 8px (зазор входит в измеряемую высоту, а не в margin) 83ms
   ✓ StepStream: зазор и оценка высоты > Y5: высота общей области = измеренные (по 100) + оценки остальных шагов, а не фиксированные 160 на шаг 138ms
   ✓ StepStream: зазор и оценка высоты > Y6: оценка берётся по конкретному шагу: лента из длинных шагов выше ленты из коротких при тех же размерах окна 68ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 670ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 726ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  316ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1055ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepCard: стили > Y2: у карточки есть рамка 1px solid и внутренний отступ 8px, размер считается с учётом рамки
AssertionError: expected '' to contain '1px solid'
- Expected
+ Received
- 1px solid
 ❯ src/components/stream/StepCard.style.test.tsx:34:28
     32|     render(<StepCard step={realStep(0)} />);
     33|     const a = screen.getByRole('article', { name: 'Шаг 0' });
     34|     expect(a.style.border).toContain('1px solid');
       |                            ^
     35|     expect(a.style.padding).toBe('8px');
     36|     expect(a.style.boxSizing).toBe('border-box');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 5 passed (6)
      Tests  1 failed | 93 passed (94)
   Start at  20:03:34
   Duration  3.39s (transform 414ms, setup 0ms, collect 2.33s, tests 3.39s, environment 7.37s, prepare 920ms)
```

### RUN-1382 — MUT-006 restored
- Время: 2026-10-28T19:03:38.572Z · длительность 4.5s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1382.log` (sha256 da870e71000ef06d)

```text
 Test Files  6 passed (6)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 370ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 730ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  326ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 774ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 888ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  352ms
   ✓ SessionPane: лента шагов > P2: показаны шаги именно этой сессии (реальные шаги 7363ff4a)  302ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1212ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  356ms
 Test Files  6 passed (6)
      Tests  94 passed (94)
   Start at  20:03:39
   Duration  3.44s (transform 336ms, setup 0ms, collect 2.21s, tests 3.98s, environment 7.08s, prepare 954ms)
```

### MUT-006 — итог: (e) StepCard: remove border
- HEAD: `1f1605f`
- blob: `0d46c672440763c675c97bd6d296c3cf49aa6c49`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 4aea5290466ed6a238220e7e40273f724b2be6e76b5109da05bb538ed65df1eb · sha256 до/после: 4aea5290466e / 4aea5290466e)
- Мутация: `border: '1px solid #bbb', ` → ``
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1380 (exit 0) · mutant RUN-1381 (exit 1) · restored RUN-1382 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 94 failed)**

### MUT-007 — (zh) estimateStepHeight: CALL_BASE 80 -> 60 (начат)
### RUN-1383 — MUT-007 baseline
- Время: 2026-10-28T19:03:56.236Z · длительность 1.6s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1383.log` (sha256 35fb422da401ef08)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 6ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:03:57
   Duration  571ms (transform 50ms, setup 0ms, collect 193ms, tests 6ms, environment 0ms, prepare 126ms)
```

### RUN-1384 — MUT-007 mutant
- Время: 2026-10-28T19:03:57.950Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1384.log` (sha256 90613c6b990f643a)

```text
   × estimateStepHeight: формула > E7: вызов без аргументов: 64 + 80 + 24 = 168 6ms
   × estimateStepHeight: формула > E8: вызов с двумя аргументами (строка в 1 строку и объект): 64 + 80 + (32+34) + (32+block(JSON)) 1ms
   × estimateStepHeight: формула > E9: булево/число/null аргумент считаются через JSON (одна строка → 34) 1ms
   × estimateStepHeight: формула > E10: два вызова складываются 1ms
AssertionError: expected 148 to be 168 // Object.is equality
AssertionError: expected 292 to be 312 // Object.is equality
AssertionError: expected 322 to be 342 // Object.is equality
AssertionError: expected 232 to be 272 // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 16 passed (20)
--- tail ---
     61|   it('E9: булево/число/null аргумент считаются через JSON (одна строка…
     62|     const h = estimateStepHeight(step({ tool_calls: [{ call_id: 'c', t…
     63|     expect(h).toBe(64 + 80 + 3 * (32 + 34));
       |               ^
     64|   });
     65| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E10: два вызова складываются
AssertionError: expected 232 to be 272 // Object.is equality
- Expected
+ Received
- 272
+ 232
 ❯ src/components/stream/estimateStepHeight.test.ts:68:89
     66|   it('E10: два вызова складываются', () => {
     67|     const call = { call_id: 'c', tool_name: 't', arguments: {} };
     68|     expect(estimateStepHeight(step({ tool_calls: [call, { ...call, cal…
       |                                                                                         ^
     69|   });
     70| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 16 passed (20)
   Start at  20:03:58
   Duration  615ms (transform 53ms, setup 0ms, collect 200ms, tests 13ms, environment 0ms, prepare 136ms)
```

### RUN-1385 — MUT-007 restored
- Время: 2026-10-28T19:03:59.778Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1385.log` (sha256 2532e8bcdc416331)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 6ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:04:00
   Duration  592ms (transform 57ms, setup 0ms, collect 207ms, tests 6ms, environment 0ms, prepare 126ms)
```

### MUT-007 — итог: (zh) estimateStepHeight: CALL_BASE 80 -> 60
- HEAD: `1f1605f`
- blob: `f19cc0e979ee0dfbcd6b6ccd1517280b721eebb7`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: 4390bf19c2aee13dfefd008462c41dd969ec74cec11f0d9ccaae9474345c49f4 · sha256 до/после: 4390bf19c2ae / 4390bf19c2ae)
- Мутация: `CALL_BASE = 80` → `CALL_BASE = 60`
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Прогоны: baseline RUN-1383 (exit 0) · mutant RUN-1384 (exit 1) · restored RUN-1385 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 20 failed)**

### MUT-008 — (z) estimateStepHeight: > -> >= (начат)
### RUN-1386 — MUT-008 baseline
- Время: 2026-10-28T19:06:07.132Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1386.log` (sha256 855bc705e78c10ae)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 5ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:08
   Duration  593ms (transform 54ms, setup 0ms, collect 191ms, tests 5ms, environment 0ms, prepare 158ms)
```

### RUN-1387 — MUT-008 mutant
- Время: 2026-10-28T19:06:08.944Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1387.log` (sha256 f0dc122f73c6fea1)

```text
   × estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой 7ms
AssertionError: expected 242 to be 218 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   × estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой 7ms
     → expected 242 to be 218 // Object.is equality
   ✓ estimateStepHeight: свойства > E14: всегда конечное положительное целое 1ms
   ✓ estimateStepHeight: свойства > E15: реальный шаг 12 (две write_to_file с длинным кодом) больше пустого шага и больше реального шага 0 0ms
   ✓ estimateStepHeight: свойства > E16: реальный шаг 0 (UserPrompt без текста) = 64 0ms
   ✓ estimateStepHeight: свойства > E17: функция не меняет шаг 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой
AssertionError: expected 242 to be 218 // Object.is equality
- Expected
+ Received
- 218
+ 242
 ❯ src/components/stream/estimateStepHeight.test.ts:89:90
     87| 
     88|   it('E13b: ровно 300 символов — без пометки; 301 — с пометкой', () =>…
     89|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
       |                                                                                          ^
     90|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
     91|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  20:06:09
   Duration  614ms (transform 51ms, setup 0ms, collect 191ms, tests 12ms, environment 0ms, prepare 134ms)
```

### RUN-1388 — MUT-008 restored
- Время: 2026-10-28T19:06:10.823Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1388.log` (sha256 cef5c93e5cd05c77)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 6ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:11
   Duration  615ms (transform 50ms, setup 0ms, collect 196ms, tests 6ms, environment 0ms, prepare 116ms)
```

### MUT-008 — итог: (z) estimateStepHeight: > -> >=
- HEAD: `1f1605f`
- blob: `f19cc0e979ee0dfbcd6b6ccd1517280b721eebb7`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: 4390bf19c2aee13dfefd008462c41dd969ec74cec11f0d9ccaae9474345c49f4 · sha256 до/после: 4390bf19c2ae / 4390bf19c2ae)
- Мутация: `r.text.length > RESULT_PREVIEW_LIMIT` → `r.text.length >= RESULT_PREVIEW_LIMIT`
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Прогоны: baseline RUN-1386 (exit 0) · mutant RUN-1387 (exit 1) · restored RUN-1388 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-009 — (i) estimateStepHeight: remove file_range note (начат)
### RUN-1389 — MUT-009 baseline
- Время: 2026-10-28T19:06:31.876Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1389.log` (sha256 18b25a05c7ac7a46)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 6ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:32
   Duration  586ms (transform 53ms, setup 0ms, collect 197ms, tests 6ms, environment 0ms, prepare 131ms)
```

### RUN-1390 — MUT-009 mutant
- Время: 2026-10-28T19:06:33.662Z · длительность 1.8s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1390.log` (sha256 80081270be8a37ec)

```text
   × estimateStepHeight: формула > E12: результат: код выхода +24, диапазон строк +24 (независимо) 10ms
AssertionError: expected 218 to be 242 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ estimateStepHeight: формула > E13: длинный результат оценивается по первым 300 символам и +24 за пометку 0ms
   ✓ estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой 0ms
   ✓ estimateStepHeight: свойства > E14: всегда конечное положительное целое 1ms
   ✓ estimateStepHeight: свойства > E15: реальный шаг 12 (две write_to_file с длинным кодом) больше пустого шага и больше реального шага 0 0ms
   ✓ estimateStepHeight: свойства > E16: реальный шаг 0 (UserPrompt без текста) = 64 0ms
   ✓ estimateStepHeight: свойства > E17: функция не меняет шаг 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E12: результат: код выхода +24, диапазон строк +24 (независимо)
AssertionError: expected 218 to be 242 // Object.is equality
- Expected
+ Received
- 242
+ 218
 ❯ src/components/stream/estimateStepHeight.test.ts:77:139
     75|   it('E12: результат: код выхода +24, диапазон строк +24 (независимо)'…
     76|     expect(estimateStepHeight(step({ tool_result: result({ text: 'ok',…
     77|     expect(estimateStepHeight(step({ tool_result: result({ text: 'ok',…
       |                                                                                                                                           ^
     78|     expect(estimateStepHeight(step({ tool_result: result({ text: 'ok',…
     79|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  20:06:34
   Duration  686ms (transform 66ms, setup 0ms, collect 258ms, tests 17ms, environment 0ms, prepare 138ms)
```

### RUN-1391 — MUT-009 restored
- Время: 2026-10-28T19:06:35.629Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1391.log` (sha256 b96c4249955f83ac)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 5ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:36
   Duration  574ms (transform 51ms, setup 0ms, collect 197ms, tests 5ms, environment 0ms, prepare 126ms)
```

### MUT-009 — итог: (i) estimateStepHeight: remove file_range note
- HEAD: `1f1605f`
- blob: `f19cc0e979ee0dfbcd6b6ccd1517280b721eebb7`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: 4390bf19c2aee13dfefd008462c41dd969ec74cec11f0d9ccaae9474345c49f4 · sha256 до/после: 4390bf19c2ae / 4390bf19c2ae)
- Мутация: `    if (r.file_range !== null) {
      h += NOTE_ROW;
    }
` → ``
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Прогоны: baseline RUN-1389 (exit 0) · mutant RUN-1390 (exit 1) · restored RUN-1391 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-010 — (k) stepFormat: RESULT_PREVIEW_LIMIT 300 -> 200 (начат)
### RUN-1392 — MUT-010 baseline
- Время: 2026-10-28T19:06:50.294Z · длительность 1.6s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1392.log` (sha256 bf7051b9895786b2)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 5ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:51
   Duration  561ms (transform 50ms, setup 0ms, collect 200ms, tests 5ms, environment 0ms, prepare 123ms)
```

### RUN-1393 — MUT-010 mutant
- Время: 2026-10-28T19:06:52.038Z · длительность 1.7s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1393.log` (sha256 b03aac6a36520365)

```text
   × estimateStepHeight: формула > E13: длинный результат оценивается по первым 300 символам и +24 за пометку 7ms
   × estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой 1ms
AssertionError: expected 278 to be 296 // Object.is equality
AssertionError: expected 242 to be 218 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
--- tail ---
     83|     const shown = text.slice(0, 300);
     84|     expect(shown.split('\n').length).toBe(4); // 3 перевода строки в п…
     85|     expect(estimateStepHeight(step({ tool_result: result({ text }) }))…
       |                                                                         ^
     86|   });
     87| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой
AssertionError: expected 242 to be 218 // Object.is equality
- Expected
+ Received
- 218
+ 242
 ❯ src/components/stream/estimateStepHeight.test.ts:89:90
     87| 
     88|   it('E13b: ровно 300 символов — без пометки; 301 — с пометкой', () =>…
     89|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
       |                                                                                          ^
     90|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
     91|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Start at  20:06:52
   Duration  604ms (transform 57ms, setup 0ms, collect 198ms, tests 13ms, environment 0ms, prepare 134ms)
```

### RUN-1394 — MUT-010 restored
- Время: 2026-10-28T19:06:53.832Z · длительность 1.6s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1394.log` (sha256 b61dc0fb45ec4c42)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/estimateStepHeight.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 5ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  20:06:54
   Duration  551ms (transform 48ms, setup 0ms, collect 185ms, tests 5ms, environment 0ms, prepare 118ms)
```

### MUT-010 — итог: (k) stepFormat: RESULT_PREVIEW_LIMIT 300 -> 200
- HEAD: `1f1605f`
- blob: `bfc4ff46247c13c9870e540f75e923613b2c0968`
- Файл: `src/components/stream/stepFormat.ts` (sha256: 6deb19e26091a9870cd9ba1a47b6c41ad1f40879fc4a41c1f4a5d7d8322161f8 · sha256 до/после: 6deb19e26091 / 6deb19e26091)
- Мутация: `RESULT_PREVIEW_LIMIT = 300` → `RESULT_PREVIEW_LIMIT = 200`
- Команда: `npm test -- --run src/components/stream/estimateStepHeight.test.ts`
- Прогоны: baseline RUN-1392 (exit 0) · mutant RUN-1393 (exit 1) · restored RUN-1394 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 20 failed)**

### RUN-1395 — capture UNIT_RESULTS.md
- Время: 2026-10-28T19:07:17.723Z · длительность 8.2s
- HEAD: `1f1605f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1395.log` (sha256 0ec84d498ca60de2)

```text
 Test Files  25 passed (25)
      Tests  343 passed (343)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1810ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  424ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 11ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/stream/estimateStepHeight.test.ts (20 tests) 10ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 394ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 349ms
 ✓ src/components/stream/StepCard.style.test.tsx (6 tests) 619ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  351ms
 Test Files  25 passed (25)
      Tests  343 passed (343)
   Start at  20:07:18
   Duration  7.15s (transform 1.55s, setup 0ms, collect 7.12s, tests 9.89s, environment 17.67s, prepare 4.45s)
```

### RUN-1396 — TASK-verify
- Время: 2026-10-28T19:09:20.672Z · длительность 0.7s
- HEAD: `ab93916` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 6144cb7 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1396.log` (sha256 e026fa7a7decc673)

```text
Задача 6144cb7..ab93916 · последний коммит с кодом 1f1605f · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1364 на 1f1605f: 343 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1395 на 1f1605f: 343 passed, 0 failed
✔ Мутации [src/components/stream/StepCard.tsx]: MUT-003, MUT-004, MUT-005, MUT-006 KILLED на 1f1605f
✔ Мутации [src/components/stream/StepStream.tsx]: MUT-001, MUT-002 KILLED на 1f1605f
✔ Мутации [src/components/stream/estimateStepHeight.ts]: MUT-007, MUT-008, MUT-009 KILLED на 1f1605f
✔ Мутации [src/components/stream/stepFormat.ts]: MUT-010 KILLED на 1f1605f
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 38
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1397 — test-all
- Время: 2026-10-28T20:23:17.118Z · длительность 7.6s
- HEAD: `558328b` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1397.log` (sha256 abd777fb25fb1da8)

```text
 Test Files  26 passed (26)
      Tests  350 passed (350)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1739ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  409ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 350ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 364ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 677ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  322ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  26 passed (26)
      Tests  350 passed (350)
   Start at  21:23:17
   Duration  6.51s (transform 1.52s, setup 0ms, collect 6.73s, tests 9.52s, environment 15.86s, prepare 4.14s)
```

### RUN-1398 — typecheck
- Время: 2026-10-28T20:23:28.699Z · длительность 2.5s
- HEAD: `558328b` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 2
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1398.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1399 — cargo-test
- Время: 2026-10-28T20:23:34.859Z · длительность 2.6s
- HEAD: `558328b` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1399.log` (sha256 c9f35df3e163ca32)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-60ae87b8c8a3c59e.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1400 — build
- Время: 2026-10-28T20:23:41.458Z · длительность 3.5s
- HEAD: `558328b` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 2
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1400.log` (sha256 d82014fed8c1b41e)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 54 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-B7u7GsQe.css    0.56 kB │ gzip:  0.27 kB
dist/assets/index-CbDpmP69.js   274.09 kB │ gzip: 85.04 kB
✓ built in 944ms
```

### RUN-1401 — test-subset
- Время: 2026-10-28T20:24:43.624Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1401.log` (sha256 cc326048e7b43703)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 334ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 642ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 700ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 757ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  323ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1116ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  314ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:24:44
   Duration  3.34s (transform 374ms, setup 0ms, collect 2.01s, tests 3.56s, environment 7.13s, prepare 1.24s)
```

### MUT-011 — StepCard.css: padding-bottom 4px -> 6px (начат)
### RUN-1402 — MUT-011 baseline
- Время: 2026-10-28T20:25:11.720Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1402.log` (sha256 57bad0a75dd74725)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 368ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 659ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  339ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 716ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 757ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  340ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1097ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  314ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:25:12
   Duration  3.34s (transform 454ms, setup 0ms, collect 2.26s, tests 3.61s, environment 7.15s, prepare 1.14s)
```

### RUN-1403 — MUT-011 mutant
- Время: 2026-10-28T20:25:16.227Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1403.log` (sha256 d35eda74cf0db6e4)

```text
   × StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов) 10ms
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 348ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 639ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 697ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 779ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  349ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1097ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  302ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.css.test.ts > StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов)
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
Expected: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
Received: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 6px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
 ❯ src/components/stream/StepCard.css.test.ts:22:17
     20| describe('StepCard.css', () => {
     21|   it('K1: содержимое файла совпадает с эталонной раскладкой (с точност…
     22|     expect(css).toBe(EXPECTED);
       |                 ^
     23|   });
     24| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:25:17
   Duration  3.26s (transform 347ms, setup 0ms, collect 2.06s, tests 3.58s, environment 6.92s, prepare 1.23s)
```

### RUN-1404 — MUT-011 restored
- Время: 2026-10-28T20:25:20.704Z · длительность 4.5s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1404.log` (sha256 06f2552af1a97fc1)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 343ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 680ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  357ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 733ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 818ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  366ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1164ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  367ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:25:21
   Duration  3.40s (transform 423ms, setup 0ms, collect 2.05s, tests 3.75s, environment 7.04s, prepare 1.17s)
```

### MUT-011 — итог: StepCard.css: padding-bottom 4px -> 6px
- HEAD: `ab3a1c7`
- blob: `655ca5dec37ea339e99a4017803ca0f6c070a878`
- Файл: `src/components/stream/StepCard.css` (sha256: 510e21bb4ce9044d5a3b308b78ad365f1b2deec4a2901cc120efe93be1c3071f · sha256 до/после: 510e21bb4ce9 / 510e21bb4ce9)
- Мутация: `padding-bottom: 4px` → `padding-bottom: 6px`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1402 (exit 0) · mutant RUN-1403 (exit 1) · restored RUN-1404 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### MUT-012 — StepCard.css: padding-top 6px -> 8px (начат)
### RUN-1405 — MUT-012 baseline
- Время: 2026-10-28T20:25:40.069Z · длительность 4.5s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1405.log` (sha256 fe302673077a73d8)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 400ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 687ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  323ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 739ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 940ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  395ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1263ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  335ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:25:40
   Duration  3.44s (transform 351ms, setup 0ms, collect 2.09s, tests 4.04s, environment 7.00s, prepare 1.08s)
```

### RUN-1406 — MUT-012 mutant
- Время: 2026-10-28T20:25:44.670Z · длительность 4.5s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1406.log` (sha256 cd5428260ed9415b)

```text
   × StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов) 11ms
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 13ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 303ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 647ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 697ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 787ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  331ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1119ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  346ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.css.test.ts > StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов)
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
Expected: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
Received: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 8px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
 ❯ src/components/stream/StepCard.css.test.ts:22:17
     20| describe('StepCard.css', () => {
     21|   it('K1: содержимое файла совпадает с эталонной раскладкой (с точност…
     22|     expect(css).toBe(EXPECTED);
       |                 ^
     23|   });
     24| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:25:45
   Duration  3.38s (transform 400ms, setup 0ms, collect 2.12s, tests 3.58s, environment 6.96s, prepare 1.24s)
```

### RUN-1407 — MUT-012 restored
- Время: 2026-10-28T20:25:49.222Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1407.log` (sha256 17582680a8b366e4)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 315ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 750ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 684ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  335ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 758ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  321ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1168ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  315ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:25:50
   Duration  3.33s (transform 402ms, setup 0ms, collect 2.02s, tests 3.69s, environment 7.16s, prepare 1.30s)
```

### MUT-012 — итог: StepCard.css: padding-top 6px -> 8px
- HEAD: `ab3a1c7`
- blob: `655ca5dec37ea339e99a4017803ca0f6c070a878`
- Файл: `src/components/stream/StepCard.css` (sha256: 510e21bb4ce9044d5a3b308b78ad365f1b2deec4a2901cc120efe93be1c3071f · sha256 до/после: 510e21bb4ce9 / 510e21bb4ce9)
- Мутация: `padding-top: 6px` → `padding-top: 8px`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1405 (exit 0) · mutant RUN-1406 (exit 1) · restored RUN-1407 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### MUT-013 — StepCard.css: padding-left 12px -> 0 (начат)
### RUN-1408 — MUT-013 baseline
- Время: 2026-10-28T20:26:04.389Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1408.log` (sha256 a220976a2080ebb3)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 349ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 679ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 641ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  301ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 789ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  320ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1107ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:26:05
   Duration  3.29s (transform 371ms, setup 0ms, collect 1.99s, tests 3.58s, environment 7.06s, prepare 1.17s)
```

### RUN-1409 — MUT-013 mutant
- Время: 2026-10-28T20:26:08.840Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1409.log` (sha256 948c98365fab6028)

```text
   × StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов) 11ms
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 11ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 355ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 692ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  336ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 798ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  332ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 712ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1142ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.css.test.ts > StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов)
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
Expected: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
Received: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 0; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
 ❯ src/components/stream/StepCard.css.test.ts:22:17
     20| describe('StepCard.css', () => {
     21|   it('K1: содержимое файла совпадает с эталонной раскладкой (с точност…
     22|     expect(css).toBe(EXPECTED);
       |                 ^
     23|   });
     24| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:26:09
   Duration  3.31s (transform 329ms, setup 0ms, collect 1.96s, tests 3.72s, environment 7.20s, prepare 1.15s)
```

### RUN-1410 — MUT-013 restored
- Время: 2026-10-28T20:26:13.342Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1410.log` (sha256 1e5b894a6d084f6a)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 338ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 702ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  342ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 715ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 779ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  329ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1139ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:26:14
   Duration  3.34s (transform 341ms, setup 0ms, collect 1.97s, tests 3.69s, environment 7.14s, prepare 1.22s)
```

### MUT-013 — итог: StepCard.css: padding-left 12px -> 0
- HEAD: `ab3a1c7`
- blob: `655ca5dec37ea339e99a4017803ca0f6c070a878`
- Файл: `src/components/stream/StepCard.css` (sha256: 510e21bb4ce9044d5a3b308b78ad365f1b2deec4a2901cc120efe93be1c3071f · sha256 до/после: 510e21bb4ce9 / 510e21bb4ce9)
- Мутация: `padding-left: 12px` → `padding-left: 0`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1408 (exit 0) · mutant RUN-1409 (exit 1) · restored RUN-1410 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### MUT-014 — StepCard.css: pre line-height 16px -> 18px (начат)
### RUN-1411 — MUT-014 baseline
- Время: 2026-10-28T20:26:31.092Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1411.log` (sha256 e8a1e3e72d5522e5)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 339ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 688ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 644ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  316ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 774ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  350ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1102ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:26:31
   Duration  3.23s (transform 345ms, setup 0ms, collect 2.05s, tests 3.56s, environment 6.97s, prepare 1.17s)
```

### RUN-1412 — MUT-014 mutant
- Время: 2026-10-28T20:26:35.441Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1412.log` (sha256 d7ffe8e17c654f53)

```text
   × StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов) 10ms
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 327ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 665ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 613ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 762ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  325ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1105ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  318ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/StepCard.css.test.ts > StepCard.css > K1: содержимое файла совпадает с эталонной раскладкой (с точностью до пробелов)
AssertionError: expected '.step-card { font-size: 13px; line-he…' to be '.step-card { font-size: 13px; line-he…' // Object.is equality
Expected: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 16px; padding: 4px 0; box-sizing: border-box; }"
Received: ".step-card { font-size: 13px; line-height: 18px; } .step-card header, .step-card section, .step-card p, .step-card h4, .step-card dl, .step-card dt, .step-card dd, .step-card pre { margin: 0; } .step-card header { padding-bottom: 4px; } .step-card section { padding-top: 6px; } .step-card h4 { font-size: 13px; line-height: 18px; } .step-card dd { padding-left: 12px; } .step-card pre { font-size: 12px; line-height: 18px; padding: 4px 0; box-sizing: border-box; }"
 ❯ src/components/stream/StepCard.css.test.ts:22:17
     20| describe('StepCard.css', () => {
     21|   it('K1: содержимое файла совпадает с эталонной раскладкой (с точност…
     22|     expect(css).toBe(EXPECTED);
       |                 ^
     23|   });
     24| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:26:36
   Duration  3.36s (transform 479ms, setup 0ms, collect 2.17s, tests 3.49s, environment 7.28s, prepare 1.20s)
```

### RUN-1413 — MUT-014 restored
- Время: 2026-10-28T20:26:39.943Z · длительность 4.3s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1413.log` (sha256 b976720fc1fbdc9a)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 338ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 604ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 678ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 737ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  342ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1092ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:26:40
   Duration  3.29s (transform 509ms, setup 0ms, collect 2.19s, tests 3.46s, environment 7.28s, prepare 1.22s)
```

### MUT-014 — итог: StepCard.css: pre line-height 16px -> 18px
- HEAD: `ab3a1c7`
- blob: `655ca5dec37ea339e99a4017803ca0f6c070a878`
- Файл: `src/components/stream/StepCard.css` (sha256: 510e21bb4ce9044d5a3b308b78ad365f1b2deec4a2901cc120efe93be1c3071f · sha256 до/после: 510e21bb4ce9 / 510e21bb4ce9)
- Мутация: `line-height: 16px` → `line-height: 18px`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1411 (exit 0) · mutant RUN-1412 (exit 1) · restored RUN-1413 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### MUT-015 — StepCard.tsx: remove import StepCard.css (начат)
### RUN-1414 — MUT-015 baseline
- Время: 2026-10-28T20:26:56.611Z · длительность 4.5s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1414.log` (sha256 ab99ff5d2f15c384)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 386ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 710ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  337ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 796ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 846ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  351ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1223ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  324ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:26:57
   Duration  3.52s (transform 387ms, setup 0ms, collect 2.14s, tests 3.97s, environment 7.28s, prepare 1.21s)
```

### RUN-1415 — MUT-015 mutant
- Время: 2026-10-28T20:27:01.264Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1415.log` (sha256 d699974754d56cc6)

```text
   × StepCard.css > K2: StepCard.tsx подключает файл стилей и вешает класс step-card на корень карточки 7ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /import\s+['"]\.\/Ste…/StepCard\.css['"]
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
          </pre>
          {step.tool_result.text.length > RESULT_PREVIEW_LIMIT && (
            <p>
              Показано {RESULT_PREVIEW_LIMIT} из {step.tool_result.text.length}{' '}
              символов
            </p>
          )}
        </section>
      )}
    </article>
  );
}
"
 ❯ src/components/stream/StepCard.css.test.ts:27:17
     25|   it('K2: StepCard.tsx подключает файл стилей и вешает класс step-card…
     26|     const src = readFileSync(resolve(process.cwd(), 'src/components/st…
     27|     expect(src).toMatch(/import\s+['"]\.\/StepCard\.css['"]/);
       |                 ^
     28|     expect(src).toMatch(/className=["']step-card["']/);
     29|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:27:02
   Duration  3.36s (transform 373ms, setup 0ms, collect 2.16s, tests 3.82s, environment 6.94s, prepare 1.18s)
```

### RUN-1416 — MUT-015 restored
- Время: 2026-10-28T20:27:05.770Z · длительность 4.5s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1416.log` (sha256 27ae1f7d0e57617e)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 686ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  304ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 742ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 822ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  369ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1184ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  347ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:27:06
   Duration  3.50s (transform 522ms, setup 0ms, collect 2.22s, tests 3.78s, environment 7.31s, prepare 1.22s)
```

### MUT-015 — итог: StepCard.tsx: remove import StepCard.css
- HEAD: `ab3a1c7`
- blob: `76f15e45879ae964956dce5fdd1b0fac109541c3`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 3a40e5d35cff13a2ade3747a069e5dfce3793351bf3d6acf46d0f1edb1572cfb · sha256 до/после: 3a40e5d35cff / 3a40e5d35cff)
- Мутация: `import './StepCard.css';` → ``
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1414 (exit 0) · mutant RUN-1415 (exit 1) · restored RUN-1416 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### MUT-016 — StepCard.tsx: remove className step-card (начат)
### RUN-1417 — MUT-016 baseline
- Время: 2026-10-28T20:27:31.646Z · длительность 4.1s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1417.log` (sha256 f253c3819be5b665)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 300ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 637ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  318ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 686ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 721ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  313ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1066ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:27:32
   Duration  3.11s (transform 306ms, setup 0ms, collect 1.85s, tests 3.42s, environment 6.55s, prepare 1.16s)
```

### RUN-1418 — MUT-016 mutant
- Время: 2026-10-28T20:27:35.867Z · длительность 4.9s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1418.log` (sha256 d0c5b8716ec649ea)

```text
   × StepCard.css > K2: StepCard.tsx подключает файл стилей и вешает класс step-card на корень карточки 8ms
   × StepCard: стили > Y2b: корневой элемент карточки имеет класс step-card 17ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /className=["']step-card["']/
AssertionError: expected false to be true // Object.is equality
 Test Files  2 failed | 5 passed (7)
      Tests  2 failed | 99 passed (101)
--- tail ---
     26|     const src = readFileSync(resolve(process.cwd(), 'src/components/st…
     27|     expect(src).toMatch(/import\s+['"]\.\/StepCard\.css['"]/);
     28|     expect(src).toMatch(/className=["']step-card["']/);
       |                 ^
     29|   });
     30| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/StepCard.style.test.tsx > StepCard: стили > Y2b: корневой элемент карточки имеет класс step-card
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/components/stream/StepCard.style.test.tsx:41:92
     39|   it('Y2b: корневой элемент карточки имеет класс step-card', () => {
     40|     render(<StepCard step={realStep(0)} />);
     41|     expect(screen.getByRole('article', { name: 'Шаг 0' }).classList.co…
       |                                                                                            ^
     42|   });
     43| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 5 passed (7)
      Tests  2 failed | 99 passed (101)
   Start at  21:27:36
   Duration  3.76s (transform 442ms, setup 0ms, collect 2.24s, tests 4.20s, environment 8.12s, prepare 1.37s)
```

### RUN-1419 — MUT-016 restored
- Время: 2026-10-28T20:27:40.823Z · длительность 4.9s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1419.log` (sha256 5200d575109011b0)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 392ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 800ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  380ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 794ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 927ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  428ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1304ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  364ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:27:41
   Duration  3.74s (transform 630ms, setup 0ms, collect 2.50s, tests 4.23s, environment 7.87s, prepare 1.46s)
```

### MUT-016 — итог: StepCard.tsx: remove className step-card
- HEAD: `ab3a1c7`
- blob: `76f15e45879ae964956dce5fdd1b0fac109541c3`
- Файл: `src/components/stream/StepCard.tsx` (sha256: 3a40e5d35cff13a2ade3747a069e5dfce3793351bf3d6acf46d0f1edb1572cfb · sha256 до/после: 3a40e5d35cff / 3a40e5d35cff)
- Мутация: `className="step-card"` → ``
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1417 (exit 0) · mutant RUN-1418 (exit 1) · restored RUN-1419 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 101 failed)**

### MUT-017 — estimateStepHeight.ts: CHARS_PER_LINE 110 -> 120 (начат)
### RUN-1420 — MUT-017 baseline
- Время: 2026-10-28T20:27:56.201Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1420.log` (sha256 4c6abb2906e1ac83)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 339ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 650ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  329ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 687ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 753ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  346ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1072ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:27:57
   Duration  3.21s (transform 426ms, setup 0ms, collect 2.20s, tests 3.51s, environment 6.72s, prepare 1.17s)
```

### RUN-1421 — MUT-017 mutant
- Время: 2026-10-28T20:28:00.509Z · длительность 4.3s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1421.log` (sha256 b35e0d2395e78f77)

```text
   × estimateStepHeight: формула > E5c: перенос длинных строк: до 110 символов — одна строка, 111 — две, 220 — две, 221 — три 10ms
   × estimateStepHeight: формула > E5d: перенос считается по каждой строке отдельно: 111 символов + \n + 5 символов = 2 + 1 = 3 строки 1ms
AssertionError: expected 78 to be 94 // Object.is equality
AssertionError: expected 94 to be 110 // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  2 failed | 99 passed (101)
--- tail ---
     52|     const h = (n: number) => estimateStepHeight(step({ final_response:…
     53|     expect(h(110)).toBe(48 + 6 + 24);
     54|     expect(h(111)).toBe(48 + 6 + 40);
       |                    ^
     55|     expect(h(220)).toBe(48 + 6 + 40);
     56|     expect(h(221)).toBe(48 + 6 + 56);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E5d: перенос считается по каждой строке отдельно: 111 символов + \n + 5 символов = 2 + 1 = 3 строки
AssertionError: expected 94 to be 110 // Object.is equality
- Expected
+ Received
- 110
+ 94
 ❯ src/components/stream/estimateStepHeight.test.ts:60:87
     58| 
     59|   it('E5d: перенос считается по каждой строке отдельно: 111 символов +…
     60|     expect(estimateStepHeight(step({ final_response: 'x'.repeat(111) +…
       |                                                                                       ^
     61|   });
     62| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  2 failed | 99 passed (101)
   Start at  21:28:01
   Duration  3.23s (transform 388ms, setup 0ms, collect 2.07s, tests 3.52s, environment 7.00s, prepare 1.17s)
```

### RUN-1422 — MUT-017 restored
- Время: 2026-10-28T20:28:04.862Z · длительность 4.3s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1422.log` (sha256 fcae8fb1bf3e07cd)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 325ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 622ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 690ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 750ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  333ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1083ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:28:05
   Duration  3.26s (transform 390ms, setup 0ms, collect 2.00s, tests 3.48s, environment 6.91s, prepare 1.21s)
```

### MUT-017 — итог: estimateStepHeight.ts: CHARS_PER_LINE 110 -> 120
- HEAD: `ab3a1c7`
- blob: `ff21eb10ed961fc3b9d9d1f51b77f1d148fd5eb4`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: cd06643725e2e5481ee4dbe94485ca63b613c0d308f1a3c9a186f33b6abc8788 · sha256 до/после: cd06643725e2 / cd06643725e2)
- Мутация: `CHARS_PER_LINE = 110` → `CHARS_PER_LINE = 120`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1420 (exit 0) · mutant RUN-1421 (exit 1) · restored RUN-1422 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 101 failed)**

### MUT-018 — estimateStepHeight.ts: CARD_BASE 40 -> 44 (начат)
### RUN-1423 — MUT-018 baseline
- Время: 2026-10-28T20:28:22.775Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1423.log` (sha256 296a363e60895ee7)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 307ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 595ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 648ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 723ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  306ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1049ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:28:23
   Duration  3.14s (transform 303ms, setup 0ms, collect 1.97s, tests 3.34s, environment 6.71s, prepare 1.09s)
```

### RUN-1424 — MUT-018 mutant
- Время: 2026-10-28T20:28:27.048Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1424.log` (sha256 04864707f845c3f6)

```text
   × estimateStepHeight: формула > E1: пустой шаг = 48 (рамка и заголовок 40 + зазор 8) 11ms
   × estimateStepHeight: формула > E2: промпт из одной строки: 48 + 6 + (1*16+8) = 78 1ms
   × estimateStepHeight: формула > E3: пустая строка тоже одна строка: 78; null — секции нет 1ms
   × estimateStepHeight: формула > E3b: то же для final_response: пустая строка — секция есть (78), null — нет (48) 1ms
   × estimateStepHeight: формула > E4: число строк считается по \n: три строки → 48 + 6 + (3*16+8) = 110 1ms
   × estimateStepHeight: формула > E4b: пустые строки между абзацами считаются: "a\n\nb" = 3 строки → 110 1ms
   × estimateStepHeight: формула > E5: блок текста ограничен 240: 100 строк → 48 + 6 + 240 = 294 1ms
   × estimateStepHeight: формула > E5b: граница: 14 строк = 14*16+8 = 232 (< 240), 15 строк = 248 → 240 1ms
   × estimateStepHeight: формула > E5c: перенос длинных строк: до 110 символов — одна строка, 111 — две, 220 — две, 221 — три 1ms
   × estimateStepHeight: формула > E5d: перенос считается по каждой строке отдельно: 111 символов + \n + 5 символов = 2 + 1 = 3 строки 1ms
   × estimateStepHeight: формула > E6: промпт и ответ складываются 1ms
   × estimateStepHeight: формула > E7: вызов без аргументов: 48 + 42 + 18 = 108 1ms
   × estimateStepHeight: формула > E8: вызов с двумя аргументами (строка в 1 строку и объект): 48 + 42 + (18+24) + (18+block(JSON)) 1ms
   × estimateStepHeight: формула > E9: булево/число/null аргумент считаются через JSON (одна строка → 24) 1ms
   × estimateStepHeight: формула > E9b: вызов ровно с одним аргументом: 48 + 42 + (18+24) = 132, пометки «Без аргументов» нет 1ms
   × estimateStepHeight: формула > E10: два вызова складываются 1ms
   × estimateStepHeight: формула > E11: результат: короткий текст 1 строка: 48 + 60 + 24 = 132 1ms
   × estimateStepHeight: формула > E12: результат: код выхода +18, диапазон строк +18 (независимо) 1ms
   × estimateStepHeight: формула > E13: длинный результат оценивается по первым 300 символам и +18 за пометку 1ms
   × estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка 300 символов = 3 экранные строки) 0ms
   × estimateStepHeight: свойства > E16: реальный шаг 0 (UserPrompt без текста) = 48 0ms
AssertionError: expected 52 to be 48 // Object.is equality
AssertionError: expected 82 to be 78 // Object.is equality
AssertionError: expected 82 to be 78 // Object.is equality
AssertionError: expected 82 to be 78 // Object.is equality
AssertionError: expected 114 to be 110 // Object.is equality
AssertionError: expected 114 to be 110 // Object.is equality
AssertionError: expected 298 to be 294 // Object.is equality
AssertionError: expected 290 to be 286 // Object.is equality
AssertionError: expected 82 to be 78 // Object.is equality
AssertionError: expected 114 to be 110 // Object.is equality
AssertionError: expected 112 to be 108 // Object.is equality
AssertionError: expected 112 to be 108 // Object.is equality
AssertionError: expected 210 to be 206 // Object.is equality
AssertionError: expected 220 to be 216 // Object.is equality
AssertionError: expected 136 to be 132 // Object.is equality
AssertionError: expected 172 to be 168 // Object.is equality
AssertionError: expected 136 to be 132 // Object.is equality
AssertionError: expected 154 to be 150 // Object.is equality
AssertionError: expected 202 to be 198 // Object.is equality
AssertionError: expected 168 to be 164 // Object.is equality
AssertionError: expected 52 to be 48 // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  21 failed | 80 passed (101)
--- tail ---
    107| 
    108|   it('E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка…
    109|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
       |                                                                                          ^
    110|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
    111|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/21]⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: свойства > E16: реальный шаг 0 (UserPrompt без текста) = 48
AssertionError: expected 52 to be 48 // Object.is equality
- Expected
+ Received
- 48
+ 52
 ❯ src/components/stream/estimateStepHeight.test.ts:129:45
    127| 
    128|   it('E16: реальный шаг 0 (UserPrompt без текста) = 48', () => {
    129|     expect(estimateStepHeight(realStep(0))).toBe(48);
       |                                             ^
    130|   });
    131| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/21]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  21 failed | 80 passed (101)
   Start at  21:28:27
   Duration  3.21s (transform 307ms, setup 0ms, collect 1.92s, tests 3.75s, environment 6.73s, prepare 1.16s)
```

### RUN-1425 — MUT-018 restored
- Время: 2026-10-28T20:28:31.377Z · длительность 4.3s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1425.log` (sha256 e8db4b5e95b999c6)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 323ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 627ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 689ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 750ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  322ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1079ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:28:32
   Duration  3.34s (transform 498ms, setup 0ms, collect 2.14s, tests 3.48s, environment 7.22s, prepare 1.17s)
```

### MUT-018 — итог: estimateStepHeight.ts: CARD_BASE 40 -> 44
- HEAD: `ab3a1c7`
- blob: `ff21eb10ed961fc3b9d9d1f51b77f1d148fd5eb4`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: cd06643725e2e5481ee4dbe94485ca63b613c0d308f1a3c9a186f33b6abc8788 · sha256 до/после: cd06643725e2 / cd06643725e2)
- Мутация: `CARD_BASE = 40` → `CARD_BASE = 44`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1423 (exit 0) · mutant RUN-1424 (exit 1) · restored RUN-1425 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 21 из 101 failed)**

### MUT-019 — estimateStepHeight.ts: Math.ceil -> Math.floor (начат)
### RUN-1426 — MUT-019 baseline
- Время: 2026-10-28T20:28:47.580Z · длительность 4.1s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1426.log` (sha256 fce1bcd5a4aff0c8)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 311ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 639ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  325ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 683ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 741ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  346ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1074ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:28:48
   Duration  3.14s (transform 432ms, setup 0ms, collect 2.10s, tests 3.46s, environment 6.70s, prepare 1.12s)
```

### RUN-1427 — MUT-019 mutant
- Время: 2026-10-28T20:28:51.820Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1427.log` (sha256 2d7dd98b4600e1b5)

```text
   × estimateStepHeight: формула > E5c: перенос длинных строк: до 110 символов — одна строка, 111 — две, 220 — две, 221 — три 9ms
   × estimateStepHeight: формула > E5d: перенос считается по каждой строке отдельно: 111 символов + \n + 5 символов = 2 + 1 = 3 строки 1ms
   × estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка 300 символов = 3 экранные строки) 1ms
AssertionError: expected 78 to be 94 // Object.is equality
AssertionError: expected 94 to be 110 // Object.is equality
AssertionError: expected 148 to be 164 // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  3 failed | 98 passed (101)
--- tail ---
     58| 
     59|   it('E5d: перенос считается по каждой строке отдельно: 111 символов +…
     60|     expect(estimateStepHeight(step({ final_response: 'x'.repeat(111) +…
       |                                                                                       ^
     61|   });
     62| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка 300 символов = 3 экранные строки)
AssertionError: expected 148 to be 164 // Object.is equality
- Expected
+ Received
- 164
+ 148
 ❯ src/components/stream/estimateStepHeight.test.ts:109:90
    107| 
    108|   it('E13b: ровно 300 символов — без пометки; 301 — с пометкой (строка…
    109|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
       |                                                                                          ^
    110|     expect(estimateStepHeight(step({ tool_result: result({ text: 'x'.r…
    111|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  3 failed | 98 passed (101)
   Start at  21:28:52
   Duration  3.15s (transform 327ms, setup 0ms, collect 2.11s, tests 3.62s, environment 6.61s, prepare 1.12s)
```

### RUN-1428 — MUT-019 restored
- Время: 2026-10-28T20:28:56.066Z · длительность 4.4s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1428.log` (sha256 e7b94782557a1d3a)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 289ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 646ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  325ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 701ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 744ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  314ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1120ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  334ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:28:56
   Duration  3.38s (transform 444ms, setup 0ms, collect 2.02s, tests 3.51s, environment 7.24s, prepare 1.20s)
```

### MUT-019 — итог: estimateStepHeight.ts: Math.ceil -> Math.floor
- HEAD: `ab3a1c7`
- blob: `ff21eb10ed961fc3b9d9d1f51b77f1d148fd5eb4`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: cd06643725e2e5481ee4dbe94485ca63b613c0d308f1a3c9a186f33b6abc8788 · sha256 до/после: cd06643725e2 / cd06643725e2)
- Мутация: `Math.ceil(line.length / CHARS_PER_LINE)` → `Math.floor(line.length / CHARS_PER_LINE)`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1426 (exit 0) · mutant RUN-1427 (exit 1) · restored RUN-1428 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 101 failed)**

### MUT-020 — estimateStepHeight.ts: if entries.length === 0 -> <= 1 (начат)
### RUN-1429 — MUT-020 baseline
- Время: 2026-10-28T20:29:14.939Z · длительность 4.3s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1429.log` (sha256 75e84c1ee96aa76f)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 315ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 615ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  303ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 655ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 724ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  311ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1038ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:29:15
   Duration  3.23s (transform 436ms, setup 0ms, collect 2.21s, tests 3.36s, environment 6.82s, prepare 1.37s)
```

### RUN-1430 — MUT-020 mutant
- Время: 2026-10-28T20:29:19.329Z · длительность 4.9s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1430.log` (sha256 c1938a3e568b063c)

```text
   × estimateStepHeight: формула > E9b: вызов ровно с одним аргументом: 48 + 42 + (18+24) = 132, пометки «Без аргументов» нет 12ms
AssertionError: expected 108 to be 132 // Object.is equality
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
--- tail ---
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  333ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 781ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 859ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  382ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1201ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  320ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/estimateStepHeight.test.ts > estimateStepHeight: формула > E9b: вызов ровно с одним аргументом: 48 + 42 + (18+24) = 132, пометки «Без аргументов» нет
AssertionError: expected 108 to be 132 // Object.is equality
- Expected
+ Received
- 132
+ 108
 ❯ src/components/stream/estimateStepHeight.test.ts:83:113
     81| 
     82|   it('E9b: вызов ровно с одним аргументом: 48 + 42 + (18+24) = 132, по…
     83|     expect(estimateStepHeight(step({ tool_calls: [{ call_id: 'c', tool…
       |                                                                                                                 ^
     84|   });
     85| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 6 passed (7)
      Tests  1 failed | 100 passed (101)
   Start at  21:29:20
   Duration  3.79s (transform 505ms, setup 0ms, collect 2.57s, tests 3.94s, environment 8.77s, prepare 1.27s)
```

### RUN-1431 — MUT-020 restored
- Время: 2026-10-28T20:29:24.323Z · длительность 4.2s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream src/components/session`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1431.log` (sha256 c2e29ac19518d4e6)

```text
 Test Files  7 passed (7)
      Tests  101 passed (101)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream src/components/session
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 326ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 552ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 626ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 672ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  314ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1000ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  308ms
 Test Files  7 passed (7)
      Tests  101 passed (101)
   Start at  21:29:25
   Duration  3.12s (transform 422ms, setup 0ms, collect 2.26s, tests 3.19s, environment 6.45s, prepare 1.13s)
```

### MUT-020 — итог: estimateStepHeight.ts: if entries.length === 0 -> <= 1
- HEAD: `ab3a1c7`
- blob: `ff21eb10ed961fc3b9d9d1f51b77f1d148fd5eb4`
- Файл: `src/components/stream/estimateStepHeight.ts` (sha256: cd06643725e2e5481ee4dbe94485ca63b613c0d308f1a3c9a186f33b6abc8788 · sha256 до/после: cd06643725e2 / cd06643725e2)
- Мутация: `if (entries.length === 0)` → `if (entries.length <= 1)`
- Команда: `npm test -- --run src/components/stream src/components/session`
- Прогоны: baseline RUN-1429 (exit 0) · mutant RUN-1430 (exit 1) · restored RUN-1431 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 101 failed)**

### RUN-1432 — capture UNIT_RESULTS.md
- Время: 2026-10-28T20:29:46.243Z · длительность 6.7s
- HEAD: `ab3a1c7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1432.log` (sha256 399823b9d8add4ab)

```text
 Test Files  26 passed (26)
      Tests  350 passed (350)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1439ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  332ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 355ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 318ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 594ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  310ms
 Test Files  26 passed (26)
      Tests  350 passed (350)
   Start at  21:29:47
   Duration  5.66s (transform 1.16s, setup 0ms, collect 5.48s, tests 8.01s, environment 13.31s, prepare 3.67s)
```

### RUN-1433 — TASK-verify
- Время: 2026-10-28T20:30:49.672Z · длительность 0.6s
- HEAD: `6eac36a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 558328b --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1433.log` (sha256 083f83443ead900a)

```text
Задача 558328b..6eac36a · последний коммит с кодом ab3a1c7 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1432 на ab3a1c7: 350 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1432 на ab3a1c7: 350 passed, 0 failed
✔ Мутации [src/components/stream/StepCard.css]: MUT-011, MUT-012, MUT-013, MUT-014 KILLED на ab3a1c7
✔ Мутации [src/components/stream/StepCard.tsx]: MUT-015, MUT-016 KILLED на ab3a1c7
✔ Мутации [src/components/stream/estimateStepHeight.ts]: MUT-017, MUT-018, MUT-019, MUT-020 KILLED на ab3a1c7
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 75
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

