Дата: 2026-10-31
Коммит: 7fc4379  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 626 passed, 0 failed · exit 0 · RUN-1993


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1593ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  460ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1635ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  611ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1928ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  557ms
 ✓ src/App.shell.test.tsx (34 tests) 1890ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  759ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2300ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  650ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2309ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  541ms
 ✓ src/App.test.tsx (17 tests) 2504ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  883ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 597ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  442ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 827ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  423ms
 ✓ src/App.inspector.test.tsx (3 tests) 480ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  370ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 705ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  513ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1240ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  617ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 504ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2007ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  307ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 107ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 507ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  314ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 482ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 421ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  376ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 340ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 12ms
 ✓ tests/app_css.test.ts (36 tests) 15ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  39 passed (39)
      Tests  626 passed (626)
   Start at  10:52:51
   Duration  16.40s (transform 5.94s, setup 0ms, collect 16.54s, tests 22.60s, environment 45.32s, prepare 7.47s)

