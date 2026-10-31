Дата: 2026-10-31
Коммит: ca4329b  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 587 passed, 0 failed · exit 0 · RUN-1970


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1104ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  420ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1355ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1326ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  495ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1624ms
 ✓ src/App.shell.test.tsx (34 tests) 1579ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  457ms
 ✓ src/App.test.tsx (17 tests) 1770ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  351ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2058ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  458ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 386ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 518ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  321ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 862ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  428ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 316ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 737ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  533ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 459ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  409ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1585ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 97ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/App.inspector.test.tsx (3 tests) 797ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  614ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 824ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  663ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 468ms
 ✓ tests/app_css.test.ts (30 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  38 passed (38)
      Tests  587 passed (587)
   Start at  05:08:20
   Duration  14.77s (transform 4.46s, setup 0ms, collect 12.80s, tests 18.09s, environment 41.64s, prepare 7.82s)

