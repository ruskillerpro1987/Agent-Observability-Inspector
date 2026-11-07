Дата: 2026-11-07
Коммит: c6903ca  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1598 passed, 0 failed · exit 0 · RUN-2783


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit31.test.ts (33 tests) 78ms
 ✓ src/analysis/audit214.test.ts (73 tests) 141ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 336ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 417ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  369ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 202ms
 ✓ src/analysis/audit.test.ts (170 tests) 124ms
 ✓ src/analysis/audit216.test.ts (35 tests) 57ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 56ms
 ✓ src/analysis/audit33.test.ts (21 tests) 187ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 36ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/findings.test.ts (55 tests) 34ms
 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1507ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  340ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1542ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  386ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1562ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9810ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  411ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  460ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  480ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  322ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  360ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  387ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  361ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  660ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  575ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  307ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  651ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  303ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  701ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  366ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  382ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  300ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  487ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  347ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  395ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  772ms
 ✓ src/App.test.tsx (17 tests) 1873ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  433ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2773ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  508ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 914ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1054ms
 ✓ src/App.shell.test.tsx (34 tests) 1127ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  329ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 807ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  365ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 833ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 685ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  366ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 413ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 572ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  311ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 576ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  374ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 511ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  376ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 488ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 449ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 428ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 335ms
 ✓ src/App.inspector.test.tsx (3 tests) 449ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  345ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 491ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  330ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 262ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 161ms
 ✓ tests/themes.test.ts (31 tests) 27ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 69ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 52ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 66179ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8921ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3104ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7913ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3455ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2642ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2644ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2181ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1419ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2250ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  811ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3873ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2164ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  777ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2178ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3254ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  959ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  954ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3517ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3346ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3050ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3377ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  790ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  595ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  949ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  513ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  538ms

 Test Files  65 passed (65)
      Tests  1598 passed (1598)
   Start at  01:50:21
   Duration  66.92s (transform 4.88s, setup 0ms, collect 16.30s, tests 97.95s, environment 45.73s, prepare 11.51s)

