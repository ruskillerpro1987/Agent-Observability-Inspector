Дата: 2026-11-19
Коммит: 5caa81e  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 3265 passed, 0 failed · exit 0 · RUN-6249


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/repo_check_real.test.ts (3 tests) 6776ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1869ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1438ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3017ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7408ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  328ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  560ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  558ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  305ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  538ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  578ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  492ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3018ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  500ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  813ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  491ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  708ms
 ✓ tests/repo_reader.test.ts (8 tests) 3230ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  544ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  348ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 11264ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1426ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1263ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  8500ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 13152ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4359ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4345ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4385ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2066ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  352ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  499ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  464ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  485ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2335ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  404ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  327ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  487ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  564ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 1975ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1617ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  770ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  845ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1223ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1219ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1139ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1114ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1470ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  519ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  307ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  641ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 553ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 533ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 478ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  430ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 848ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 286ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 319ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  317ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 273ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 249ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 160ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 219ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 139ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 121ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 158ms
 ✓ src/analysis/audit33.test.ts (21 tests) 127ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 113ms
 ✓ src/analysis/audit34.test.ts (27 tests) 112ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 96ms
 ✓ src/analysis/integrity.test.ts (71 tests) 94ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 83ms
 ✓ src/analysis/audit214.test.ts (73 tests) 91ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 71ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 103ms
 ✓ src/analysis/audit.test.ts (170 tests) 74ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 101ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 77ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 79ms
 ✓ src/analysis/audit928.test.ts (37 tests) 152ms
 ✓ src/analysis/audit31.test.ts (33 tests) 69ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 70ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 61ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 53ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 68ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 73ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 60ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 62ms
 ✓ src/analysis/audit216.test.ts (35 tests) 70ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 52ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 58ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 61ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 43ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 44ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 46ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 40ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 40ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 39ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 42ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 41ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 38ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 37ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 22798ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5767ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  5743ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6040ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5140ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/audit319.test.ts (17 tests) 38ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 36ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 35ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 35ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 30ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 32ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 33ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 31ms
 ✓ src/analysis/behavior.test.ts (46 tests) 29ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 29ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 30ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 30ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 28ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 28ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 28ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/audit929.test.ts (27 tests) 51ms
 ✓ tests/app_css.test.ts (55 tests) 24ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 26ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 26ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 23ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 22ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 21ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 20ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 21ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 21ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 17ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 17ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 16ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/sessions_contract.test.ts (9 tests) 9ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 5ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1178ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1429ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  366ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1453ms
 ✓ src/App.test.tsx (17 tests) 1474ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  307ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2506ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  311ms
 ✓ src/App.shell.test.tsx (34 tests) 911ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1017ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 873ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 805ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 681ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 531ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 726ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 704ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  331ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 737ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  316ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 400ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 451ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 459ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 442ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 520ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  378ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 469ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  466ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 444ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 505ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 446ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 467ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  448ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 480ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  333ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 422ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 423ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 385ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 409ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 331ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 368ms
 ✓ src/App.inspector.test.tsx (3 tests) 318ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 311ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 378ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 300ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 326ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 296ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 303ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  301ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 289ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 232ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 89ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 247ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 137ms
 ✓ tests/layout_72b.test.tsx (4 tests) 207ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 40ms
 ✓ tests/themes.test.ts (31 tests) 25ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 67613ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4562ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1790ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3557ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4600ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4183ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3890ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3065ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2120ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3361ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1257ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5650ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3319ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1226ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4037ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5699ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1520ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  884ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2631ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2607ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2383ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2611ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  631ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  473ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  602ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  375ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 93747ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  8347ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  7377ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  7765ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  10625ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  11188ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8770ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  677ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4167ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4177ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5802ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3208ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3154ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1110ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  904ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3502ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3561ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3673ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  589ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  656ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  675ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  674ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  680ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  687ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  526ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  588ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  312ms

 Test Files  203 passed (203)
      Tests  3265 passed (3265)
   Start at  15:38:57
   Duration  94.22s (transform 6.25s, setup 0ms, collect 27.72s, tests 275.32s, environment 59.89s, prepare 26.10s)

