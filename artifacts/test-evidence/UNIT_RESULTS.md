Дата: 2026-11-16
Коммит: bf457ad  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2941 passed, 0 failed · exit 0 · RUN-5321


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/repo_check_real.test.ts (3 tests) 7014ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1836ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1525ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3194ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7928ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  446ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  303ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  579ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  544ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  539ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  681ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  512ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 10285ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1289ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1127ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  7791ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3093ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  518ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  768ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  451ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  799ms
 ✓ tests/repo_reader.test.ts (8 tests) 2880ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  520ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  417ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 12609ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  3915ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4237ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4372ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2808ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  366ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  366ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  324ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  710ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  333ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  701ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2643ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  367ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  352ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  675ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  612ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  631ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1497ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1492ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2947ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  382ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2036ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  903ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1131ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1134ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1259ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1232ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1704ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  607ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  307ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  786ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 586ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  532ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 365ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  362ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 330ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  328ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 498ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 321ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 380ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  375ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 217ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 312ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 154ms
 ✓ src/analysis/audit34.test.ts (27 tests) 151ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 137ms
 ✓ src/analysis/audit.test.ts (170 tests) 120ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 104ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 174ms
 ✓ src/analysis/audit33.test.ts (21 tests) 177ms
 ✓ src/analysis/integrity.test.ts (71 tests) 127ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 108ms
 ✓ src/analysis/audit214.test.ts (73 tests) 119ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 119ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 75ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 78ms
 ✓ src/analysis/audit31.test.ts (33 tests) 76ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 75ms
 ✓ src/analysis/audit216.test.ts (35 tests) 61ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 39ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 98ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 54ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 58ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 46ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 47ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 38ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 42ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 41ms
 ✓ src/analysis/behavior.test.ts (46 tests) 32ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 40ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 40ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 42ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 35ms
 ✓ src/analysis/audit319.test.ts (17 tests) 38ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 47ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 35ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 38ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 24742ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5225ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  5298ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6960ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  7162ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 31ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 34ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 36ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 33ms
 ✓ src/analysis/audit217.test.ts (13 tests) 35ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 30ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 31ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 30ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ tests/app_css.test.ts (55 tests) 26ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 28ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 32ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 23ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 22ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 36ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 20ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 22ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 14ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 15ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1947ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  380ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1972ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  313ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  307ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1513ms
 ✓ src/App.test.tsx (17 tests) 1838ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  427ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3497ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  440ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1039ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1205ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1135ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  346ms
 ✓ src/App.shell.test.tsx (34 tests) 1104ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  366ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 757ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  388ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1102ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  343ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1120ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 850ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  435ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1162ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 629ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  432ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 731ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  396ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 676ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  440ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 635ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  420ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 649ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 660ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  659ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 563ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  331ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 683ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  483ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 539ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  315ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 701ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  403ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 440ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 479ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  318ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 570ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  551ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 448ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 629ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  330ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 527ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  388ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 387ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  386ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 450ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 367ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 493ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  365ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 402ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  400ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 441ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 533ms
 ✓ src/App.inspector.test.tsx (3 tests) 416ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  312ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 397ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  329ms
 ✓ tests/layout_72b.test.tsx (4 tests) 316ms
   ✓ ширина инспектора 7.2-B: useLayoutStore и App > App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px  306ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 348ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 197ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 322ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 47ms
 ✓ tests/themes.test.ts (31 tests) 23ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 78655ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4274ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1854ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3327ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5502ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5041ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5685ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4449ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3025ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3934ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1440ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  7456ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  4274ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1572ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  5308ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  6556ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1059ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  722ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2500ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2766ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2450ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2518ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  701ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  518ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  653ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  320ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  423ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 106165ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  7725ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  7927ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  10276ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  14037ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  14814ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9998ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  601ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  3988ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4327ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6030ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3263ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3274ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1242ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  955ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3646ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3612ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3895ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  584ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  664ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  957ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1126ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  764ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  682ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  511ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  569ms

 Test Files  179 passed (179)
      Tests  2941 passed (2941)
   Start at  16:54:28
   Duration  106.91s (transform 8.11s, setup 0ms, collect 30.69s, tests 311.30s, environment 80.69s, prepare 30.75s)

