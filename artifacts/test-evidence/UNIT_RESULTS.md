Дата: 2026-11-10
Коммит: 4233916  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2022 passed, 0 failed · exit 0 · RUN-3310


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit33.test.ts (21 tests) 92ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 139ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 223ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 424ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  377ms
 ✓ src/analysis/audit34.test.ts (27 tests) 99ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 89ms
 ✓ src/analysis/integrity.test.ts (71 tests) 88ms
 ✓ src/analysis/audit214.test.ts (73 tests) 90ms
 ✓ src/analysis/audit.test.ts (170 tests) 74ms
 ✓ src/analysis/audit31.test.ts (33 tests) 61ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 61ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 56ms
 ✓ src/analysis/audit216.test.ts (35 tests) 53ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 49ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 48ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2214ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 41ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/behavior.test.ts (46 tests) 31ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 25ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 22ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 18ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7388ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  316ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  303ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  529ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  537ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  511ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  544ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  490ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1070ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1081ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1181ms
 ✓ src/App.test.tsx (17 tests) 1462ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  318ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2138ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  329ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 826ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 600ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 657ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 664ms
 ✓ src/App.shell.test.tsx (34 tests) 884ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 528ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 420ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  303ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 363ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 405ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 330ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 281ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 363ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 273ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 310ms
 ✓ src/App.inspector.test.tsx (3 tests) 310ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 309ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 219ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 108ms
 ✓ tests/themes.test.ts (31 tests) 20ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 38ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 53799ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5658ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2429ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4327ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5164ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2584ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2213ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1735ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1146ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  1831ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  699ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3139ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  1740ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  639ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  1832ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2573ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  786ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  769ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2958ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2933ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3117ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2942ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  698ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  498ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  647ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  330ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  408ms

 Test Files  80 passed (80)
      Tests  2022 passed (2022)
   Start at  13:16:15
   Duration  54.26s (transform 3.34s, setup 0ms, collect 13.96s, tests 80.53s, environment 36.47s, prepare 11.14s)

