Дата: 2026-11-25
Коммит: e0d9fc1  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4391 passed, 0 failed · exit 0 · RUN-8531


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8687ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  359ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  362ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  339ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  368ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  334ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  376ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  642ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  687ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  341ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  644ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  637ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  307ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  574ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9309ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2642ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2065ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4009ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 3995ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  400ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  627ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  470ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 14045ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1742ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1462ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  10783ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3603ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  317ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  601ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  940ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  555ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  910ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 16447ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5226ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5388ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5769ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3468ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  934ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1666ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  699ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2995ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  439ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  439ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  301ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  717ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  362ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  729ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3454ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  668ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2240ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2665ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  332ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2644ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  353ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  713ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  665ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  636ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2479ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  793ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  663ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  922ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2369ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1217ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1150ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1673ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  560ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  811ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1247ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1222ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1708ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1266ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  390ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1887ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1882ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1102ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 620ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  320ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 616ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 476ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  420ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 394ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  391ms
 ✓ src/demo/demo80.test.ts (26 tests) 481ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 391ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  388ms
 ✓ src/analysis/claims951.test.ts (128 tests) 250ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 311ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  305ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 259ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 318ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 221ms
 ✓ src/analysis/process939.test.ts (16 tests) 261ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 200ms
 ✓ src/analysis/process938.test.ts (22 tests) 245ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 169ms
 ✓ src/analysis/quote950.test.ts (39 tests) 198ms
 ✓ src/analysis/audit928.test.ts (37 tests) 171ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 161ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 175ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 152ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 123ms
 ✓ src/analysis/audit34.test.ts (27 tests) 118ms
 ✓ src/analysis/audit33.test.ts (21 tests) 125ms
 ✓ src/analysis/protected946.test.ts (22 tests) 144ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 126ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 111ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 114ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 123ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 87ms
 ✓ src/analysis/process955.test.ts (22 tests) 194ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 104ms
 ✓ src/analysis/integrity.test.ts (71 tests) 115ms
 ✓ src/analysis/audit214.test.ts (73 tests) 109ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 29969ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  7203ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  7109ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7945ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  7617ms
 ✓ src/analysis/claims953.test.ts (36 tests) 114ms
 ✓ src/analysis/audit931.test.ts (16 tests) 91ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 80ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 102ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 102ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 78ms
 ✓ src/analysis/process936.test.ts (18 tests) 89ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 79ms
 ✓ src/analysis/audit31.test.ts (33 tests) 77ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 78ms
 ✓ src/analysis/audit.test.ts (170 tests) 82ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 70ms
 ✓ src/analysis/process940.test.ts (14 tests) 83ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 67ms
 ✓ src/analysis/audit216.test.ts (35 tests) 74ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 55ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 51ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 51ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 65ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 52ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 58ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 54ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 50ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 42ms
 ✓ src/analysis/audit929.test.ts (27 tests) 51ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 46ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 44ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 41ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 58ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 42ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 44ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 43ms
 ✓ src/analysis/audit319.test.ts (17 tests) 44ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 50ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 52ms
 ✓ src/analysis/role935.test.ts (17 tests) 44ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 41ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 33ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 39ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 39ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 41ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 36ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 36ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 36ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 34ms
 ✓ tests/ansi.test.ts (42 tests) 33ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 33ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 34ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 32ms
 ✓ src/analysis/behavior.test.ts (46 tests) 31ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 29ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 32ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 31ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 29ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 29ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 31ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 31ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 30ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 25ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 29ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 27ms
 ✓ tests/app_css.test.ts (55 tests) 29ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 23ms
 ✓ src/analysis/read43.test.ts (35 tests) 25ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 25ms
 ✓ tests/app_css81.test.ts (41 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 21ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 24ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 22ms
 ✓ src/analysis/process930.test.ts (22 tests) 19ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 22ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 20ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 21ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 20ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 17ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 17ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 17ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 14ms
 ✓ tests/app_css82.test.ts (18 tests) 15ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 12ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/paths.test.ts (88 tests) 13ms
 ✓ tests/app_css83.test.ts (13 tests) 12ms
 ✓ tests/codicons84.test.ts (8 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/app_css85.test.ts (8 tests) 11ms
 ✓ tests/app_css87.test.ts (7 tests) 10ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 9ms
 ✓ tests/app_css84.test.ts (8 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 5ms
 ✓ tests/app_css86.test.ts (4 tests) 6ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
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

 ✓ src/demo/demoMain80.test.tsx (5 tests) 2050ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  379ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  315ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  368ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2434ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2: загрузка только после клика «Сабы», без повторной загрузки при возврате, другая сессия → новая загрузка  371ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/App.icons84.test.tsx (12 tests) 2758ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  886ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  729ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 3376ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  807ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.4: idx не равен позиции (idx = 2 * позиция) → прокрутка по позиции в массиве  300ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  436ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  382ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3597ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  344ms
 ✓ src/App.test.tsx (17 tests) 1773ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  318ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1739ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  338ms
 ✓ src/App.design83.test.tsx (15 tests) 1599ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  1000ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  368ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1397ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1658ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  305ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1156ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  302ms
 ✓ src/App.design87.test.tsx (22 tests) 1401ms
   ✓ 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  360ms
 ✓ src/App.layout82.test.tsx (11 tests) 1102ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  368ms
 ✓ src/App.shell.test.tsx (34 tests) 1112ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  314ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 922ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  308ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 856ms
 ✓ src/App.audit83.test.tsx (8 tests) 824ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 802ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 795ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  393ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 751ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 805ms
 ✓ src/App.verdict84.test.tsx (3 tests) 844ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  495ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 667ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  337ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 589ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  392ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 572ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 495ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  494ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 542ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  355ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 498ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  329ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 407ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 465ms
 ✓ src/App.design81.test.tsx (7 tests) 474ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 452ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 485ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 429ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 460ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  441ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 437ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 475ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 409ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  318ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 360ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 301ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 391ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 460ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 399ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  398ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 332ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 337ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 397ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 328ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  326ms
 ✓ src/App.inspector.test.tsx (3 tests) 319ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 297ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 342ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 244ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 120ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 246ms
 ✓ tests/layout_72b.test.tsx (4 tests) 235ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 164ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 98ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 57ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 94043ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5797ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2322ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4462ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6330ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5724ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5532ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4064ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3096ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  4463ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1644ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  8133ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  5195ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1817ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  5096ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  7039ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2241ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  2225ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  7050ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3118ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2746ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2987ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  700ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  524ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  653ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  317ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  442ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 123373ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  10300ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  9781ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  11197ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  15007ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  16657ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11404ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1888ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8210ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4792ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6596ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3491ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3528ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1247ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  986ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3921ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3936ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4063ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  644ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  760ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  747ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  739ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  778ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  751ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  581ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  652ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  338ms

 Test Files  261 passed (261)
      Tests  4391 passed (4391)
   Start at  12:13:24
   Duration  123.92s (transform 11.98s, setup 0ms, collect 43.86s, tests 390.17s, environment 83.11s, prepare 38.06s)

