Дата: 2026-11-05
Коммит: f595679  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1491 passed, 0 failed · exit 0 · RUN-2574


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit31.test.ts (33 tests) 70ms
 ✓ src/analysis/audit.test.ts (170 tests) 110ms
 ✓ src/analysis/audit214.test.ts (73 tests) 95ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 179ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 350ms
 ✓ tests/ansi.test.ts (42 tests) 41ms
 ✓ src/analysis/audit216.test.ts (35 tests) 54ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 33ms
 ✓ src/analysis/findings.test.ts (55 tests) 24ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/audit217.test.ts (13 tests) 28ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1352ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1413ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  411ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1457ms
 ✓ src/App.test.tsx (17 tests) 1930ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  385ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9424ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  513ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  340ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  453ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  381ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  315ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  386ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  602ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  559ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  402ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  665ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  330ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  579ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  312ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  345ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  370ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  347ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  398ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  610ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  401ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2505ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  390ms
 ✓ src/App.shell.test.tsx (34 tests) 995ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 776ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1060ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 887ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 709ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 656ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  361ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 396ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 519ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  358ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 478ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 440ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  320ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 378ms
 ✓ src/App.inspector.test.tsx (3 tests) 352ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 355ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 454ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 331ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 393ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 282ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 149ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 86ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 47ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 63054ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8269ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3212ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6286ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4120ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2480ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2421ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1974ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1383ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2170ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  777ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3642ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2041ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  753ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2161ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3032ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  913ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  924ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3387ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3447ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3130ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3421ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  827ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  642ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  746ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  389ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  504ms

 Test Files  62 passed (62)
      Tests  1491 passed (1491)
   Start at  08:05:02
   Duration  63.77s (transform 4.36s, setup 0ms, collect 15.40s, tests 92.16s, environment 43.94s, prepare 11.04s)

