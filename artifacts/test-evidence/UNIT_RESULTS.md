Дата: 2026-11-11
Коммит: deadbbd  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2140 passed, 0 failed · exit 0 · RUN-3658


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/codeLayers.test.ts (72 tests) 556ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  496ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 207ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 297ms
 ✓ src/analysis/integrity.test.ts (71 tests) 141ms
 ✓ src/analysis/audit33.test.ts (21 tests) 124ms
 ✓ src/analysis/audit214.test.ts (73 tests) 102ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 128ms
 ✓ src/analysis/audit34.test.ts (27 tests) 144ms
 ✓ src/analysis/audit.test.ts (170 tests) 88ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 76ms
 ✓ src/analysis/audit31.test.ts (33 tests) 65ms
 ✓ src/analysis/audit216.test.ts (35 tests) 54ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3650ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  454ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  421ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 91ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 63ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 69ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 60ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 71ms
 ✓ tests/ansi.test.ts (42 tests) 42ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 37ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 38ms
 ✓ src/analysis/audit319.test.ts (17 tests) 39ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 41ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 38ms
 ✓ src/analysis/behavior.test.ts (46 tests) 44ms
 ✓ src/analysis/findings.test.ts (55 tests) 31ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 36ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 27ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ tests/app_css.test.ts (52 tests) 25ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 22ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 14ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10598ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  347ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  413ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  360ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  392ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  387ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  422ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  379ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  716ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  816ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  457ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  775ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  456ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  814ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  384ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  345ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  351ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  378ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  391ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  380ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  719ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  345ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1579ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  316ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1670ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  481ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1589ms
 ✓ src/App.test.tsx (17 tests) 1998ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  526ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2944ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  449ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1019ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  312ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1208ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  336ms
 ✓ src/App.shell.test.tsx (34 tests) 1062ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  403ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 765ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 656ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  357ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 628ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  349ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 459ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 869ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 477ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  324ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 495ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  337ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 419ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 459ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 457ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  332ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 311ms
 ✓ src/App.inspector.test.tsx (3 tests) 344ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 335ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 283ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 186ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 97ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 56ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 33687ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  10309ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  9011ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  9966ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  4399ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 74616ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  10451ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4020ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7315ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  9337ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  3039ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2487ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2075ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1437ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2271ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  835ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3861ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2152ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  839ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2235ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3153ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  936ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  988ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3562ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3520ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3291ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3608ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  825ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  635ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  797ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  405ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  536ms

 Test Files  89 passed (89)
      Tests  2140 passed (2140)
   Start at  19:56:29
   Duration  75.22s (transform 6.34s, setup 0ms, collect 20.38s, tests 146.05s, environment 49.24s, prepare 16.27s)

