Дата: 2026-10-28
Коммит: 8ed8eaf  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 317 passed, 0 failed · exit 0 · RUN-1356


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 771ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 734ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 741ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 819ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  367ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1027ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/App.test.tsx (17 tests) 1341ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  327ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1382ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  387ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 190ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 176ms

 Test Files  23 passed (23)
      Tests  317 passed (317)
   Start at  12:57:20
   Duration  5.43s (transform 1.12s, setup 0ms, collect 5.03s, tests 7.30s, environment 13.31s, prepare 3.31s)

