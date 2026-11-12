Дата: 2026-11-12
Коммит: 336a35c  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2192 passed, 0 failed · exit 0 · RUN-3816


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit.test.ts (170 tests) 82ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 543ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  489ms
 ✓ src/analysis/audit214.test.ts (73 tests) 87ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 317ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 117ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 178ms
 ✓ src/analysis/audit33.test.ts (21 tests) 116ms
 ✓ src/analysis/integrity.test.ts (71 tests) 142ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3365ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  323ms
 ✓ src/analysis/audit34.test.ts (27 tests) 112ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 252ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 77ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 94ms
 ✓ src/analysis/audit31.test.ts (33 tests) 69ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 76ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 54ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 77ms
 ✓ src/analysis/audit216.test.ts (35 tests) 78ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 65ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 55ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 42ms
 ✓ src/analysis/audit319.test.ts (17 tests) 39ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 39ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 31ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 37ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 27ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 22ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 20ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10757ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  590ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  401ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  439ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  321ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  366ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  368ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  710ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  865ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  396ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  826ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  402ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  843ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  352ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  326ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  328ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  399ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  313ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  340ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  305ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  863ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  417ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1483ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 19777ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  6905ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6244ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  6626ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1567ms
 ✓ src/App.test.tsx (17 tests) 2045ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  396ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2866ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  399ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1582ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  363ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1256ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  338ms
 ✓ src/App.shell.test.tsx (34 tests) 1496ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  379ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1087ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  444ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 817ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 486ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  353ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 862ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  507ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 959ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  405ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 599ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  438ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 383ms
 ✓ src/App.inspector.test.tsx (3 tests) 422ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  308ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 556ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  405ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 476ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  331ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 454ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  307ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 534ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 378ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  332ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 460ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 201ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 91ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 358ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 37174ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  9228ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  9197ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  10401ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  8345ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 39ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 78903ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9096ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3465ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6372ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  10385ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  7513ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2857ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2067ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1532ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2349ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  908ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4234ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2255ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  857ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2365ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3301ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  970ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1009ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3605ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3624ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3268ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3592ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  881ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  658ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  774ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  440ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  520ms

 Test Files  95 passed (95)
      Tests  2192 passed (2192)
   Start at  20:42:03
   Duration  79.55s (transform 5.66s, setup 0ms, collect 21.17s, tests 174.84s, environment 52.03s, prepare 16.90s)

