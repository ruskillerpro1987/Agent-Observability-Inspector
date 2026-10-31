Дата: 2026-10-31
Коммит: 636a0c1  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 735 passed, 0 failed · exit 0 · RUN-2036


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 973ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1208ms
 ✓ src/App.shell.test.tsx (34 tests) 1217ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  346ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1411ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1514ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  489ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1514ms
 ✓ src/App.test.tsx (17 tests) 1676ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  436ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 922ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 595ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  468ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 566ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  425ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1071ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  406ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 484ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  330ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 870ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  419ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 412ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 81ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 313ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 208ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 471ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 413ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 429ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  360ms
 ✓ src/App.inspector.test.tsx (3 tests) 384ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ tests/app_css.test.ts (41 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 60ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms

 Test Files  44 passed (44)
      Tests  735 passed (735)
   Start at  21:40:33
   Duration  13.95s (transform 3.16s, setup 0ms, collect 12.90s, tests 17.07s, environment 41.18s, prepare 7.50s)

