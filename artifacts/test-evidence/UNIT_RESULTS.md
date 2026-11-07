Дата: 2026-11-07
Коммит: 1477116  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1671 passed, 0 failed · exit 0 · RUN-2869


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit214.test.ts (73 tests) 93ms
 ✓ src/analysis/audit33.test.ts (21 tests) 90ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 163ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 332ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 270ms
 ✓ src/analysis/audit216.test.ts (35 tests) 59ms
 ✓ src/analysis/audit34.test.ts (27 tests) 133ms
 ✓ src/analysis/audit.test.ts (170 tests) 119ms
 ✓ src/analysis/audit31.test.ts (33 tests) 67ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 57ms
 ✓ tests/ansi.test.ts (42 tests) 39ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 56ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/behavior.test.ts (46 tests) 32ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1333ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  322ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8971ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  334ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  335ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  324ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  573ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  637ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  331ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  637ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  335ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  655ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  334ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  300ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  307ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  309ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  889ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  428ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1488ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1439ms
 ✓ src/App.test.tsx (17 tests) 1944ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  362ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2353ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  397ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 736ms
 ✓ src/App.shell.test.tsx (34 tests) 969ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 838ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1176ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  355ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 637ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  356ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 687ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 554ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  373ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 490ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 438ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  338ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 342ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 418ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 377ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 371ms
 ✓ src/App.inspector.test.tsx (3 tests) 316ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 383ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 278ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 300ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 149ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 75ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 44ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 65879ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8389ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3589ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7458ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3430ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2550ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2537ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2059ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1376ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2217ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  834ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3931ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2064ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  776ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2271ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3328ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  933ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  928ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3554ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3619ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3170ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3689ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  870ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  597ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  816ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  397ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  491ms

 Test Files  67 passed (67)
      Tests  1671 passed (1671)
   Start at  19:24:05
   Duration  66.41s (transform 4.63s, setup 0ms, collect 16.35s, tests 94.83s, environment 44.31s, prepare 11.05s)

