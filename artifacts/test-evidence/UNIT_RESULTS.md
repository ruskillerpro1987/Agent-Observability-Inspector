Дата: 2026-10-28
Коммит: 6f7eb45  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 317 passed, 0 failed · exit 0 · RUN-1339


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 670ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 663ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 737ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 779ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  363ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 943ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1226ms
 ✓ src/App.test.tsx (17 tests) 1214ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 180ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 175ms

 Test Files  23 passed (23)
      Tests  317 passed (317)
   Start at  11:20:01
   Duration  5.16s (transform 1.07s, setup 0ms, collect 4.81s, tests 6.70s, environment 12.68s, prepare 3.21s)

