Дата: 2026-11-08
Коммит: dddc56b  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1707 passed, 0 failed · exit 0 · RUN-2925


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit33.test.ts (21 tests) 116ms
 ✓ src/analysis/audit34.test.ts (27 tests) 116ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 310ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 189ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 295ms
 ✓ src/analysis/audit216.test.ts (35 tests) 56ms
 ✓ src/analysis/audit31.test.ts (33 tests) 65ms
 ✓ src/analysis/audit214.test.ts (73 tests) 107ms
 ✓ src/analysis/audit.test.ts (170 tests) 96ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 49ms
 ✓ src/analysis/behavior.test.ts (46 tests) 36ms
 ✓ tests/ansi.test.ts (42 tests) 58ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 58ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 42ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 27ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1435ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  341ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1578ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  368ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1536ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  390ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10294ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  367ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  345ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  438ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  390ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  400ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  339ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  352ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  654ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  756ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  397ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  668ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  402ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  766ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  320ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  346ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  363ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  341ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  367ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  334ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  368ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  502ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  751ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  321ms
 ✓ src/App.test.tsx (17 tests) 2056ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  505ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2826ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  448ms
 ✓ src/App.shell.test.tsx (34 tests) 1074ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  312ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1047ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 781ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  376ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 796ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 650ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  366ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 790ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 557ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  378ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 557ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 494ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  346ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 429ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  339ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 377ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 405ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 426ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 413ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 281ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 304ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 163ms
 ✓ src/App.inspector.test.tsx (3 tests) 327ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 78ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 50ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 66337ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9079ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3918ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7370ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4082ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2606ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2608ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2126ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1367ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2138ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  779ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3731ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2077ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  757ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2130ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3087ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  924ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  931ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3379ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3504ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3129ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3501ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  839ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  604ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  761ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  389ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  516ms

 Test Files  69 passed (69)
      Tests  1707 passed (1707)
   Start at  01:03:51
   Duration  66.94s (transform 4.44s, setup 0ms, collect 17.15s, tests 98.01s, environment 49.62s, prepare 12.56s)

