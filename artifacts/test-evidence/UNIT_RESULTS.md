Дата: 2026-11-09
Коммит: 9533b01  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1972 passed, 0 failed · exit 0 · RUN-3242


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit33.test.ts (21 tests) 99ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 140ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 275ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 509ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  461ms
 ✓ src/analysis/audit34.test.ts (27 tests) 115ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 118ms
 ✓ src/analysis/audit214.test.ts (73 tests) 96ms
 ✓ src/analysis/audit.test.ts (170 tests) 77ms
 ✓ src/analysis/audit31.test.ts (33 tests) 68ms
 ✓ src/analysis/audit216.test.ts (35 tests) 54ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 52ms
 ✓ src/analysis/integrity.test.ts (71 tests) 114ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 91ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2533ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  317ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 58ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 30ms
 ✓ src/analysis/behavior.test.ts (46 tests) 31ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 33ms
 ✓ src/analysis/audit217.test.ts (13 tests) 28ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 27ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 17ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 20ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8622ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  309ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  311ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  332ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  322ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  336ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  640ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  599ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  333ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  644ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  379ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  626ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  303ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  304ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  588ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  383ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1257ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1376ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  374ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1295ms
 ✓ src/App.test.tsx (17 tests) 1587ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  366ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2493ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  363ms
 ✓ src/App.shell.test.tsx (34 tests) 822ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 687ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 834ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 944ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 646ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 547ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 477ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  333ms
 ✓ src/App.inspector.test.tsx (3 tests) 349ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 497ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 383ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 352ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 344ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 393ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 309ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 348ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 320ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 270ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 135ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 68ms
 ✓ tests/themes.test.ts (31 tests) 36ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 37ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 62175ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7072ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3082ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6179ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5435ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2379ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2304ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1890ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1326ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2139ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  798ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3600ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2008ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  720ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2090ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3028ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  930ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  940ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3373ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3640ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2991ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3240ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  862ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  614ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  724ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  355ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  452ms

 Test Files  78 passed (78)
      Tests  1972 passed (1972)
   Start at  23:04:43
   Duration  62.76s (transform 4.30s, setup 0ms, collect 16.07s, tests 92.54s, environment 42.50s, prepare 12.30s)

