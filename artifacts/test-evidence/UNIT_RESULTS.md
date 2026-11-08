Дата: 2026-11-08
Коммит: e9a5f87  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1828 passed, 0 failed · exit 0 · RUN-3121


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/auditCli.test.ts (47 tests) 280ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 866ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  813ms
 ✓ src/analysis/audit33.test.ts (21 tests) 340ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 655ms
 ✓ src/analysis/audit216.test.ts (35 tests) 69ms
 ✓ src/analysis/audit.test.ts (170 tests) 151ms
 ✓ src/analysis/audit34.test.ts (27 tests) 170ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 153ms
 ✓ src/analysis/audit31.test.ts (33 tests) 81ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 109ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 48ms
 ✓ src/analysis/audit214.test.ts (73 tests) 224ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 143ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ tests/ansi.test.ts (42 tests) 41ms
 ✓ src/analysis/findings.test.ts (55 tests) 31ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ src/analysis/audit217.test.ts (13 tests) 29ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 9491ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  373ms
   ✓ fixture_sidecars.mjs: поиск > F2: пустая/несуществующая папка по умолчанию → код 0  465ms
   ✓ fixture_sidecars.mjs: поиск > F3: -wal и -shm найдены: строки «sidecar: путь (размер B)», итог, код 3, файлы целы  651ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  544ms
   ✓ fixture_sidecars.mjs: поиск > F5: поиск рекурсивный (вложенные папки и верхний уровень tests/fixtures)  523ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  584ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  834ms
   ✓ fixture_sidecars.mjs: поиск > F8: сортировка по полному пути (а не порядок обхода): «a.db-wal» раньше «a/x.db-wal»  481ms
   ✓ fixture_sidecars.mjs: поиск > F9: по умолчанию просматривается ровно tests/fixtures, соседние папки — нет  528ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C1: пустой -wal и -shm удаляются, .db не тронут байт в байт, код 0  537ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C2: только -shm без -wal тоже удаляется  317ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C3: непустой -wal НЕ удаляется (может хранить данные), его -shm тоже остаётся, код 4  465ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C4: смесь — чистится только то, что безопасно; непарные и чужие файлы не затронуты  755ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  1362ms
   ✓ fixture_sidecars.mjs: аргументы > A1: неизвестный аргумент → код 1, сообщение в stderr, ничего не удалено  536ms
   ✓ fixture_sidecars.mjs: аргументы > A2: --dir без значения → код 1  513ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2346ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  530ms
   ✓ StepStream: виртуализация > S6: прокрутка вниз заменяет окно: начала уже нет, в DOM карточки из глубины  337ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2562ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  494ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  305ms
   ✓ StepStream: выбор шага > F8b: выбор считается по idx, а не по позиции: при idx 100, 103, 106… помечена именно выбранная карточка  352ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 23831ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  685ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  780ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  780ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  920ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  660ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  855ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  886ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  1935ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  1508ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  748ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  1893ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  1041ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  1844ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  658ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  788ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  1127ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  770ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  1135ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  694ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  785ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  602ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  1439ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  1290ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2736ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  510ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 4161ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  674ms
 ✓ src/App.test.tsx (17 tests) 4155ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  768ms
   ✓ App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве  350ms
   ✓ App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл»  302ms
   ✓ App: открытие произвольного .db > A16: «Закрыть файл» возвращает панель к подсказке и убирает секцию  409ms
   ✓ App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии  371ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1762ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  437ms
 ✓ src/App.shell.test.tsx (34 tests) 2118ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  495ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1994ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  844ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 2017ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  586ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1265ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  611ms
   ✓ SessionPane: лента шагов > P5: переключение на другую сессию начинает ленту с начала, а не с прежней позиции прокрутки  303ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1555ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  401ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 895ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  619ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 741ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  443ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 1125ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  817ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 973ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  719ms
 ✓ src/App.inspector.test.tsx (3 tests) 678ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  497ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 902ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  534ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 735ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  497ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 1055ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  706ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 901ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  502ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 494ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  429ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 263ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 672ms
   ✓ SessionPane: структура для вёрстки > L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)  576ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 88ms
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 78ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 128149ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  28549ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  15090ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  9364ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4531ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  3822ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3926ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3024ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2044ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3402ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1294ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  6617ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3055ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1125ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3875ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  7317ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2017ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1609ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  5686ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  6176ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4994ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  5512ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1271ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  1084ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  1429ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  608ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  726ms

 Test Files  73 passed (73)
      Tests  1828 passed (1828)
   Start at  18:01:18
   Duration  129.73s (transform 21.40s, setup 0ms, collect 44.26s, tests 201.54s, environment 95.72s, prepare 24.31s)

