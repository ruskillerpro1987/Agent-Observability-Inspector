Дата: 2026-11-10
Коммит: 47fed55  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2001 passed, 0 failed · exit 0 · RUN-3273


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit34.test.ts (27 tests) 141ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 196ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 339ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 572ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  521ms
 ✓ src/analysis/audit214.test.ts (73 tests) 109ms
 ✓ src/analysis/audit33.test.ts (21 tests) 137ms
 ✓ src/analysis/audit.test.ts (170 tests) 133ms
 ✓ src/analysis/integrity.test.ts (71 tests) 106ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 76ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 152ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 100ms
 ✓ src/analysis/audit31.test.ts (33 tests) 79ms
 ✓ src/analysis/audit216.test.ts (35 tests) 66ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 48ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 91ms
 ✓ src/analysis/integrity14.test.ts (29 tests) 68ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3717ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  369ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  455ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  537ms
 ✓ tests/ansi.test.ts (42 tests) 45ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/behavior.test.ts (46 tests) 41ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 36ms
 ✓ src/analysis/audit217.test.ts (13 tests) 33ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 25ms
 ✓ tests/app_css.test.ts (52 tests) 26ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 11256ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  492ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  488ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  420ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  350ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  339ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  458ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  385ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  881ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  831ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  396ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  735ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  364ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  967ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  311ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  348ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  388ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  342ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  400ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  340ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  491ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  746ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  485ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1770ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  538ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1837ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  512ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1941ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  411ms
 ✓ src/App.test.tsx (17 tests) 1987ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  528ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3293ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  602ms
 ✓ src/App.shell.test.tsx (34 tests) 1139ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  320ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 941ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1014ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 955ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  418ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1318ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  337ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 679ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  359ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 633ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  447ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 587ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 548ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  422ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 552ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  412ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 493ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  363ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 439ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 404ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 323ms
 ✓ src/App.inspector.test.tsx (3 tests) 362ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 460ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  322ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 319ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 182ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 57ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 73202ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9728ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4206ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  8517ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5779ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2574ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2690ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2126ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1444ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2451ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  835ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3963ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2287ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  782ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2334ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3292ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1056ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  970ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3770ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3870ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3482ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3752ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  879ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  671ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  800ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  416ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  523ms

 Test Files  79 passed (79)
      Tests  2001 passed (2001)
   Start at  06:09:07
   Duration  73.99s (transform 6.20s, setup 0ms, collect 20.15s, tests 113.48s, environment 54.70s, prepare 15.36s)

