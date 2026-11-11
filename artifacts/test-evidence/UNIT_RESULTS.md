Дата: 2026-11-11
Коммит: c0019fe  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2136 passed, 0 failed · exit 0 · RUN-3572


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit33.test.ts (21 tests) 125ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 145ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 279ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 483ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  434ms
 ✓ src/analysis/audit34.test.ts (27 tests) 132ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 115ms
 ✓ src/analysis/audit214.test.ts (73 tests) 111ms
 ✓ src/analysis/integrity.test.ts (71 tests) 115ms
 ✓ src/analysis/audit31.test.ts (33 tests) 74ms
 ✓ src/analysis/audit.test.ts (170 tests) 81ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 79ms
 ✓ src/analysis/audit216.test.ts (35 tests) 61ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 48ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 66ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 49ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 64ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2554ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  305ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 51ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 38ms
 ✓ src/analysis/audit319.test.ts (17 tests) 43ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 36ms
 ✓ src/analysis/behavior.test.ts (46 tests) 38ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 36ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 37ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ src/analysis/findings.test.ts (55 tests) 35ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 30ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 25ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9503ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  319ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  317ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  371ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  315ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  708ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  803ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  349ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  747ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  324ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  678ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  325ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  390ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  419ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  377ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  378ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  620ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  357ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1424ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  330ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1431ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1492ms
 ✓ src/App.test.tsx (17 tests) 1792ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  350ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2612ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  376ms
 ✓ src/App.shell.test.tsx (34 tests) 1030ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 729ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1078ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 815ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 663ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 722ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  333ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 558ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  400ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 525ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 439ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  304ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 375ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 427ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  316ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 345ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 392ms
 ✓ src/App.inspector.test.tsx (3 tests) 365ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 355ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 326ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 258ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 80ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 138ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 61ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 65349ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7627ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4048ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6100ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6345ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2572ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2808ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2094ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1347ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2058ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  772ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3573ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2048ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  785ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2080ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3009ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  963ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  885ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3423ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3394ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3029ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3327ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  826ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  596ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  759ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  395ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  484ms

 Test Files  88 passed (88)
      Tests  2136 passed (2136)
   Start at  11:33:41
   Duration  65.87s (transform 4.44s, setup 0ms, collect 17.33s, tests 98.67s, environment 45.72s, prepare 14.81s)

