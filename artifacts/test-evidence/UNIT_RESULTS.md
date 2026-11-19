Дата: 2026-11-19
Коммит: 5ba1c2e  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 3304 passed, 0 failed · exit 0 · RUN-6339


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8118ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  354ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  309ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  330ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  304ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  606ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  624ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  616ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  300ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  659ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  537ms
 ✓ tests/repo_check_real.test.ts (3 tests) 7568ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1934ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1626ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3531ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3275ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  532ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  839ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  556ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  312ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  789ms
 ✓ tests/repo_reader.test.ts (8 tests) 3603ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  304ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  756ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  359ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 13205ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1525ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1476ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  10121ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2291ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  360ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  338ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  511ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  560ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2154ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  312ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  536ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  523ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  486ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2028ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 15807ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5192ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5574ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4956ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1657ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  755ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  900ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1528ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  531ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  715ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1114ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1089ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1322ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1317ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 512ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 525ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 918ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 463ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  418ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 289ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 361ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  359ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 305ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  302ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 265ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 214ms
 ✓ src/analysis/audit928.test.ts (37 tests) 143ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 154ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 159ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 139ms
 ✓ src/analysis/audit34.test.ts (27 tests) 124ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 135ms
 ✓ src/analysis/audit214.test.ts (73 tests) 93ms
 ✓ src/analysis/audit33.test.ts (21 tests) 113ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 117ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 131ms
 ✓ src/analysis/integrity.test.ts (71 tests) 113ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 101ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 93ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 95ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 96ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 66ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 67ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 75ms
 ✓ src/analysis/audit.test.ts (170 tests) 81ms
 ✓ src/analysis/audit31.test.ts (33 tests) 71ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 64ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 66ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 73ms
 ✓ src/analysis/audit216.test.ts (35 tests) 66ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 58ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 50ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 52ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 53ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 50ms
 ✓ src/analysis/audit931.test.ts (16 tests) 90ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 44ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 46ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 46ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 41ms
 ✓ src/analysis/audit929.test.ts (27 tests) 45ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 41ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 42ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 43ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 41ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 41ms
 ✓ src/analysis/audit319.test.ts (17 tests) 38ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 37ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 37ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 38ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 26099ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  6846ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6822ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6433ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5906ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 39ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 32ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 31ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 60ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 34ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 35ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ src/analysis/audit217.test.ts (13 tests) 31ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 30ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 32ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 32ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 31ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 27ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 28ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 27ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 29ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 28ms
 ✓ tests/app_css.test.ts (55 tests) 25ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 26ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 25ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 24ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 20ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 20ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 21ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 20ms
 ✓ src/analysis/process930.test.ts (22 tests) 19ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 17ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 15ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 7ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1199ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1508ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  392ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1475ms
 ✓ src/App.test.tsx (17 tests) 1576ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  331ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2546ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  349ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 761ms
 ✓ src/App.shell.test.tsx (34 tests) 968ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1062ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  318ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 790ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 678ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 734ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 663ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  343ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 727ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 447ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 472ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 455ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 465ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  310ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 441ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 375ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 396ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  395ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 407ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 379ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 351ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 384ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  365ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 386ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 352ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 420ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 427ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  334ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 345ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 338ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 339ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 313ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 356ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 391ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 295ms
 ✓ src/App.inspector.test.tsx (3 tests) 310ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 298ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 307ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  306ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 304ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  302ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 239ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 86ms
 ✓ tests/layout_72b.test.tsx (4 tests) 248ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 241ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 132ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 120ms
 ✓ tests/themes.test.ts (31 tests) 27ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 76535ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5440ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2324ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4174ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5296ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4636ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4538ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3647ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2610ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3977ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1585ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  7878ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  4087ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1485ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4536ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  4138ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  810ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  836ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2933ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2936ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2671ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3025ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  709ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  512ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  695ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  322ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  407ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 105202ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  10081ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  8147ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  9143ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  13736ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  14782ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  5693ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  686ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4650ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4764ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6500ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3434ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3405ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1198ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1019ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3827ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3846ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4019ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  644ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  714ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  716ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  732ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  797ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  750ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  579ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  650ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  335ms

 Test Files  206 passed (206)
      Tests  3304 passed (3304)
   Start at  21:27:04
   Duration  105.74s (transform 7.38s, setup 0ms, collect 30.45s, tests 305.89s, environment 61.75s, prepare 28.69s)

