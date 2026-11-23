# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-23T10:45:54.435Z, HEAD `c48bf43`

### RUN-7887 — step-8.0 baseline typecheck
- Время: 2026-11-23T10:46:49.992Z · длительность 6.2s
- HEAD: `66eccd1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7887.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7888 — step-8.0 baseline npm test
- Время: 2026-11-23T10:47:04.394Z · длительность 119.5s
- HEAD: `66eccd1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7888.log` (sha256 9493623242c200cf)

```text
 Test Files  241 passed (241)
      Tests  4115 passed (4115)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11498ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  814ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4727ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4847ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7249ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3507ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3598ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1224ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1001ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3917ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3950ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4059ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  597ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  750ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  737ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  725ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  722ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  721ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  573ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  620ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  327ms
 Test Files  241 passed (241)
      Tests  4115 passed (4115)
   Start at  11:47:05
   Duration  118.52s (transform 10.43s, setup 0ms, collect 40.11s, tests 362.05s, environment 71.32s, prepare 35.31s)
```

### RUN-7889 — step-8.0 baseline cargo test
- Время: 2026-11-23T10:49:12.044Z · длительность 5.6s
- HEAD: `66eccd1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7889.log` (sha256 f1def8bebbdaf3bd)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7890 — step-8.0 tester typecheck
- Время: 2026-11-23T10:57:05.328Z · длительность 5.5s
- HEAD: `d1b78d5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7890.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7891 — step-8.0 tester typecheck
- Время: 2026-11-23T10:57:44.861Z · длительность 5.5s
- HEAD: `d1b78d5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7891.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7892 — step-8.0 red npm test
- Время: 2026-11-23T10:58:35.616Z · длительность 104.5s
- HEAD: `267b3e1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7892.log` (sha256 a63d535ff335010f)

```text
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: возвращает исходный объект без копирования и без мутации при валидных данных 19ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: данные не объект» для null, массива, строки, числа, undefined 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: неизвестный формат данных <format>» 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет папки dir» для пустой строки и не-строк 4ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибки «демо: нет sessions», «демо: нет snapshots», «демо: нет list» для null, массива, строки 5ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: dialog_id не из sessions» для не-строки, отсутствующего id и constructor/toString 5ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет снимков сессии <id>» при отсутствии своего свойства в snapshots (в т.ч. ключ прототипа) 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__ 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: plugin:dialog|open → путь → open_session_db этого пути возвращает оркестратора 99115745 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: неизвестная команда бросает ровно строку "Command <cmd> not found" 5ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 10ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: проверка допустимости id (длина 1, 100, 101, A_b-9, a.b, constructor, __proto__) 6ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots 6ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 6ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 4ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: package.json содержит скрипт demo (§6) и неизменённый build 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 2ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 8ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump 2515ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек 2507ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался» 2514ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e 2514ms
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: данные не объект' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: неизвестный формат данных aoi-d…' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет папки dir' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: dialog_id не из sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет снимков сессии 1113c47e-fc8…' // Object.is equality
AssertionError: expected undefined to be 'vite --open /src/demo/index.html' // Object.is equality
AssertionError: expected '// CONTRACT-STUB: шаг 8.0 — заготовка…' to contain '@tauri-apps/api/mocks'
AssertionError: expected undefined to be 'AOI — демо (записанные сессии)' // Object.is equality
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
--- tail ---
<body>
  <div
    id="root"
  />
</body>
Ignored nodes: comments, script, style
<body>
  <div
    id="root"
  />
</body>
 ❯ waitForWrapper node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/demo/demoMain80.test.tsx:114:34
    112| 
    113|   it('8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у в…
    114|     const openBtn = await screen.findByRole('button', { name: 'Открыть…
       |                                  ^
    115|     fireEvent.click(openBtn);
    116| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
   Start at  11:58:36
   Duration  103.66s (transform 8.42s, setup 0ms, collect 35.41s, tests 332.09s, environment 65.64s, prepare 33.28s)
```

### RUN-7893 — step-8.0 step0 npm test
- Время: 2026-11-23T11:27:38.061Z · длительность 118.2s
- HEAD: `267b3e1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7893.log` (sha256 0855ac3b6746a394)

```text
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 9ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump 2503ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек 2507ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался» 2501ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e 2513ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: возвращает исходный объект без копирования и без мутации при валидных данных 19ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: данные не объект» для null, массива, строки, числа, undefined 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: неизвестный формат данных <format>» 7ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет папки dir» для пустой строки и не-строк 5ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибки «демо: нет sessions», «демо: нет snapshots», «демо: нет list» для null, массива, строки 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: dialog_id не из sessions» для не-строки, отсутствующего id и constructor/toString 4ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет снимков сессии <id>» при отсутствии своего свойства в snapshots (в т.ч. ключ прототипа) 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__ 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: plugin:dialog|open → путь → open_session_db этого пути возвращает оркестратора 99115745 6ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: неизвестная команда бросает ровно строку "Command <cmd> not found" 14ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: проверка допустимости id (длина 1, 100, 101, A_b-9, a.b, constructor, __proto__) 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 6ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 4ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 5ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: package.json содержит скрипт demo (§6) и неизменённый build 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 6ms
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: данные не объект' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: неизвестный формат данных aoi-d…' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет папки dir' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: dialog_id не из sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет снимков сессии 1113c47e-fc8…' // Object.is equality
AssertionError: expected undefined to be 'vite --open /src/demo/index.html' // Object.is equality
AssertionError: expected '// CONTRACT-STUB: шаг 8.0 — заготовка…' to contain '@tauri-apps/api/mocks'
AssertionError: expected undefined to be 'AOI — демо (записанные сессии)' // Object.is equality
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
--- tail ---
<body>
  <div
    id="root"
  />
</body>
Ignored nodes: comments, script, style
<body>
  <div
    id="root"
  />
</body>
 ❯ waitForWrapper node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/demo/demoMain80.test.tsx:114:34
    112| 
    113|   it('8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у в…
    114|     const openBtn = await screen.findByRole('button', { name: 'Открыть…
       |                                  ^
    115|     fireEvent.click(openBtn);
    116| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
   Start at  12:27:38
   Duration  117.23s (transform 9.62s, setup 0ms, collect 38.77s, tests 318.06s, environment 72.57s, prepare 34.43s)
```

### RUN-7894 — step-8.0 step0 cargo test
- Время: 2026-11-23T11:29:36.528Z · длительность 5.0s
- HEAD: `267b3e1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7894.log` (sha256 9e9c937809dc7973)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7895 — step-8.0 red npm test on 2704422
- Время: 2026-11-23T11:30:10.243Z · длительность 125.5s
- HEAD: `2704422` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7895.log` (sha256 c0008344a9c26da8)

```text
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 10ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump 2519ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек 2515ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался» 2504ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e 2509ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: возвращает исходный объект без копирования и без мутации при валидных данных 21ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: данные не объект» для null, массива, строки, числа, undefined 11ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: неизвестный формат данных <format>» 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет папки dir» для пустой строки и не-строк 5ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибки «демо: нет sessions», «демо: нет snapshots», «демо: нет list» для null, массива, строки 7ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: dialog_id не из sessions» для не-строки, отсутствующего id и constructor/toString 5ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет снимков сессии <id>» при отсутствии своего свойства в snapshots (в т.ч. ключ прототипа) 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload 17ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__ 6ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути 6ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: plugin:dialog|open → путь → open_session_db этого пути возвращает оркестратора 99115745 6ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: неизвестная команда бросает ровно строку "Command <cmd> not found" 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: проверка допустимости id (длина 1, 100, 101, A_b-9, a.b, constructor, __proto__) 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots 4ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 6ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 9ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 10ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: package.json содержит скрипт demo (§6) и неизменённый build 1ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 2ms
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: данные не объект' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: неизвестный формат данных aoi-d…' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет папки dir' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: dialog_id не из sessions' // Object.is equality
AssertionError: expected 'CONTRACT-STUB: parseDemoData не реали…' to be 'демо: нет снимков сессии 1113c47e-fc8…' // Object.is equality
AssertionError: expected undefined to be 'vite --open /src/demo/index.html' // Object.is equality
AssertionError: expected '// CONTRACT-STUB: шаг 8.0 — заготовка…' to contain '@tauri-apps/api/mocks'
AssertionError: expected undefined to be 'AOI — демо (записанные сессии)' // Object.is equality
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
--- tail ---
<body>
  <div
    id="root"
  />
</body>
Ignored nodes: comments, script, style
<body>
  <div
    id="root"
  />
</body>
 ❯ waitForWrapper node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/demo/demoMain80.test.tsx:114:34
    112| 
    113|   it('8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у в…
    114|     const openBtn = await screen.findByRole('button', { name: 'Открыть…
       |                                  ^
    115|     fireEvent.click(openBtn);
    116| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  2 failed | 241 passed (243)
      Tests  27 failed | 4119 passed (4146)
   Start at  12:30:11
   Duration  124.55s (transform 11.05s, setup 0ms, collect 40.64s, tests 347.11s, environment 72.74s, prepare 36.88s)
```

### RUN-7896 — step-8.0 dev typecheck
- Время: 2026-11-23T11:33:22.264Z · длительность 6.3s
- HEAD: `2704422` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7896.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7897 — step-8.0 dev demo tests
- Время: 2026-11-23T11:33:28.702Z · длительность 3.5s
- HEAD: `2704422` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 1
- Команда: `npm test -- --run src/demo/demo80.test.ts src/demo/demoMain80.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7897.log` (sha256 83f687557c977343)

```text
 Test Files  2 passed (2)
      Tests  31 passed (31)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts src/demo/demoMain80.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 221ms
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1203ms
 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  12:33:29
   Duration  2.53s (transform 486ms, setup 0ms, collect 298ms, tests 1.42s, environment 825ms, prepare 203ms)
```

### RUN-7898 — step-8.0 pre-commit build
- Время: 2026-11-23T11:33:50.722Z · длительность 8.4s
- HEAD: `2704422` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 1
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7898.log` (sha256 e4611cf39bda0fa5)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 95 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-tlXM0aaT.css    6.75 kB │ gzip:   1.68 kB
dist/assets/index-d1w9jYUo.js   487.10 kB │ gzip: 152.04 kB
✓ built in 1.71s
```

### RUN-7899 — step-8.0 typecheck
- Время: 2026-11-23T11:34:45.861Z · длительность 6.9s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7899.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7900 — step-8.0 build
- Время: 2026-11-23T11:34:52.977Z · длительность 8.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7900.log` (sha256 328786cbcbfbcf05)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 95 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-tlXM0aaT.css    6.75 kB │ gzip:   1.68 kB
dist/assets/index-d1w9jYUo.js   487.10 kB │ gzip: 152.04 kB
✓ built in 1.74s
```

### RUN-7901 — step-8.0 npm test
- Время: 2026-11-23T11:35:01.997Z · длительность 116.3s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7901.log` (sha256 4f15a1eb539de45c)

```text
 Test Files  243 passed (243)
      Tests  4146 passed (4146)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10349ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1512ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5481ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4554ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6383ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3419ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3428ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1230ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  965ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3790ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3777ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3974ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  630ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  736ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  745ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  737ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  752ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  744ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  541ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  614ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  346ms
 Test Files  243 passed (243)
      Tests  4146 passed (4146)
   Start at  12:35:02
   Duration  115.34s (transform 10.21s, setup 0ms, collect 38.71s, tests 361.88s, environment 70.90s, prepare 35.41s)
```

### MUT-001 — demoBackend parseDemoData format (начат)
### RUN-7902 — MUT-001 baseline
- Время: 2026-11-23T11:37:32.381Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7902.log` (sha256 4eb55e0b80be0b66)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 218ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:33
   Duration  700ms (transform 89ms, setup 0ms, collect 120ms, tests 218ms, environment 0ms, prepare 113ms)
```

### RUN-7903 — MUT-001 mutant
- Время: 2026-11-23T11:37:34.184Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7903.log` (sha256 6e6c6e87afe130ca)

```text
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: возвращает исходный объект без копирования и без мутации при валидных данных 13ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: неизвестный формат данных <format>» 3ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет папки dir» для пустой строки и не-строк 6ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибки «демо: нет sessions», «демо: нет snapshots», «демо: нет list» для null, массива, строки 4ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: dialog_id не из sessions» для не-строки, отсутствующего id и constructor/toString 4ms
   × 8.3: parseDemoData и createDemoBackend — валидация данных (§2) > 8.3: ошибка «демо: нет снимков сессии <id>» при отсутствии своего свойства в snapshots (в т.ч. ключ прототипа) 3ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__ 3ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути 3ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: plugin:dialog|open → путь → open_session_db этого пути возвращает оркестратора 99115745 4ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: неизвестная команда бросает ровно строку "Command <cmd> not found" 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 3ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: проверка допустимости id (длина 1, 100, 101, A_b-9, a.b, constructor, __proto__) 4ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots 4ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 4ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 3ms
AssertionError: expected 'демо: неизвестный формат данных aoi-d…' to be 'демо: нет папки dir' // Object.is equality
AssertionError: expected 'демо: неизвестный формат данных aoi-d…' to be 'демо: нет sessions' // Object.is equality
AssertionError: expected 'демо: неизвестный формат данных aoi-d…' to be 'демо: dialog_id не из sessions' // Object.is equality
AssertionError: expected 'демо: неизвестный формат данных aoi-d…' to be 'демо: нет снимков сессии 1113c47e-fc8…' // Object.is equality
 Test Files  1 failed (1)
      Tests  18 failed | 8 passed (26)
--- tail ---
     68|   }
     69|   if (raw.format === DEMO_FORMAT) {
     70|     throw new Error(`демо: неизвестный формат данных ${String(raw.form…
       |           ^
     71|   }
     72|   if (typeof raw.dir !== 'string' || raw.dir.length === 0) {
 ❯ createDemoBackend src/demo/demoBackend.ts:97:16
 ❯ src/demo/demo80.test.ts:883:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/18]⎯
 FAIL  src/demo/demo80.test.ts > 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных
Error: демо: неизвестный формат данных aoi-demo/1
 ❯ parseDemoData src/demo/demoBackend.ts:70:11
     68|   }
     69|   if (raw.format === DEMO_FORMAT) {
     70|     throw new Error(`демо: неизвестный формат данных ${String(raw.form…
       |           ^
     71|   }
     72|   if (typeof raw.dir !== 'string' || raw.dir.length === 0) {
 ❯ createDemoBackend src/demo/demoBackend.ts:97:16
 ❯ src/demo/demo80.test.ts:1007:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/18]⎯
 Test Files  1 failed (1)
      Tests  18 failed | 8 passed (26)
   Start at  12:37:35
   Duration  613ms (transform 86ms, setup 0ms, collect 117ms, tests 112ms, environment 0ms, prepare 114ms)
```

### RUN-7904 — MUT-001 restored
- Время: 2026-11-23T11:37:35.852Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7904.log` (sha256 9ab5edf8c0037572)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 229ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:36
   Duration  694ms (transform 87ms, setup 0ms, collect 117ms, tests 229ms, environment 0ms, prepare 97ms)
```

### MUT-001 — итог: demoBackend parseDemoData format
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `if (raw.format !== DEMO_FORMAT)` → `if (raw.format === DEMO_FORMAT)`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7902 (exit 0) · mutant RUN-7903 (exit 1) · restored RUN-7904 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 18 из 26 failed)**

### MUT-002 — demoBackend rejectRoots null check (начат)
### RUN-7905 — MUT-002 baseline
- Время: 2026-11-23T11:37:37.861Z · длительность 1.8s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7905.log` (sha256 3e3ac6e8c5898046)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 236ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:38
   Duration  715ms (transform 91ms, setup 0ms, collect 128ms, tests 236ms, environment 0ms, prepare 109ms)
```

### RUN-7906 — MUT-002 mutant
- Время: 2026-11-23T11:37:39.712Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7906.log` (sha256 e0e6cc90c6beb60f)

```text
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload 5ms
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__ 3ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 3ms
   × 8.5: load_subagent_sessions (§3.4) > 8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 14ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 5ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 4ms
AssertionError: expected { code: 'demo_roots', …(1) } to deeply equal { code: 'session_not_found', …(1) }
 Test Files  1 failed (1)
      Tests  8 failed | 18 passed (26)
--- tail ---
  {
-   "code": "session_not_found",
-   "message": "session not found: no-such-id",
+   "code": "demo_roots",
+   "message": "демо: свои папки сессий не поддерживаются",
  }
 ❯ expectCommandError src/demo/demo80.test.ts:99:15
     97|   const err = catchThrown(fn);
     98|   expect(err).not.toBeInstanceOf(Error);
     99|   expect(err).toEqual(expected);
       |               ^
    100|   expect(Object.keys(err as Record<string, unknown>).sort()).toEqual([…
    101| }
 ❯ src/demo/demo80.test.ts:778:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/8]⎯
 FAIL  src/demo/demo80.test.ts > 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN)
Unknown Error: демо: свои папки сессий не поддерживаются
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/demo/demo80.test.ts > 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных
Unknown Error: демо: свои папки сессий не поддерживаются
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 18 passed (26)
   Start at  12:37:40
   Duration  678ms (transform 86ms, setup 0ms, collect 115ms, tests 209ms, environment 0ms, prepare 105ms)
```

### RUN-7907 — MUT-002 restored
- Время: 2026-11-23T11:37:41.469Z · длительность 1.8s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7907.log` (sha256 bf918a49e4be9f95)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 242ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:42
   Duration  729ms (transform 98ms, setup 0ms, collect 130ms, tests 242ms, environment 0ms, prepare 107ms)
```

### MUT-002 — итог: demoBackend rejectRoots null check
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `if (args.roots !== undefined && args.roots !== null)` → `if (args.roots !== undefined && args.roots === null)`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7905 (exit 0) · mutant RUN-7906 (exit 1) · restored RUN-7907 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 26 failed)**

### MUT-003 — demoBackend open_session_db .db suffix (начат)
### RUN-7908 — MUT-003 baseline
- Время: 2026-11-23T11:37:43.550Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7908.log` (sha256 d0459861447f54a5)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 230ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:44
   Duration  688ms (transform 90ms, setup 0ms, collect 123ms, tests 230ms, environment 0ms, prepare 113ms)
```

### RUN-7909 — MUT-003 mutant
- Время: 2026-11-23T11:37:45.398Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7909.log` (sha256 7f5a4dc0bbf48aec)

```text
   × 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути 8ms
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 6ms
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 3ms
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 4ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 0ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: package.json содержит скрипт demo (§6) и неизменённый build 0ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 0ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: программа не знает о демо — в index.html, vite.config.ts, src/main.tsx, src/services/ipcClient.ts нет demo и mocks 1ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: программа не знает о демо — ни один src/**/*.ts(x) вне src/demo/ (кроме тестов) не импортирует demo/ и @tauri-apps/api/mocks 10ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demo80.test.ts > 8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда > 8.4: open_session_db — точный путь и все отклонённые варианты пути
Error: Expected function to throw, but it succeeded
 ❯ catchThrown src/demo/demo80.test.ts:87:9
     85|     return err;
     86|   }
     87|   throw new Error('Expected function to throw, but it succeeded');
       |         ^
     88| }
     89| 
 ❯ expectCommandError src/demo/demo80.test.ts:97:15
 ❯ src/demo/demo80.test.ts:428:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:37:46
   Duration  662ms (transform 76ms, setup 0ms, collect 104ms, tests 212ms, environment 0ms, prepare 103ms)
```

### RUN-7910 — MUT-003 restored
- Время: 2026-11-23T11:37:47.201Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7910.log` (sha256 f28555179591a48f)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 218ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:48
   Duration  681ms (transform 96ms, setup 0ms, collect 134ms, tests 218ms, environment 0ms, prepare 105ms)
```

### MUT-003 — итог: demoBackend open_session_db .db suffix
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `filePath.endsWith('.db')` → `filePath.length > 0`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7908 (exit 0) · mutant RUN-7909 (exit 1) · restored RUN-7910 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-004 — demoBackend load_subagent_sessions nullify child (начат)
### RUN-7911 — MUT-004 baseline
- Время: 2026-11-23T11:37:49.117Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7911.log` (sha256 ce3a7a08ac0c1f27)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 213ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:49
   Duration  661ms (transform 83ms, setup 0ms, collect 110ms, tests 213ms, environment 0ms, prepare 106ms)
```

### RUN-7912 — MUT-004 mutant
- Время: 2026-11-23T11:37:50.869Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7912.log` (sha256 2d93628f9439b859)

```text
   × 8.5: load_subagent_sessions (§3.4) > 8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных 10ms
AssertionError: expected { db_found: true, …(6) } to be null
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
null
+ Received: 
{
  "db_found": true,
  "error": null,
  "last_step_idx": 5,
  "last_termination": "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL",
  "models": [
    "Gemini 4 Argon (High)",
  ],
  "parent_cascade_id": "a8eb3a39-8fe1-44bb-83d6-aeaca9c55541",
  "step_count": 6,
}
 ❯ src/demo/demo80.test.ts:532:26
    530|     expect(a8Item.session!.subagents.subagents.length).toBeGreaterThan…
    531|     for (const link of a8Item.session!.subagents.subagents) {
    532|       expect(link.child).toBeNull();
       |                          ^
    533|     }
    534|     expect(a8Item).toEqual({
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:37:51
   Duration  642ms (transform 76ms, setup 0ms, collect 106ms, tests 215ms, environment 0ms, prepare 109ms)
```

### RUN-7913 — MUT-004 restored
- Время: 2026-11-23T11:37:52.677Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7913.log` (sha256 b9738c1363fb28b7)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 206ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:53
   Duration  602ms (transform 76ms, setup 0ms, collect 103ms, tests 206ms, environment 0ms, prepare 97ms)
```

### MUT-004 — итог: demoBackend load_subagent_sessions nullify child
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `subagents: srcSubagents.subagents.map((link) => ({ ...link, child: null })),` → `subagents: srcSubagents.subagents,`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7911 (exit 0) · mutant RUN-7912 (exit 1) · restored RUN-7913 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-005 — demoBackend timetravel point cutoff (начат)
### RUN-7914 — MUT-005 baseline
- Время: 2026-11-23T11:37:54.536Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7914.log` (sha256 3cbbe67b9d4de331)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 203ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:55
   Duration  578ms (transform 71ms, setup 0ms, collect 99ms, tests 203ms, environment 0ms, prepare 91ms)
```

### RUN-7915 — MUT-005 mutant
- Время: 2026-11-23T11:37:56.182Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7915.log` (sha256 13e761a2e41a2939)

```text
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 14ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 6ms
AssertionError: expected [] to deeply equal [ Array(1) ]
AssertionError: expected { step_idx: 2, files: {}, …(1) } to deeply equal { step_idx: 2, files: { …(2) }, …(1) }
 Test Files  1 failed (1)
      Tests  2 failed | 24 passed (26)
--- tail ---
-       "content": "export const b = 1;
- ",
-       "deleted": false,
-       "partial_patches": [],
-       "path": "src/b.ts",
-     },
-   },
+   "files": {},
    "gates": {
      "build": null,
      "cargo_test": null,
      "tests": null,
      "typecheck": null,
 ❯ src/demo/demo80.test.ts:1023:25
    1021|     // Ровно на точке 0 (2) и после неё / до точки 1 (5)
    1022|     const s2 = snap(2);
    1023|     expect(s2.snapshot).toEqual({
       |                         ^
    1024|       step_idx: 2,
    1025|       files: { 'src/a.ts': fileA1, 'src/b.ts': fileB1 },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 24 passed (26)
   Start at  12:37:56
   Duration  607ms (transform 75ms, setup 0ms, collect 105ms, tests 199ms, environment 0ms, prepare 96ms)
```

### RUN-7916 — MUT-005 restored
- Время: 2026-11-23T11:37:57.824Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7916.log` (sha256 5b01b193616589c0)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 209ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:37:58
   Duration  626ms (transform 75ms, setup 0ms, collect 103ms, tests 209ms, environment 0ms, prepare 103ms)
```

### MUT-005 — итог: demoBackend timetravel point cutoff
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `if (point.from_idx > stepIdx)` → `if (point.from_idx >= stepIdx)`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7914 (exit 0) · mutant RUN-7915 (exit 1) · restored RUN-7916 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 26 failed)**

### MUT-006 — demoBackend timetravel cache check (начат)
### RUN-7917 — MUT-006 baseline
- Время: 2026-11-23T11:37:59.702Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7917.log` (sha256 566489c30905bb19)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 192ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:00
   Duration  644ms (transform 79ms, setup 0ms, collect 105ms, tests 192ms, environment 0ms, prepare 116ms)
```

### RUN-7918 — MUT-006 mutant
- Время: 2026-11-23T11:38:01.409Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7918.log` (sha256 e35137f9d5656096)

```text
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 3ms
   × 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 12ms
AssertionError: expected { code: 'session_not_loaded', …(1) } to deeply equal { code: 'out_of_range', …(1) }
 Test Files  1 failed (1)
      Tests  4 failed | 22 passed (26)
--- tail ---
Unknown Error: cached session is '1113c47e-fc8f-43b0-aece-699d1fd533b7', requested '1113c47e-fc8f-43b0-aece-699d1fd533b7'
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/demo/demo80.test.ts > 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных
AssertionError: expected { code: 'session_not_loaded', …(1) } to deeply equal { code: 'out_of_range', …(1) }
- Expected
+ Received
  {
-   "code": "out_of_range",
-   "message": "step_idx 1 is out of range [2..=12]",
+   "code": "session_not_loaded",
+   "message": "cached session is '1113c47e-fc8f-43b0-aece-699d1fd533b7', requested '1113c47e-fc8f-43b0-aece-699d1fd533b7'",
  }
 ❯ expectCommandError src/demo/demo80.test.ts:99:15
     97|   const err = catchThrown(fn);
     98|   expect(err).not.toBeInstanceOf(Error);
     99|   expect(err).toEqual(expected);
       |               ^
    100|   expect(Object.keys(err as Record<string, unknown>).sort()).toEqual([…
    101| }
 ❯ src/demo/demo80.test.ts:1011:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 22 passed (26)
   Start at  12:38:02
   Duration  609ms (transform 78ms, setup 0ms, collect 107ms, tests 182ms, environment 0ms, prepare 111ms)
```

### RUN-7919 — MUT-006 restored
- Время: 2026-11-23T11:38:03.036Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7919.log` (sha256 0e6c87df3d201fe3)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 204ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:03
   Duration  630ms (transform 78ms, setup 0ms, collect 106ms, tests 204ms, environment 0ms, prepare 97ms)
```

### MUT-006 — итог: demoBackend timetravel cache check
- HEAD: `1496e03`
- blob: `a91a32748ec979c12b749bf484b606c0a7dbd7e7`
- Файл: `src/demo/demoBackend.ts` (sha256: eba4d86ba6801554b3efce91ecbe1564a1739b85100618526f6ea4577e1fe902 · sha256 до/после: eba4d86ba680 / eba4d86ba680)
- Мутация: `if (loadedId !== cascadeId)` → `if (loadedId === cascadeId)`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7917 (exit 0) · mutant RUN-7918 (exit 1) · restored RUN-7919 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 26 failed)**

### MUT-007 — demoMain DEMO_TITLE text (начат)
### RUN-7920 — MUT-007 baseline
- Время: 2026-11-23T11:38:04.846Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7920.log` (sha256 0d47979101d9b847)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 195ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:05
   Duration  603ms (transform 77ms, setup 0ms, collect 102ms, tests 195ms, environment 0ms, prepare 92ms)
```

### RUN-7921 — MUT-007 mutant
- Время: 2026-11-23T11:38:06.465Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7921.log` (sha256 07bb3256e082bd56)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 11ms
AssertionError: expected '// Демо-стенд AOI: окно в обычном бра…' to contain 'AOI — демо (записанные сессии)'
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
+ Received
- AOI — демо (записанные сессии)
+ // Демо-стенд AOI: окно в обычном браузере на записанных сессиях (mockIPC + tests/fixtures/demo/aoi_demo.json).
+ import { mockIPC } from '@tauri-apps/api/mocks';
+ import demoData from '../../tests/fixtures/demo/aoi_demo.json';
+ import { createDemoBackend } from './demoBackend';
+
+ export const DEMO_TITLE = 'AOI — демо';
+
+ mockIPC(createDemoBackend(demoData));
+ document.title = DEMO_TITLE;
+ await import('../main');
+
 ❯ src/demo/demo80.test.ts:1124:17
    1122|     expect(src).toContain('createDemoBackend');
    1123|     expect(src).toContain('DEMO_TITLE');
    1124|     expect(src).toContain('AOI — демо (записанные сессии)');
       |                 ^
    1125|     expect(src).not.toMatch(/^\s*import\s+[^;]*['"]\.\.\/main['"]/m);
    1126| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:38:07
   Duration  610ms (transform 74ms, setup 0ms, collect 101ms, tests 215ms, environment 0ms, prepare 87ms)
```

### RUN-7922 — MUT-007 restored
- Время: 2026-11-23T11:38:08.115Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7922.log` (sha256 9e8cd2cc8c8d314e)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 195ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:08
   Duration  581ms (transform 73ms, setup 0ms, collect 100ms, tests 195ms, environment 0ms, prepare 102ms)
```

### MUT-007 — итог: demoMain DEMO_TITLE text
- HEAD: `1496e03`
- blob: `d824a287069ed502adc65fe5f7c977f3bc2eb34d`
- Файл: `src/demo/demoMain.ts` (sha256: 1d785fcf28807446e8d0dc9d0d60510d078afd78af347c191c105a165d4d632e · sha256 до/после: 1d785fcf2880 / 1d785fcf2880)
- Мутация: `export const DEMO_TITLE = 'AOI — демо (записанные сессии)';` → `export const DEMO_TITLE = 'AOI — демо';`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7920 (exit 0) · mutant RUN-7921 (exit 1) · restored RUN-7922 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-008 — demoMain sets document.title (начат)
### RUN-7923 — MUT-008 baseline
- Время: 2026-11-23T11:38:09.916Z · длительность 3.4s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7923.log` (sha256 0a736bf97656ec0e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demoMain80.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1165ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  12:38:10
   Duration  2.45s (transform 412ms, setup 0ms, collect 200ms, tests 1.17s, environment 748ms, prepare 96ms)
```

### RUN-7924 — MUT-008 mutant
- Время: 2026-11-23T11:38:13.431Z · длительность 3.3s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7924.log` (sha256 c5cf2723d62f475c)

```text
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 7ms
AssertionError: expected '' to be 'AOI — демо (записанные сессии)' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
 ❯ src/demo/demoMain80.test.tsx (5 tests | 1 failed) 1158ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 7ms
     → expected '' to be 'AOI — демо (записанные сессии)' // Object.is equality
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump 249ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек 61ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался» 57ms
   ✓ 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e 169ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demoMain80.test.tsx > 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий
AssertionError: expected '' to be 'AOI — демо (записанные сессии)' // Object.is equality
- Expected
+ Received
- AOI — демо (записанные сессии)
 ❯ src/demo/demoMain80.test.tsx:37:28
     35|   it('8.8: заголовок вкладки, listStatus === "success" и видны названи…
     36|     expect(demoMainExports['DEMO_TITLE']).toBe(EXPECTED_TITLE);
     37|     expect(document.title).toBe(EXPECTED_TITLE);
       |                            ^
     38| 
     39|     await waitFor(() => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  12:38:14
   Duration  2.38s (transform 459ms, setup 0ms, collect 197ms, tests 1.16s, environment 718ms, prepare 95ms)
```

### RUN-7925 — MUT-008 restored
- Время: 2026-11-23T11:38:16.820Z · длительность 3.3s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7925.log` (sha256 9c3dcf21a2e5e765)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demoMain80.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1205ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  12:38:17
   Duration  2.39s (transform 451ms, setup 0ms, collect 179ms, tests 1.20s, environment 702ms, prepare 100ms)
```

### MUT-008 — итог: demoMain sets document.title
- HEAD: `1496e03`
- blob: `d824a287069ed502adc65fe5f7c977f3bc2eb34d`
- Файл: `src/demo/demoMain.ts` (sha256: 1d785fcf28807446e8d0dc9d0d60510d078afd78af347c191c105a165d4d632e · sha256 до/после: 1d785fcf2880 / 1d785fcf2880)
- Мутация: `document.title = DEMO_TITLE;` → `document.title = '';`
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Прогоны: baseline RUN-7923 (exit 0) · mutant RUN-7924 (exit 1) · restored RUN-7925 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-009 — demoMain mockIPC backend wiring (начат)
### RUN-7926 — MUT-009 baseline
- Время: 2026-11-23T11:38:20.336Z · длительность 3.4s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7926.log` (sha256 683c84c81e6fe46e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demoMain80.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1171ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  12:38:21
   Duration  2.46s (transform 424ms, setup 0ms, collect 197ms, tests 1.17s, environment 790ms, prepare 89ms)
```

### RUN-7927 — MUT-009 mutant
- Время: 2026-11-23T11:38:23.832Z · длительность 15.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7927.log` (sha256 01e675c0a2e0b164)

```text
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.8: заголовок вкладки, listStatus === "success" и видны названия 4 корневых сессий 2554ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.9: режим списка — 99115745 → «Сабы» → сводка, 4 заголовка карточек по порядку и 11 кнопок .session-jump 2505ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.10: 16d2fec1 → «Сабы» → сводка и «Посредник: своих сабов 1» у обеих карточек 2514ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.11: 7363ff4a → «Файлы» → видны «tests: шаг 40, код 0» и «typecheck: не запускался» 2512ms
   × 8.8–8.12: сквозная работа окна AOI через настоящий src/demo/demoMain.ts > 8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e 2598ms
 Test Files  1 failed (1)
      Tests  5 failed (5)
--- tail ---
     80| 
     81|   const openedFileName = openedFile
     82|     ? openedFile.path.replace(/^.*[\\/]/, '')
       |                       ^
     83|     : null;
     84| 
 ❯ Object.react_stack_bottom_frame node_modules/react-dom/cjs/react-dom-client.development.js:28571:20
 ❯ renderWithHooks node_modules/react-dom/cjs/react-dom-client.development.js:8030:22
 ❯ updateFunctionComponent node_modules/react-dom/cjs/react-dom-client.development.js:10569:19
 ❯ beginWork node_modules/react-dom/cjs/react-dom-client.development.js:12205:18
 ❯ runWithFiberInDEV node_modules/react-dom/cjs/react-dom-client.development.js:1048:13
 ❯ performUnitOfWork node_modules/react-dom/cjs/react-dom-client.development.js:19176:22
 ❯ workLoopSync node_modules/react-dom/cjs/react-dom-client.development.js:19004:41
 ❯ renderRootSync node_modules/react-dom/cjs/react-dom-client.development.js:18985:11
 ❯ performWorkOnRoot node_modules/react-dom/cjs/react-dom-client.development.js:18094:35
This error originated in "src/demo/demoMain80.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The latest test that might've caused the error is "8.12: режим файла — «Открыть файл .db» → 99115745 → «Сабы» → у второй карточки «Открыть шаг саба 3» → 1113c47e". It might mean one of the following:
- The error was thrown, while Vitest was running this test.
- If the error occurred after the test had been completed, this was the last documented test before it was thrown.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
 Test Files  1 failed (1)
      Tests  5 failed (5)
     Errors  1 error
   Start at  12:38:24
   Duration  14.71s (transform 476ms, setup 0ms, collect 176ms, tests 13.32s, environment 838ms, prepare 110ms)
```

### RUN-7928 — MUT-009 restored
- Время: 2026-11-23T11:38:39.571Z · длительность 3.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7928.log` (sha256 4bba85eaa87dcd12)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demoMain80.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demoMain80.test.tsx (5 tests) 1141ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  12:38:40
   Duration  2.45s (transform 430ms, setup 0ms, collect 202ms, tests 1.14s, environment 750ms, prepare 97ms)
```

### MUT-009 — итог: demoMain mockIPC backend wiring
- HEAD: `1496e03`
- blob: `d824a287069ed502adc65fe5f7c977f3bc2eb34d`
- Файл: `src/demo/demoMain.ts` (sha256: 1d785fcf28807446e8d0dc9d0d60510d078afd78af347c191c105a165d4d632e · sha256 до/после: 1d785fcf2880 / 1d785fcf2880)
- Мутация: `mockIPC(createDemoBackend(demoData));` → `mockIPC(() => ({ sessions: [], root_ids: [], problems: [] }));`
- Команда: `npm test -- --run src/demo/demoMain80.test.tsx`
- Прогоны: baseline RUN-7926 (exit 0) · mutant RUN-7927 (exit 1) · restored RUN-7928 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 5 failed)**

### MUT-010 — demoMain dynamic import ../main (начат)
### RUN-7929 — MUT-010 baseline
- Время: 2026-11-23T11:38:43.281Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7929.log` (sha256 86fb7e1224203648)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 206ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:44
   Duration  625ms (transform 79ms, setup 0ms, collect 109ms, tests 206ms, environment 0ms, prepare 97ms)
```

### RUN-7930 — MUT-010 mutant
- Время: 2026-11-23T11:38:44.917Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7930.log` (sha256 494840404d67b449)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 8ms
AssertionError: expected null not to be null
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам 42ms
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details 4ms
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN) 5ms
   ✓ 8.6: get_timetravel_snapshot (§3.5, §3.6) > 8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных 5ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 0ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: package.json содержит скрипт demo (§6) и неизменённый build 0ms
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE 8ms
     → expected null not to be null
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: программа не знает о демо — в index.html, vite.config.ts, src/main.tsx, src/services/ipcClient.ts нет demo и mocks 1ms
   ✓ 8.7: файлы стенда и изоляция основной программы > 8.7: программа не знает о демо — ни один src/**/*.ts(x) вне src/demo/ (кроме тестов) не импортирует demo/ и @tauri-apps/api/mocks 12ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demo80.test.ts > 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE
AssertionError: expected null not to be null
 ❯ src/demo/demo80.test.ts:1130:32
    1128|     const dynImportMatch = /import\(\s*['"]\.\.\/main['"]\s*\)/.exec(s…
    1129|     expect(mockPos).toBeGreaterThanOrEqual(0);
    1130|     expect(dynImportMatch).not.toBeNull();
       |                                ^
    1131|     expect(mockPos).toBeLessThan(dynImportMatch!.index);
    1132|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:38:45
   Duration  680ms (transform 87ms, setup 0ms, collect 120ms, tests 230ms, environment 0ms, prepare 94ms)
```

### RUN-7931 — MUT-010 restored
- Время: 2026-11-23T11:38:46.613Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7931.log` (sha256 240a2d9fd8205e20)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 207ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:47
   Duration  669ms (transform 80ms, setup 0ms, collect 123ms, tests 207ms, environment 0ms, prepare 91ms)
```

### MUT-010 — итог: demoMain dynamic import ../main
- HEAD: `1496e03`
- blob: `d824a287069ed502adc65fe5f7c977f3bc2eb34d`
- Файл: `src/demo/demoMain.ts` (sha256: 1d785fcf28807446e8d0dc9d0d60510d078afd78af347c191c105a165d4d632e · sha256 до/после: 1d785fcf2880 / 1d785fcf2880)
- Мутация: `await import('../main');` → `await Promise.resolve('../main');`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7929 (exit 0) · mutant RUN-7930 (exit 1) · restored RUN-7931 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-011 — demo index.html lang attribute (начат)
### RUN-7932 — MUT-011 baseline
- Время: 2026-11-23T11:38:48.461Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7932.log` (sha256 d4c7d3e94339551d)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 205ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:49
   Duration  665ms (transform 93ms, setup 0ms, collect 117ms, tests 205ms, environment 0ms, prepare 113ms)
```

### RUN-7933 — MUT-011 mutant
- Время: 2026-11-23T11:38:50.121Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7933.log` (sha256 4bfab347c18398fd)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 8ms
AssertionError: expected '<!doctype html>\n<html lang="en">\n  …' to contain '<html lang="ru">'
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
+ <!doctype html>
+ <html lang="en">
+   <head>
+     <meta charset="UTF-8" />
+     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
+     <title>AOI — демо (записанные сессии)</title>
+   </head>
+   <body>
+     <div id="root"></div>
+     <script type="module" src="./demoMain.ts"></script>
+   </body>
+ </html>
+
 ❯ src/demo/demo80.test.ts:1101:18
    1099|     ].join('\n');
    1100| 
    1101|     expect(html).toContain('<html lang="ru">');
       |                  ^
    1102|     expect(html).toContain('<title>AOI — демо (записанные сессии)</tit…
    1103|     expect(html).toContain('<div id="root"></div>');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:38:50
   Duration  610ms (transform 73ms, setup 0ms, collect 99ms, tests 203ms, environment 0ms, prepare 99ms)
```

### RUN-7934 — MUT-011 restored
- Время: 2026-11-23T11:38:51.713Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7934.log` (sha256 8e7768e2c63d83a2)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 201ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:52
   Duration  626ms (transform 75ms, setup 0ms, collect 101ms, tests 201ms, environment 0ms, prepare 93ms)
```

### MUT-011 — итог: demo index.html lang attribute
- HEAD: `1496e03`
- blob: `8e5beb28e3d3880bd951d455cea86b7648d4e716`
- Файл: `src/demo/index.html` (sha256: 2f57295a967c2ab8916601d614659118f1a4bd44196f5c8f246a883dd209c75d · sha256 до/после: 2f57295a967c / 2f57295a967c)
- Мутация: `<html lang="ru">` → `<html lang="en">`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7932 (exit 0) · mutant RUN-7933 (exit 1) · restored RUN-7934 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-012 — demo index.html title (начат)
### RUN-7935 — MUT-012 baseline
- Время: 2026-11-23T11:38:53.524Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7935.log` (sha256 eb482b41cafba986)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 198ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:54
   Duration  576ms (transform 73ms, setup 0ms, collect 99ms, tests 198ms, environment 0ms, prepare 92ms)
```

### RUN-7936 — MUT-012 mutant
- Время: 2026-11-23T11:38:55.136Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7936.log` (sha256 2d728e15a4dcb44c)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 10ms
AssertionError: expected '<!doctype html>\n<html lang="ru">\n  …' to contain '<title>AOI — демо (записанные сессии)…'
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
+ <!doctype html>
+ <html lang="ru">
+   <head>
+     <meta charset="UTF-8" />
+     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
+     <title>AOI</title>
+   </head>
+   <body>
+     <div id="root"></div>
+     <script type="module" src="./demoMain.ts"></script>
+   </body>
+ </html>
+
 ❯ src/demo/demo80.test.ts:1102:18
    1100| 
    1101|     expect(html).toContain('<html lang="ru">');
    1102|     expect(html).toContain('<title>AOI — демо (записанные сессии)</tit…
       |                  ^
    1103|     expect(html).toContain('<div id="root"></div>');
    1104|     expect(html).toContain('<script type="module" src="./demoMain.ts">…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:38:55
   Duration  601ms (transform 70ms, setup 0ms, collect 94ms, tests 203ms, environment 0ms, prepare 105ms)
```

### RUN-7937 — MUT-012 restored
- Время: 2026-11-23T11:38:56.786Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7937.log` (sha256 d6f8531ef7ddfccb)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 214ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:57
   Duration  631ms (transform 76ms, setup 0ms, collect 101ms, tests 214ms, environment 0ms, prepare 94ms)
```

### MUT-012 — итог: demo index.html title
- HEAD: `1496e03`
- blob: `8e5beb28e3d3880bd951d455cea86b7648d4e716`
- Файл: `src/demo/index.html` (sha256: 2f57295a967c2ab8916601d614659118f1a4bd44196f5c8f246a883dd209c75d · sha256 до/после: 2f57295a967c / 2f57295a967c)
- Мутация: `<title>AOI — демо (записанные сессии)</title>` → `<title>AOI</title>`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7935 (exit 0) · mutant RUN-7936 (exit 1) · restored RUN-7937 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-013 — demo index.html root div (начат)
### RUN-7938 — MUT-013 baseline
- Время: 2026-11-23T11:38:58.632Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7938.log` (sha256 40df79ca6482bffe)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 201ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:38:59
   Duration  635ms (transform 79ms, setup 0ms, collect 105ms, tests 201ms, environment 0ms, prepare 103ms)
```

### RUN-7939 — MUT-013 mutant
- Время: 2026-11-23T11:39:00.332Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7939.log` (sha256 2951e457bab90906)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 12ms
AssertionError: expected '<!doctype html>\n<html lang="ru">\n  …' to contain '<div id="root"></div>'
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
+ <!doctype html>
+ <html lang="ru">
+   <head>
+     <meta charset="UTF-8" />
+     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
+     <title>AOI — демо (записанные сессии)</title>
+   </head>
+   <body>
+     <div id="app"></div>
+     <script type="module" src="./demoMain.ts"></script>
+   </body>
+ </html>
+
 ❯ src/demo/demo80.test.ts:1103:18
    1101|     expect(html).toContain('<html lang="ru">');
    1102|     expect(html).toContain('<title>AOI — демо (записанные сессии)</tit…
    1103|     expect(html).toContain('<div id="root"></div>');
       |                  ^
    1104|     expect(html).toContain('<script type="module" src="./demoMain.ts">…
    1105|     expect(html).toBe(expected);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:39:01
   Duration  677ms (transform 78ms, setup 0ms, collect 107ms, tests 234ms, environment 0ms, prepare 112ms)
```

### RUN-7940 — MUT-013 restored
- Время: 2026-11-23T11:39:02.021Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7940.log` (sha256 d79f220afa51dc75)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 206ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:39:02
   Duration  617ms (transform 82ms, setup 0ms, collect 110ms, tests 206ms, environment 0ms, prepare 93ms)
```

### MUT-013 — итог: demo index.html root div
- HEAD: `1496e03`
- blob: `8e5beb28e3d3880bd951d455cea86b7648d4e716`
- Файл: `src/demo/index.html` (sha256: 2f57295a967c2ab8916601d614659118f1a4bd44196f5c8f246a883dd209c75d · sha256 до/после: 2f57295a967c / 2f57295a967c)
- Мутация: `<div id="root"></div>` → `<div id="app"></div>`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7938 (exit 0) · mutant RUN-7939 (exit 1) · restored RUN-7940 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-014 — demo index.html script entry (начат)
### RUN-7941 — MUT-014 baseline
- Время: 2026-11-23T11:39:03.814Z · длительность 1.7s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7941.log` (sha256 93d209b763d3be11)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 201ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:39:04
   Duration  664ms (transform 76ms, setup 0ms, collect 105ms, tests 201ms, environment 0ms, prepare 96ms)
```

### RUN-7942 — MUT-014 mutant
- Время: 2026-11-23T11:39:05.549Z · длительность 1.5s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7942.log` (sha256 b1f85bd2cbff60fb)

```text
   × 8.7: файлы стенда и изоляция основной программы > 8.7: src/demo/index.html соответствует §5 ТЗ 10ms
AssertionError: expected '<!doctype html>\n<html lang="ru">\n  …' to contain '<script type="module" src="./demoMain…'
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
--- tail ---
+ <!doctype html>
+ <html lang="ru">
+   <head>
+     <meta charset="UTF-8" />
+     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
+     <title>AOI — демо (записанные сессии)</title>
+   </head>
+   <body>
+     <div id="root"></div>
+     <script type="module" src="./main.ts"></script>
+   </body>
+ </html>
+
 ❯ src/demo/demo80.test.ts:1104:18
    1102|     expect(html).toContain('<title>AOI — демо (записанные сессии)</tit…
    1103|     expect(html).toContain('<div id="root"></div>');
    1104|     expect(html).toContain('<script type="module" src="./demoMain.ts">…
       |                  ^
    1105|     expect(html).toBe(expected);
    1106|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  12:39:06
   Duration  614ms (transform 74ms, setup 0ms, collect 100ms, tests 212ms, environment 0ms, prepare 89ms)
```

### RUN-7943 — MUT-014 restored
- Время: 2026-11-23T11:39:07.139Z · длительность 1.6s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7943.log` (sha256 e50a63c3ba5fabd5)

```text
 Test Files  1 passed (1)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo80.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo80.test.ts (26 tests) 206ms
 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  12:39:07
   Duration  618ms (transform 79ms, setup 0ms, collect 106ms, tests 206ms, environment 0ms, prepare 108ms)
```

### MUT-014 — итог: demo index.html script entry
- HEAD: `1496e03`
- blob: `8e5beb28e3d3880bd951d455cea86b7648d4e716`
- Файл: `src/demo/index.html` (sha256: 2f57295a967c2ab8916601d614659118f1a4bd44196f5c8f246a883dd209c75d · sha256 до/после: 2f57295a967c / 2f57295a967c)
- Мутация: `<script type="module" src="./demoMain.ts"></script>` → `<script type="module" src="./main.ts"></script>`
- Команда: `npm test -- --run src/demo/demo80.test.ts`
- Прогоны: baseline RUN-7941 (exit 0) · mutant RUN-7942 (exit 1) · restored RUN-7943 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### RUN-7944 — capture UNIT_RESULTS.md
- Время: 2026-11-23T11:43:40.256Z · длительность 117.0s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7944.log` (sha256 84522cd3ee263fb3)

```text
 Test Files  243 passed (243)
      Tests  4146 passed (4146)
--- tail ---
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
```

### RUN-7945 — capture RUST_RESULTS.md
- Время: 2026-11-23T11:45:37.343Z · длительность 5.1s
- HEAD: `1496e03` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7945.log` (sha256 bd2a1ed2649a7d5f)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7946 — step-8.0 verify_task
- Время: 2026-11-23T11:47:00.427Z · длительность 0.8s
- HEAD: `79d6a29` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base c48bf43`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7946.log` (sha256 eb2c923e10b57c9e)

```text
Задача c48bf43..79d6a29 · последний коммит с кодом 1496e03
✔ Роли (check_roles): ROLES OK, 6 коммитов
✔ Красный гейт [UNIT]: RUN-7895 на 2704422: exit 1, 4119 passed, 27 failed
✔ Зелёный гейт [UNIT]: RUN-7901 на 1496e03: 4146 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-7899 на 1496e03: exit 0
✔ Обязательная команда «npm run build»: RUN-7900 на 1496e03: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-7944 на 1496e03: 4146 passed, 0 failed
✔ Мутации [src/demo/demoBackend.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006 (6/4 разных KILLED на текущей версии, на 1496e03: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006)
✔ Мутации [src/demo/demoMain.ts]: MUT-007, MUT-008, MUT-009, MUT-010 (4/4 разных KILLED на текущей версии, на 1496e03: MUT-007, MUT-008, MUT-009, MUT-010)
✔ Мутации [src/demo/index.html]: MUT-011, MUT-012, MUT-013, MUT-014 (4/4 разных KILLED на текущей версии, на 1496e03: MUT-011, MUT-012, MUT-013, MUT-014)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 59
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

