Дата: 2026-11-18
Коммит: 530b0d7  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 3075 passed, 0 failed · exit 0 · RUN-5830


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7694ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  353ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  313ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  536ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  540ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  589ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  606ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  317ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  309ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  504ms
 ✓ tests/repo_check_real.test.ts (3 tests) 7500ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1898ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1542ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3508ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 3579ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  346ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  552ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  381ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  427ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3249ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  476ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  909ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  495ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  810ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 12471ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1470ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1217ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  9724ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 14472ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4651ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4810ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4955ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2468ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2415ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  355ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  350ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  368ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  577ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  521ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2268ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  339ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  511ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  526ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  607ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1433ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1428ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1664ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  591ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  360ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  709ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1995ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1064ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  929ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1140ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1115ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 522ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 452ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  401ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 340ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  337ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 863ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 248ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 302ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 535ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 237ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 125ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 195ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 109ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 120ms
 ✓ src/analysis/audit34.test.ts (27 tests) 109ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 151ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 92ms
 ✓ src/analysis/integrity.test.ts (71 tests) 89ms
 ✓ src/analysis/audit33.test.ts (21 tests) 120ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 109ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 87ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 85ms
 ✓ src/analysis/audit.test.ts (170 tests) 76ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 74ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 71ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 71ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 64ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 54ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 51ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 47ms
 ✓ src/analysis/audit216.test.ts (35 tests) 56ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 45ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 61ms
 ✓ src/analysis/audit214.test.ts (73 tests) 91ms
 ✓ src/analysis/audit31.test.ts (33 tests) 71ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 40ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 39ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 47ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 40ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 40ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 45ms
 ✓ src/analysis/audit319.test.ts (17 tests) 36ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 40ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 40ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 34ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 37ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 37ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 29ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 31ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 24857ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  6494ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6266ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6584ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5429ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 30ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 32ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 33ms
 ✓ src/analysis/behavior.test.ts (46 tests) 34ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 32ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 30ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 31ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 29ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 30ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 29ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 52ms
 ✓ src/analysis/audit217.test.ts (13 tests) 30ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 29ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 27ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 29ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 23ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 23ms
 ✓ tests/app_css.test.ts (55 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 21ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 22ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 22ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 19ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 18ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 20ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 17ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1398ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1258ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1419ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  314ms
 ✓ src/App.test.tsx (17 tests) 1482ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  341ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2452ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  319ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 916ms
 ✓ src/App.shell.test.tsx (34 tests) 947ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1020ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  306ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 835ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  306ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 616ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 729ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 498ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  353ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 779ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 724ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  353ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 405ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 447ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 436ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 444ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  442ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 506ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 361ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 398ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 461ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 423ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  403ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 460ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 316ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 349ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 349ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 469ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  317ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 376ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  301ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 334ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 281ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 297ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 350ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 317ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 307ms
 ✓ src/App.inspector.test.tsx (3 tests) 345ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 307ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 310ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  309ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 238ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 300ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 94ms
 ✓ tests/layout_72b.test.tsx (4 tests) 213ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 162ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 225ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 40ms
 ✓ tests/themes.test.ts (31 tests) 28ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 68886ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5486ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2171ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4037ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5650ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4395ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4034ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2988ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2151ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3311ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1336ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5771ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3223ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1339ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3634ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  4904ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  833ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  732ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2674ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2595ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2381ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2616ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  617ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  475ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  577ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  361ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 94817ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  9295ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  8525ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  8115ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  11019ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  11594ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6774ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  597ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4159ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4196ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5781ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3176ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3150ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1103ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  908ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3520ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3531ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3668ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  586ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  678ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  662ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  670ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  681ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  661ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  532ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  574ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  314ms

 Test Files  192 passed (192)
      Tests  3075 passed (3075)
   Start at  18:59:24
   Duration  95.28s (transform 6.40s, setup 0ms, collect 27.17s, tests 284.02s, environment 58.50s, prepare 24.95s)

