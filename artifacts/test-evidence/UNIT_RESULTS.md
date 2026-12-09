Дата: 2026-12-09
Коммит: b4eaafa  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 5107 passed, 0 failed · exit 0 · RUN-9777


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7585ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  307ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  347ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  563ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  585ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  606ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  374ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  554ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  474ms
Switched to a new branch 'feature'
 ✓ tests/repo_check_real.test.ts (3 tests) 8546ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2400ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2051ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3651ms
Switched to branch 'main'
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 10945ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1390ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1313ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  8190ms
 ✓ tests/repo_reader.test.ts (8 tests) 3098ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  548ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  334ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 2932ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  790ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1409ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  552ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 13264ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4299ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4243ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4663ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2556ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  389ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  417ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  546ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  614ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3872ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  311ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  671ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  982ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  684ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  303ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  915ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3161ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  594ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1968ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2347ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  347ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  573ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  545ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  578ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2235ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2208ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  670ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  551ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  878ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1749ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  630ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  331ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  784ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1892ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  846ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1045ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1574ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1143ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  384ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1465ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1460ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1151ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1117ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 911ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 622ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  323ms
 ✓ src/demo/demo80.test.ts (26 tests) 477ms
 ✓ src/analysis/commits956.test.ts (20 tests) 1272ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4  341ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  748ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 459ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  413ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 546ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 344ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  342ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 396ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  394ms
 ✓ src/analysis/process957.test.ts (21 tests) 339ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 369ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  364ms
 ✓ src/analysis/claims951.test.ts (128 tests) 301ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 338ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 303ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 258ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 340ms
 ✓ src/analysis/process938.test.ts (22 tests) 383ms
 ✓ src/analysis/testPatterns968.test.ts (34 tests) 434ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 24748ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5467ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  5480ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6757ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6944ms
 ✓ src/analysis/process939.test.ts (16 tests) 352ms
 ✓ src/analysis/quote950.test.ts (39 tests) 324ms
 ✓ src/analysis/audit958.test.ts (37 tests) 357ms
 ✓ src/analysis/audit928.test.ts (37 tests) 320ms
 ✓ src/analysis/journals964.test.ts (59 tests) 201ms
 ✓ src/analysis/process955.test.ts (22 tests) 262ms
 ✓ src/analysis/capture970.test.ts (22 tests) 265ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 227ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 251ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 187ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 161ms
 ✓ src/analysis/runs960.test.ts (35 tests) 148ms
 ✓ src/analysis/silencer969.test.ts (28 tests) 161ms
 ✓ src/analysis/protected946.test.ts (22 tests) 132ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 253ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 198ms
 ✓ src/analysis/integrity.test.ts (71 tests) 192ms
 ✓ src/analysis/audit34.test.ts (27 tests) 146ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 239ms
 ✓ src/analysis/audit33.test.ts (21 tests) 111ms
 ✓ src/analysis/audit.test.ts (170 tests) 72ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 114ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 111ms
 ✓ src/analysis/audit214.test.ts (73 tests) 117ms
 ✓ tests/docs_guide.test.ts (100 tests) 134ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 155ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 133ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 110ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 118ms
 ✓ src/analysis/claims953.test.ts (36 tests) 96ms
 ✓ src/analysis/duration971.test.ts (61 tests) 95ms
 ✓ src/analysis/process936.test.ts (18 tests) 81ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 77ms
 ✓ src/analysis/audit931.test.ts (16 tests) 103ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 75ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 102ms
 ✓ src/analysis/audit31.test.ts (33 tests) 80ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 69ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 89ms
 ✓ src/analysis/process940.test.ts (14 tests) 72ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 63ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 55ms
 ✓ src/analysis/audit216.test.ts (35 tests) 59ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 57ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 58ms
 ✓ src/analysis/loaded961.test.ts (39 tests) 58ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 55ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 58ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 58ms
 ✓ src/analysis/audit929.test.ts (27 tests) 51ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 50ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 53ms
 ✓ src/analysis/loaded963.test.ts (26 tests) 56ms
 ✓ src/analysis/role935.test.ts (17 tests) 43ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 49ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 52ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 40ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 42ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 43ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 43ms
 ✓ src/analysis/audit319.test.ts (17 tests) 52ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 42ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 46ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 44ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 43ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 42ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 36ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 39ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 39ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 36ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 41ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 40ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 36ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 34ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 35ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 33ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 31ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 39ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 34ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 40ms
 ✓ tests/app_css.test.ts (55 tests) 32ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 30ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 33ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 36ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 35ms
 ✓ src/analysis/audit958.extra.test.ts (1 test) 29ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/behavior.test.ts (46 tests) 34ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 34ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 34ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 31ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 42ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 33ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 29ms
 ✓ src/analysis/read43.test.ts (35 tests) 28ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 26ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 26ms
 ✓ tests/app_css81.test.ts (41 tests) 24ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 23ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 25ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 27ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 19ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 24ms
 ✓ src/analysis/process930.test.ts (22 tests) 28ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 23ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 22ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 19ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 21ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 21ms
 ✓ src/analysis/journals964.extra.test.ts (2 tests) 17ms
 ✓ tests/app_css83.test.ts (13 tests) 16ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 22ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ tests/app_css82.test.ts (18 tests) 14ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 13ms
 ✓ tests/app_css85.test.ts (8 tests) 12ms
 ✓ tests/codicons84.test.ts (8 tests) 13ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 20ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 17ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 11ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 16ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ tests/app_css84.test.ts (8 tests) 13ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/app_css87.test.ts (7 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/app_css88.test.ts (7 tests) 10ms
 ✓ tests/app_css89.test.ts (6 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/app_css814.test.ts (6 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 14ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 23ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/app_css813.test.ts (7 tests) 11ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 9ms
 ✓ tests/app_css810.test.ts (5 tests) 9ms
 ✓ tests/telemetry_report.test.ts (2 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/app_css811.test.ts (3 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ tests/app_css86.test.ts (4 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 5ms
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

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act
An update to SessionContent inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3105ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  349ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 3174ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  475ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1827ms
 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 3224ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  737ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  425ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  388ms
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 3511ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  1245ms
   ✓ 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же  468ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  829ms
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 4967ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  370ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  679ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 2261ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  346ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  324ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  320ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 2926ms
   ✓ «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  435ms
   ✓ «Аудит» 8.11 — «Без замечаний» > Q4 строки те же, что в отчёте: видимые и свёрнутые вместе — все строки раздела, порядок внутри каждой части прежний  304ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием  391ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 3050ms
   ✓ §7.14: SubagentsPanel (§4) > T7.14.1: idle и loading показывают только status «Загрузка баз сабов…» внутри региона  351ms
   ✓ §7.14: SubagentsPanel (§4) > T7.14.3: success на 99115745 — шапка, разделы, 4 карточки, клики по шагам, строки без шага, h4, списки и заявления  445ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка  427ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  503ms
 ✓ src/App.icons84.test.tsx (12 tests) 3363ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  1210ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  732ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1982ms
 ✓ src/App.test.tsx (17 tests) 2483ms
   ✓ App: каркас и запуск > A1: без заголовка и подзаголовка (шаг 8.8), боковая панель и панель сессии на месте  456ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2427ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  348ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2672ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  556ms
   ✓ StepStream: виртуализация > S8: прокрутка обратно наверх возвращает начало  308ms
 ✓ src/App.design83.test.tsx (15 tests) 2458ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  1553ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  605ms
 ✓ src/App.design88.test.tsx (7 tests) 1462ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > H3 кнопка панели сессий остаётся первой и слева после сворачивания и разворачивания  315ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище  399ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 618ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  304ms
 ✓ src/App.shell.test.tsx (34 tests) 932ms
 ✓ src/App.verdict84.test.tsx (3 tests) 757ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  454ms
 ✓ src/App.design87.test.tsx (22 tests) 1395ms
   ✓ 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  439ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 964ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 435ms
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 1074ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 770ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  384ms
 ✓ src/App.layout82.test.tsx (11 tests) 947ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  350ms
 ✓ src/App.audit83.test.tsx (8 tests) 957ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 501ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  329ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 757ms
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 721ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 981ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 813ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  394ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 555ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  371ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 481ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 911ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 774ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 523ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  303ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 518ms
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 578ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 474ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 525ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 413ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 566ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 527ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  361ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 558ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  448ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 612ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  610ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 471ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 563ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 678ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  658ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 519ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  326ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 849ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  367ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 409ms
   ✓ SessionPane: структура для вёрстки > L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)  354ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 727ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  393ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 597ms
   ✓ StepInspector 8.5 — 4.2: разметка вкладок для шага 1 из REAL_STEPS > у каждой из 4 вкладок ровно 2 дочерних узла (значок и span.inspector-tab__label), точный outerHTML, title, textContent и доступное имя  398ms
 ✓ src/App.design81.test.tsx (7 tests) 866ms
   ✓ Разметка шага 8.1 — 4.1: App.tsx > у header шапки окна класс app-header, и этот класс ровно у одного элемента во всём окне  308ms
 ✓ src/App.header814.test.tsx (5 tests) 417ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 435ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 500ms
   ✓ StepRow 7.2-B: однострочный вид, стили, проблемы и индекс вызовов > инлайн-стили однострочной строки соответствуют п.2.1  379ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 578ms
   ✓ DiffViewer (B5) > D1: Full — секция «Просмотр файла» с заголовком-путём и строками diff-line по lineDiff  413ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 606ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  604ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 516ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  363ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 435ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  302ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 572ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  571ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 420ms
   ✓ StepCard 7.2-B: кнопка «Весь вывод» > появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult  403ms
 ✓ src/App.inspector.test.tsx (3 tests) 372ms
 ✓ tests/layout_72b.test.tsx (4 tests) 313ms
   ✓ ширина инспектора 7.2-B: useLayoutStore и App > App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px  302ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 161ms
 ✓ src/demo/demo812.test.ts (8 tests) 81ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 131ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 57ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 102ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 59ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 65ms
 ✓ tests/themes.test.ts (31 tests) 36ms
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 44ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 120283ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4631ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1706ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3301ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5297ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5053ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5474ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4573ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2853ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  4753ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1776ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  13044ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  4118ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1694ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  6774ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  8142ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2494ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  2209ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  9641ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  19061ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4768ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4759ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1104ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  824ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  989ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  394ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  501ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 149635ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  7940ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  7685ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  10530ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  16529ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  20047ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  13180ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1923ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  22481ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  12145ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  9218ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3765ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3852ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1402ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1091ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3946ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3752ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4000ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  630ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  742ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  807ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  721ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  706ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  548ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  598ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  310ms

 Test Files  298 passed (298)
      Tests  5107 passed (5107)
   Start at  19:08:58
   Duration  150.17s (transform 16.61s, setup 0ms, collect 64.32s, tests 458.68s, environment 132.31s, prepare 49.20s)

