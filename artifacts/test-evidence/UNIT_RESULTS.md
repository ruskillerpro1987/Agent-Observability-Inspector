Дата: 2026-11-12
Коммит: 89e516a  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2224 passed, 0 failed · exit 0 · RUN-3910


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/processChecks.test.ts (95 tests) 296ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 568ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  520ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 228ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 161ms
 ✓ src/analysis/audit33.test.ts (21 tests) 96ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 102ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2569ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  412ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 122ms
 ✓ src/analysis/integrity.test.ts (71 tests) 109ms
 ✓ src/analysis/audit34.test.ts (27 tests) 100ms
 ✓ src/analysis/audit.test.ts (170 tests) 67ms
 ✓ src/analysis/audit214.test.ts (73 tests) 95ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 61ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 68ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 69ms
 ✓ src/analysis/audit31.test.ts (33 tests) 63ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 49ms
 ✓ src/analysis/audit216.test.ts (35 tests) 59ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 58ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 53ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 31ms
 ✓ src/analysis/audit319.test.ts (17 tests) 36ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/behavior.test.ts (46 tests) 37ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 38ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 26ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 22ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8362ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  550ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  376ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  746ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  632ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  310ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  573ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  621ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  571ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  310ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 14105ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4934ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4674ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4495ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1649ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1730ms
 ✓ src/App.test.tsx (17 tests) 2218ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  366ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3698ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  334ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2091ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  381ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  386ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 863ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 750ms
 ✓ src/App.shell.test.tsx (34 tests) 1042ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  343ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 916ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 651ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  322ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 456ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  331ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 672ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 450ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  314ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 489ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  488ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 938ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 473ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 371ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 384ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 28077ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  6863ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6751ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7983ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6478ms
 ✓ src/App.inspector.test.tsx (3 tests) 365ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 401ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 362ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 368ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 456ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 493ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 297ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 309ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 462ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  321ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 357ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 140ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 78ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 45ms
 ✓ tests/themes.test.ts (31 tests) 23ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 70774ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  6889ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2722ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4468ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  7924ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5686ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  6048ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1925ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1280ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2031ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  774ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4072ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  1972ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  811ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2159ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  4048ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  871ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  868ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3185ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3166ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3176ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3676ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  884ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  564ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  710ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  365ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  495ms

 Test Files  101 passed (101)
      Tests  2224 passed (2224)
   Start at  22:22:54
   Duration  71.61s (transform 5.30s, setup 0ms, collect 19.64s, tests 151.02s, environment 56.40s, prepare 16.74s)

