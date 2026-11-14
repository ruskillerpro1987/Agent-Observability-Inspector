Дата: 2026-11-14
Коммит: ad6bbbe  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 2592 passed, 0 failed · exit 0 · RUN-4501


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/repo_check_real.test.ts (3 tests) 9608ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2461ms
   ✓ repoCheck на реальных данных сессии 404239c0 > RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2073ms
   ✓ aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4435ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 10662ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  491ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  495ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  445ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  349ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  338ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  403ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  371ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  734ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  804ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  414ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  735ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  365ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  755ms
   ✓ aoi_audit.mjs: ошибки > E1: --help: справка в stdout, код 0  407ms
   ✓ aoi_audit.mjs: ошибки > E2: без аргументов: код 64, причина и справка в stderr, stdout пуст  376ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  457ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  386ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  301ms
   ✓ aoi_audit.mjs: ошибки > E7: файл не JSON: код 66  344ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  334ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  708ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  379ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ tests/telemetry_cli.test.ts (7 tests) 3499ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  562ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C3: --telemetry --format json включает ключ telemetry без изменений  489ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  358ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  709ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C6: --telemetry при непустом undecoded поднимает код выхода не ниже 1  400ms
   ✓ CLI телеметрии: вывод, ошибки и коды выхода > C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  974ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 15739ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1841ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1719ms
   ✓ verify_task: доп. проверки порога и чистого дерева (мутации по коду агента) > X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  12177ms
 ✓ tests/repo_reader.test.ts (8 tests) 4678ms
   ✓ createRepoReader: чтение реального git во временной папке > RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  408ms
   ✓ createRepoReader: чтение реального git во временной папке > RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  899ms
   ✓ createRepoReader: чтение реального git во временной папке > RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  433ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2533ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 18690ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  6129ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  6454ms
   ✓ verify_task: Rust-тесты *_tests.rs внутри src-tauri/src > Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  6104ms
 ✓ tests/aoi_mcp_cli.test.ts (5 tests) 2709ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  633ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1093ms
   ✓ сквозной запуск scripts/aoi_mcp.mjs (п.2, п.4 ТЗ) > audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  597ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2317ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  617ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X4: относительный путь считается от текущей папки сервера  622ms
   ✓ Доп. тест верификатора: сервер MCP 6.2 > X5: текст ошибки аудита доходит до клиента  567ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1862ms
   ✓ Доп. тесты верификатора: телеметрия 5.2-A > X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1857ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 2057ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  963ms
   ✓ check_roles: исключение скриптов приёмки при require_marker_in: scripts/** > ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  1093ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1108ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1642ms
   ✓ сквозной запуск scripts/aoi_audit.mjs через node > без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1613ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 649ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 627ms
   ✓ analyzeCode по сессии > A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  566ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 303ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 259ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 180ms
 ✓ src/analysis/integrity.test.ts (71 tests) 116ms
 ✓ src/analysis/audit33.test.ts (21 tests) 163ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 153ms
 ✓ src/analysis/audit34.test.ts (27 tests) 126ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 130ms
 ✓ src/analysis/audit214.test.ts (73 tests) 107ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 81ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 86ms
 ✓ src/analysis/audit216.test.ts (35 tests) 63ms
 ✓ src/analysis/audit.test.ts (170 tests) 99ms
 ✓ src/analysis/audit31.test.ts (33 tests) 74ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 70ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 101ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 116ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 63ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 56ms
 ✓ src/analysis/audit319.test.ts (17 tests) 38ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ tests/ansi.test.ts (42 tests) 44ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 37ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 37ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 36ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 39ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 37ms
 ✓ src/analysis/audit217.test.ts (13 tests) 33ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 30ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 31ms
 ✓ src/analysis/findings.test.ts (55 tests) 28ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 31ms
 ✓ src/analysis/mcpServer.test.ts (21 tests) 24ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 24ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 23ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 21ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 30940ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  8072ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  8474ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  7551ms
   ✓ verify_task: несколько строк Mutation-Exempt в одном коммите аудитора > X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6841ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 18ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/sessions_contract.test.ts (9 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/telemetry_report.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 5ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 4ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1812ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  351ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1688ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  427ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1780ms
 ✓ src/App.test.tsx (17 tests) 2302ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  536ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3650ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  703ms
 ✓ src/App.shell.test.tsx (34 tests) 1225ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  393ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1233ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  338ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 1206ms
   ✓ FilesPanel (B3, B4, B6) > F1: при selectedStepIdx=null открывает последний шаг, показывает «Загрузка снимка…» до обоих ответов и проверяет аргументы вызовов  335ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 967ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  326ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 945ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 630ms
   ✓ SessionPane: шапка телеметрии (шаг 5.2-B) > P1: шапка телеметрии видна во всех видах (Лента, Аудит, Файлы) между <dl> и переключателем вида  424ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 903ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  471ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 499ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  359ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1029ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  402ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 501ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  344ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 543ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 541ms
   ✓ DiffViewer: доп. проверки верификатора (B5) > X1: Partial без базы — все правки новые  304ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 445ms
   ✓ X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно  423ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 515ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  370ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 569ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 699ms
   ✓ FilesPanel: доп. проверки верификатора, набор 2 > X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  485ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 412ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 665ms
   ✓ Time-Travel UI на эталоне timetravel_snapshot_golden.json (B8) > R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  664ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 482ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1411ms
   ✓ AuditPanel: флажки и разделы 7.2-A > promptScope по умолчанию смягчает правку package.json (назван в задании) до предупреждения, а снятие флажка делает её ошибкой  417ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 490ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  345ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 519ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  361ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 458ms
 ✓ src/App.inspector.test.tsx (3 tests) 331ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 315ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 374ms
   ✓ AuditPanel: маскировка при выгрузке (п.4, п.5 ТЗ) > «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  372ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 445ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 398ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 361ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  317ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 496ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 103ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 236ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 456ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 48ms
 ✓ tests/themes.test.ts (31 tests) 38ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 94853ms
   ✓ verify_task: Rust-задача (только src-tauri) > R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  6916ms
   ✓ verify_task: Rust-задача (только src-tauri) > R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2689ms
   ✓ verify_task: Rust-задача (только src-tauri) > R3: Rust-файл изменён, мутаций нет → не готово, назван файл  5226ms
   ✓ verify_task: Rust-задача (только src-tauri) > R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  6519ms
   ✓ verify_task: Rust-задача (только src-tauri) > R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5484ms
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  4983ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4018ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2972ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  4337ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  2144ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  7248ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3625ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1807ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3696ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5689ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1778ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1652ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  6098ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  6230ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  5024ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3809ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  725ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  568ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  729ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  383ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  497ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 125867ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  12379ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  10122ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  10422ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  14688ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  13784ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8729ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1313ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9969ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8514ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7115ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3690ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3758ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1292ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1065ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4042ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4113ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4299ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  748ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  774ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  794ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  864ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  862ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  780ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  662ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  710ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  372ms

 Test Files  137 passed (137)
      Tests  2592 passed (2592)
   Start at  10:41:21
   Duration  126.56s (transform 6.73s, setup 0ms, collect 43.73s, tests 365.08s, environment 159.56s, prepare 31.80s)

