Дата: 2026-11-15
Коммит: a57ca9e  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2811 passed, 0 failed · exit 0 · RUN-4853


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/repo_check_real.test.ts (3 tests) 5393ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  1458ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  1107ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  2454ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 6465ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  491ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  480ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  491ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  531ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  392ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 7979ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  984ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  914ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  6080ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 2630ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  450ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  726ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  399ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  625ms
 ✓ tests/repo_reader.test.ts (8 tests) 2338ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  342ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 9496ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  3069ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  3241ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  3185ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2045ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  480ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  560ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2054ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  555ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  513ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  497ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 1462ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y1: файла нет и папка вместо файла → «не найдена»  539ms
   ✓ 9.4 доп. тест верификатора: чтение сессий в aoi_mcp.mjs > Y3: AOI_DUMP_BIN важнее бинарника в target  661ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 1914ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1395ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  673ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  720ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 700ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 968ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  941ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1110ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1105ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 492ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  444ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 278ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 372ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 234ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 285ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 169ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 338ms
   ✓ 9.4 доп. тест верификатора (код агента) > W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  333ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 225ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 109ms
 ✓ src/analysis/audit33.test.ts (21 tests) 107ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 116ms
 ✓ src/analysis/audit34.test.ts (27 tests) 117ms
 ✓ src/analysis/integrity.test.ts (71 tests) 88ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 83ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 85ms
 ✓ src/analysis/audit214.test.ts (73 tests) 88ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 68ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 91ms
 ✓ src/analysis/audit31.test.ts (33 tests) 72ms
 ✓ src/analysis/audit.test.ts (170 tests) 120ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 66ms
 ✓ src/analysis/audit216.test.ts (35 tests) 58ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 49ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 56ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 45ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 36ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 37ms
 ✓ src/analysis/audit319.test.ts (17 tests) 34ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 32ms
 ✓ src/analysis/behavior.test.ts (46 tests) 29ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 31ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 17537ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  4073ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  4092ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  4725ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  4645ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 32ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 30ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 29ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 29ms
 ✓ src/analysis/audit217.test.ts (13 tests) 32ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 26ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 26ms
 ✓ tests/app_css.test.ts (55 tests) 26ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 21ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 25ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 20ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 30ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 15ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 13ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 8ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ tests/integrity_extra.test.ts (1 test) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/telemetry_report.test.ts (2 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 5ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 5ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1226ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1597ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1587ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  350ms
 ✓ src/App.test.tsx (17 tests) 1678ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 2676ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  382ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 963ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 791ms
 ✓ src/App.shell.test.tsx (34 tests) 860ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 855ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 728ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 731ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 768ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 687ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  340ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 542ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 474ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 445ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 504ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 530ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  381ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 322ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 445ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 391ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 449ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  448ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 415ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 461ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  302ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 364ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 455ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 366ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 452ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  313ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 437ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  416ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 271ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 358ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  356ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 386ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 352ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 332ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 278ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 420ms
 ✓ src/App.inspector.test.tsx (3 tests) 327ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 384ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  310ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 328ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 283ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 ✓ tests/layout_72b.test.tsx (4 tests) 206ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 223ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 132ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 38ms
 ✓ tests/themes.test.ts (31 tests) 27ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 55875ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  3328ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1387ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  2569ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  3765ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  3872ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3075ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2531ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1844ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2621ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1072ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4671ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2743ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  957ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3032ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3859ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1234ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1331ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3325ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  2250ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2034ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2229ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  559ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  417ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  550ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  340ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 79025ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  6067ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  5644ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  6504ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  8863ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  9051ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6121ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1024ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4974ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  3560ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5081ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  2846ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  2831ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1052ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  859ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3124ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3135ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3297ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  538ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  634ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  615ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  589ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  644ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  631ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  512ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  549ms

 Test Files  155 passed (155)
      Tests  2811 passed (2811)
   Start at  10:27:34
   Duration  79.56s (transform 4.49s, setup 0ms, collect 22.09s, tests 229.82s, environment 61.47s, prepare 20.93s)

