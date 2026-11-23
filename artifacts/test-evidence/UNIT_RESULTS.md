Дата: 2026-11-23
Коммит: 1496e03  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4146 passed, 0 failed · exit 0 · RUN-7944


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8949ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  348ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  392ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  396ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  355ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  309ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  353ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  345ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  649ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  688ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  320ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  674ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  354ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  729ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  305ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  593ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9201ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2670ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1970ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4031ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3787ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  385ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  580ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  997ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  576ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  307ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  936ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 14108ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1708ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1481ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  10860ms
 ✓ tests/repo_reader.test.ts (8 tests) 4371ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  333ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  780ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  301ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  357ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  538ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 16871ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5180ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5725ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5873ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3365ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  882ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1716ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  603ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2776ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  417ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  407ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  597ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  364ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  696ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3508ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  579ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2408ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2684ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2312ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  620ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  638ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  951ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2073ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1037ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1034ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2578ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  360ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  349ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  580ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  567ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  716ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1798ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1354ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  383ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1925ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  678ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  332ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  904ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1660ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1655ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 694ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  358ms
   ✓ aoi_audit.mjs: автоподстановка правил > R2: с --no-auto-rules оба contradicted  332ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1393ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1366ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 619ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1191ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 391ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  389ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 480ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  432ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 352ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  350ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 343ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  339ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 273ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 268ms
 ✓ src/analysis/claims951.test.ts (128 tests) 279ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 240ms
 ✓ src/analysis/process939.test.ts (16 tests) 212ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 193ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 172ms
 ✓ src/demo/demo80.test.ts (26 tests) 347ms
 ✓ src/analysis/quote950.test.ts (39 tests) 202ms
 ✓ src/analysis/process938.test.ts (22 tests) 208ms
 ✓ src/analysis/audit928.test.ts (37 tests) 152ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 174ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 138ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 145ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 127ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 114ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 134ms
 ✓ src/analysis/protected946.test.ts (22 tests) 122ms
 ✓ src/analysis/integrity.test.ts (71 tests) 92ms
 ✓ src/analysis/audit33.test.ts (21 tests) 104ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 115ms
 ✓ src/analysis/audit34.test.ts (27 tests) 126ms
 ✓ src/analysis/claims953.test.ts (36 tests) 91ms
 ✓ src/analysis/audit31.test.ts (33 tests) 79ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 100ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 123ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 29825ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  7102ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  7479ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7919ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  7242ms
 ✓ src/analysis/audit931.test.ts (16 tests) 98ms
 ✓ src/analysis/audit214.test.ts (73 tests) 116ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 108ms
 ✓ src/analysis/audit.test.ts (170 tests) 84ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 94ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 77ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 77ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 64ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 85ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 88ms
 ✓ src/analysis/audit216.test.ts (35 tests) 61ms
 ✓ src/analysis/process936.test.ts (18 tests) 78ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 68ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 79ms
 ✓ src/analysis/process940.test.ts (14 tests) 68ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 57ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 57ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 58ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 56ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 50ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 62ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 67ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 45ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 47ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 44ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 44ms
 ✓ src/analysis/audit929.test.ts (27 tests) 48ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 45ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 42ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 49ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 54ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 41ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 41ms
 ✓ src/analysis/role935.test.ts (17 tests) 41ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 34ms
 ✓ src/analysis/audit319.test.ts (17 tests) 40ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 40ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 42ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 40ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 36ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 44ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 33ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 31ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 31ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 33ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 32ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 32ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 30ms
 ✓ src/analysis/behavior.test.ts (46 tests) 34ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 37ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 33ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 33ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 29ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 35ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 30ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 30ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 27ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 28ms
 ✓ tests/app_css.test.ts (55 tests) 28ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/findings.test.ts (55 tests) 24ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 28ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 24ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 25ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 23ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 23ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 23ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 21ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 23ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 24ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 23ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 19ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 20ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 21ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 17ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 16ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/process930.test.ts (22 tests) 30ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 19ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 25ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 16ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 15ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/integrity_extra.test.ts (1 test) 10ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 6ms
 ✓ tests/step72b_extra2.test.ts (1 test) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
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

 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1726ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  302ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/App.test.tsx (17 tests) 1647ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  367ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2183ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2: загрузка только после клика «Сабы», без повторной загрузки при возврате, другая сессия → новая загрузка  325ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2988ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  419ms
 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 2998ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  732ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  361ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  337ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1534ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  341ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1219ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1671ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  338ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  332ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  339ms
 ✓ src/App.shell.test.tsx (34 tests) 961ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1152ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  362ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 894ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 957ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  308ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 748ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  301ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 784ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 728ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  374ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 440ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  303ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 739ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 503ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  314ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 464ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 500ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 609ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  423ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 474ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  472ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 516ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  334ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 448ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 397ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  379ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 492ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 320ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 474ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 552ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 302ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 378ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  376ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 395ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 417ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 436ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 368ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 353ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 413ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  330ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 357ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  355ms
 ✓ src/App.inspector.test.tsx (3 tests) 370ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 343ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 390ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  317ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 309ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 398ms
 ✓ tests/layout_72b.test.tsx (4 tests) 259ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 239ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 92ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 142ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 105ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 46ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 86831ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5861ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2329ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4570ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6411ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5821ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  5184ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3867ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3073ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3940ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1493ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  6845ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  4484ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1720ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4642ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  6410ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1960ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1723ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4724ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3044ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2824ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2915ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  772ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  503ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  627ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  338ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  418ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 115481ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  10451ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  10025ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  11064ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  13874ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  14791ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10063ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1611ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5507ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4915ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6357ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3391ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3397ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1189ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  974ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3775ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3846ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3968ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  639ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  695ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  726ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  727ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  758ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  752ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  606ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  628ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  354ms

 Test Files  243 passed (243)
      Tests  4146 passed (4146)
   Start at  12:43:41
   Duration  116.03s (transform 10.01s, setup 0ms, collect 38.96s, tests 363.32s, environment 69.93s, prepare 34.67s)

