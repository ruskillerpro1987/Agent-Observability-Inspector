Дата: 2026-10-28
Коммит: 560e07e  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 248 passed, 0 failed · exit 0 · RUN-1234


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 819ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  359ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 539ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  320ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 944ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1320ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  321ms
 ✓ tests/sessions_contract.test.ts (8 tests) 13ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/App.test.tsx (17 tests) 1765ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  359ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:59:24
   Duration  6.10s (transform 1.92s, setup 0ms, collect 5.65s, tests 5.53s, environment 13.67s, prepare 4.62s)

