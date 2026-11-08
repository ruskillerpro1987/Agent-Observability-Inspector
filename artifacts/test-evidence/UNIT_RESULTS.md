Дата: 2026-11-08
Коммит: 3534406  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1723 passed, 0 failed · exit 0 · RUN-2960


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit34.test.ts (27 tests) 114ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 148ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 326ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 265ms
 ✓ src/analysis/audit214.test.ts (73 tests) 92ms
 ✓ src/analysis/audit31.test.ts (33 tests) 65ms
 ✓ src/analysis/audit33.test.ts (21 tests) 95ms
 ✓ src/analysis/audit.test.ts (170 tests) 70ms
 ✓ src/analysis/audit216.test.ts (35 tests) 55ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 48ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 33ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 42ms
 ✓ src/analysis/audit217.test.ts (13 tests) 28ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 29ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 22ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3110ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  318ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  329ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8998ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  385ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  312ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  400ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  326ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  610ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  658ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  333ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  708ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  317ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  647ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  352ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  338ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  340ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  315ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  346ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  585ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  334ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1122ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1378ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  347ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1332ms
 ✓ src/App.test.tsx (17 tests) 1753ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  354ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2805ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  558ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 962ms
 ✓ src/App.shell.test.tsx (34 tests) 1030ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 847ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 777ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  327ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 693ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 586ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  326ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 489ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  369ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 463ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  360ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 484ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 404ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 378ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 353ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 340ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 354ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 279ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 267ms
 ✓ src/App.inspector.test.tsx (3 tests) 312ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 142ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 48ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 67357ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9003ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3975ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7445ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3477ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2461ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2454ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2020ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1457ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2173ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  807ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3808ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2057ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  781ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2208ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3120ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  960ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  984ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3792ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3831ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3496ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3659ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  891ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  620ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  835ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  432ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  604ms

 Test Files  70 passed (70)
      Tests  1723 passed (1723)
   Start at  09:10:20
   Duration  67.99s (transform 5.67s, setup 0ms, collect 17.71s, tests 98.92s, environment 46.08s, prepare 11.50s)

