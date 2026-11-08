Дата: 2026-11-08
Коммит: 47c37d8  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1779 passed, 0 failed · exit 0 · RUN-3096


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/codeLayers.test.ts (72 tests) 517ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  463ms
 ✓ src/analysis/audit34.test.ts (27 tests) 253ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 546ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 370ms
 ✓ src/analysis/audit33.test.ts (21 tests) 234ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 181ms
 ✓ src/analysis/audit.test.ts (170 tests) 144ms
 ✓ src/analysis/audit214.test.ts (73 tests) 205ms
 ✓ src/analysis/audit31.test.ts (33 tests) 76ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 74ms
 ✓ src/analysis/audit216.test.ts (35 tests) 65ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 47ms
 ✓ tests/ansi.test.ts (42 tests) 42ms
 ✓ src/analysis/behavior.test.ts (46 tests) 39ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 45ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ src/analysis/audit217.test.ts (13 tests) 35ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 21ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 20ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 12752ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  853ms
   ✓ fixture_sidecars.mjs: поиск > F2: пустая/несуществующая папка по умолчанию → код 0  918ms
   ✓ fixture_sidecars.mjs: поиск > F3: -wal и -shm найдены: строки «sidecar: путь (размер B)», итог, код 3, файлы целы  713ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  773ms
   ✓ fixture_sidecars.mjs: поиск > F5: поиск рекурсивный (вложенные папки и верхний уровень tests/fixtures)  754ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  764ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  2200ms
   ✓ fixture_sidecars.mjs: поиск > F8: сортировка по полному пути (а не порядок обхода): «a.db-wal» раньше «a/x.db-wal»  548ms
   ✓ fixture_sidecars.mjs: поиск > F9: по умолчанию просматривается ровно tests/fixtures, соседние папки — нет  449ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C1: пустой -wal и -shm удаляются, .db не тронут байт в байт, код 0  567ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C2: только -shm без -wal тоже удаляется  897ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C3: непустой -wal НЕ удаляется (может хранить данные), его -shm тоже остаётся, код 4  551ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C4: смесь — чистится только то, что безопасно; непарные и чужие файлы не затронуты  516ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  856ms
   ✓ fixture_sidecars.mjs: аргументы > A1: неизвестный аргумент → код 1, сообщение в stderr, ничего не удалено  969ms
   ✓ fixture_sidecars.mjs: аргументы > A2: --dir без значения → код 1  394ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2770ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  820ms
   ✓ StepStream: виртуализация > S6: прокрутка вниз заменяет окно: начала уже нет, в DOM карточки из глубины  437ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2836ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  712ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 3443ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  941ms
   ✓ StepStream: фиксированная высота карточек > F3: длинные и короткие шаги дают одну и ту же высоту ленты  312ms
   ✓ StepStream: фиксированная высота карточек > F5: позиции не зависят от прокрутки глубоко: на отметке 100000 первая карточка стоит на своём i × 64  401ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  313ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  314ms
 ✓ src/App.test.tsx (17 tests) 4361ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  724ms
   ✓ App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве  483ms
   ✓ App: выбор сессии из списка > A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз  307ms
   ✓ App: выбор сессии из списка > A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI)  395ms
   ✓ App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя  321ms
   ✓ App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии  335ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 32683ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  1350ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  1281ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  894ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  898ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  973ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  1463ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  817ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  1782ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  1646ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  1014ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  1892ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  1033ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  1581ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  1134ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  1385ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  1888ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  1515ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  1164ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  964ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  1322ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  1780ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  3553ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  1346ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 6805ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  1171ms
   ✓ AuditPanel: корень и итог > A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 3 (папка агента не в счёт)  352ms
   ✓ AuditPanel: корень и итог > A6: другой корень меняет результат (всё внутри проекта стало «вне»)  549ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1620ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  451ms
 ✓ src/App.shell.test.tsx (34 tests) 2300ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  867ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1952ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  474ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1790ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  662ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 1216ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  785ms
   ✓ AuditPanel: блок кнопок копирования > B2: блок — прямой ребёнок страницы: после строки счётчиков и до «Задание»  304ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1532ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  610ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1346ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  604ms
   ✓ SessionPane: лента шагов > P5: переключение на другую сессию начинает ленту с начала, а не с прежней позиции прокрутки  368ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 786ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  528ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 787ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  511ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 1132ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  615ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 888ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  649ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 693ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  379ms
 ✓ src/App.inspector.test.tsx (3 tests) 716ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  455ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 503ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  333ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 618ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  369ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 575ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  432ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 603ms
   ✓ SessionPane: структура для вёрстки > L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)  493ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 89ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 235ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 79ms
 ✓ tests/themes.test.ts (31 tests) 35ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 160964ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  41210ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  19848ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3317ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4441ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5531ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4669ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3390ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2007ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2846ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1085ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4508ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2475ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  922ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3461ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  6494ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2685ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  2119ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  8217ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  7371ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  7495ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  9222ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  2972ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  3938ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  4480ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  3077ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  3177ms

 Test Files  72 passed (72)
      Tests  1779 passed (1779)
   Start at  16:05:21
   Duration  162.92s (transform 29.66s, setup 0ms, collect 55.47s, tests 249.31s, environment 107.93s, prepare 25.82s)

