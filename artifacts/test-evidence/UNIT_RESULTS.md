Дата: 2026-10-29
Коммит: 6068fbd  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 447 passed, 0 failed · exit 0 · RUN-1638


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 840ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 836ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  359ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 841ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1049ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  422ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1191ms
 ✓ src/App.test.tsx (17 tests) 1388ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  440ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1704ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  397ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 122ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 402ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 811ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  372ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 5ms

 Test Files  29 passed (29)
      Tests  447 passed (447)
   Start at  17:04:21
   Duration  7.07s (transform 1.46s, setup 0ms, collect 6.44s, tests 9.71s, environment 18.87s, prepare 4.31s)

