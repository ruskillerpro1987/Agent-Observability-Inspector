Дата: 2026-11-08
Коммит: 673d3ec  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1753 passed, 0 failed · exit 0 · RUN-3058


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit214.test.ts (73 tests) 85ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 293ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 163ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 256ms
 ✓ src/analysis/audit34.test.ts (27 tests) 105ms
 ✓ src/analysis/audit33.test.ts (21 tests) 90ms
 ✓ src/analysis/audit31.test.ts (33 tests) 64ms
 ✓ src/analysis/audit.test.ts (170 tests) 83ms
 ✓ src/analysis/audit216.test.ts (35 tests) 59ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 94ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 52ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/audit217.test.ts (13 tests) 29ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 30ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2881ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  359ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  306ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9421ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  322ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  336ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  352ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  629ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  621ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  320ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  630ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  363ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  668ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  340ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  328ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  423ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  405ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  334ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  355ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  321ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  714ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  502ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1440ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  312ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1467ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  378ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1598ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2566ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  488ms
 ✓ src/App.test.tsx (17 tests) 1888ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  420ms
 ✓ src/App.shell.test.tsx (34 tests) 1345ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  344ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 876ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1135ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  322ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 937ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 672ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 464ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  359ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 421ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 505ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  321ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 702ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  384ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 439ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  337ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 497ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 361ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 397ms
 ✓ src/App.inspector.test.tsx (3 tests) 349ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 420ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 312ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 189ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 312ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 84ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 45ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 69815ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7915ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4487ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  9086ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4135ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2773ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2784ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2543ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1429ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2341ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  840ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3933ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2487ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  812ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2280ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3356ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  983ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  932ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3468ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3496ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3120ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3501ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  865ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  608ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  782ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  376ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  476ms

 Test Files  71 passed (71)
      Tests  1753 passed (1753)
   Start at  12:32:10
   Duration  70.39s (transform 5.83s, setup 0ms, collect 18.40s, tests 103.42s, environment 47.64s, prepare 11.84s)

