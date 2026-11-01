Дата: 2026-11-01
Коммит: bd665db  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1031 passed, 0 failed · exit 0 · RUN-2110


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 760ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1018ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1369ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1379ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  368ms
 ✓ src/App.shell.test.tsx (34 tests) 1085ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  330ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1381ms
 ✓ src/App.test.tsx (17 tests) 1568ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  394ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 445ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  305ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 470ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  347ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 919ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 749ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 414ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 696ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  336ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 344ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 404ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 400ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 93ms
 ✓ src/App.inspector.test.tsx (3 tests) 322ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 218ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 439ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  387ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 352ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ tests/app_css.test.ts (41 tests) 17ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 50ms
 ✓ src/analysis/audit.test.ts (170 tests) 53ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 45ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  47 passed (47)
      Tests  1031 passed (1031)
   Start at  06:05:32
   Duration  12.55s (transform 2.55s, setup 0ms, collect 11.44s, tests 15.25s, environment 37.80s, prepare 7.98s)

