Дата: 2026-11-22
Коммит: 39267c8  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4027 passed, 0 failed · exit 0 · RUN-7623


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 11854ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  454ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  513ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  432ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  510ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  410ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  513ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  472ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  804ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  929ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  442ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  889ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  420ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  981ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  484ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  353ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  383ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  336ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  383ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  360ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  345ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  313ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  716ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  406ms
 ✓ tests/repo_check_real.test.ts (3 tests) 11569ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  3368ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2515ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4896ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_reader.test.ts (8 tests) 5504ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  393ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  471ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  924ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  366ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  434ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  552ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 5078ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  453ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  874ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1484ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  693ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  408ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  1159ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 18890ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2388ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1934ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  14504ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 23001ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  7193ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  7553ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  8124ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 4248ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  649ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  667ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  545ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  856ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  465ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  1059ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 5223ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  1075ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  3485ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 5342ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  1448ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  2882ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  803ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 3740ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  478ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  616ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  874ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  1059ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  707ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2975ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1481ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1492ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 3334ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  1066ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  904ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  1202ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4090ms
   ✓ fixture_sidecars.mjs: поиск > F1: чистая папка → «Спутников нет», код 0  348ms
   ✓ fixture_sidecars.mjs: поиск > F6: «сирота» без парного .db и посторонние файлы игнорируются  314ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  522ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  444ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 2349ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1810ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  489ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 2608ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  897ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  426ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  1281ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1529ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  338ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 2134ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  2129ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 753ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  366ms
   ✓ aoi_audit.mjs: автоподстановка правил > R2: с --no-auto-rules оба contradicted  384ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 713ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  710ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 906ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 708ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  622ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 2136ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  2110ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 597ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  594ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 422ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  417ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 393ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 148ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 453ms
 ✓ src/analysis/claims951.test.ts (128 tests) 330ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 183ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 229ms
 ✓ src/analysis/process939.test.ts (16 tests) 295ms
 ✓ src/analysis/process938.test.ts (22 tests) 294ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 324ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 273ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 97ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 153ms
 ✓ src/analysis/audit928.test.ts (37 tests) 213ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 194ms
 ✓ src/analysis/protected946.test.ts (22 tests) 128ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 235ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 117ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 123ms
 ✓ src/analysis/quote950.test.ts (39 tests) 213ms
 ✓ src/analysis/audit214.test.ts (73 tests) 156ms
 ✓ src/analysis/audit33.test.ts (21 tests) 186ms
 ✓ src/analysis/audit34.test.ts (27 tests) 155ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 180ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 162ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 112ms
 ✓ src/analysis/integrity.test.ts (71 tests) 143ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 232ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 38ms
 ✓ src/analysis/audit.test.ts (170 tests) 83ms
 ✓ src/analysis/audit931.test.ts (16 tests) 111ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 112ms
 ✓ src/analysis/audit929.test.ts (27 tests) 53ms
 ✓ src/analysis/process936.test.ts (18 tests) 143ms
 ✓ src/analysis/claims953.test.ts (36 tests) 132ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 42302ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  9901ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  10029ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  11739ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  10521ms
 ✓ src/analysis/audit31.test.ts (33 tests) 91ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 75ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 85ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 44ms
 ✓ src/analysis/audit216.test.ts (35 tests) 73ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 73ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 42ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 44ms
 ✓ src/analysis/process940.test.ts (14 tests) 76ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 75ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 109ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 54ms
 ✓ src/analysis/role935.test.ts (17 tests) 56ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 84ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 54ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 56ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 78ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 35ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 101ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 67ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 53ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 63ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 76ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 52ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 51ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 43ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 41ms
 ✓ src/analysis/audit319.test.ts (17 tests) 43ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 54ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 34ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 50ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 59ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 33ms
 ✓ src/analysis/audit217.test.ts (13 tests) 37ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 55ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 36ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 37ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 34ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 38ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 32ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 34ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 37ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 31ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 32ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 40ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 34ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 33ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 32ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 32ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 30ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 27ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 32ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ tests/app_css.test.ts (55 tests) 30ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 34ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 28ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 27ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 26ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 28ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 24ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 21ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 21ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 16ms
 ✓ src/analysis/process930.test.ts (22 tests) 25ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 20ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 20ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 24ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 23ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 21ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 20ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 5ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/view_strict_extra.test.ts (1 test) 13ms
 ✓ tests/step72b_extra.test.ts (3 tests) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1766ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2186ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  505ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2272ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  359ms
   ✓ StepStream: выбор шага > F8: выбранная карточка помечена aria-current, остальные — нет; выбор переходит на другую  308ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  347ms
 ✓ src/App.test.tsx (17 tests) 2201ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  407ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3879ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  573ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1226ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  472ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1381ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  372ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1695ms
   ✓ AuditPanel: флажки и разделы 7.2-A > значения новых флажков и поля задания по умолчанию  309ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  418ms
   ✓ AuditPanel: флажки и разделы 7.2-A > разделы кода, поведения и целостности скрыты по умолчанию и появляются при включении флажков  333ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 960ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1177ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  364ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1164ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  319ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 791ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  431ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1065ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  546ms
 ✓ src/App.shell.test.tsx (34 tests) 1479ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  464ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 615ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  314ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 723ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  495ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 522ms
   ✓ DiffViewer (B5) > D1: Full — секция «Просмотр файла» с заголовком-путём и строками diff-line по lineDiff  323ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 654ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  437ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 699ms
   ✓ TelemetryHeader > T1 (п.2 A): telemetry === undefined — единственная строка «Нет данных телеметрии» без чисел и кнопок  359ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 673ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  348ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 817ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  567ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 800ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  798ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 737ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  465ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 776ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  448ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 483ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 552ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  370ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 514ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  512ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 668ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  645ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 641ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  344ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 526ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  318ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 537ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  439ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 671ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  403ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 641ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  474ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 579ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  348ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 480ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  325ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 510ms
   ✓ StepRow 7.2-B: однострочный вид, стили, проблемы и индекс вызовов > инлайн-стили однострочной строки соответствуют п.2.1  353ms
 ✓ src/App.inspector.test.tsx (3 tests) 539ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  417ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 484ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 456ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  454ms
 ✓ tests/layout_72b.test.tsx (4 tests) 283ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 94ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 393ms
   ✓ SessionPane: структура для вёрстки > L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)  327ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 342ms
   ✓ StepCard 7.2-B: кнопка «Весь вывод» > появляется отдельным элементом после абзаца «Показано…» при длинном выводе и заданном onShowFullResult  313ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 259ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 51ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 118845ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  8008ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2854ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6125ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  9353ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  8252ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  7633ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  6288ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  4380ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  6459ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  2448ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  13418ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  6604ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  2702ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  7789ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5791ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1018ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  981ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4139ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4135ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3260ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3479ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  830ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  612ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  808ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  471ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  603ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 152509ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  14370ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  13852ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  15597ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  22402ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  25546ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7870ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  782ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  6651ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5841ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8159ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4143ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3964ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1378ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1125ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4433ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4412ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4636ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  715ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  842ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  842ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  875ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  888ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  875ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  710ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  763ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  402ms

 Test Files  236 passed (236)
      Tests  4027 passed (4027)
   Start at  19:39:44
   Duration  153.15s (transform 12.60s, setup 0ms, collect 43.96s, tests 483.52s, environment 90.44s, prepare 45.94s)

