Дата: 2026-11-13
Коммит: 40281f4  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2414 passed, 0 failed · exit 0 · RUN-4262


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10260ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  465ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  335ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  353ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  377ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  330ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  320ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  375ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  730ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  747ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  395ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  828ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  479ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  728ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  343ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  389ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  328ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  337ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  341ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  306ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  709ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  468ms
 ✓ tests/repo_check_real.test.ts (3 tests) 10600ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2540ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2206ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4853ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/telemetry_cli.test.ts (7 tests) 2955ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  424ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  430ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  382ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  676ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  745ms
 ✓ tests/repo_reader.test.ts (8 tests) 8597ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  358ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  708ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  1154ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  387ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  610ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  2496ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 5286ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  554ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  354ms
   ✓ fixture_sidecars.mjs: поиск > F9: по умолчанию просматривается ровно tests/fixtures, соседние папки — нет  2010ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  395ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1681ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1676ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 3107ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1492ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1613ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 24217ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2793ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2649ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  18773ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1539ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1509ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 2009ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  510ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 1015ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 297ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 559ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  503ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 246ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 106ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 183ms
 ✓ src/analysis/audit34.test.ts (27 tests) 149ms
 ✓ src/analysis/audit33.test.ts (21 tests) 130ms
 ✓ src/analysis/integrity.test.ts (71 tests) 118ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 28370ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  8859ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  10714ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  8795ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 130ms
 ✓ src/analysis/audit214.test.ts (73 tests) 98ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 78ms
 ✓ src/analysis/audit.test.ts (170 tests) 130ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 73ms
 ✓ src/analysis/audit31.test.ts (33 tests) 81ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 36ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 84ms
 ✓ src/analysis/audit216.test.ts (35 tests) 67ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 65ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 55ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 50ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 49ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 37ms
 ✓ src/analysis/audit319.test.ts (17 tests) 40ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 39ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 37ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 34ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 27ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 37ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 22ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 27ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 23ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 23ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 24ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 22ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1477ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1592ms
 ✓ src/App.test.tsx (17 tests) 2114ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  469ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2746ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  402ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1472ms
 ✓ src/App.shell.test.tsx (34 tests) 1274ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  381ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1232ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  311ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 986ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  341ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 52499ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  12014ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  12589ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  13086ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  14808ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 979ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 925ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1018ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  572ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 647ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  304ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 595ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  348ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 638ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  374ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 676ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  476ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 541ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  368ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 508ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  374ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 590ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  367ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 693ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  352ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 676ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  675ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 632ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 449ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 503ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  377ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 443ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  334ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 525ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  327ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 437ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 491ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  305ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 399ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 435ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  433ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 378ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  324ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 325ms
 ✓ src/App.inspector.test.tsx (3 tests) 435ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  324ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 90ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 142ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 46ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 113968ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  10291ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3753ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  8507ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  9904ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  9711ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  11373ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  9324ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  6736ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3598ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1123ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5001ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2814ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1066ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2924ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  4270ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1302ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1266ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4561ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4316ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4002ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4349ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1012ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  752ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  895ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  511ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  601ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 154893ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  19210ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  15497ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  21537ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  19591ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  9433ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6468ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  977ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7236ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6926ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9442ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  5020ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  5022ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1692ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1390ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5565ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5576ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5845ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  884ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1084ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1009ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1077ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1092ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  1061ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  864ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  912ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  478ms

 Test Files  124 passed (124)
      Tests  2414 passed (2414)
   Start at  19:14:42
   Duration  155.56s (transform 8.83s, setup 0ms, collect 28.86s, tests 451.77s, environment 72.01s, prepare 22.64s)

