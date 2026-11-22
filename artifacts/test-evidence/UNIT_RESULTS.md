Дата: 2026-11-22
Коммит: e075b60  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 3984 passed, 0 failed · exit 0 · RUN-7559


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10370ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  416ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  435ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  370ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  391ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  341ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  405ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  372ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  763ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  780ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  424ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  752ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  414ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  783ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  392ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  336ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  373ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  309ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  342ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  395ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  337ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  325ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  604ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  304ms
 ✓ tests/repo_check_real.test.ts (3 tests) 10725ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2974ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2255ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4857ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 4643ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  374ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  419ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  736ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  344ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  314ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  440ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3768ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  801ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2303ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 16100ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2020ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1701ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  12314ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 19786ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  6198ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6732ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  6807ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2902ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  378ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  366ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  678ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  735ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  740ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 4504ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  345ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  738ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1162ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  735ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  350ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  1161ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 4102ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  1198ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1989ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  678ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1863ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  614ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  396ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  850ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2883ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  423ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2985ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  468ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  387ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  344ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  598ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  358ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  824ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2804ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  815ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  821ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  1057ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1939ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1387ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  507ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1895ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1890ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2350ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1123ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1225ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1519ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1492ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 644ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 539ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  477ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 687ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  398ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1171ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 446ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  443ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 348ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  343ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 427ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  424ms
 ✓ src/analysis/claims951.test.ts (128 tests) 364ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 232ms
 ✓ src/analysis/process939.test.ts (16 tests) 224ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 190ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 293ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 222ms
 ✓ src/analysis/process938.test.ts (22 tests) 226ms
 ✓ src/analysis/audit928.test.ts (37 tests) 219ms
 ✓ src/analysis/quote950.test.ts (39 tests) 208ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 146ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 151ms
 ✓ src/analysis/protected946.test.ts (22 tests) 193ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 174ms
 ✓ src/analysis/audit33.test.ts (21 tests) 169ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 168ms
 ✓ src/analysis/audit34.test.ts (27 tests) 138ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 355ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 167ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 146ms
 ✓ src/analysis/audit214.test.ts (73 tests) 132ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 111ms
 ✓ src/analysis/integrity.test.ts (71 tests) 97ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 90ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 121ms
 ✓ src/analysis/audit931.test.ts (16 tests) 110ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 33495ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  8122ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  8164ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  9057ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  8067ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 99ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 83ms
 ✓ src/analysis/audit31.test.ts (33 tests) 95ms
 ✓ src/analysis/audit.test.ts (170 tests) 89ms
 ✓ src/analysis/claims953.test.ts (36 tests) 91ms
 ✓ src/analysis/process936.test.ts (18 tests) 102ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 92ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 62ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 69ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 73ms
 ✓ src/analysis/audit216.test.ts (35 tests) 85ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 66ms
 ✓ src/analysis/process940.test.ts (14 tests) 79ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 91ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 81ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 60ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 71ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 46ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 58ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 58ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 68ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 48ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 58ms
 ✓ src/analysis/audit929.test.ts (27 tests) 49ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 75ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 45ms
 ✓ src/analysis/role935.test.ts (17 tests) 48ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 42ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 62ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 47ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 43ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 45ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 46ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 40ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 42ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 40ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 35ms
 ✓ src/analysis/audit319.test.ts (17 tests) 40ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 33ms
 ✓ src/analysis/behavior.test.ts (46 tests) 31ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 33ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 36ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 33ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 38ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 35ms
 ✓ src/analysis/audit217.test.ts (13 tests) 36ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 35ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 38ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 40ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 35ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 31ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 29ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 35ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 32ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 29ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 28ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 32ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 32ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 28ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 29ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 30ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 29ms
 ✓ tests/app_css.test.ts (55 tests) 28ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 22ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 18ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 25ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 25ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 23ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 22ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 24ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/analysis/process930.test.ts (22 tests) 21ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 23ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 21ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 22ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 17ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 21ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 16ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 14ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 9ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 7ms
 ✓ tests/telemetry_report.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 8ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2068ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  361ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2123ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  521ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1867ms
 ✓ src/App.test.tsx (17 tests) 2106ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  536ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3624ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  467ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1019ms
 ✓ src/App.shell.test.tsx (34 tests) 1159ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  329ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1265ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  309ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1192ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  303ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 928ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 887ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  441ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 961ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1013ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  395ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 619ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  317ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 531ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  530ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 641ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  360ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 628ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 695ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  490ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 543ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 551ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  324ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 551ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  387ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 632ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  350ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 571ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  549ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 510ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  347ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 513ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  305ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 450ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 493ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  367ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 655ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  449ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 413ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  411ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 395ms
 ✓ src/App.inspector.test.tsx (3 tests) 428ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  315ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 467ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 498ms
   ✓ DiffViewer (B5) > D1: Full — секция «Просмотр файла» с заголовком-путём и строками diff-line по lineDiff  321ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 325ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 433ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 362ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 414ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 415ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  309ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 403ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  402ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 335ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 327ms
   ✓ StepCard 7.2-B: кнопка «Весь вывод» > появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult  301ms
 ✓ tests/layout_72b.test.tsx (4 tests) 356ms
   ✓ ширина инспектора 7.2-B: useLayoutStore и App > App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px  322ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 180ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 100ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 53ms
 ✓ tests/themes.test.ts (31 tests) 29ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 97656ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  6740ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2781ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  5058ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  7075ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  6224ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  6110ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4769ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3685ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  5250ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1865ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  9130ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  5217ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1876ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  5604ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  8106ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1439ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1083ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3211ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3125ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2959ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3141ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  773ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  564ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  708ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  374ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  460ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 128870ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  12292ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  11189ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  11959ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  17546ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  18375ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10538ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  705ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5104ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5050ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6972ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3712ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3696ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1313ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1065ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4187ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4152ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4326ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  673ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  786ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  779ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  773ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  831ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  790ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  632ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  685ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  356ms

 Test Files  235 passed (235)
      Tests  3984 passed (3984)
   Start at  17:31:15
   Duration  129.50s (transform 10.33s, setup 0ms, collect 38.19s, tests 403.01s, environment 78.03s, prepare 39.98s)

