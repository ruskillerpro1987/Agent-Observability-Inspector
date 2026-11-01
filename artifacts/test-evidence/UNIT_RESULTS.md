Дата: 2026-11-01
Коммит: eea57ea  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1107 passed, 0 failed · exit 0 · RUN-2116


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1115ms
 ✓ src/App.shell.test.tsx (34 tests) 1198ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  330ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1542ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  399ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1565ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  329ms
 ✓ src/App.test.tsx (17 tests) 1583ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  375ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1635ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2649ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  412ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 906ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 566ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  400ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 778ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 858ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 784ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  454ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 536ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 486ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  322ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 384ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 427ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 471ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  311ms
 ✓ src/App.inspector.test.tsx (3 tests) 378ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 330ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 433ms
 ✓ src/analysis/audit.test.ts (170 tests) 56ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 42ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 340ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 38ms
 ✓ tests/themes.test.ts (31 tests) 36ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 97ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 53ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 166ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms

 Test Files  50 passed (50)
      Tests  1107 passed (1107)
   Start at  15:05:06
   Duration  14.92s (transform 3.11s, setup 0ms, collect 13.60s, tests 19.71s, environment 43.86s, prepare 8.45s)

