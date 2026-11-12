Дата: 2026-11-12
Коммит: da1c6d9  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2188 passed, 0 failed · exit 0 · RUN-3809


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/codeLayers.test.ts (72 tests) 677ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  617ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 406ms
 ✓ src/analysis/audit34.test.ts (27 tests) 137ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 238ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 243ms
 ✓ src/analysis/audit33.test.ts (21 tests) 196ms
 ✓ src/analysis/integrity.test.ts (71 tests) 168ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 115ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 6946ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  307ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  306ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  337ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  614ms
   ✓ fixture_sidecars.mjs: поиск > F8: сортировка по полному пути (а не порядок обхода): «a.db-wal» раньше «a/x.db-wal»  408ms
   ✓ fixture_sidecars.mjs: поиск > F9: по умолчанию просматривается ровно tests/fixtures, соседние папки — нет  795ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C1: пустой -wal и -shm удаляются, .db не тронут байт в байт, код 0  773ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C2: только -shm без -wal тоже удаляется  340ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C4: смесь — чистится только то, что безопасно; непарные и чужие файлы не затронуты  551ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  711ms
   ✓ fixture_sidecars.mjs: аргументы > A1: неизвестный аргумент → код 1, сообщение в stderr, ничего не удалено  492ms
   ✓ fixture_sidecars.mjs: аргументы > A2: --dir без значения → код 1  411ms
 ✓ src/analysis/audit214.test.ts (73 tests) 246ms
 ✓ src/analysis/audit.test.ts (170 tests) 492ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 81ms
 ✓ src/analysis/audit31.test.ts (33 tests) 105ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 127ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 63ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 92ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 50ms
 ✓ src/analysis/audit216.test.ts (35 tests) 72ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 84ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 60ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 47ms
 ✓ src/analysis/audit319.test.ts (17 tests) 45ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/behavior.test.ts (46 tests) 34ms
 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 38ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 40ms
 ✓ src/analysis/audit217.test.ts (13 tests) 33ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 40ms
 ✓ src/analysis/findings.test.ts (55 tests) 37ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 38ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 32ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 22ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 17054ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  616ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  508ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  551ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  534ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  844ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  983ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  899ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  1621ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  1871ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  578ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  999ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  518ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  2108ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  510ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  371ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  321ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  441ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  341ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  537ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  326ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  376ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  846ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  347ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 16ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2420ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  331ms
   ✓ StepStream: фиксированная высота карточек > F5: позиции не зависят от прокрутки глубоко: на отметке 100000 первая карточка стоит на своём i × 64  309ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  395ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  342ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2768ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  340ms
 ✓ src/App.test.tsx (17 tests) 2806ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  571ms
   ✓ App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве  315ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 4297ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  702ms
   ✓ AuditPanel: корень и итог > A6: другой корень меняет результат (всё внутри проекта стало «вне»)  325ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 33239ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  12855ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  9830ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  10552ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1995ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  360ms
 ✓ src/App.shell.test.tsx (34 tests) 1936ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  647ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1763ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  561ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1431ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  345ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1403ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  355ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 799ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  452ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 598ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  430ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 963ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  392ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 678ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  490ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 575ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 437ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  350ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 597ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  354ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 644ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  421ms
 ✓ src/App.inspector.test.tsx (3 tests) 636ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  455ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 708ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  534ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 576ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  378ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 524ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  328ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 351ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 242ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 94ms
 ✓ tests/themes.test.ts (31 tests) 35ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 87ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 56037ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  16137ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  14355ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  17141ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  8403ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 108746ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  16146ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4630ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  9977ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  18386ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  7002ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3248ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2416ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1570ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2941ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  930ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4258ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2705ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  921ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2467ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3723ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1138ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1259ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  5305ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4322ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4137ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  5922ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1505ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  1451ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  1295ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  537ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  550ms

 Test Files  95 passed (95)
      Tests  2188 passed (2188)
   Start at  07:52:47
   Duration  109.46s (transform 9.36s, setup 0ms, collect 27.91s, tests 255.88s, environment 70.19s, prepare 24.67s)

