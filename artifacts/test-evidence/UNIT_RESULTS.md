Дата: 2026-11-19
Коммит: 06cdb42  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 3200 passed, 0 failed · exit 0 · RUN-6142


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/repo_check_real.test.ts (3 tests) 6648ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1801ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1469ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  2951ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7241ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  562ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  531ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  562ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  620ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  456ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3012ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  479ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  773ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  496ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  726ms
 ✓ tests/repo_reader.test.ts (8 tests) 3140ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  319ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  541ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  375ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 11490ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1355ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1328ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  8728ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 1970ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  471ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  497ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  421ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2195ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  386ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  315ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  476ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  519ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 13472ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4393ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4402ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4616ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 1892ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1183ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1178ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1540ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  740ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  798ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1474ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  513ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  669ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1088ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1064ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 537ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 515ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 431ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  385ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 943ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 306ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  304ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 322ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  320ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 264ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 234ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 155ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 242ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 142ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 110ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 116ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 115ms
 ✓ src/analysis/integrity.test.ts (71 tests) 108ms
 ✓ src/analysis/audit34.test.ts (27 tests) 104ms
 ✓ src/analysis/audit33.test.ts (21 tests) 108ms
 ✓ src/analysis/audit214.test.ts (73 tests) 91ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 145ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 74ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 93ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 90ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 70ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 88ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 67ms
 ✓ src/analysis/audit.test.ts (170 tests) 87ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 76ms
 ✓ src/analysis/audit31.test.ts (33 tests) 66ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 70ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 63ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 52ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 62ms
 ✓ src/analysis/audit216.test.ts (35 tests) 55ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 59ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 51ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 53ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 52ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 50ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 53ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 48ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 38ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 40ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 41ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 39ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 41ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 38ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 47ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 38ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 37ms
 ✓ src/analysis/audit319.test.ts (17 tests) 37ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 22891ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5770ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  5914ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  5796ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5317ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 35ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 43ms
 ✓ tests/ansi.test.ts (42 tests) 39ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 38ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 31ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 31ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 31ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 31ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 30ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 28ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 34ms
 ✓ src/analysis/audit217.test.ts (13 tests) 35ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 19ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 28ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 29ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 28ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 28ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 28ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 29ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 27ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 26ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 25ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 24ms
 ✓ tests/app_css.test.ts (55 tests) 27ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 26ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 21ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 23ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 19ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 19ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 18ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 15ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 14ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 20ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 12ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1137ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1455ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1478ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  361ms
 ✓ src/App.test.tsx (17 tests) 1499ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2556ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  316ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 941ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 880ms
 ✓ src/App.shell.test.tsx (34 tests) 882ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 683ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 776ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 715ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 521ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 762ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 702ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  340ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 388ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 490ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 469ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  310ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 457ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 421ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  401ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 430ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 375ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 410ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 417ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  416ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 387ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 416ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 391ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 388ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 363ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 356ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 298ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 343ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 359ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 337ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 313ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 273ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 329ms
 ✓ src/App.inspector.test.tsx (3 tests) 308ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 294ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 299ms
 ✓ tests/layout_72b.test.tsx (4 tests) 226ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 86ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 137ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 254ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 227ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 48ms
 ✓ tests/themes.test.ts (31 tests) 24ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 67421ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4732ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1783ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3523ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  4958ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4273ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4022ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3031ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2390ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3271ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1321ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5793ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3408ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1478ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3562ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5070ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1061ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  790ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2615ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2654ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2398ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2628ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  621ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  487ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  592ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  364ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 94075ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  8328ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  7714ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  7989ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  11017ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  11761ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7126ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  630ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4169ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4226ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5872ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3289ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3252ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1167ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  927ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3596ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3581ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3682ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  588ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  670ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  681ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  673ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  701ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  668ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  525ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  613ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  308ms

 Test Files  200 passed (200)
      Tests  3200 passed (3200)
   Start at  10:44:50
   Duration  94.54s (transform 6.36s, setup 0ms, collect 27.48s, tests 274.33s, environment 59.00s, prepare 25.58s)

