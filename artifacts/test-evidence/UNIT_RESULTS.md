Дата: 2026-11-04
Коммит: 6758eb5  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1417 passed, 0 failed · exit 0 · RUN-2371


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/auditExport.test.ts (38 tests) 57ms
 ✓ src/analysis/audit216.test.ts (35 tests) 60ms
 ✓ src/analysis/audit214.test.ts (73 tests) 92ms
 ✓ src/analysis/audit.test.ts (170 tests) 111ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 156ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 234ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 33ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ tests/app_css.test.ts (52 tests) 21ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.shell.test.tsx (34 tests) 964ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1316ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1329ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  311ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1342ms
 ✓ src/App.test.tsx (17 tests) 1540ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  322ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2327ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  326ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7094ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  325ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  493ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  537ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  530ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  490ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  316ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  445ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 640ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 815ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 672ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 949ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 579ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  327ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 461ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  319ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 427ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 370ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 461ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  341ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 369ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 371ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 383ms
 ✓ src/App.inspector.test.tsx (3 tests) 377ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 389ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 72ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 248ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 223ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 130ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 38ms
 ✓ tests/themes.test.ts (31 tests) 25ms

 Test Files  59 passed (59)
      Tests  1417 passed (1417)
   Start at  04:57:06
   Duration  15.19s (transform 2.89s, setup 0ms, collect 13.12s, tests 24.92s, environment 39.26s, prepare 8.97s)

