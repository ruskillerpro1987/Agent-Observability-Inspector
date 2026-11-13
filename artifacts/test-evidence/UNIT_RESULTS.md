Дата: 2026-11-13
Коммит: 641d958  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2266 passed, 0 failed · exit 0 · RUN-4009


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4168ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  470ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C1: пустой -wal и -shm удаляются, .db не тронут байт в байт, код 0  415ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  532ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1735ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  332ms
 ✓ tests/repo_reader.test.ts (8 tests) 7557ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  592ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  543ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  1116ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  408ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  593ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  809ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 541ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  484ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 309ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 256ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 185ms
 ✓ src/analysis/audit34.test.ts (27 tests) 123ms
 ✓ src/analysis/audit33.test.ts (21 tests) 123ms
 ✓ src/analysis/integrity.test.ts (71 tests) 130ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10989ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  467ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  458ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  481ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  649ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  394ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  371ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  360ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  916ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  769ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  408ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  818ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  354ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  683ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  410ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  391ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  330ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  314ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  397ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  422ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  370ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  633ms
 ✓ src/analysis/audit214.test.ts (73 tests) 108ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 136ms
 ✓ tests/repo_check_real.test.ts (3 tests) 10742ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2879ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2016ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4670ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 105ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 85ms
 ✓ src/analysis/audit.test.ts (170 tests) 96ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 71ms
 ✓ src/analysis/audit31.test.ts (33 tests) 89ms
 ✓ src/analysis/audit216.test.ts (35 tests) 60ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 71ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 96ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 49ms
 ✓ src/analysis/audit319.test.ts (17 tests) 43ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 57ms
 ✓ src/analysis/findings.test.ts (55 tests) 46ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 35ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 36ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/analysis/behavior.test.ts (46 tests) 37ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 34ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 41ms
 ✓ src/analysis/audit217.test.ts (13 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 41ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 41ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 25ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 22ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 27ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 21983ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  7564ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  7331ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  7085ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1508ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  330ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1515ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1625ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  336ms
 ✓ src/App.test.tsx (17 tests) 2141ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  447ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2932ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  492ms
 ✓ src/App.shell.test.tsx (34 tests) 1175ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  377ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1222ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  326ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1308ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  327ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 785ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 884ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 843ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  350ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 815ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  419ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 773ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  405ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 554ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  380ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 542ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  392ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 556ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  407ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 678ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  677ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 691ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  437ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 585ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  333ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 348ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 477ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 471ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  324ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 432ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 410ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 459ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 43401ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  10427ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  9919ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  11294ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  11759ms
 ✓ src/App.inspector.test.tsx (3 tests) 366ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 331ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 308ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 383ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 177ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 91ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 44ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 89326ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9924ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4183ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7363ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  10824ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  10564ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5396ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2144ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1461ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2397ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  859ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4396ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2664ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  859ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2313ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3303ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1055ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  986ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3904ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4317ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3433ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3666ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  850ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  646ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  850ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  389ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  573ms

 Test Files  107 passed (107)
      Tests  2266 passed (2266)
   Start at  01:25:13
   Duration  90.00s (transform 8.05s, setup 0ms, collect 26.12s, tests 218.93s, environment 63.27s, prepare 19.20s)

