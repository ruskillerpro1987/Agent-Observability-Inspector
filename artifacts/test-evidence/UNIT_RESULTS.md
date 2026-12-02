Дата: 2026-12-02
Коммит: c1fa5c6  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 4801 passed, 0 failed · exit 0 · RUN-9451


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 14724ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  682ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  697ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  544ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  493ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  470ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  647ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  438ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  1065ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  1090ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  581ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  1230ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  670ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  993ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  387ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  458ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  490ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  566ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  499ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  517ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  448ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  428ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  864ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  458ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/repo_check_real.test.ts (3 tests) 17676ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  4887ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  4476ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  7354ms
 ✓ tests/repo_reader.test.ts (8 tests) 6293ms
   ✓ createRepoReader: чтение реального git во временной папке > RR1: отклоняет не-репозиторий и подкаталог с понятным текстом, принимает нормализованный корень  440ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  563ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  945ms
   ✓ createRepoReader: чтение реального git во временной папке > RR4: commitFiles — корневой (A), пустой ([]), изменения и переименование без R (--no-renames)  387ms
   ✓ createRepoReader: чтение реального git во временной папке > RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  401ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  755ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 24056ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2727ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  2885ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  18367ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 6218ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  475ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  1068ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1675ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  1145ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  512ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  1339ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 28638ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  9695ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  8880ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  9931ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 6037ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  1953ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  2746ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  1015ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 5928ms
   ✓ шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (38f605ac): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4  386ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  1082ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  4023ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 4814ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  642ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  623ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  603ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  1018ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  567ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  1354ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 4022ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  1233ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  1075ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  1573ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 4491ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  670ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  592ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  1190ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  1023ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  1009ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 3062ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  1510ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1550ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 4351ms
   ✓ fixture_sidecars.mjs: поиск > F2: пустая/несуществующая папка по умолчанию → код 0  392ms
   ✓ fixture_sidecars.mjs: поиск > F4: порядок вывода по пути, несколько баз  305ms
   ✓ fixture_sidecars.mjs: поиск > F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  406ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C2: только -shm без -wal тоже удаляется  308ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C3: непустой -wal НЕ удаляется (может хранить данные), его -shm тоже остаётся, код 4  305ms
   ✓ fixture_sidecars.mjs: очистка (--clean) > C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  368ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 3060ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  1155ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y2: aoi_dump упал → ошибка с его stderr  512ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  1389ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 2564ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1958ms
   ✓ шаг 9.43: CLI scripts/aoi_audit.mjs (п.2.4, п.5.10–5.11) > T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  520ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 2673ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  2668ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 2254ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  2226ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 2348ms
   ✓ createRepoReader: доп. проверки верификатора > X9: resolveCommit не принимает дерево и блоб  550ms
 ✓ src/analysis/commits956.test.ts (20 tests) 2447ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4  663ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  1422ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 1232ms
   ✓ aoi_audit.mjs: автоподстановка правил > R1: always_on → unverified, model_decision → contradicted  605ms
   ✓ aoi_audit.mjs: автоподстановка правил > R2: с --no-auto-rules оба contradicted  624ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 661ms
   ✓ сквозной запуск check_all_subagents через scripts/aoi_mcp.mjs (п.5 ТЗ 9.7) > check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  657ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 1029ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  900ms
 ✓ src/demo/demo80.test.ts (26 tests) 697ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 1468ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 825ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  819ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 468ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 918ms
   ✓ сквозная проверка scripts/aoi_mcp.mjs на живой базе с ожидающими вызовами (п.5 ТЗ 9.6) > get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  915ms
 ✓ src/analysis/process957.test.ts (21 tests) 398ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 408ms
 ✓ src/analysis/process939.test.ts (16 tests) 377ms
 ✓ src/analysis/claims951.test.ts (128 tests) 485ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 354ms
   ✓ verifier extra: lineDiff (ТЗ A5 п.1–2) > V8: минимальность на средних случайных входах (до 200 строк, сид фиксирован): same = LCS  302ms
 ✓ src/analysis/process938.test.ts (22 tests) 399ms
 ✓ src/analysis/audit958.test.ts (37 tests) 309ms
 ✓ src/analysis/process955.test.ts (22 tests) 391ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 409ms
 ✓ src/analysis/integrity.test.ts (71 tests) 200ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 288ms
 ✓ src/analysis/quote950.test.ts (39 tests) 318ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 294ms
 ✓ src/analysis/runs960.test.ts (35 tests) 176ms
 ✓ src/analysis/audit928.test.ts (37 tests) 222ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 294ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 200ms
 ✓ src/analysis/claims953.test.ts (36 tests) 92ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 206ms
 ✓ src/analysis/protected946.test.ts (22 tests) 190ms
 ✓ src/analysis/audit34.test.ts (27 tests) 152ms
 ✓ src/analysis/audit33.test.ts (21 tests) 168ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 181ms
 ✓ src/analysis/process936.test.ts (18 tests) 120ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 143ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 179ms
 ✓ src/analysis/audit214.test.ts (73 tests) 173ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 53126ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  12894ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  11469ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  13342ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  15276ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 133ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 108ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 136ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 151ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 104ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 170ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 102ms
 ✓ src/analysis/audit931.test.ts (16 tests) 134ms
 ✓ src/analysis/audit31.test.ts (33 tests) 104ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 109ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 123ms
 ✓ src/analysis/process940.test.ts (14 tests) 111ms
 ✓ src/analysis/loaded961.test.ts (39 tests) 75ms
 ✓ src/analysis/audit.test.ts (170 tests) 111ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 46ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 123ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 50ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 66ms
 ✓ src/analysis/audit216.test.ts (35 tests) 119ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 85ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 67ms
 ✓ src/analysis/audit929.test.ts (27 tests) 64ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 46ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 63ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 70ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 90ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 66ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 56ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 75ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 129ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 52ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 46ms
 ✓ src/analysis/audit319.test.ts (17 tests) 42ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 63ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 44ms
 ✓ src/analysis/role935.test.ts (17 tests) 68ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 60ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 41ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 51ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 43ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 42ms
 ✓ tests/app_css.test.ts (55 tests) 38ms
 ✓ src/analysis/loaded963.test.ts (26 tests) 114ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 48ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 51ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 58ms
 ✓ tests/ansi.test.ts (42 tests) 43ms
 ✓ src/analysis/audit217.test.ts (13 tests) 40ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 33ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 35ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 41ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 50ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 40ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 36ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 37ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 41ms
 ✓ src/analysis/read43.test.ts (35 tests) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 35ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 33ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 32ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 46ms
 ✓ src/analysis/behavior.test.ts (46 tests) 35ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 36ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 43ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 33ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 33ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 37ms
 ✓ src/analysis/audit958.extra.test.ts (1 test) 29ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 33ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 28ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 30ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 33ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 33ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 26ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 30ms
 ✓ tests/app_css81.test.ts (41 tests) 25ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 24ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 26ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 22ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 25ms
 ✓ src/analysis/process930.test.ts (22 tests) 33ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 23ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 23ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 21ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 24ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 19ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 18ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 23ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 17ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 21ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ tests/app_css82.test.ts (18 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 26ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 13ms
 ✓ tests/app_css83.test.ts (13 tests) 14ms
 ✓ tests/app_css85.test.ts (8 tests) 12ms
 ✓ tests/codicons84.test.ts (8 tests) 14ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 13ms
 ✓ tests/app_css88.test.ts (7 tests) 10ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ tests/app_css87.test.ts (7 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/app_css84.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ tests/app_css814.test.ts (6 tests) 9ms
 ✓ tests/app_css89.test.ts (6 tests) 8ms
 ✓ tests/app_css813.test.ts (7 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 7ms
 ✓ tests/app_css810.test.ts (5 tests) 9ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ tests/sessions_contract.test.ts (9 tests) 9ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 7ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/app_css811.test.ts (3 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_css86.test.ts (4 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 6ms
 ✓ tests/step72b_extra.test.ts (3 tests) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/step72b_extra2.test.ts (1 test) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 5ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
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

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 5077ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  593ms
   ✓ AuditPanel: корень и итог > A6: другой корень меняет результат (всё внутри проекта стало «вне»)  450ms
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

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 5014ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  923ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W2: у сессии без коммитов (7363ff4a) и в AuditPanel без сессии loadCommitFiles не вызывается  382ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  2762ms
 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 5194ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  1303ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.3: видимый целиком шаг (5 вверху и 290 после прокрутки), null и отсутствующий idx не меняют scrollTop  393ms
   ✓ §8.5: StepStream — прокрутка к выбранному шагу (§3) > T8.5.4: idx не равен позиции (idx = 2 * позиция) → прокрутка по позиции в массиве  416ms
   ✓ §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.1: openView = subagents при наличии «Сабы» открывает «Сабы» и запускает загрузку; без «Сабы» → «Лента»  352ms
   ✓ §8.6: SessionPane — начальная вкладка и ссылка родителя (§4) > T8.6.4: «Родительская сессия» при найденном родителе — кнопка .session-jump, клик открывает родителя во вкладке «Сабы» с загрузкой сабов  333ms
   ✓ §8.8: SubagentsPanel — кнопки перехода в сессию/шаг саба (§6) > T8.8.3: клики (кнопка карточки, отчёт, сигнал, упавшая команда, прогон) вызывают openLinkedSession(id, { stepIdx, view: stream })  389ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  582ms
   ✓ §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  448ms
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 5453ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  1965ms
   ✓ 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же  724ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  1398ms
   ✓ 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий)  424ms
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 7813ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  834ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  374ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256)  322ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  1044ms
   ✓ 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются  345ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 3051ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  519ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  461ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  466ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 3850ms
   ✓ «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  503ms
   ✓ «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг  322ms
   ✓ «Аудит» 8.11 — «Без замечаний» > Q4 строки те же, что в отчёте: видимые и свёрнутые вместе — все строки раздела, порядок внутри каждой части прежний  462ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием  363ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 3425ms
   ✓ §7.14: SubagentsPanel (§4) > T7.14.1: idle и loading показывают только status «Загрузка баз сабов…» внутри региона  301ms
   ✓ §7.14: SubagentsPanel (§4) > T7.14.3: success на 99115745 — шапка, разделы, 4 карточки, клики по шагам, строки без шага, h4, списки и заявления  313ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка  545ms
   ✓ §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  548ms
 ✓ src/App.icons84.test.tsx (12 tests) 4001ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  1151ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  1228ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)  433ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2062ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  404ms
   ✓ StepStream: виртуализация > S6: прокрутка вниз заменяет окно: начала уже нет, в DOM карточки из глубины  304ms
 ✓ src/App.test.tsx (17 tests) 1937ms
   ✓ App: каркас и запуск > A1: без заголовка и подзаголовка (шаг 8.8), боковая панель и панель сессии на месте  320ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 2153ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  343ms
   ✓ StepStream: выбор шага > F11: выбранная карточка не пропадает из стора при прокрутке (виртуализация не сбрасывает выбор)  437ms
 ✓ src/App.design83.test.tsx (15 tests) 2070ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  1175ms
   ✓ Разметка 8.3 — 4.1: тона строк аудита на настоящих данных > 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  486ms
 ✓ src/App.design87.test.tsx (22 tests) 1881ms
   ✓ 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  491ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки (с шага 8.9): только значок, подписи нет; title = aria-label = подпись; при сворачивании меняются оба  345ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок  485ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 2005ms
 ✓ src/App.design88.test.tsx (7 tests) 1835ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > H3 кнопка панели сессий остаётся первой и слева после сворачивания и разворачивания  429ms
   ✓ 8.8: всё окно на демо-данных (demoMain) > I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище  543ms
 ✓ src/App.layout82.test.tsx (11 tests) 1451ms
   ✓ Разметка 8.2 — 4.1: AuditPanel с корнем > прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  638ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1735ms
   ✓ AuditPanel: флажки и разделы 7.2-A > значения новых флажков и поля задания по умолчанию  330ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  462ms
   ✓ AuditPanel: флажки и разделы 7.2-A > разделы кода, поведения и целостности скрыты по умолчанию и появляются при включении флажков  351ms
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 1736ms
   ✓ SessionPane 8.10: строка проблемных шагов > I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней  542ms
   ✓ SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12  367ms
 ✓ src/App.shell.test.tsx (34 tests) 1606ms
   ✓ каркас > S1: main.container, без h1 и подзаголовка (шаг 8.8), три области в порядке слева→центр→справа, статус-бар  322ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1290ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  343ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 998ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  543ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1337ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  351ms
 ✓ src/App.audit83.test.tsx (8 tests) 991ms
   ✓ Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Нарушения, Код и Поведение: error и warning по severity  366ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1067ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  337ms
 ✓ src/App.verdict84.test.tsx (3 tests) 1108ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  675ms
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 1135ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1308ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  309ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1051ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  303ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 818ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  330ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 683ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  332ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 944ms
   ✓ StepInspector 7.2-B: кнопка «Весь вывод» и связь вызов ↔ результат > кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  314ms
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 713ms
   ✓ «Сабы» 8.11 — тон строк заявлений > T5 строки «Что нашёл AOI», «Саб» и списки файлов тона не получают  340ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 792ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  530ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 871ms
   ✓ SessionSidebar: поиск, сортировка и фильтр по проекту (шаг 7.2-A) > по умолчанию сортирует корни «Сначала новые»  503ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 893ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  889ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 1038ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  654ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 842ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  822ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 646ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  339ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 800ms
   ✓ 8.9 WindowControls — кнопки окна > B4 «Развернуть» → toggle_maximize, кнопка становится «Восстановить»; ещё раз — обратно  397ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 745ms
   ✓ TelemetryHeader > T1 (п.2 A): telemetry === undefined — единственная строка «Нет данных телеметрии» без чисел и кнопок  320ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 795ms
   ✓ SessionPane: вкладка «Файлы» (B7) > S1: третья кнопка «Файлы» в группе «Вид сессии» с aria-pressed  400ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 712ms
   ✓ TimeTravelBar (B2) > T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  448ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 611ms
   ✓ 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label  334ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 503ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  339ms
 ✓ src/App.design81.test.tsx (7 tests) 667ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 648ms
   ✓ StepStream 7.2-B: индекс вызовов и шаг ленты 30px > строка результата в ленте показывает цель вызова из другого шага  472ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 534ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  345ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 627ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  336ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 527ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  444ms
 ✓ src/App.inspector.test.tsx (3 tests) 532ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  366ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 494ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  327ms
 ✓ src/App.header814.test.tsx (5 tests) 537ms
   ✓ 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»  333ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 375ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 441ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 467ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 394ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 624ms
   ✓ StepInspector 8.5 — 4.2: разметка вкладок для шага 1 из REAL_STEPS > у каждой из 4 вкладок ровно 2 дочерних узла (значок и span.inspector-tab__label), точный outerHTML, title, textContent и доступное имя  427ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 591ms
   ✓ X3: метка предупреждения в разделе «Целостность» > находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  589ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 408ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  407ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 356ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 290ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 376ms
 ✓ tests/layout_72b.test.tsx (4 tests) 349ms
   ✓ ширина инспектора 7.2-B: useLayoutStore и App > App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px  337ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 101ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 145ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 234ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 132ms
 ✓ src/demo/demo812.test.ts (8 tests) 91ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 46ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 58ms
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 55ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 165117ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  10247ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  4093ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  6980ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  11092ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  9460ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  11643ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  7711ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  5175ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  7655ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  2847ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  17556ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  6852ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  3777ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  10823ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  15753ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  3866ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  4207ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  9190ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4452ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3470ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4043ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1131ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  796ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  922ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  417ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  522ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 198709ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  17717ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  16963ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  21073ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  28613ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  30106ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  24297ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  3093ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  10386ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6281ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8642ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4027ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4206ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1329ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1030ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4580ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4407ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4663ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  779ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  903ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  874ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  809ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  861ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  796ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  684ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  773ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  400ms

 Test Files  291 passed (291)
      Tests  4801 passed (4801)
   Start at  15:42:06
   Duration  199.45s (transform 26.59s, setup 0ms, collect 76.03s, tests 679.04s, environment 151.71s, prepare 60.56s)

