Дата: 2026-11-14
Коммит: 5fe243f  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2661 passed, 0 failed · exit 0 · RUN-4606


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 9090ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  359ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  365ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  389ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  347ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  345ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  361ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  321ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  653ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  666ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  359ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  721ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  302ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  669ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  303ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  355ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  324ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  594ms
 ✓ tests/repo_check_real.test.ts (3 tests) 8810ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2521ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1952ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3715ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/telemetry_cli.test.ts (7 tests) 2637ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  435ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  351ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  314ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  595ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  649ms
 ✓ tests/repo_reader.test.ts (8 tests) 3671ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  630ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  309ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  398ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 13914ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1797ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1526ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  10589ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2284ms
 ✓ tests/aoi_mcp_cli.test.ts (5 tests) 2133ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  445ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  821ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  464ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 16233ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5795ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5537ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4898ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1792ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  784ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1006ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1157ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1132ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1381ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1376ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 985ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 1948ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  569ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  492ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  478ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 547ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  482ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 318ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 659ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 243ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 164ms
 ✓ src/analysis/audit33.test.ts (21 tests) 122ms
 ✓ src/analysis/audit34.test.ts (27 tests) 123ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 98ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 88ms
 ✓ src/analysis/audit214.test.ts (73 tests) 89ms
 ✓ src/analysis/integrity.test.ts (71 tests) 122ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 94ms
 ✓ src/analysis/audit31.test.ts (33 tests) 73ms
 ✓ src/analysis/audit.test.ts (170 tests) 92ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 67ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 68ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 63ms
 ✓ src/analysis/audit216.test.ts (35 tests) 60ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 64ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 37ms
 ✓ src/analysis/audit319.test.ts (17 tests) 35ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 33ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 31ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 32ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 28ms
 ✓ tests/app_css.test.ts (55 tests) 27ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/mcpServer.test.ts (21 tests) 27ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 26ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 23ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 27220ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  7535ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6840ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6909ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5934ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 16ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1896ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  333ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1618ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  348ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1925ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  434ms
 ✓ src/App.test.tsx (17 tests) 1849ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  405ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3219ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  430ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1176ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  330ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1100ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  330ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1359ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  398ms
 ✓ src/App.shell.test.tsx (34 tests) 1235ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  411ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 839ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 962ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  392ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 951ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 689ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  497ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 908ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  443ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 515ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  309ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 572ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  317ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 604ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  602ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 643ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 650ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  307ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 631ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  342ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 433ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 549ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  378ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 532ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  512ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 510ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 414ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 480ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 356ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 436ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 400ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 441ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  340ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 453ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  303ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 378ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  377ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 402ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 337ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 330ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 397ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 340ms
 ✓ src/App.inspector.test.tsx (3 tests) 370ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 363ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  362ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 331ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 301ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 171ms
 ✓ tests/layout_72b.test.tsx (4 tests) 251ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 97ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 41ms
 ✓ tests/themes.test.ts (31 tests) 25ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 82669ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  6330ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2320ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4087ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5557ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4585ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4288ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3588ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2476ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3183ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1683ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5906ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3105ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1747ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3412ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5050ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1543ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1503ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  5169ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  5232ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4978ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4105ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  816ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  571ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  649ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  332ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  448ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 112030ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  10670ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  8499ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  8790ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  11930ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  11612ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7851ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1224ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8189ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8547ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7135ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3508ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3510ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1254ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  987ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3935ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3991ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4135ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  684ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  782ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  779ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  768ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  785ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  768ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  636ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  691ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  365ms

 Test Files  146 passed (146)
      Tests  2661 passed (2661)
   Start at  21:04:53
   Duration  112.67s (transform 5.78s, setup 0ms, collect 40.41s, tests 324.62s, environment 141.41s, prepare 29.59s)

