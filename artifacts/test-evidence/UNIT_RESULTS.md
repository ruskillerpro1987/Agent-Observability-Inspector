Дата: 2026-10-28
Коммит: ab3a1c7  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 350 passed, 0 failed · exit 0 · RUN-1432


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 721ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 731ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 752ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  326ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 868ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  358ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 932ms
 ✓ src/App.test.tsx (17 tests) 1172ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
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

