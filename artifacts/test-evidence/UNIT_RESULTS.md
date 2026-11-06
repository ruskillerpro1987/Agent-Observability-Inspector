Дата: 2026-11-06
Коммит: fd7dacb  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1505 passed, 0 failed · exit 0 · RUN-2663


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit216.test.ts (35 tests) 62ms
 ✓ src/analysis/audit.test.ts (170 tests) 74ms
 ✓ src/analysis/audit214.test.ts (73 tests) 109ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 167ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 263ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 53ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/audit31.test.ts (33 tests) 66ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 49ms
 ✓ tests/app_css.test.ts (52 tests) 26ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1247ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1432ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  444ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1401ms
 ✓ src/App.test.tsx (17 tests) 1643ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2325ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  425ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8861ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  343ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  318ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  304ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  570ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  590ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  337ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  559ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  368ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  684ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  317ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  442ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  369ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  330ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  343ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  621ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  399ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 778ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 965ms
 ✓ src/App.shell.test.tsx (34 tests) 1032ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  315ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 699ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  307ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 629ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  360ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 638ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 479ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 550ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  390ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 532ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  410ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 355ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 386ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 345ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 380ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 415ms
 ✓ src/App.inspector.test.tsx (3 tests) 354ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 268ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 262ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 152ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 ✓ tests/themes.test.ts (31 tests) 28ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 33ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 59792ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7293ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3699ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  5075ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3768ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2300ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2336ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1905ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1300ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2108ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  822ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3705ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2041ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  716ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2102ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2975ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  900ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  885ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3297ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3290ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3020ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3315ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  774ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  586ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  753ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  342ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  480ms

 Test Files  63 passed (63)
      Tests  1505 passed (1505)
   Start at  07:04:16
   Duration  60.33s (transform 3.20s, setup 0ms, collect 14.19s, tests 87.24s, environment 41.10s, prepare 9.83s)

