Дата: 2026-11-13
Коммит: ad35305  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2280 passed, 0 failed · exit 0 · RUN-4028


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2943ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  337ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  326ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1585ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  321ms
 ✓ tests/repo_reader.test.ts (8 tests) 6328ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  327ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  521ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  1087ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  327ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  484ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  845ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 1002ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 548ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  489ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 323ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 254ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 156ms
 ✓ src/analysis/audit33.test.ts (21 tests) 111ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9446ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  401ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  325ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  319ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  306ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  311ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  340ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  360ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  692ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  647ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  336ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  668ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  334ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  678ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  415ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  328ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  322ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  358ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  333ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  301ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  418ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  624ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  327ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 104ms
 ✓ src/analysis/audit34.test.ts (27 tests) 130ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9688ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2195ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1966ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4605ms
 ✓ src/analysis/integrity.test.ts (71 tests) 108ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 107ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 71ms
 ✓ src/analysis/audit214.test.ts (73 tests) 116ms
 ✓ src/analysis/audit216.test.ts (35 tests) 77ms
 ✓ src/analysis/audit.test.ts (170 tests) 96ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 70ms
 ✓ src/analysis/audit31.test.ts (33 tests) 71ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 63ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 51ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 71ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ src/analysis/audit319.test.ts (17 tests) 37ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 35ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 37ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 42ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 42ms
 ✓ src/analysis/behavior.test.ts (46 tests) 37ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 28ms
 ✓ tests/app_css.test.ts (52 tests) 25ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 26ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 23ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 25ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 19ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 12ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 13ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 18679ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5938ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6247ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  6491ms
 ✓ tests/stream_dependency.test.ts (3 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1431ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  344ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1536ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1489ms
 ✓ src/App.test.tsx (17 tests) 1860ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  355ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2652ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  392ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1089ms
 ✓ src/App.shell.test.tsx (34 tests) 1193ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  350ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1091ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  341ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 847ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 776ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  326ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 716ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  378ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 682ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  452ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 821ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 516ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 491ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  490ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 512ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  325ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 613ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  310ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 468ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  324ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 526ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 465ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 37461ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  8999ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  9054ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  9706ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  9700ms
 ✓ src/App.inspector.test.tsx (3 tests) 374ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 404ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 379ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 555ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  320ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 431ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  304ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 375ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 403ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 341ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  301ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 246ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 58ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 155ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 88ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 80551ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8594ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3681ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6467ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  9408ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  8307ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  6063ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2076ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1448ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2218ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  816ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3884ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2221ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  797ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2270ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3231ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  964ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  976ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3526ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3612ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3257ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3551ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  893ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  613ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  782ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  396ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  495ms

 Test Files  108 passed (108)
      Tests  2280 passed (2280)
   Start at  01:55:00
   Duration  81.27s (transform 6.31s, setup 0ms, collect 23.53s, tests 194.72s, environment 59.72s, prepare 18.41s)

