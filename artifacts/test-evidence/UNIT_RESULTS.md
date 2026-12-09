Дата: 2026-12-09
Коммит: a57e8da  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 5128 passed, 0 failed · exit 0 · RUN-9844


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v4.1.12 F:/AI/Antigravity

 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8806ms
     ✓ S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  419ms
     ✓ S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  327ms
     ✓ S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  370ms
     ✓ S4: --allow-outside убирает ошибку: код 1  301ms
     ✓ S6: --require и --require-file работают вместе  319ms
     ✓ S7: --prompt-file подставляет задание  324ms
     ✓ S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  678ms
     ✓ S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  651ms
     ✓ S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  355ms
     ✓ S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  689ms
     ✓ S9: путь с пробелами и кириллицей  369ms
     ✓ S10: вывод детерминирован: два запуска дают одинаковый отчёт  630ms
     ✓ E3: неизвестный параметр: код 64  344ms
     ✓ E9: нет файла --prompt-file или --require-file: код 66  585ms
 ✓ tests/repo_check_real.test.ts (3 tests) 9797ms
     ✓ RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)  2730ms
     ✓ RL2: негатив на 404239c0 — подмена хеша файла и подмена кода выхода RUN-3850  2226ms
     ✓ RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)  4234ms
 ✓ tests/verify_task_rules2_extra.test.ts (3 tests) 13576ms
     ✓ X1: порог 2.5 (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1497ms
     ✓ X1: порог "4" (не целое число) → ошибка использования (exit 2), в тексте имя ключа  1441ms
     ✓ X2: неотслеживаемые файлы (черновик ТЗ в docs/tasks, заметка в корне) не мешают → TASK DONE, «Чистое дерево» пройдена  10550ms
 ✓ tests/aoi_mcp_cli.test.ts (6 tests) 4240ms
     ✓ последовательность initialize → notifications/initialized → tools/list → list_sessions → ping: 4 ответа, чистый stdout, код 0  384ms
     ✓ audit_session на временном JSON шагов скрывает выдуманный секрет и добавляет строку "Код выхода:"  624ms
     ✓ audit_session на tests/fixtures/real_steps_7363ff4a.json (format: json) посимвольно совпадает с aoi_audit.mjs и даёт secretsMasked: 0  1176ms
     ✓ audit_session с несуществующим путём возвращает isError: true и "код выхода 66"  748ms
     ✓ битая строка в stdin возвращает -32700, после чего сервер продолжает отвечать  356ms
     ✓ сквозная проверка list_subagents, check_subagent, get_steps на копиях tests/fixtures/antigravity/*.db  942ms
 ✓ tests/verify_task_rust_test_files.test.ts (3 tests) 15612ms
     ✓ Y1: изменён только src-tauri/src/m/x_tests.rs → мутации не требуются, TASK DONE  5153ms
     ✓ Y2: изменён исходник src-tauri/src/m/x.rs без мутаций → не готово, назван файл  5063ms
     ✓ Y3: файл src-tauri/src/m/tests.rs (без суффикса _tests) остаётся исходником → мутации требуются  5313ms
Switched to a new branch 'feature'
Switched to branch 'main'
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 5328ms
     ✓ W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  385ms
     ✓ W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  775ms
 ✓ tests/repo_reader.test.ts (8 tests) 3711ms
     ✓ RR3: isAncestor — ветки, ответвления, refs/remotes/origin/main и несуществующая ссылка  541ms
     ✓ RR5: blobHashes — raw и crlf для LF, сохранение сырых CRLF-байтов, null при отсутствии файла  300ms
     ✓ RR7: чтение не изменяет каталог .git (файлы, размеры, mtime)  465ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 3285ms
     ✓ S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  980ms
     ✓ S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  1507ms
     ✓ S7.3: чистая сессия через CLI --steps-json --no-process: без parent_cascade_id код 0 (clean), со строковым parent_cascade_id код 1 (warnings)  626ms
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 3890ms
     ✓ B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  1144ms
     ✓ B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же  504ms
     ✓ S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  1076ms
     ✓ S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий)  357ms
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

 ✓ src/analysis/btwRules948.test.ts (19 tests) 3423ms
     ✓ B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  657ms
     ✓ B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  2256ms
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

stderr | src/components/subagents/subagents101c2.test.tsx > §8.9: сквозной переход SessionPane + настоящий StepStream > T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.

 ✓ src/components/subagents/subagents101c2.test.tsx (29 tests) 3547ms
     ✓ T8.5.1: шаг ниже видимой части → (pos+1)*ROW_STRIDE - 600; шаг выше → pos*ROW_STRIDE; шаг 0 после прокрутки вниз → 0  692ms
     ✓ T8.9.1: режим списка — fbb4319e → Сабы → Открыть шаг саба 35 → Сессия 4cf8d191 / Лента / Шаг 35 → родитель → Сабы загружены заново  493ms
     ✓ T8.9.2: режим файла — openSessionDb по соседним путям, без loadSessionDetails, возврат загружает сабов с nearDb оркестратора  428ms
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 3327ms
     ✓ W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  506ms
     ✓ W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1859ms
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 3241ms
     ✓ A1: корень проекта определён по данным сессии и подставлен в поле  432ms
 ✓ tests/fixture_sidecars.test.ts (16 tests) 2379ms
     ✓ C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)  305ms
 ✓ tests/verify_task_exempt.test.ts (4 tests) 27644ms
     ✓ X1: две строки + Role: auditor → оба файла освобождены, TASK DONE  6447ms
     ✓ X2: три строки (как 946f024: освобождён и файл с KILLED-мутацией) → TASK DONE, ни одна строка не потеряна  7042ms
     ✓ X3: те же две строки без Role: auditor → освобождение недействительно, оба файла названы  6677ms
     ✓ X4: одна строка + Role: auditor → освобождён только названный файл, второй без мутаций — провал  7352ms
 ✓ tests/telemetry_cli.test.ts (7 tests) 2644ms
     ✓ C2: --telemetry --format md включает раздел телеметрии (unit + aoi_audit.mjs)  354ms
     ✓ C3: --telemetry --format json включает ключ telemetry без изменений  384ms
     ✓ C5: --telemetry без данных телеметрии возвращает код 66 и сообщение со словом «телеметр»  669ms
     ✓ C7: текст ошибки разбора при исключении в runAuditCli зависит от --repo (п.2.4 ТЗ)  669ms
 ✓ tests/aoi_mcp_extra.test.ts (6 tests) 2916ms
     ✓ X1: list_sessions — путь, размер и время настоящего файла; папка x.db не входит  416ms
     ✓ X2: без dir — папка <домашняя>/.gemini/antigravity/conversations  389ms
     ✓ X3: ответы идут строго в порядке запросов, даже если первый — медленный аудит  678ms
     ✓ X4: относительный путь считается от текущей папки сервера  733ms
     ✓ X5: текст ошибки аудита доходит до клиента  693ms
 ✓ src/App.icons84.test.tsx (12 tests) 3142ms
     ✓ StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  741ms
     ✓ все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  684ms
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 2797ms
     ✓ T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  732ms
     ✓ T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  773ms
     ✓ T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  1161ms
 ✓ tests/check_roles_acceptance_guard.test.ts (2 tests) 1952ms
     ✓ не считает CONTRACT-STUB в check_roles.mjs и verify_task.mjs нарушением на HEAD  988ms
     ✓ ловит оставленный CONTRACT-STUB в продуктовом скрипте при том же require_marker_in  961ms
 ✓ tests/aoi_mcp_extra3.test.ts (3 tests) 2334ms
     ✓ Y1: файла нет и папка вместо файла → «не найдена»  936ms
     ✓ Y2: aoi_dump упал → ошибка с его stderr  503ms
     ✓ Y3: AOI_DUMP_BIN важнее бинарника в target  890ms
 ✓ src/components/subagents/subagents101c.test.tsx (37 tests) 2588ms
     ✓ T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка  410ms
     ✓ T7.15.6: клик по шагу обновляет selectedStepIdx и оставляет вкладку «Сабы»; React.StrictMode делает одну загрузку  355ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 2285ms
     ✓ O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  385ms
 ✓ src/analysis/workspaceRoot943.test.ts (17 tests) 2312ms
     ✓ T10: --steps-json берёт строковый workspace_uri из объекта и отвергает массив/не-строку  1832ms
     ✓ T11: CLI --repo без --root использует workspace_uri и на не-git папке возвращает код 66 с путём  430ms
 ✓ src/App.test.tsx (17 tests) 1596ms
     ✓ A1: без заголовка и подзаголовка (шаг 8.8), боковая панель и панель сессии на месте  305ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1875ms
     ✓ 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий  397ms
     ✓ 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump  368ms
     ✓ 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e  410ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1662ms
     ✓ S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  385ms
 ✓ src/App.design83.test.tsx (15 tests) 1641ms
     ✓ у каждой строки .audit-row в обеих сессиях data-tone совпадает с таблицей п.1.1, встречаются все 5 случаев  962ms
     ✓ 75424907: коды команд 1/0, обязательные Статус/Никогда, и тон есть у button.audit-row и span.audit-row  395ms
 ✓ tests/telemetry_extra.test.ts (2 tests) 1576ms
     ✓ X2: файл .db → aoi_dump → telemetry попадает в отчёт md и json  1565ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1603ms
 ✓ tests/secret_mask_cli.test.ts (5 tests) 1588ms
     ✓ без --no-mask секрета нет в stdout (Markdown и JSON), с --no-mask — есть  1555ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1389ms
 ✓ src/analysis/commits956.test.ts (20 tests) 1392ms
     ✓ 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4  426ms
     ✓ 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  761ms
 ✓ tests/repo_check_extra.test.ts (11 tests) 1143ms
 ✓ src/App.design87.test.tsx (22 tests) 1357ms
     ✓ E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков  378ms
 ✓ src/App.design88.test.tsx (7 tests) 1386ms
     ✓ I1 «Сведения»: по умолчанию открыты; свернул — свёрнуты и в другой сессии, и в хранилище  482ms
 ✓ src/components/audit/AuditPanel.72a.test.tsx (8 tests) 1001ms
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 1037ms
 ✓ src/App.layout82.test.tsx (11 tests) 1064ms
     ✓ прямые дети панели: вердикт, счётчики, audit-actions, закрытый details.audit-settings, details «Задание»  369ms
 ✓ src/App.shell.test.tsx (34 tests) 1040ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 871ms
 ✓ src/components/diff/FilesPanel.test.tsx (9 tests) 864ms
 ✓ src/App.audit83.test.tsx (8 tests) 789ms
     ✓ Нарушения, Код и Поведение: error и warning по severity  318ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 813ms
     ✓ B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  302ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 732ms
 ✓ src/App.verdict84.test.tsx (3 tests) 815ms
     ✓ verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла  488ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 766ms
     ✓ P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  364ms
 ✓ tests/repo_check_extra2.test.ts (14 tests) 633ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 741ms
 ✓ tests/aoi_audit_autorules.test.ts (2 tests) 718ms
     ✓ R1: always_on → unverified, model_decision → contradicted  310ms
     ✓ R2: с --no-auto-rules оба contradicted  403ms
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 696ms
 ✓ src/demo/demo80.test.ts (26 tests) 572ms
 ✓ src/components/inspector/StepInspector.72b.test.tsx (8 tests) 658ms
     ✓ кнопка «Весь вывод» в «Обзоре» открывает вкладку «Результат» и показывает полный вывод (шаг 2)  356ms
 ✓ tests/aoi_mcp_pending.test.ts (1 test) 500ms
     ✓ get_steps и list_subagents на копии tests/fixtures/live/99e20685-…db  497ms
 ✓ tests/aoi_mcp_all.test.ts (1 test) 459ms
     ✓ check_all_subagents на копии tests/fixtures/live/99e20685-…db и несуществующий id; оригинал не тронут  455ms
 ✓ src/analysis/codeLayers.test.ts (72 tests) 483ms
     ✓ A6: очень большая запись (больше 2 000 000 знаков) пропускается, ровно 2 000 000 — анализируется  414ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 523ms
 ✓ tests/aoi_mcp_extra4.test.ts (3 tests) 385ms
     ✓ W3: ошибка stat, отличная от ENOENT, — ошибка чтения, а не «не найдена»  379ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 507ms
     ✓ B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  358ms
 ✓ tests/timetravel_ui_extra2.test.tsx (3 tests) 525ms
     ✓ X8: «без изменений» учитывает каждое поле: правки (call_id), число конфликтов, причину конфликта  303ms
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 528ms
 ✓ src/components/sidebar/SessionSidebar.view.test.tsx (6 tests) 465ms
 ✓ src/components/diff/TimeTravelBar.test.tsx (4 tests) 472ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 501ms
     ✓ Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  318ms
 ✓ tests/window72a_extra.test.tsx (2 tests) 485ms
     ✓ все флажки включены: процесс, код, поведение, целостность совпадают построчно  460ms
 ✓ src/components/session/SessionPane.telemetry.test.tsx (5 tests) 502ms
 ✓ tests/timetravel_ui_real.test.tsx (1 test) 431ms
     ✓ R1: каждый эталонный снимок отображает все файлы, значки полноты, проверки и просмотр конфликта/файла  429ms
 ✓ tests/aoi_mcp_feedback973.test.ts (1 test) 461ms
     ✓ C1: коммит — git rev-parse HEAD папки AOI, домашняя папка → <HOME>, имя файла с текущей датой UTC  459ms
 ✓ src/components/session/SessionPane.files.test.tsx (4 tests) 464ms
 ✓ src/App.design81.test.tsx (7 tests) 537ms
 ✓ tests/timetravel_ui_extra.test.tsx (7 tests) 438ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 415ms
 ✓ src/components/stream/StepStream.72b.test.tsx (2 tests) 444ms
     ✓ строка результата в ленте показывает цель вызова из другого шага  327ms
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 426ms
 ✓ src/App.titlebar89.test.tsx (5 tests) 457ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 408ms
 ✓ src/components/telemetry/TelemetryHeader.test.tsx (10 tests) 442ms
 ✓ src/components/diff/DiffViewer.test.tsx (7 tests) 381ms
 ✓ src/components/sidebar/SubagentTree.view.test.tsx (4 tests) 386ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 392ms
 ✓ src/App.inspector.test.tsx (3 tests) 310ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 382ms
 ✓ src/components/inspector/StepInspector.tabs85.test.tsx (3 tests) 383ms
 ✓ src/App.header814.test.tsx (5 tests) 442ms
 ✓ tests/window72a_extra2.test.tsx (1 test) 359ms
     ✓ находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown  357ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 399ms
 ✓ src/analysis/claims951.test.ts (128 tests) 332ms
 ✓ src/analysis/process957.test.ts (21 tests) 363ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 350ms
 ✓ src/components/audit/AuditPanel.mask.test.tsx (1 test) 360ms
     ✓ «Скопировать JSON» кладёт в буфер текст без секрета и с "secretsMasked": 1; экран и «Скопировать отчёт» соответствуют ТЗ  358ms
 ✓ src/analysis/pytest954.test.ts (95 tests) 327ms
 ✓ src/components/stream/StepRow.72b.test.tsx (8 tests) 362ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 385ms
 ✓ tests/layout_72b.test.tsx (4 tests) 334ms
     ✓ App рендерит правую панель шириной 480px по умолчанию и позволяет дотянуть до 1000px  325ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 283ms
 ✓ src/analysis/testPatterns968.test.ts (34 tests) 330ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 361ms
     ✓ V8: минимальность на средних случайных входах (до 200 строк, сид фиксирован): same = LCS  316ms
 ✓ src/analysis/process938.test.ts (22 tests) 299ms
 ✓ src/analysis/process939.test.ts (16 tests) 266ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 254ms
 ✓ src/components/stream/StepCard.72b.test.tsx (3 tests) 294ms
 ✓ src/analysis/quote950.test.ts (39 tests) 209ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 240ms
 ✓ src/analysis/audit958.test.ts (37 tests) 252ms
 ✓ src/analysis/process955.test.ts (22 tests) 188ms
 ✓ src/analysis/processChecks927.test.ts (30 tests) 198ms
 ✓ src/analysis/capture970.test.ts (22 tests) 214ms
 ✓ src/analysis/journals964.test.ts (59 tests) 162ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 213ms
 ✓ src/analysis/silencer969.test.ts (28 tests) 163ms
 ✓ src/analysis/audit928.test.ts (37 tests) 194ms
 ✓ src/analysis/mcpSubagents.bench.test.ts (4 tests) 181ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 162ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 128ms
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 140ms
 ✓ src/analysis/runs960.test.ts (35 tests) 134ms
 ✓ src/analysis/protected946.test.ts (22 tests) 149ms
 ✓ src/analysis/subagentCheck.contract.test.ts (25 tests) 122ms
 ✓ src/analysis/audit214.test.ts (73 tests) 126ms
 ✓ src/analysis/audit931.test.ts (16 tests) 103ms
 ✓ src/analysis/audit34.test.ts (27 tests) 132ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 163ms
 ✓ src/analysis/promptScope.test.ts (30 tests) 122ms
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 96ms
 ✓ src/analysis/audit33.test.ts (21 tests) 132ms
 ✓ src/services/orchestratorReviewLoader.test.ts (18 tests) 125ms
 ✓ src/components/subagents/subagents101c.extra.test.tsx (2 tests) 154ms
 ✓ src/analysis/duration971.test.ts (61 tests) 118ms
 ✓ src/analysis/process936.test.ts (18 tests) 89ms
 ✓ src/analysis/claims953.test.ts (36 tests) 87ms
 ✓ src/analysis/audit.test.ts (170 tests) 93ms
 ✓ src/analysis/integrity.test.ts (71 tests) 113ms
 ✓ src/analysis/audit31.test.ts (33 tests) 88ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 82ms
 ✓ src/analysis/auditExportMask.test.ts (7 tests) 104ms
 ✓ tests/docs_guide.test.ts (100 tests) 135ms
 ✓ src/analysis/subagentCheck.commands.test.ts (8 tests) 71ms
 ✓ src/analysis/process940.test.ts (14 tests) 73ms
 ✓ src/analysis/subagentCheck.suspicious.test.ts (9 tests) 76ms
 ✓ src/analysis/integrity14.test.ts (31 tests) 80ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 73ms
 ✓ src/analysis/subagentCheck.chain.test.ts (18 tests) 79ms
 ✓ src/analysis/subagentCheck.earlyrun.test.ts (15 tests) 76ms
 ✓ src/analysis/subagentCheck.notaccepted.test.ts (27 tests) 81ms
 ✓ src/analysis/audit929.test.ts (27 tests) 67ms
 ✓ src/analysis/audit216.test.ts (35 tests) 76ms
 ✓ src/analysis/loaded933.test.ts (9 tests) 52ms
 ✓ src/analysis/integrity13.test.ts (35 tests) 75ms
 ✓ src/analysis/integrity15.test.ts (19 tests) 69ms
 ✓ src/analysis/loaded961.test.ts (39 tests) 59ms
 ✓ src/theme/windowTheme88.test.tsx (8 tests) 76ms
 ✓ src/analysis/constReturn.test.ts (49 tests) 66ms
 ✓ src/demo/demo812.test.ts (8 tests) 92ms
 ✓ src/analysis/subagentCheck.halftruth.test.ts (9 tests) 50ms
 ✓ src/analysis/audit.falsealarms.test.ts (37 tests) 68ms
 ✓ src/analysis/role935.test.ts (17 tests) 69ms
 ✓ src/analysis/integrity926.test.ts (26 tests) 63ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 65ms
 ✓ src/analysis/integrity941.test.ts (18 tests) 52ms
 ✓ src/analysis/subagentCheck.stale.test.ts (9 tests) 44ms
 ✓ src/analysis/loaded963.test.ts (26 tests) 56ms
 ✓ src/analysis/promptScope937.test.ts (19 tests) 35ms
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 47ms
 ✓ src/analysis/mcpSubagents.bysignal.test.ts (5 tests) 45ms
 ✓ src/analysis/audit319.test.ts (17 tests) 57ms
 ✓ src/analysis/mcpSubagents.needsattention.test.ts (9 tests) 45ms
 ✓ src/analysis/mcpSubagents.claimsteps.test.ts (6 tests) 48ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 47ms
 ✓ src/analysis/mcpSubagents.attention.test.ts (6 tests) 49ms
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 54ms
 ✓ src/analysis/subagentCheck.failed.test.ts (17 tests) 53ms
 ✓ src/analysis/integrity934.test.ts (16 tests) 46ms
 ✓ src/analysis/subagentCheck.quotes.test.ts (15 tests) 39ms
 ✓ src/analysis/repoCli.test.ts (8 tests) 42ms
 ✓ src/analysis/mcpSubagents.problemclaims.test.ts (6 tests) 54ms
 ✓ src/analysis/loaded932.test.ts (10 tests) 38ms
 ✓ src/analysis/audit217.test.ts (13 tests) 36ms
 ✓ src/analysis/mcpServer.test.ts (25 tests) 41ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 59ms
 ✓ src/analysis/viewReads.test.ts (28 tests) 33ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 38ms
 ✓ src/analysis/subagentCheck.stale.extra.test.ts (1 test) 40ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/analysis/integrity320.test.ts (26 tests) 39ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 36ms
 ✓ src/analysis/subagentCheck.stalepaths.test.ts (6 tests) 37ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 34ms
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ src/analysis/behavior36.test.ts (25 tests) 34ms
 ✓ tests/app_css.test.ts (55 tests) 34ms
 ✓ tests/app_css81.test.ts (41 tests) 40ms
 ✓ src/analysis/subagentCheck.reportcontent.test.ts (8 tests) 43ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 40ms
 ✓ src/analysis/subagentCheck.extra.test.ts (8 tests) 32ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 34ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 31ms
 ✓ src/analysis/virtualFiles.test.ts (33 tests) 36ms
 ✓ src/analysis/behavior.test.ts (46 tests) 33ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 33ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 34ms
 ✓ src/analysis/read43.test.ts (35 tests) 28ms
 ✓ src/analysis/audit958.extra.test.ts (1 test) 30ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 29ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 29ms
 ✓ src/analysis/findings.test.ts (55 tests) 32ms
 ✓ src/analysis/mcpFeedback973.test.ts (15 tests) 31ms
 ✓ src/analysis/mcpSubagents.filesread.test.ts (2 tests) 32ms
 ✓ src/components/sidebar/sessionView.test.ts (29 tests) 30ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 28ms
 ✓ src/analysis/process930.test.ts (22 tests) 22ms
 ✓ src/analysis/autoRules.test.ts (15 tests) 27ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 24ms
 ✓ src/analysis/role935.extra.test.ts (2 tests) 29ms
 ✓ src/analysis/fileReads.test.ts (28 tests) 28ms
 ✓ src/analysis/codeLayersRust.test.ts (26 tests) 25ms
 ✓ src/analysis/auditConfigHome.test.ts (9 tests) 26ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 25ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 23ms
 ✓ tests/integrity320_extra.test.ts (2 tests) 26ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 24ms
 ✓ src/analysis/process939.extra.test.ts (1 test) 24ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 22ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 22ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 20ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 20ms
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 21ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ tests/layoutInfo88.test.ts (6 tests) 26ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 18ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 20ms
 ✓ src/analysis/journals964.extra.test.ts (2 tests) 23ms
 ✓ src/analysis/paths.test.ts (88 tests) 18ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 24ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 15ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ tests/app_css83.test.ts (13 tests) 14ms
 ✓ src/components/stream/stepSummary.test.ts (36 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/app_css82.test.ts (18 tests) 16ms
 ✓ tests/app_css85.test.ts (8 tests) 13ms
 ✓ tests/codicons84.test.ts (8 tests) 15ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 14ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ tests/app_css84.test.ts (8 tests) 12ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/app_css87.test.ts (7 tests) 11ms
 ✓ tests/app_css88.test.ts (7 tests) 11ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 10ms
 ✓ tests/app_css813.test.ts (7 tests) 11ms
 ✓ tests/app_css89.test.ts (6 tests) 13ms
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 11ms
 ✓ tests/sessions_contract.test.ts (9 tests) 10ms
 ✓ tests/app_css814.test.ts (6 tests) 10ms
 ✓ tests/integrity_extra.test.ts (1 test) 9ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 10ms
 ✓ tests/app_css810.test.ts (5 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ tests/app_css811.test.ts (3 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/app_css86.test.ts (4 tests) 8ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 8ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 7ms
 ✓ tests/telemetry_report.test.ts (2 tests) 12ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 8ms
 ✓ tests/process_checks_extra.test.ts (3 tests) 8ms
 ✓ tests/deps_vitest4.test.ts (5 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/aoi_mcp_extra2.test.ts (1 test) 6ms
 ✓ tests/secret_mask_extra.test.ts (1 test) 6ms
 ✓ tests/telemetry_contract.test.ts (2 tests) 7ms
 ✓ tests/view_strict_extra.test.ts (1 test) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/telemetry/format.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra.test.ts (3 tests) 6ms
 ✓ tests/verifier_guide_mcp.test.ts (1 test) 7ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/exit_codes_extra.test.ts (2 tests) 5ms
 ✓ tests/telemetry_header_extra.test.ts (2 tests) 5ms
 ✓ tests/step72b_extra2.test.ts (1 test) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 5ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/verify_task_rust.test.ts (28 tests) 100551ms
     ✓ R1: полный набор доказательств → TASK DONE; набор UNIT не требуется, это видно в предупреждениях  5517ms
     ✓ R2: нет зелёного прогона cargo test на последнем коммите → не готово, назван набор RUST  2157ms
     ✓ R3: Rust-файл изменён, мутаций нет → не готово, назван файл  4217ms
     ✓ R4: мутация выжила (тесты её не ловят) → не готово, причина SURVIVED  5429ms
     ✓ R5: нет прогона cargo clippy → не готово, названа именно эта команда; fmt при этом засчитан  5599ms
     ✓ R6: нет прогона cargo fmt --check → не готово, названа эта команда  5104ms
     ✓ R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  5956ms
     ✓ R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  3714ms
     ✓ T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  5803ms
     ✓ T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  2237ms
     ✓ M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  9153ms
     ✓ M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  5116ms
     ✓ M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  2178ms
     ✓ A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  6592ms
     ✓ A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  7370ms
     ✓ A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  2009ms
     ✓ A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1859ms
     ✓ P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  7415ms
     ✓ P2: builder правит src-tauri/tests → нарушение ролей  4852ms
     ✓ P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2576ms
     ✓ P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  2825ms
     ✓ P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  647ms
     ✓ C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  504ms
     ✓ C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  648ms
     ✓ C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  341ms
     ✓ C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  417ms
 ✓ tests/verify_task_rules2.test.ts (26 tests) 129104ms
     ✓ Q1: 4 разные KILLED на текущей версии файла и все гейты → TASK DONE  9713ms
     ✓ Q2: только 3 разные KILLED → не готово, в причине названы 3 и порог 4  8966ms
     ✓ Q3: одна и та же мутация 4 раза — это одна разная мутация → не готово  11090ms
     ✓ Q4: 4 KILLED, затем коммит доп. теста (код не менялся) + 1 KILLED на новом коммите → TASK DONE (как шаг 3.17)  19940ms
     ✓ Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  19255ms
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10595ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1637ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  10532ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4493ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6306ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3459ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3376ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1147ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  945ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3796ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3838ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3974ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  622ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  720ms
     ✓ Q17: builder правит конфиг ролей → нарушение  710ms
     ✓ Q17: builder правит ТЗ → нарушение  723ms
     ✓ Q17: tester правит ТЗ → нарушение  697ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  730ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  566ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  605ms
     ✓ Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  322ms

 Test Files  301 passed (301)
      Tests  5128 passed (5128)
   Start at  22:48:59
   Duration  129.56s (transform 14.55s, setup 0ms, import 52.97s, tests 425.93s, environment 106.40s)

