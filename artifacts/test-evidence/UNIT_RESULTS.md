Дата: 2026-11-11
Коммит: 6e75ed2  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2143 passed, 0 failed · exit 0 · RUN-3671


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/processChecks.test.ts (95 tests) 285ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 522ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  476ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 126ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 149ms
 ✓ src/analysis/audit214.test.ts (73 tests) 91ms
 ✓ src/analysis/audit33.test.ts (21 tests) 109ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2557ms
 ✓ src/analysis/integrity.test.ts (71 tests) 101ms
 ✓ src/analysis/audit34.test.ts (27 tests) 113ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 80ms
 ✓ src/analysis/audit.test.ts (170 tests) 93ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 74ms
 ✓ src/analysis/audit31.test.ts (33 tests) 69ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 53ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 54ms
 ✓ src/analysis/audit216.test.ts (35 tests) 60ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 58ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 59ms
 ✓ src/analysis/audit319.test.ts (17 tests) 41ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 34ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 39ms
 ✓ tests/ansi.test.ts (42 tests) 42ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 32ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 35ms
 ✓ src/analysis/behavior.test.ts (46 tests) 38ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 29ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 27ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8747ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  409ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  339ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  307ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  337ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  680ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  704ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  328ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  657ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  343ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  634ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  310ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  318ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  593ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1231ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  340ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1337ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 15653ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5238ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5050ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5364ms
 ✓ src/App.test.tsx (17 tests) 1670ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  370ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2446ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  377ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1074ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  314ms
 ✓ src/App.shell.test.tsx (34 tests) 1204ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  305ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1453ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  309ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 885ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 746ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  303ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 548ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 501ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  388ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 697ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  386ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 859ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 512ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  339ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 421ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 412ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 414ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 485ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  326ms
 ✓ src/App.inspector.test.tsx (3 tests) 362ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 152ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 266ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 330ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 368ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 80ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 29760ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  7415ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  7207ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6854ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  8282ms
 ✓ tests/themes.test.ts (31 tests) 28ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 44ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 68783ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7137ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2727ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  5427ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6916ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  7417ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2817ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2005ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1426ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2126ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  795ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3635ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2040ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  839ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2111ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3005ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  911ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  918ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3404ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3595ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3123ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3442ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  820ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  570ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  766ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  348ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  458ms

 Test Files  90 passed (90)
      Tests  2143 passed (2143)
   Start at  21:00:21
   Duration  69.34s (transform 3.94s, setup 0ms, collect 16.79s, tests 146.84s, environment 43.95s, prepare 14.44s)

