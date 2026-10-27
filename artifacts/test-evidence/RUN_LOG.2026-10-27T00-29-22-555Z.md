# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-27T00:23:16.085Z, HEAD `5354244`

### RUN-1001 — typecheck
- Время: 2026-10-27T00:27:14.551Z · длительность 2.8s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1001.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1002 — vitest full suite
- Время: 2026-10-27T00:27:21.277Z · длительность 5.5s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1002.log` (sha256 09e26f2efb1ef27d)

```text
 Test Files  11 passed (11)
      Tests  172 passed (172)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 484ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 494ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 718ms
 Test Files  11 passed (11)
      Tests  172 passed (172)
   Start at  01:27:22
   Duration  3.82s (transform 681ms, setup 0ms, collect 2.63s, tests 1.76s, environment 6.59s, prepare 2.21s)
```

### RUN-1003 — cargo test
- Время: 2026-10-27T00:27:32.262Z · длительность 21.9s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1003.log` (sha256 17a9f2976e9bf5ec)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test parse_view_file_range_rejects_broken_headers ... ok
test parse_view_file_range_cases ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-de663f95552b024d.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1004 — cargo clippy
- Время: 2026-10-27T00:27:58.738Z · длительность 3.1s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1004.log` (sha256 82d00fb9d7af6e2e)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.75s
```

### RUN-1005 — cargo fmt
- Время: 2026-10-27T00:28:06.133Z · длительность 0.4s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1005.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1006 — npm run build
- Время: 2026-10-27T00:28:10.083Z · длительность 3.4s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1006.log` (sha256 06ace8911e244ca2)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 31 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/index-DeMoYlQf.js  225.53 kB │ gzip: 70.34 kB
✓ built in 1.03s
```

### MUT-001 — test (начат)
### RUN-1007 — MUT-001 baseline
- Время: 2026-10-27T00:28:28.685Z · длительность 3.7s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1007.log` (sha256 c168a56ac6606cc9)

```text
 Test Files  11 passed (11)
      Tests  172 passed (172)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 376ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 408ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 550ms
 Test Files  11 passed (11)
      Tests  172 passed (172)
   Start at  01:28:29
   Duration  2.70s (transform 849ms, setup 0ms, collect 2.29s, tests 1.40s, environment 4.31s, prepare 1.79s)
```

### RUN-1008 — MUT-001 mutant
- Время: 2026-10-27T00:28:32.519Z · длительность 4.2s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1008.log` (sha256 24d9572390826d99)

```text
   × formatBytes > F1: границы форматирования 11ms
AssertionError: expected '1024 Б' to be '1.0 КБ' // Object.is equality
 Test Files  1 failed | 10 passed (11)
      Tests  1 failed | 171 passed (172)
--- tail ---
   ✓ SubagentTree: устойчивость к странным данным > T21: сессия, недостижимая из root_ids, не отображается 4ms
   ✓ SubagentTree: устойчивость к странным данным > T22: пустой список: дерево есть, узлов нет 3ms
   ✓ SubagentTree: устойчивость к странным данным > T23: один и тот же id в root_ids дважды не дублируется 4ms
   ✓ SubagentTree: устойчивость к странным данным > T24: выбранный id, которого нет в списке, не ломает отрисовку и ничего не выделяет 6ms
   ✓ SubagentTree: устойчивость к странным данным > T25: stepCounts со значением 0 показывает «шагов: 0» (ноль не считается «неизвестно») 5ms
   ✓ SubagentTree: устойчивость к странным данным > T26: циклическая цепочка родителей (A.parent=B, B.parent=A) не зависает при выборе; предок раскрывается 5ms
   ✓ SubagentTree: устойчивость к странным данным > T27: родитель выбранного узла отсутствует в списке: цепочка обрывается без ошибки 5ms
   ✓ ancestorIds > T28: цепочка предков от ближайшего к корню; отсутствующий родитель в неё не попадает 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/sidebar/SubagentTree.test.tsx > formatBytes > F1: границы форматирования
AssertionError: expected '1024 Б' to be '1.0 КБ' // Object.is equality
Expected: "1.0 КБ"
Received: "1024 Б"
 ❯ src/components/sidebar/SubagentTree.test.tsx:29:31
     27|     expect(formatBytes(0)).toBe('0 Б');
     28|     expect(formatBytes(1023)).toBe('1023 Б');
     29|     expect(formatBytes(1024)).toBe('1.0 КБ');
       |                               ^
     30|     expect(formatBytes(622592)).toBe('608.0 КБ');
     31|     expect(formatBytes(1024 * 1024 - 1)).toBe('1024.0 КБ');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 10 passed (11)
      Tests  1 failed | 171 passed (172)
   Start at  01:28:33
   Duration  3.16s (transform 855ms, setup 0ms, collect 2.46s, tests 1.96s, environment 4.64s, prepare 1.80s)
```

### RUN-1009 — MUT-001 restored
- Время: 2026-10-27T00:28:36.851Z · длительность 5.1s
- HEAD: `5354244` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 7
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1009.log` (sha256 1aa9a7b420ae3fd8)

```text
 Test Files  11 passed (11)
      Tests  172 passed (172)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 19ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/App.test.tsx (10 tests) 447ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 574ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 798ms
 Test Files  11 passed (11)
      Tests  172 passed (172)
   Start at  01:28:37
   Duration  3.83s (transform 842ms, setup 0ms, collect 2.81s, tests 1.90s, environment 6.66s, prepare 2.03s)
```

### MUT-001 — итог: test
- HEAD: `5354244`
- blob: `HEAD:src/components/sidebar/formatBytes.ts`
- Файл: `src/components/sidebar/formatBytes.ts` (sha256: 2a25fe266979494afc013710e33d419e1877a5363ca399a5b3aa47f0c90d25ed · sha256 до/после: 2a25fe266979 / 2a25fe266979)
- Мутация: `n < KIB` → `n <= KIB`
- Команда: `npm test`
- Прогоны: baseline RUN-1007 (exit 0) · mutant RUN-1008 (exit 1) · restored RUN-1009 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 172 failed)**

