Дата: 2026-11-04
Коммит: 3c4eb58  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1463 passed, 0 failed · exit 0 · RUN-2466


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit31.test.ts (33 tests) 67ms
 ✓ src/analysis/audit216.test.ts (35 tests) 73ms
 ✓ src/analysis/audit.test.ts (170 tests) 83ms
 ✓ src/analysis/audit214.test.ts (73 tests) 118ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 158ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 278ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 26ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 48ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 11ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1321ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  344ms
 ✓ src/App.shell.test.tsx (34 tests) 1079ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  337ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1292ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1442ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  323ms
 ✓ src/App.test.tsx (17 tests) 1663ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  415ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2429ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  400ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8568ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  309ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  336ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  558ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  599ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  667ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  546ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  366ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  383ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  359ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  318ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  367ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  645ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 785ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 688ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 699ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1057ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 564ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  304ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 353ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 395ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 477ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  315ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 341ms
 ✓ src/App.inspector.test.tsx (3 tests) 311ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 459ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 357ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 300ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 329ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 262ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 308ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 144ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 116ms
 ✓ tests/themes.test.ts (31 tests) 26ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 32ms

 Test Files  61 passed (61)
      Tests  1463 passed (1463)
   Start at  10:37:02
   Duration  16.59s (transform 3.51s, setup 0ms, collect 14.58s, tests 26.96s, environment 42.42s, prepare 9.52s)

