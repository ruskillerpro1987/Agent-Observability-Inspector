Дата: 2026-12-08
Коммит: 5607f3d  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4946 passed, 0 failed · exit 0 · RUN-9688


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8778ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  372ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  335ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  331ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  339ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  368ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  389ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  643ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  659ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  357ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  700ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  677ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  332ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  533ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9827ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2749ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2275ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4284ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3421ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  985ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1599ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  600ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 13090ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1667ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1353ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  9989ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 4009ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  319ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  626ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1165ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  656ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  950ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 15431ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4875ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5004ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5470ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3367ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  627ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2158ms
 ✓ tests/repo_reader.test.ts (8 tests) 4098ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  346ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  733ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  302ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  500ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2880ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  390ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  357ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  741ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  773ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  612ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2801ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  437ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  380ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  323ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  605ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  332ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  703ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2434ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  723ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  719ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  888ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2218ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1757ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  623ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  844ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1723ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  837ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  884ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1538ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1108ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  381ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1512ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1507ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1327ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1300ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 595ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1204ms
 ✓ src/analysis/commits956.test.ts (20 tests) 1265ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4  339ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  732ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 475ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 327ms
 ✓ src/demo/demo80.test.ts (26 tests) 550ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 565ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  501ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 387ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  384ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 356ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  351ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 328ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 467ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  464ms
 ✓ src/analysis/claims951.test.ts (128 tests) 265ms
 ✓ src/analysis/testPatterns968.test.ts (34 tests) 284ms
 ✓ src/analysis/process939.test.ts (16 tests) 299ms
 ✓ src/analysis/process957.test.ts (21 tests) 359ms
 ✓ src/analysis/process938.test.ts (22 tests) 254ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 27089ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  6356ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6751ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7075ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6767ms
 ✓ src/analysis/audit958.test.ts (37 tests) 263ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 284ms
 ✓ src/analysis/quote950.test.ts (39 tests) 239ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 297ms
 ✓ src/analysis/process955.test.ts (22 tests) 227ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 182ms
 ✓ src/analysis/audit928.test.ts (37 tests) 199ms
 ✓ src/analysis/journals964.test.ts (59 tests) 165ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 219ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 179ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 196ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 165ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 151ms
 ✓ src/analysis/runs960.test.ts (35 tests) 133ms
 ✓ src/analysis/protected946.test.ts (22 tests) 184ms
 ✓ src/analysis/silencer969.test.ts (28 tests) 177ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 135ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 121ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 111ms
 ✓ src/analysis/audit33.test.ts (21 tests) 122ms
 ✓ src/analysis/audit214.test.ts (73 tests) 106ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 121ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 113ms
 ✓ src/analysis/process936.test.ts (18 tests) 92ms
 ✓ src/analysis/audit216.test.ts (35 tests) 66ms
 ✓ src/analysis/integrity.test.ts (71 tests) 117ms
 ✓ src/analysis/audit34.test.ts (27 tests) 152ms
 ✓ src/analysis/claims953.test.ts (36 tests) 99ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 78ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 103ms
 ✓ src/analysis/audit931.test.ts (16 tests) 103ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 88ms
 ✓ src/analysis/capture970.test.ts (22 tests) 194ms
 ✓ src/analysis/audit31.test.ts (33 tests) 79ms
 ✓ src/analysis/loaded961.test.ts (39 tests) 80ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 81ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 57ms
 ✓ src/analysis/audit.test.ts (170 tests) 87ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 89ms
 ✓ src/analysis/process940.test.ts (14 tests) 90ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 85ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 57ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 80ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 70ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 65ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 65ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 51ms
 ✓ src/analysis/loaded963.test.ts (26 tests) 62ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 50ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 62ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 54ms
 ✓ src/analysis/audit929.test.ts (27 tests) 56ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 51ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 55ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 46ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 43ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 39ms
 ✓ src/analysis/audit319.test.ts (17 tests) 43ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 41ms
 ✓ src/analysis/role935.test.ts (17 tests) 45ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 45ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 47ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 43ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 46ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 44ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 42ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 59ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 40ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 38ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 44ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 34ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 34ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 33ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 37ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 34ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 32ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 33ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 32ms
 ✓ src/analysis/audit217.test.ts (13 tests) 38ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 31ms
 ✓ src/analysis/behavior.test.ts (46 tests) 32ms
 ✓ tests/app_css.test.ts (55 tests) 32ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 30ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 34ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 34ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 32ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 31ms
 ✓ src/analysis/audit958.extra.test.ts (1 test) 28ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 33ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 32ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 32ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 27ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 26ms
 ✓ tests/app_css81.test.ts (41 tests) 28ms
 ✓ src/analysis/read43.test.ts (35 tests) 27ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 27ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 22ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 28ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 26ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 25ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 23ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 21ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 20ms
 ✓ src/analysis/process930.test.ts (22 tests) 24ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 21ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 16ms
 ✓ src/analysis/journals964.extra.test.ts (2 tests) 17ms
 ✓ tests/app_css82.test.ts (18 tests) 14ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 19ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ tests/app_css83.test.ts (13 tests) 13ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 13ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 14ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ tests/app_css85.test.ts (8 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/codicons84.test.ts (8 tests) 13ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/app_css87.test.ts (7 tests) 11ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ tests/app_css84.test.ts (8 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ tests/app_css88.test.ts (7 tests) 10ms
 ✓ tests/app_css814.test.ts (6 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/app_css813.test.ts (7 tests) 9ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 8ms
 ✓ tests/app_css89.test.ts (6 tests) 10ms
 ✓ tests/app_css810.test.ts (5 tests) 9ms
 ✓ tests/integrity_extra.test.ts (1 test) 11ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_css811.test.ts (3 tests) 7ms
 ✓ tests/app_css86.test.ts (4 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 5ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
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

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3303ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  401ms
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

 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 3288ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  525ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1880ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 3585ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  807ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  453ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  449ms
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 4266ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  1366ms
   ✓ 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же  523ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  1033ms
   ✓ 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий)  392ms
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 5594ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  417ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  792ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2688ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка  465ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  333ms
 ✓ src/App.icons84.test.tsx (12 tests) 2926ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  847ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  788ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 2752ms
   ✓ «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  348ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 2178ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  353ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  352ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  364ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1616ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  319ms
 ✓ src/App.design87.test.tsx (22 tests) 1522ms
   ✓ 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  413ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1835ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  301ms
 ✓ src/App.test.tsx (17 tests) 1759ms
   ✓ App: каркас и запуск > A1: без заголовка и подзаголовка (шаг 8.8), боковая панель и панель сессии на месте  307ms
 ✓ src/App.design83.test.tsx (15 tests) 1709ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  1034ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  395ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1551ms
 ✓ src/App.shell.test.tsx (34 tests) 1094ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1020ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  302ms
 ✓ src/App.design88.test.tsx (7 tests) 1421ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > H3 кнопка панели сессий остаётся первой и слева после сворачивания и разворачивания  314ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище  467ms
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 1181ms
   ✓ SessionPane 8.10: строка проблемных шагов > I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней  330ms
 ✓ src/App.layout82.test.tsx (11 tests) 1046ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  380ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1068ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 899ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  360ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1082ms
 ✓ src/App.audit83.test.tsx (8 tests) 1012ms
   ✓ Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Нарушения, Код и Поведение: error и warning по severity  355ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 791ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  379ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 910ms
 ✓ src/App.verdict84.test.tsx (3 tests) 804ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  481ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 857ms
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 674ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 660ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  314ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 490ms
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 626ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 662ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 635ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  393ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 439ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 481ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 447ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  305ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 447ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 542ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  386ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 467ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 561ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  559ms
 ✓ src/App.design81.test.tsx (7 tests) 475ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 478ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 503ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 453ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  432ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 434ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 419ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 427ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 447ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  349ms
 ✓ src/App.header814.test.tsx (5 tests) 339ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 396ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 354ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 366ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 319ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 322ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 367ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 356ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 334ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  333ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 383ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  381ms
 ✓ src/App.inspector.test.tsx (3 tests) 301ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 329ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 351ms
   ✓ StepCard 7.2-B: кнопка «Весь вывод» > появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult  325ms
 ✓ tests/layout_72b.test.tsx (4 tests) 311ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 291ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 139ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 105ms
 ✓ src/demo/demo812.test.ts (8 tests) 97ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 178ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 60ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 60ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 48ms
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 45ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 98261ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5447ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2022ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4132ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5740ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5032ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5026ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4361ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3178ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  4510ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1810ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  7913ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3865ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1531ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4193ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  6230ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1834ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1826ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  7162ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  6768ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  6436ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  6243ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  819ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  542ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  641ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  314ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  374ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 125950ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  9354ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  9072ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  10272ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  15260ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  14207ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9621ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1493ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11306ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  10465ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8793ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3342ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3317ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1164ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  970ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3686ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3718ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3874ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  627ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  678ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  701ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  709ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  723ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  724ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  568ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  642ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  341ms

 Test Files  296 passed (296)
      Tests  4946 passed (4946)
   Start at  22:29:06
   Duration  126.51s (transform 11.99s, setup 0ms, collect 52.06s, tests 419.19s, environment 107.27s, prepare 45.16s)

