Дата: 2026-11-01
Коммит: 77d48ec  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 993 passed, 0 failed · exit 0 · RUN-2085


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 827ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1058ms
 ✓ src/App.shell.test.tsx (34 tests) 1060ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  318ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1392ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  314ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1419ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  397ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1388ms
 ✓ src/App.test.tsx (17 tests) 1627ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  376ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 464ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  343ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 775ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 714ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  369ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 501ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  319ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 840ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  362ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 438ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  324ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 394ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 82ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 185ms
 ✓ src/App.inspector.test.tsx (3 tests) 379ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 300ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 430ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 264ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 434ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ tests/app_css.test.ts (41 tests) 19ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/audit.test.ts (170 tests) 51ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 44ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  46 passed (46)
      Tests  993 passed (993)
   Start at  05:11:25
   Duration  12.21s (transform 2.62s, setup 0ms, collect 11.65s, tests 15.35s, environment 36.12s, prepare 7.10s)

