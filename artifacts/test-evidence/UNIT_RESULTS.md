Дата: 2026-11-10
Коммит: b465707  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2003 passed, 0 failed · exit 0 · RUN-3278


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit214.test.ts (73 tests) 169ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 182ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 313ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 681ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  620ms
 ✓ src/analysis/audit34.test.ts (27 tests) 112ms
 ✓ src/analysis/audit33.test.ts (21 tests) 131ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 123ms
 ✓ src/analysis/audit.test.ts (170 tests) 84ms
 ✓ src/analysis/integrity.test.ts (71 tests) 105ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 87ms
 ✓ src/analysis/audit31.test.ts (33 tests) 71ms
 ✓ src/analysis/audit216.test.ts (35 tests) 81ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 78ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 68ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 53ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 61ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4015ms
   ✓ fixture_sidecars.mjs: поиск > F3: -wal и -shm найдены: строки «sidecar: путь (размер B)», итог, код 3, файлы целы  330ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  411ms
   ✓ fixture_sidecars.mjs: поиск > F8: сортировка по полному пути (а не порядок обхода): «a.db-wal» раньше «a/x.db-wal»  336ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  317ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 41ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 39ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/analysis/findings.test.ts (55 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 35ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 31ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ tests/app_css.test.ts (52 tests) 28ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 20ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 15ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 13ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 11143ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  392ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  582ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  397ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  496ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  499ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  454ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  376ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  807ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  837ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  393ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  824ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  426ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  745ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  396ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  323ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  446ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  353ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  415ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  756ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  349ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1633ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  319ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1647ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  304ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1775ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  342ms
 ✓ src/App.test.tsx (17 tests) 2079ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  494ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2800ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  349ms
 ✓ src/App.shell.test.tsx (34 tests) 1016ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  310ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 884ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1061ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  310ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 780ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  344ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 829ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 783ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  431ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 483ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  323ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 562ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  302ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 516ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  326ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 525ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  366ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 540ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  395ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 444ms
 ✓ src/App.inspector.test.tsx (3 tests) 331ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 339ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 404ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  300ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 416ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 254ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 163ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 86ms
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 49ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 71642ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9655ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3724ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7687ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5928ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2609ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2530ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2145ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1394ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2245ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  840ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4056ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2320ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  875ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2457ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3293ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1008ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  915ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3576ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3619ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3382ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3659ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1067ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  695ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  875ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  518ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  563ms

 Test Files  79 passed (79)
      Tests  2003 passed (2003)
   Start at  06:36:19
   Duration  72.38s (transform 5.54s, setup 0ms, collect 19.04s, tests 110.21s, environment 52.56s, prepare 15.26s)

