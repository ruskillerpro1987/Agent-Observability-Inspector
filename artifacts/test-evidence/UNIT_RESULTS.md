Дата: 2026-10-29
Коммит: 835f71b  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 389 passed, 0 failed · exit 0 · RUN-1546


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 788ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  366ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 802ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 883ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1002ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  386ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1069ms
 ✓ src/App.test.tsx (17 tests) 1370ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  302ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1532ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  312ms
 ✓ tests/ansi.test.ts (39 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 400ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 448ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 714ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  308ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms

 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:34:08
   Duration  6.52s (transform 1.67s, setup 0ms, collect 6.52s, tests 9.17s, environment 15.91s, prepare 4.29s)

