Дата: 2026-11-09
Коммит: 249ef63  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1933 passed, 0 failed · exit 0 · RUN-3212


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit34.test.ts (27 tests) 100ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 147ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 212ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 445ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  399ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 97ms
 ✓ src/analysis/audit214.test.ts (73 tests) 85ms
 ✓ src/analysis/audit33.test.ts (21 tests) 117ms
 ✓ src/analysis/audit.test.ts (170 tests) 72ms
 ✓ src/analysis/audit31.test.ts (33 tests) 62ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 52ms
 ✓ src/analysis/audit216.test.ts (35 tests) 53ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 47ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 1874ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/integrity.test.ts (71 tests) 68ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 30ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 26ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 22ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 20ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/integrity_extra.test.ts (1 test) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 6807ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  518ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  526ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  540ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  484ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  447ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1075ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1139ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1152ms
 ✓ src/App.test.tsx (17 tests) 1344ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2049ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 731ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 637ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 693ms
 ✓ src/App.shell.test.tsx (34 tests) 861ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 624ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 521ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 439ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  317ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 442ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 389ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 362ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 314ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 312ms
 ✓ src/App.inspector.test.tsx (3 tests) 291ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 323ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 338ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 284ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 243ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 71ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 119ms
 ✓ tests/themes.test.ts (31 tests) 24ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 32ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 51545ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4942ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1819ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3662ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4772ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2767ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2117ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1756ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1178ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  1870ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  691ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3237ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  1777ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  662ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  1852ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2656ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  797ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  786ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2957ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2938ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2710ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2968ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  707ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  515ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  663ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  319ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  423ms

 Test Files  76 passed (76)
      Tests  1933 passed (1933)
   Start at  11:46:40
   Duration  51.97s (transform 2.62s, setup 0ms, collect 12.41s, tests 77.11s, environment 35.54s, prepare 10.15s)

