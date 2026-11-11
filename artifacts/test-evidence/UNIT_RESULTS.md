Дата: 2026-11-11
Коммит: 178b7d7  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2108 passed, 0 failed · exit 0 · RUN-3489


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/audit33.test.ts (21 tests) 123ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 192ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 374ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 597ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  549ms
 ✓ src/analysis/integrity.test.ts (71 tests) 128ms
 ✓ src/analysis/audit214.test.ts (73 tests) 101ms
 ✓ src/analysis/audit34.test.ts (27 tests) 123ms
 ✓ src/analysis/audit.test.ts (170 tests) 84ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 118ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 87ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 71ms
 ✓ src/analysis/audit216.test.ts (35 tests) 69ms
 ✓ src/analysis/audit31.test.ts (33 tests) 78ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 72ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 62ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 49ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3549ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  405ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  515ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 38ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 48ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/behavior.test.ts (46 tests) 36ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 32ms
 ✓ src/analysis/findings.test.ts (55 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 36ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ src/analysis/audit319.test.ts (17 tests) 42ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 32ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 31ms
 ✓ tests/app_css.test.ts (52 tests) 26ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 14ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 11551ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  439ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  365ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  454ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  406ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  389ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  358ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  397ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  787ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  718ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  361ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  840ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  342ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  815ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  357ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  349ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  308ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  392ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  369ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  434ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  450ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  414ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  1118ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  682ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1864ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  306ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  320ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1867ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  453ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2147ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  339ms
 ✓ src/App.test.tsx (17 tests) 2738ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  481ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3610ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  490ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1457ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  475ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 839ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 887ms
 ✓ src/App.shell.test.tsx (34 tests) 1141ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  357ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 843ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  310ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 748ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  414ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 605ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  445ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 614ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  325ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 494ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  329ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 551ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  418ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 546ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  340ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 426ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 470ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  308ms
 ✓ src/App.inspector.test.tsx (3 tests) 406ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 287ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 339ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 85ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 340ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 213ms
 ✓ tests/themes.test.ts (31 tests) 27ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 49ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 71859ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  10048ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  5474ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  7973ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5930ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  2498ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2420ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1939ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1375ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2160ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  818ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3842ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2140ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  773ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2224ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3114ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  923ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  943ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3453ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4127ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3109ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3456ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  858ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  585ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  795ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  393ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  486ms

 Test Files  86 passed (86)
      Tests  2108 passed (2108)
   Start at  06:37:46
   Duration  72.58s (transform 6.20s, setup 0ms, collect 20.88s, tests 113.62s, environment 54.75s, prepare 16.98s)

