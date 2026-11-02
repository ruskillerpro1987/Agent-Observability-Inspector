Дата: 2026-11-02
Коммит: 0cf6927  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1308 passed, 0 failed · exit 0 · RUN-2289


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 31ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 26ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ src/analysis/audit.test.ts (170 tests) 57ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 102ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 118ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1325ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  300ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1340ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  305ms
 ✓ src/App.shell.test.tsx (34 tests) 1174ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  357ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1432ms
 ✓ src/App.test.tsx (17 tests) 1738ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  393ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2201ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  364ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7088ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  544ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  483ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  508ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  486ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  310ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  524ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 773ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 809ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 998ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 809ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 646ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  392ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 529ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  379ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 402ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  306ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 374ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 482ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 405ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 376ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 393ms
 ✓ src/App.inspector.test.tsx (3 tests) 302ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 354ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 72ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 223ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 266ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 162ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 42ms

 Test Files  57 passed (57)
      Tests  1308 passed (1308)
   Start at  11:00:14
   Duration  15.21s (transform 2.65s, setup 0ms, collect 12.91s, tests 25.37s, environment 39.57s, prepare 8.74s)

