Дата: 2026-10-28
Коммит: 1f1605f  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 343 passed, 0 failed · exit 0 · RUN-1395


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 878ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 897ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  313ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 983ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1051ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  454ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1234ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  310ms
 ✓ src/App.test.tsx (17 tests) 1538ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  303ms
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

