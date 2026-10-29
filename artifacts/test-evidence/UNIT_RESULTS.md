Дата: 2026-10-29
Коммит: 66ae973  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 392 passed, 0 failed · exit 0 · RUN-1570


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 677ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 692ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 757ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 775ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  328ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 854ms
 ✓ src/App.test.tsx (17 tests) 1144ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1327ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 477ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  338ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 521ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 1011ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  556ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms

 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:51:17
   Duration  6.45s (transform 1.55s, setup 0ms, collect 7.40s, tests 8.40s, environment 13.35s, prepare 4.02s)

