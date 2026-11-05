Дата: 2026-11-05
Коммит: 6525aeb  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1491 passed, 0 failed · exit 0 · RUN-2578


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit31.test.ts (33 tests) 65ms
 ✓ src/analysis/audit214.test.ts (73 tests) 79ms
 ✓ src/analysis/audit.test.ts (170 tests) 75ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 158ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 277ms
 ✓ src/analysis/audit216.test.ts (35 tests) 56ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 50ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1259ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1280ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1382ms
 ✓ src/App.test.tsx (17 tests) 1653ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8590ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  388ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  300ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  593ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  526ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  520ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  738ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  339ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  322ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  327ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  546ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  337ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  594ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2254ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  337ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 936ms
 ✓ src/App.shell.test.tsx (34 tests) 1015ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 966ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 857ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 756ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  318ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 657ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  352ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 546ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  341ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 517ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 496ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  346ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 402ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 361ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 333ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 382ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 158ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 354ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  300ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 448ms
 ✓ src/App.inspector.test.tsx (3 tests) 361ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 275ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 ✓ tests/themes.test.ts (31 tests) 27ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 40ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 61533ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8222ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3100ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  5888ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3692ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2417ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2420ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2020ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1355ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2163ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  801ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3651ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2049ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  754ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2106ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3081ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  900ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  912ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3281ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3389ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3025ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3334ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  813ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  544ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  776ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  367ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  469ms

 Test Files  62 passed (62)
      Tests  1491 passed (1491)
   Start at  10:04:36
   Duration  62.02s (transform 3.77s, setup 0ms, collect 14.49s, tests 89.01s, environment 41.15s, prepare 9.85s)

