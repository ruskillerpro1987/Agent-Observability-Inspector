Дата: 2026-11-11
Коммит: 8e7f09f  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2088 passed, 0 failed · exit 0 · RUN-3431


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit34.test.ts (27 tests) 137ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 179ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 287ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 497ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  444ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 95ms
 ✓ src/analysis/audit33.test.ts (21 tests) 101ms
 ✓ src/analysis/integrity.test.ts (71 tests) 98ms
 ✓ src/analysis/audit214.test.ts (73 tests) 95ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 69ms
 ✓ src/analysis/audit.test.ts (170 tests) 89ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 56ms
 ✓ src/analysis/audit31.test.ts (33 tests) 72ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 52ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2533ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 57ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 67ms
 ✓ src/analysis/audit216.test.ts (35 tests) 58ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 42ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 67ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 27ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 29ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 25ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 27ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 18ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9008ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  350ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  345ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  332ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  328ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  360ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  370ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  708ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  660ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  362ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  725ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  334ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  766ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  305ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  310ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  536ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1363ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  309ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1514ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  482ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1670ms
 ✓ src/App.test.tsx (17 tests) 2108ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  373ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 976ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2990ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  364ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 867ms
 ✓ src/App.shell.test.tsx (34 tests) 1111ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 981ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 847ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  353ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 730ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  388ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 558ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  411ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 428ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  304ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 472ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 432ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 455ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 413ms
 ✓ src/App.inspector.test.tsx (3 tests) 410ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  306ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 366ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  319ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 458ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  308ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 385ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 269ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 89ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 207ms
 ✓ tests/themes.test.ts (31 tests) 22ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 34ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 64036ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  7356ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2764ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6052ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  7569ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2493ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2488ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1954ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1311ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2192ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  838ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3497ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2068ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  713ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2106ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2989ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  901ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  914ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3262ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3313ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3037ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3280ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  827ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  557ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  736ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  353ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  462ms

 Test Files  84 passed (84)
      Tests  2088 passed (2088)
   Start at  01:23:37
   Duration  64.61s (transform 4.18s, setup 0ms, collect 17.49s, tests 98.42s, environment 48.21s, prepare 15.02s)

