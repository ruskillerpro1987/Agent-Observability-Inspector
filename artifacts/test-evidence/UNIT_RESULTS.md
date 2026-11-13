Дата: 2026-11-13
Коммит: 6af98ce  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2308 passed, 0 failed · exit 0 · RUN-4065


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 5118ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  495ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  917ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  349ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  429ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  537ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7991ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  334ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  597ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  635ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  627ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  594ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  624ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2685ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  470ms
 ✓ tests/repo_check_real.test.ts (3 tests) 7915ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1875ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1638ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3673ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 3488ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 4456ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  1651ms
   ✓ createRepoReader: доп. проверки верификатора > X10: blobHashes считает по сырым байтам (не UTF-8)  328ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 469ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  422ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 241ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 5631ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  4031ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1598ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 231ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 133ms
 ✓ src/analysis/audit34.test.ts (27 tests) 107ms
 ✓ src/analysis/audit33.test.ts (21 tests) 116ms
 ✓ src/analysis/integrity.test.ts (71 tests) 103ms
 ✓ src/analysis/audit214.test.ts (73 tests) 147ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 130ms
 ✓ src/analysis/audit.test.ts (170 tests) 109ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 110ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 78ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 73ms
 ✓ src/analysis/audit31.test.ts (33 tests) 65ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 73ms
 ✓ src/analysis/audit216.test.ts (35 tests) 57ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 50ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 51ms
 ✓ src/analysis/audit319.test.ts (17 tests) 36ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 40ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 31ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 32ms
 ✓ src/analysis/audit217.test.ts (13 tests) 28ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 30ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 25ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 22ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ tests/app_css.test.ts (52 tests) 25ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 21ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 18ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 24866ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  6304ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  11809ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  6751ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1202ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1208ms
 ✓ src/App.test.tsx (17 tests) 1559ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  358ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2258ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  312ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1072ms
 ✓ src/App.shell.test.tsx (34 tests) 915ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 928ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  339ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 896ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 684ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 707ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 643ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 535ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 495ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  494ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 473ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  352ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 404ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  307ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 399ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 42433ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  8324ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  13425ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  8580ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  12102ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 448ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 426ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 385ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 356ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 384ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 354ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 366ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 326ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 302ms
 ✓ src/App.inspector.test.tsx (3 tests) 297ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 232ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 364ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 262ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 140ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 42ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 89825ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  6675ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  5851ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7694ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  7282ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  7364ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  8724ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  5669ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2143ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2531ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  902ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4215ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2280ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  884ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2550ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3551ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1086ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1078ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4954ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3778ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3495ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3828ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  882ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  619ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  827ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  441ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  515ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 127062ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  17344ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  11541ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  16148ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  11004ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  7952ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  5434ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  848ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7284ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6063ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8363ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4584ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4549ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1498ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1224ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5017ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5202ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5337ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  834ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  940ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  960ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  950ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  979ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  958ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  778ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  835ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  430ms

 Test Files  110 passed (110)
      Tests  2308 passed (2308)
   Start at  09:19:20
   Duration  127.66s (transform 5.66s, setup 0ms, collect 20.40s, tests 343.80s, environment 50.72s, prepare 16.83s)

