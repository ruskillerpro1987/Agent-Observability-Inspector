Дата: 2026-10-30
Коммит: 07bb972  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 542 passed, 0 failed · exit 0 · RUN-1940


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 933ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  388ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1038ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  490ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 973ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1106ms
 ✓ src/App.shell.test.tsx (34 tests) 1168ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  341ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1766ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  333ms
 ✓ src/App.test.tsx (17 tests) 1682ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  345ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 253ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 410ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 484ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  309ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 852ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 79ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 893ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  452ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 350ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  300ms
 ✓ tests/ansi.test.ts (42 tests) 39ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/app_css.test.ts (22 tests) 12ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  34 passed (34)
      Tests  542 passed (542)
   Start at  20:48:22
   Duration  9.14s (transform 1.89s, setup 0ms, collect 8.24s, tests 12.20s, environment 24.97s, prepare 5.62s)

