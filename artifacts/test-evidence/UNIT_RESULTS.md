Дата: 2026-11-24
Коммит: cee6959  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4325 passed, 0 failed · exit 0 · RUN-8343


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10247ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  374ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  369ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  358ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  363ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  311ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  310ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  359ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  614ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  715ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  342ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  663ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  303ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  744ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  383ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  1037ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  371ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  408ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  371ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  301ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  348ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  595ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  313ms
Switched to a new branch 'feature'
 ✓ tests/repo_check_real.test.ts (3 tests) 10919ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2595ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2199ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  5314ms
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 3214ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  544ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  407ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 14982ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1688ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1456ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  11757ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3260ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  505ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  835ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  465ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  873ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 17490ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5418ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6916ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5091ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3011ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  565ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1969ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2454ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  456ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  322ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  544ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  590ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3162ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  949ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1429ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  608ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2195ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2210ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  347ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  513ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  528ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  521ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1712ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  851ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  859ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2025ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  568ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  544ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  815ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1657ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  585ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  325ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  741ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1380ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1025ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  309ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1124ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1092ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1294ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1290ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 521ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 472ms
 ✓ src/demo/demo80.test.ts (26 tests) 451ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 905ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 344ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  341ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 313ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  310ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 251ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 455ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  401ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 260ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 248ms
 ✓ src/analysis/process939.test.ts (16 tests) 221ms
 ✓ src/analysis/claims951.test.ts (128 tests) 236ms
 ✓ src/analysis/quote950.test.ts (39 tests) 172ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 239ms
 ✓ src/analysis/process938.test.ts (22 tests) 187ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 192ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 173ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 172ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 134ms
 ✓ src/analysis/audit928.test.ts (37 tests) 157ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 139ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 136ms
 ✓ src/analysis/audit33.test.ts (21 tests) 118ms
 ✓ src/analysis/audit34.test.ts (27 tests) 116ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 119ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 118ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 103ms
 ✓ src/analysis/protected946.test.ts (22 tests) 117ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 27725ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  8010ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6915ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7038ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  5665ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 104ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 93ms
 ✓ src/analysis/audit931.test.ts (16 tests) 100ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 118ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 92ms
 ✓ src/analysis/claims953.test.ts (36 tests) 92ms
 ✓ src/analysis/audit31.test.ts (33 tests) 87ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 94ms
 ✓ src/analysis/integrity.test.ts (71 tests) 93ms
 ✓ src/analysis/audit214.test.ts (73 tests) 99ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 77ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 60ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 74ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 68ms
 ✓ src/analysis/audit.test.ts (170 tests) 79ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 80ms
 ✓ src/analysis/process936.test.ts (18 tests) 74ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 65ms
 ✓ src/analysis/process940.test.ts (14 tests) 63ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 83ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 53ms
 ✓ src/analysis/audit216.test.ts (35 tests) 60ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 57ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 54ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 55ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 46ms
 ✓ src/analysis/audit929.test.ts (27 tests) 51ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 55ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 41ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 48ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 45ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 41ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 50ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 41ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 45ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 42ms
 ✓ src/analysis/audit319.test.ts (17 tests) 39ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 43ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 43ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 38ms
 ✓ src/analysis/role935.test.ts (17 tests) 40ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 40ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 36ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 38ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 37ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 33ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 32ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 36ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 30ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 35ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 31ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 34ms
 ✓ src/analysis/behavior.test.ts (46 tests) 30ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 28ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 31ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 31ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 31ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ tests/app_css.test.ts (55 tests) 29ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 27ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 30ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 28ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 29ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 26ms
 ✓ src/analysis/read43.test.ts (35 tests) 25ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 26ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 24ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 22ms
 ✓ tests/app_css81.test.ts (41 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 21ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 22ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 20ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ src/analysis/process930.test.ts (22 tests) 21ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 19ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 20ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 18ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 17ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 16ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 16ms
 ✓ tests/codicons84.test.ts (8 tests) 12ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ tests/app_css82.test.ts (18 tests) 14ms
 ✓ tests/app_css83.test.ts (13 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 8ms
 ✓ tests/app_css84.test.ts (8 tests) 12ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 4ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 3ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0
A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:

await act(() => ...)

stderr | src/components/subagents/subagents101c2.test.tsx > §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.2: шаг уже выбран при монтировании ленты → лента сразу прокручена к нему и карточка в DOM
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.3: видимый целиком шаг (5 вверху и 290 после прокрутки), null и отсутствующий idx не меняют scrollTop
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.4: idx не равен позиции (idx = 2 * позиция) → прокрутка по позиции в массиве
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/demo/demoMain80.test.tsx (5 tests) 1706ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  311ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  310ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  309ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/App.test.tsx (17 tests) 1642ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  321ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2056ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2595ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  317ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 2838ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  631ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  347ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  344ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1568ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1647ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  368ms
 ✓ src/App.design83.test.tsx (15 tests) 1298ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  786ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1205ms
 ✓ src/App.icons84.test.tsx (12 tests) 2324ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  746ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  661ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 931ms
 ✓ src/App.shell.test.tsx (34 tests) 851ms
 ✓ src/App.layout82.test.tsx (11 tests) 917ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  331ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 818ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 811ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 681ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 687ms
 ✓ src/App.audit83.test.tsx (8 tests) 755ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 719ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 734ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  359ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 485ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 476ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  336ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 494ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 504ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  310ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 504ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 418ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  416ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 421ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 445ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 409ms
 ✓ src/App.design81.test.tsx (7 tests) 398ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 410ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  390ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 397ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 445ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 429ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 362ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 343ms
 ✓ src/App.verdict84.test.tsx (3 tests) 642ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  377ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 318ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 386ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 338ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 321ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 292ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 295ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 320ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 326ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  325ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 278ms
 ✓ src/App.inspector.test.tsx (3 tests) 337ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 327ms
 ✓ tests/layout_72b.test.tsx (4 tests) 223ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 244ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 218ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 99ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 136ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 46ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 117ms
 ✓ tests/themes.test.ts (31 tests) 21ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 80284ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5532ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4246ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3697ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5507ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  4627ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4117ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3318ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2267ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3660ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1330ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5766ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3069ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1344ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3823ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5204ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1821ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1600ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  5522ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  5979ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2499ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2663ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  609ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  479ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  625ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  366ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 107065ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  12098ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  8349ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  8360ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  11705ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  11279ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8338ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1301ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9236ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5184ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5902ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3310ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3264ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1133ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  928ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3553ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3595ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3689ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  618ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  699ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  692ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  669ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  710ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  660ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  535ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  598ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  313ms

 Test Files  255 passed (255)
      Tests  4325 passed (4325)
   Start at  14:38:24
   Duration  107.62s (transform 8.52s, setup 0ms, collect 37.66s, tests 348.12s, environment 73.61s, prepare 33.75s)

