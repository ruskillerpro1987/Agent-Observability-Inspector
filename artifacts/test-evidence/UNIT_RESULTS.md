Дата: 2026-11-08
Коммит: 8ccf991  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1861 passed, 0 failed · exit 0 · RUN-3147


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/promptScope.test.ts (30 tests) 138ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 198ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 322ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 668ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  613ms
 ✓ src/analysis/audit33.test.ts (21 tests) 128ms
 ✓ src/analysis/audit34.test.ts (27 tests) 152ms
 ✓ src/analysis/audit214.test.ts (73 tests) 139ms
 ✓ src/analysis/audit.test.ts (170 tests) 105ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 63ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 83ms
 ✓ src/analysis/audit31.test.ts (33 tests) 73ms
 ✓ src/analysis/audit216.test.ts (35 tests) 63ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 50ms
 ✓ tests/ansi.test.ts (42 tests) 45ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/behavior.test.ts (46 tests) 36ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 30ms
 ✓ src/analysis/audit217.test.ts (13 tests) 38ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 28ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4201ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  468ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  466ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 39ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 18ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 9ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 12110ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  467ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  427ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  412ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  438ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  353ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  490ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  411ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  795ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  764ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  483ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  909ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  433ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  788ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  421ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  389ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  480ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  419ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  508ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  582ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  396ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  481ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  745ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  510ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1641ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  455ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1926ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1813ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  405ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  325ms
 ✓ src/App.test.tsx (17 tests) 2318ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  435ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3091ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  490ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1270ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1035ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1245ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  447ms
 ✓ src/App.shell.test.tsx (34 tests) 1306ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  369ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 589ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  415ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 885ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  358ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 843ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  388ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 598ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  430ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 591ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  316ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 586ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  413ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 536ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  314ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 461ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  317ms
 ✓ src/App.inspector.test.tsx (3 tests) 451ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  318ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 431ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 468ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  305ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 422ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  357ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 344ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 201ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 79ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 62ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 80856ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  11633ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  6007ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  10907ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3667ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2749ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2846ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2366ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1668ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2571ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  969ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4510ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2403ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  887ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2502ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3523ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1085ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1067ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4062ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4036ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3623ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4046ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1073ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  736ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  900ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  444ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  575ms

 Test Files  74 passed (74)
      Tests  1861 passed (1861)
   Start at  21:46:11
   Duration  81.70s (transform 6.98s, setup 0ms, collect 22.10s, tests 123.11s, environment 58.73s, prepare 15.65s)

