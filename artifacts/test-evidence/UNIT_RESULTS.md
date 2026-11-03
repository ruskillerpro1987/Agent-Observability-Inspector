Дата: 2026-11-03
Коммит: 717000e  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1382 passed, 0 failed · exit 0 · RUN-2352


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 31ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 45ms
 ✓ src/analysis/audit214.test.ts (73 tests) 83ms
 ✓ src/analysis/audit.test.ts (170 tests) 62ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 115ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 213ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 33ms
 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 9ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.shell.test.tsx (34 tests) 959ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1166ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1251ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  349ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1243ms
 ✓ src/App.test.tsx (17 tests) 1424ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  319ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 5972ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  451ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  442ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  477ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  486ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  361ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2077ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  368ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 683ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 669ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 706ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  305ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 423ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  330ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 974ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 564ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  307ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 430ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 422ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 392ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 371ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 571ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  390ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 368ms
 ✓ src/App.inspector.test.tsx (3 tests) 361ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 276ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 64ms
 ✓ tests/themes.test.ts (31 tests) 25ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 44ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 133ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 224ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 205ms

 Test Files  58 passed (58)
      Tests  1382 passed (1382)
   Start at  11:26:27
   Duration  13.61s (transform 2.25s, setup 0ms, collect 11.32s, tests 22.81s, environment 35.87s, prepare 8.12s)

