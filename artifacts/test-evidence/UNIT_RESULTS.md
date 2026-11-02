Дата: 2026-11-02
Коммит: df3d67b  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1301 passed, 0 failed · exit 0 · RUN-2267


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 32ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 38ms
 ✓ src/analysis/audit.test.ts (170 tests) 53ms
 ✓ src/analysis/auditCli.test.ts (46 tests) 93ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 150ms
 ✓ tests/app_css.test.ts (52 tests) 25ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 26ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1046ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1315ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1329ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1365ms
 ✓ src/App.test.tsx (17 tests) 1471ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2243ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  365ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7036ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  515ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  323ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  639ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  322ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  487ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  307ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  462ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 846ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 811ms
 ✓ src/App.shell.test.tsx (34 tests) 1041ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 778ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  344ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 631ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  363ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 409ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 411ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 387ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 399ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 499ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  373ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 416ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 371ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 326ms
 ✓ src/App.inspector.test.tsx (3 tests) 314ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 77ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 273ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 234ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 143ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 52ms

 Test Files  56 passed (56)
      Tests  1301 passed (1301)
   Start at  07:12:23
   Duration  15.23s (transform 2.75s, setup 0ms, collect 12.84s, tests 24.88s, environment 40.46s, prepare 8.89s)

