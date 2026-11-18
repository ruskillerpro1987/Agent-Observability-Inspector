Дата: 2026-11-18
Коммит: 85ab9cc  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2986 passed, 0 failed · exit 0 · RUN-5629


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7481ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  530ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  535ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  328ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  566ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  566ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  497ms
 ✓ tests/repo_check_real.test.ts (3 tests) 7304ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1967ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1547ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3263ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 3460ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  559ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  406ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3230ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  536ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  831ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  525ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  831ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 11844ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1452ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1299ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  9006ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2563ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  368ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  765ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  597ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  554ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2894ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  390ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  504ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  346ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  691ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  305ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  652ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2846ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  355ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 15333ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4535ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5017ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5707ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1572ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  592ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  700ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1255ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1230ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1518ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1513ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1906ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  968ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  936ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 369ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  366ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 505ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  455ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 634ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1142ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 308ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  305ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 230ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 283ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 214ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 160ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 118ms
 ✓ src/analysis/audit33.test.ts (21 tests) 115ms
 ✓ src/analysis/audit34.test.ts (27 tests) 122ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 126ms
 ✓ src/analysis/integrity.test.ts (71 tests) 100ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 86ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 92ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 85ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 90ms
 ✓ src/analysis/audit214.test.ts (73 tests) 87ms
 ✓ src/analysis/audit.test.ts (170 tests) 90ms
 ✓ src/analysis/audit31.test.ts (33 tests) 70ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 75ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 122ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 71ms
 ✓ src/analysis/audit216.test.ts (35 tests) 62ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 52ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 73ms
 ✓ src/analysis/audit319.test.ts (17 tests) 37ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 48ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 53ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 46ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 44ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 39ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 42ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 74ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 36ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 39ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 41ms
 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 41ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 43ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 41ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 28ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 34ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 34ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 34ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 30ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 33ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 32ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 31ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 29ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 32ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 28ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 26011ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5919ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6406ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7590ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6001ms
 ✓ src/analysis/audit217.test.ts (13 tests) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 28ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 29ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 26ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 30ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 28ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 25ms
 ✓ tests/app_css.test.ts (55 tests) 28ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 22ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 21ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 37ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 43ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 18ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 19ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 25ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 14ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1342ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1587ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  336ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1655ms
 ✓ src/App.test.tsx (17 tests) 1688ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  394ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2844ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  460ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 960ms
 ✓ src/App.shell.test.tsx (34 tests) 1012ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1179ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  334ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 916ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  314ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 710ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 757ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 715ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  380ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 745ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 464ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 482ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  331ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 586ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 628ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  357ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 619ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  424ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 602ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  381ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 439ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  438ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 387ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 367ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 344ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 407ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  388ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 468ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 512ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 495ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 485ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 395ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 361ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 358ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 379ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 378ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 337ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  336ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 319ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 385ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  383ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 426ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  364ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 362ms
 ✓ src/App.inspector.test.tsx (3 tests) 367ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 242ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 113ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 238ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 151ms
 ✓ tests/layout_72b.test.tsx (4 tests) 223ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 52ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 74677ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4895ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2067ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3892ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6161ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4724ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4585ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3218ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2526ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3899ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1292ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  6501ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  4205ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1481ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4004ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5109ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1010ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  882ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  2791ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2902ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2578ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2847ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  659ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  479ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  636ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  389ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  484ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 103044ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  9126ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  9157ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  8625ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  12320ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  13462ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7106ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  694ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4392ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4741ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6656ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3372ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3347ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1141ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  940ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3837ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3705ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3871ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  640ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  739ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  680ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  797ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  851ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  824ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  611ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  661ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  370ms

 Test Files  186 passed (186)
      Tests  2986 passed (2986)
   Start at  12:27:11
   Duration  103.52s (transform 6.82s, setup 0ms, collect 28.24s, tests 302.98s, environment 63.37s, prepare 25.71s)

