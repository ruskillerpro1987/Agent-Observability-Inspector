Дата: 2026-11-25
Коммит: 10fa7ee  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4447 passed, 0 failed · exit 0 · RUN-8712


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 12508ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  567ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  462ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  413ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  389ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  363ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  512ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  451ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  880ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  851ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  474ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  928ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  402ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  785ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  382ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  495ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  384ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  568ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  447ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  479ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  392ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  402ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  1037ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  437ms
Switched to a new branch 'feature'
 ✓ tests/repo_check_real.test.ts (3 tests) 12347ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  3270ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2734ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  5156ms
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 3783ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  660ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  481ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 3480ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  575ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  914ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  570ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  887ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 19142ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2710ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2177ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  14123ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 4750ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  807ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  3406ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 23684ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  9339ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6699ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  7581ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 4854ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  1903ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1854ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  875ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 3985ms
   ✓ fixture_sidecars.mjs: поиск > F3: -wal и -shm найдены: строки «sidecar: путь (размер B)», итог, код 3, файлы целы  353ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  300ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  441ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  582ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 3401ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  450ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  491ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  400ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  739ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  358ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  956ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2400ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1136ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1263ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 3021ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  819ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  845ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  1247ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 3116ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  353ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  341ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  967ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  744ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  705ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 2198ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  857ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  447ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  890ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1623ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1618ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1333ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1308ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1717ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1306ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  361ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 600ms
   ✓ aoi_audit.mjs: автоподстановка правил > R2: с --no-auto-rules оба contradicted  302ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1120ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 610ms
 ✓ src/demo/demo80.test.ts (26 tests) 463ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 391ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  389ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 542ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  493ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 483ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  481ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 316ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 359ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 637ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  631ms
 ✓ src/analysis/process938.test.ts (22 tests) 290ms
 ✓ src/analysis/claims951.test.ts (128 tests) 302ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 260ms
 ✓ src/analysis/process939.test.ts (16 tests) 227ms
 ✓ src/analysis/process955.test.ts (22 tests) 167ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 245ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 193ms
 ✓ src/analysis/audit928.test.ts (37 tests) 158ms
 ✓ src/analysis/quote950.test.ts (39 tests) 198ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 170ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 271ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 269ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 168ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 111ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 123ms
 ✓ src/analysis/audit34.test.ts (27 tests) 145ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 149ms
 ✓ src/analysis/audit33.test.ts (21 tests) 153ms
 ✓ src/analysis/audit214.test.ts (73 tests) 180ms
 ✓ src/analysis/protected946.test.ts (22 tests) 153ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 167ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 110ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 127ms
 ✓ src/analysis/integrity.test.ts (71 tests) 121ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 149ms
 ✓ src/analysis/claims953.test.ts (36 tests) 106ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 94ms
 ✓ src/analysis/audit931.test.ts (16 tests) 105ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 85ms
 ✓ src/analysis/process936.test.ts (18 tests) 139ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 80ms
 ✓ src/analysis/process940.test.ts (14 tests) 85ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 79ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 110ms
 ✓ src/analysis/audit31.test.ts (33 tests) 77ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 59ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 75ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 41175ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  12140ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  8265ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  9790ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  10824ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 80ms
 ✓ src/analysis/audit.test.ts (170 tests) 85ms
 ✓ src/analysis/audit216.test.ts (35 tests) 68ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 64ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 66ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 58ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 76ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 63ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 59ms
 ✓ src/analysis/audit929.test.ts (27 tests) 72ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 49ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 59ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 60ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 44ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 44ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 54ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 51ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 48ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 51ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 44ms
 ✓ src/analysis/role935.test.ts (17 tests) 45ms
 ✓ src/analysis/audit319.test.ts (17 tests) 41ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 42ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 43ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 58ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 40ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 40ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 38ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 38ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 33ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 68ms
 ✓ tests/ansi.test.ts (42 tests) 39ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 38ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 36ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 33ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 34ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 35ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 40ms
 ✓ src/analysis/audit217.test.ts (13 tests) 38ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/behavior.test.ts (46 tests) 38ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 31ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 33ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 36ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 52ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 30ms
 ✓ tests/app_css.test.ts (55 tests) 30ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 29ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 31ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/read43.test.ts (35 tests) 29ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 26ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 27ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 25ms
 ✓ tests/app_css81.test.ts (41 tests) 24ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 24ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 30ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 26ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 21ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 20ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 21ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 17ms
 ✓ src/analysis/process930.test.ts (22 tests) 23ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 20ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 18ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 20ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 17ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ tests/app_css82.test.ts (18 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 16ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ tests/app_css83.test.ts (13 tests) 13ms
 ✓ tests/app_css85.test.ts (8 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/app_css88.test.ts (7 tests) 9ms
 ✓ tests/app_css87.test.ts (7 tests) 10ms
 ✓ tests/app_css84.test.ts (8 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 11ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/codicons84.test.ts (8 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/app_css86.test.ts (4 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 8ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/app_css89.test.ts (6 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 3ms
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

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.3: «Родительская сессия» — при null («нет») и parent_missing («… (не найдена)») кнопки нет, текст <dd> точный
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/App.test.tsx (17 tests) 2153ms
   ✓ App: каркас и запуск > A1: без заголовка и подзаголовка (шаг 8.8), боковая панель и панель сессии на месте  378ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2861ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2: загрузка только после клика «Сабы», без повторной загрузки при возврате, другая сессия → новая загрузка  520ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  399ms
 ✓ src/App.icons84.test.tsx (12 tests) 3041ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  927ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  900ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 4130ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  351ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 4117ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  740ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.3: видимый целиком шаг (5 вверху и 290 после прокрутки), null и отсутствующий idx не меняют scrollTop  330ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.4: idx не равен позиции (idx = 2 * позиция) → прокрутка по позиции в массиве  352ms
   ✓ §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»  373ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  601ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  482ms
 ✓ src/App.design83.test.tsx (15 tests) 1754ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  1011ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  394ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1690ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  315ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  315ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  481ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1845ms
 ✓ src/App.design87.test.tsx (22 tests) 1596ms
   ✓ 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  455ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2068ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  621ms
 ✓ src/App.layout82.test.tsx (11 tests) 1107ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  376ms
 ✓ src/App.design88.test.tsx (7 tests) 1151ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1657ms
 ✓ src/App.shell.test.tsx (34 tests) 952ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 853ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 964ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 835ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  314ms
 ✓ src/App.audit83.test.tsx (8 tests) 923ms
   ✓ Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Нарушения, Код и Поведение: error и warning по severity  377ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1323ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  349ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 846ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  429ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1061ms
 ✓ src/App.verdict84.test.tsx (3 tests) 820ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  467ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 707ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  325ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 802ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 448ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 609ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  588ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 655ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  653ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 784ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  441ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 611ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 561ms
 ✓ tests/layout_72b.test.tsx (4 tests) 291ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 372ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  370ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 464ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 531ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 538ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  323ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 355ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 346ms
   ✓ StepCard 7.2-B: кнопка «Весь вывод» > появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult  321ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 479ms
 ✓ src/App.design81.test.tsx (7 tests) 510ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 460ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  302ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 373ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 329ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 428ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  306ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 465ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 379ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 393ms
 ✓ src/App.inspector.test.tsx (3 tests) 366ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 328ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 458ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 389ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  387ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 466ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 490ms
   ✓ SubagentTree: 7.2-A строка, метаданные, title, nodes, forceExpanded > отображает название, дату (через formatSessionTime), проект, шаги (stepCounts приоритетнее info.step_count), размер и id8  312ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 554ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  446ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 457ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 177ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 102ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 137ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 755ms
   ✓ 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label  401ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 531ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 78ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 52ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 59ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 119669ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  9659ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  3478ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4176ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  8849ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  6575ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  8432ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  6568ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  4656ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  5334ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1964ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  11817ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  5752ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  2297ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  7218ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  9812ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  3787ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  3214ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4147ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3244ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2737ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2871ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  674ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  523ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  666ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  364ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  441ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 149440ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  15321ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  12339ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  14839ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  21395ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  22904ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  17034ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1121ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5613ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4738ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6726ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3593ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3448ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1211ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  992ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3817ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3781ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4341ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  671ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  755ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  705ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  740ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  703ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  608ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  619ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  340ms

 Test Files  268 passed (268)
      Tests  4447 passed (4447)
   Start at  21:13:09
   Duration  150.28s (transform 19.04s, setup 0ms, collect 56.10s, tests 487.45s, environment 106.96s, prepare 45.79s)

