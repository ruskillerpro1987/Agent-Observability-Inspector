Дата: 2026-11-08
Коммит: 3b2e04c  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1753 passed, 0 failed · exit 0 · RUN-3023


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit34.test.ts (27 tests) 111ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 158ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 389ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  338ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 307ms
 ✓ src/analysis/audit214.test.ts (73 tests) 107ms
 ✓ src/analysis/audit33.test.ts (21 tests) 118ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 122ms
 ✓ src/analysis/audit.test.ts (170 tests) 93ms
 ✓ src/analysis/audit31.test.ts (33 tests) 74ms
 ✓ src/analysis/audit216.test.ts (35 tests) 66ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 72ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 58ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ tests/app_css.test.ts (52 tests) 27ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4093ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  361ms
   ✓ fixture_sidecars.mjs: поиск > F5: поиск рекурсивный (вложенные папки и верхний уровень tests/fixtures)  346ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  373ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C2: только -shm без -wal тоже удаляется  322ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  359ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 11495ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  383ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  459ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  516ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  397ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  377ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  393ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  387ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  700ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  721ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  393ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  758ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  393ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  781ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  367ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  399ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  533ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  350ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  441ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  456ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  462ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  385ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  933ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  505ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1580ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  349ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1634ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  384ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1587ms
 ✓ src/App.test.tsx (17 tests) 1986ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  437ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2773ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  537ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 899ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1230ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  310ms
 ✓ src/App.shell.test.tsx (34 tests) 1171ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  340ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 842ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 709ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  331ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 646ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  391ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 512ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  340ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 610ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  407ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 615ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  321ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 477ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  360ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 420ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 426ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 439ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  302ms
 ✓ src/App.inspector.test.tsx (3 tests) 512ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  360ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 413ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  359ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 427ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 233ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 155ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 85ms
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 58ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 73471ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  10923ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  5412ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  8148ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3533ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2669ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2877ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2266ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1443ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2280ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  851ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4089ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2188ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  819ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2399ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3245ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1020ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  987ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3774ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3690ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3343ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3922ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  934ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  693ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  933ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  436ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  591ms

 Test Files  71 passed (71)
      Tests  1753 passed (1753)
   Start at  11:08:58
   Duration  74.13s (transform 6.67s, setup 0ms, collect 20.10s, tests 111.67s, environment 49.67s, prepare 13.07s)

