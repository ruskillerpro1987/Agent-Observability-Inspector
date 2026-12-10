Дата: 2026-12-10
Коммит: 39a8b0c  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 5134 passed, 0 failed · exit 0 · RUN-9851


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v4.1.12 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7933ms
     ✓ S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  335ms
     ✓ S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  338ms
     ✓ S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  313ms
     ✓ S4: --allow-outside убирает ошибку: код 1  314ms
     ✓ S6: --require и --require-file работают вместе  315ms
     ✓ S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  627ms
     ✓ S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  604ms
     ✓ S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  317ms
     ✓ S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  613ms
     ✓ S9: путь с пробелами и кириллицей  311ms
     ✓ S10: вывод детерминирован: два запуска дают одинаковый отчёт  589ms
     ✓ E9: нет файла --prompt-file или --require-file: код 66  496ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9078ms
     ✓ RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2611ms
     ✓ RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2101ms
     ✓ RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  3866ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 11875ms
     ✓ X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1410ms
     ✓ X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1266ms
     ✓ X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  9125ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 13964ms
     ✓ Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  4344ms
     ✓ Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  4765ms
     ✓ Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  4786ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 4004ms
     ✓ последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  344ms
     ✓ audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  601ms
     ✓ audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1048ms
     ✓ audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  620ms
     ✓ битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  354ms
     ✓ сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  1031ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 5089ms
     ✓ W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  336ms
     ✓ W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  752ms
 ✓ tests/repo_reader.test.ts (8 tests) 3384ms
     ✓ RR2: resolveCommit — полный хеш, уникальный префикс, несуществующий, <4 знаков, неоднозначный 4-значный префикс  307ms
     ✓ RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  573ms
     ✓ RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  406ms
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 3612ms
     ✓ B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  1100ms
     ✓ B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же  485ms
     ✓ S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  895ms
     ✓ S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий)  360ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3126ms
     ✓ S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  849ms
     ✓ S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1450ms
     ✓ S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  625ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 3305ms
     ✓ B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  662ms
     ✓ B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2142ms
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

 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3057ms
     ✓ A1: корень проекта определён по данным сессии и подставлен в поле  338ms
stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 3088ms
     ✓ W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  401ms
     ✓ W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1738ms
 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 3260ms
     ✓ T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  701ms
     ✓ T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  446ms
     ✓ T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  414ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 25017ms
     ✓ X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  5811ms
     ✓ X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  6286ms
     ✓ X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6387ms
     ✓ X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  6442ms
 ✓ src/App.icons84.test.tsx (12 tests) 2657ms
     ✓ StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  692ms
     ✓ все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  597ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2621ms
     ✓ X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  349ms
     ✓ X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  390ms
     ✓ X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  648ms
     ✓ X4: относительный путь считается от текущей папки сервера  639ms
     ✓ X5: текст ошибки аудита доходит до клиента  588ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2549ms
     ✓ C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  429ms
     ✓ C3: --telemetry --format json включает ключ telemetry без изменений  345ms
     ✓ C4: без --telemetry вывод и коды выхода прежние даже при переданной telemetry и undecoded  321ms
     ✓ C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  554ms
     ✓ C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  612ms
 ✓ tests/pipe_1.test.ts (6 tests) 2830ms
     ✓ P1: tester может менять vite.config.ts и vite.config.mts  1568ms
     ✓ P2: builder не может менять vite.config.ts — запрет, а не «вне разрешённых путей»  844ms
     ✓ P3: .gitignore игнорирует runs/RUN-*.log, но не RUN_LOG.md, *_RESULTS.md и логи фикстур  313ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 2022ms
     ✓ Y1: файла нет и папка вместо файла → «не найдена»  705ms
     ✓ Y2: aoi_dump упал → ошибка с его stderr  400ms
     ✓ Y3: AOI_DUMP_BIN важнее бинарника в target  912ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2312ms
     ✓ T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  635ms
     ✓ T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  608ms
     ✓ T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  953ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2503ms
     ✓ F7: --dir ограничивает поиск указанной папкой; можно несколько --dir  340ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 2392ms
     ✓ O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  360ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2334ms
     ✓ T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка  374ms
     ✓ T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  302ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 1604ms
     ✓ T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1142ms
     ✓ T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  407ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1602ms
     ✓ S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  346ms
 ✓ src/App.test.tsx (17 tests) 1702ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1742ms
     ✓ 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  371ms
     ✓ 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  354ms
     ✓ 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  302ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1659ms
 ✓ src/App.design83.test.tsx (15 tests) 1480ms
     ✓ у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  886ms
     ✓ 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  342ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1760ms
     ✓ не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  844ms
     ✓ ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  914ms
 ✓ src/analysis/commits956.test.ts (20 tests) 1377ms
     ✓ 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4  380ms
     ✓ 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  809ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1541ms
     ✓ X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1534ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1407ms
 ✓ src/App.design87.test.tsx (22 tests) 1310ms
     ✓ E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  360ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1288ms
     ✓ без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1259ms
 ✓ src/App.design88.test.tsx (7 tests) 1214ms
     ✓ I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище  406ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 963ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1027ms
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 962ms
 ✓ src/App.layout82.test.tsx (11 tests) 979ms
     ✓ прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  357ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 871ms
 ✓ src/App.shell.test.tsx (34 tests) 883ms
 ✓ src/App.audit83.test.tsx (8 tests) 914ms
     ✓ Нарушения, Код и Поведение: error и warning по severity  329ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 953ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 838ms
     ✓ P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  423ms
 ✓ src/App.verdict84.test.tsx (3 tests) 755ms
     ✓ verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  455ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 733ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 764ms
     ✓ R1: always_on → unverified, model_decision → contradicted  394ms
     ✓ R2: с --no-auto-rules оба contradicted  365ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 832ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 808ms
     ✓ B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  340ms
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 821ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 472ms
     ✓ A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  415ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 534ms
     ✓ get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  530ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 620ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 605ms
     ✓ кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  302ms
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 530ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 520ms
     ✓ B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  352ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 577ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 459ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 510ms
     ✓ все флажки включены: процесс, код, поведение, целостность совпадают построчно  488ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 496ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 414ms
 ✓ src/demo/demo80.test.ts (26 tests) 476ms
 ✓ src/App.design81.test.tsx (7 tests) 412ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 489ms
     ✓ R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  487ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 419ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 463ms
     ✓ Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  323ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 465ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 472ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 431ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 415ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 384ms
 ✓ tests/aoi_mcp_feedback973.test.ts (1 test) 505ms
     ✓ C1: коммит — git rev-parse HEAD папки AOI, домашняя папка → <HOME>, имя файла с текущей датой UTC  503ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 477ms
     ✓ T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»  313ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 422ms
     ✓ check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  418ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 389ms
 ✓ src/analysis/process957.test.ts (21 tests) 314ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 367ms
     ✓ W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  360ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 433ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 387ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 440ms
     ✓ строка результата в ленте показывает цель вызова из другого шага  319ms
 ✓ src/App.inspector.test.tsx (3 tests) 376ms
 ✓ src/App.header814.test.tsx (5 tests) 406ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 383ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 330ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 358ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 363ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 403ms
 ✓ src/analysis/claims951.test.ts (128 tests) 264ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 311ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 407ms
     ✓ находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  405ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 386ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 366ms
 ✓ src/analysis/process938.test.ts (22 tests) 261ms
 ✓ tests/layout_72b.test.tsx (4 tests) 271ms
 ✓ src/analysis/process939.test.ts (16 tests) 262ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 226ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 317ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 264ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 363ms
     ✓ «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  361ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 256ms
 ✓ src/analysis/testPatterns968.test.ts (34 tests) 228ms
 ✓ src/analysis/audit958.test.ts (37 tests) 234ms
 ✓ src/analysis/quote950.test.ts (39 tests) 221ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 168ms
 ✓ src/analysis/process955.test.ts (22 tests) 219ms
 ✓ src/analysis/capture970.test.ts (22 tests) 199ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 206ms
 ✓ src/analysis/audit928.test.ts (37 tests) 193ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 182ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 144ms
 ✓ src/analysis/journals964.test.ts (59 tests) 168ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 151ms
 ✓ src/analysis/silencer969.test.ts (28 tests) 164ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 130ms
 ✓ src/analysis/protected946.test.ts (22 tests) 141ms
 ✓ src/analysis/duration971.test.ts (61 tests) 91ms
 ✓ src/analysis/audit214.test.ts (73 tests) 117ms
 ✓ src/analysis/runs960.test.ts (35 tests) 133ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 145ms
 ✓ src/analysis/audit34.test.ts (27 tests) 127ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 89ms
 ✓ src/analysis/audit33.test.ts (21 tests) 130ms
 ✓ src/analysis/audit931.test.ts (16 tests) 92ms
 ✓ src/analysis/process936.test.ts (18 tests) 113ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 143ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 132ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 109ms
 ✓ src/analysis/integrity.test.ts (71 tests) 108ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 110ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 95ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 98ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 88ms
 ✓ tests/docs_guide.test.ts (100 tests) 123ms
 ✓ src/analysis/claims953.test.ts (36 tests) 105ms
 ✓ src/analysis/audit31.test.ts (33 tests) 84ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 79ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 80ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 110ms
 ✓ src/analysis/audit.test.ts (170 tests) 89ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 152ms
 ✓ src/analysis/process940.test.ts (14 tests) 75ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 70ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 104ms
 ✓ src/analysis/audit216.test.ts (35 tests) 66ms
 ✓ src/analysis/audit929.test.ts (27 tests) 68ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 76ms
 ✓ src/analysis/loaded961.test.ts (39 tests) 58ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 58ms
 ✓ src/analysis/loaded963.test.ts (26 tests) 66ms
 ✓ src/demo/demo812.test.ts (8 tests) 75ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 61ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 70ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 62ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 53ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 89ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 88ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 45ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 52ms
 ✓ src/analysis/role935.test.ts (17 tests) 56ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 47ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 43ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 58ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 51ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 49ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 40ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 46ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 43ms
 ✓ src/analysis/audit319.test.ts (17 tests) 55ms
 ✓ tests/app_css81.test.ts (41 tests) 26ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 50ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 42ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 50ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 43ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 47ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 41ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 41ms
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 45ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 36ms
 ✓ src/analysis/audit217.test.ts (13 tests) 37ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 41ms
 ✓ src/analysis/findings.test.ts (55 tests) 29ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 43ms
 ✓ tests/ansi.test.ts (42 tests) 42ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 34ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 34ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 35ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 47ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 42ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 41ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 35ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 34ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 33ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 35ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 34ms
 ✓ tests/app_css.test.ts (55 tests) 34ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 34ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 33ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 35ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 34ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 31ms
 ✓ src/analysis/mcpFeedback973.test.ts (15 tests) 29ms
 ✓ src/analysis/read43.test.ts (35 tests) 27ms
 ✓ tests/themes.test.ts (31 tests) 39ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 31ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 31ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 28ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 32ms
 ✓ src/analysis/audit958.extra.test.ts (1 test) 30ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 28ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 23ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 27ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 29ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 27ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 25ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 25ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 25ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 25ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 46ms
 ✓ src/analysis/process930.test.ts (22 tests) 25ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 24ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 21ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 24ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 22ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 23ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 21ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 20ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 20ms
 ✓ src/analysis/paths.test.ts (88 tests) 19ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 18ms
 ✓ src/analysis/journals964.extra.test.ts (2 tests) 19ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 21ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ tests/app_css82.test.ts (18 tests) 18ms
 ✓ tests/app_css83.test.ts (13 tests) 16ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 16ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/codicons84.test.ts (8 tests) 15ms
 ✓ tests/app_css85.test.ts (8 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/app_css84.test.ts (8 tests) 12ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 12ms
 ✓ tests/app_css87.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 11ms
 ✓ tests/app_css89.test.ts (6 tests) 10ms
 ✓ tests/app_css88.test.ts (7 tests) 13ms
 ✓ tests/app_css814.test.ts (6 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/app_css813.test.ts (7 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 10ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 10ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ tests/sessions_contract.test.ts (9 tests) 10ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 9ms
 ✓ tests/app_css810.test.ts (5 tests) 10ms
 ✓ tests/app_css811.test.ts (3 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 9ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 8ms
 ✓ tests/app_css86.test.ts (4 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 8ms
 ✓ tests/deps_vitest4.test.ts (5 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 7ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 7ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 7ms
 ✓ tests/telemetry_report.test.ts (2 tests) 7ms
 ✓ tests/step72b_extra.test.ts (3 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 6ms
 ✓ tests/view_strict_extra.test.ts (1 test) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 6ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 5ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 5ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra2.test.ts (1 test) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 95487ms
     ✓ R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  4760ms
     ✓ R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  1898ms
     ✓ R3: Rust-файл изменён, мутаций нет → не готово, назван файл  3802ms
     ✓ R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5080ms
     ✓ R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5120ms
     ✓ R6: нет прогона cargo fmt --check → не готово, названа эта команда  4633ms
     ✓ R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  4193ms
     ✓ R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3276ms
     ✓ T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  4800ms
     ✓ T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1726ms
     ✓ M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  8819ms
     ✓ M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  5058ms
     ✓ M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1755ms
     ✓ A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  5514ms
     ✓ A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  8207ms
     ✓ A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2326ms
     ✓ A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  2160ms
     ✓ P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  8445ms
     ✓ P2: builder правит src-tauri/tests → нарушение ролей  5976ms
     ✓ P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2521ms
     ✓ P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2686ms
     ✓ P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  624ms
     ✓ C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  497ms
     ✓ C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  612ms
     ✓ C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  301ms
     ✓ C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  378ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 123239ms
     ✓ Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  8816ms
     ✓ Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  7840ms
     ✓ Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  9841ms
     ✓ Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  15870ms
     ✓ Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  17749ms
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  13022ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1586ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  12371ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4435ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5916ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3311ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3287ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1172ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  962ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3631ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3692ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3775ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  613ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  710ms
     ✓ Q17: builder правит конфиг ролей → нарушение  683ms
     ✓ Q17: builder правит ТЗ → нарушение  707ms
     ✓ Q17: tester правит ТЗ → нарушение  700ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  683ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  559ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  599ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  323ms

 Test Files  302 passed (302)
      Tests  5134 passed (5134)
   Start at  07:14:47
   Duration  123.65s (transform 14.19s, setup 0ms, import 51.81s, tests 403.94s, environment 101.83s)

