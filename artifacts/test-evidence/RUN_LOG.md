# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-27T09:11:32.305Z, HEAD `e8ed538`

### RUN-9297 — step 9.57 step0 npm test
- Время: 2026-11-27T09:11:52.060Z · длительность 128.6s
- HEAD: `792824b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9297.log` (sha256 fa8af7ff89fc4540)

```text
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9020ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1380ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9328ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  11186ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6767ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3291ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3303ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1199ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  974ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3651ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3712ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3878ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  598ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  707ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  688ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  720ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  677ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  545ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  627ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  344ms
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
   Start at  10:11:52
   Duration  127.64s (transform 12.83s, setup 0ms, collect 51.40s, tests 430.66s, environment 99.19s, prepare 41.08s)
```

### RUN-9298 — step 9.57 step0 cargo test
- Время: 2026-11-27T09:14:00.883Z · длительность 6.9s
- HEAD: `792824b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9298.log` (sha256 2fbd7d407748e377)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9299 — step 9.57 tester typecheck
- Время: 2026-11-27T09:20:51.062Z · длительность 6.3s
- HEAD: `792824b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9299.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9300 — step 9.57 red npm test
- Время: 2026-11-27T09:21:17.703Z · длительность 118.7s
- HEAD: `4171612` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9300.log` (sha256 70122a9be39dffbd)

```text
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after 62ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты 21ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.1. Строк ровно runs → коды по порядку, exit=null, отрицательные коды и \r\n 6ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.2. Без маркера строк меньше или больше runs → null целиком 0ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.3. runs = 0: без строк запуска → [], со строками запуска → null 1ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.1. Строки только в начале, только в конце, в обоих и нигде (заполнение дырок null) 2ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.2. Начало + конец = runs (без дырок) и начало + конец > runs (null целиком) 1ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.3. Учитывается только первый маркер обрезки; второй и последующие — обычные строки 1ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.1. Некорректные строки запуска (отступ, без →, exit=1x, RUN- без цифр и т. п.) не учитываются 1ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.2. Маркер не целиком в строке и другие маркеры не учитываются; маркер с \r в конце (\r\n) — маркер 0ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.1. Составная команда: упавший запуск при общем коде 0 → missing; успешный при общем коде 1 (или null) → done 2ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине 6ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда 5ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.4. Засчитывается первая по порядку шагов подходящая команда 2ms
   × шаг 9.57: checkEvidenceGate — capture_evidence по общему коду (§4.7) > 7.2. Сочетание evidence и capture_evidence в одной команде: evidence по своему коду, capture_evidence по общему коду 0 1ms
   × шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца 1ms
   × шаг 9.57: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит вставку §2 дословно в пункте «- Процесс:» 125ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  379ms
AssertionError: 018bb223: builder 8.8: шаг 37 — составная команда, npm test exit=1 и cargo test exit=101 (красный шаг 0), общий код 0 → гейты тестов засчитываются по настоящим зелёным прогонам (npm test шаг 78, cargo test — capture шаг 113): expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: 018bb223 actual vs before: expected [] to deeply equal [ 'gate_tests', 'gate_cargo_test' ]
AssertionError: упавший запуск при exitCode=0: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: один запуск со строкой exit=2 и общим кодом 0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: 2-й скрыт обрезкой → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: gate_tests засчитан по шагу 20, не 10 и не 30: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: упавший evidence (exit=1) + успешный capture_evidence при exitCode=0 → done через capture_evidence: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: gate_typecheck: упавший запуск при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: expected '- Процесс: сверка хешей (каждый 64-зн…' to contain 'Запуск через evidence засчитывается п…'
 Test Files  1 failed | 285 passed (286)
      Tests  17 failed | 4646 passed (4663)
--- tail ---
  }
 ❯ src/analysis/process957.test.ts:1012:9
    1010|         ]),
    1011|         `${tc.gate}: упавший запуск при exitCode=0 → missing`,
    1012|       ).toEqual(MISSING);
       |         ^
    1013| 
    1014|       expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯
 FAIL  src/analysis/process957.test.ts > шаг 9.57: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит вставку §2 дословно в пункте «- Процесс:»
AssertionError: expected '- Процесс: сверка хешей (каждый 64-зн…' to contain 'Запуск через evidence засчитывается п…'
Expected: "Запуск через evidence засчитывается по своему коду — из своей строки `[evidence] RUN-<N> exit=<код> → …` (N-я такая строка вывода — N-й запуск evidence в команде), а не по общему коду команды: в команде из нескольких запусков упавший запуск не засчитывается, даже если команда завершилась с кодом 0, а успешный засчитывается, даже если команда завершилась с ошибкой. Если вывод обрезан посередине (`<truncated … bytes from the middle of the output>`), строки до обрезки относятся к первым запускам, после — к последним; запуск, строки которого не видно, в команде из нескольких запусков не засчитывается, а единственный запуск — по общему коду команды. Если строки с запусками сопоставить нельзя (без обрезки их не столько же, сколько запусков, или их больше, чем запусков), запуски засчитываются по общему коду команды, как раньше."
Received: "- Процесс: сверка хешей (каждый 64-значный хеш из задания должен встретиться в выводе команды до первой записи в проект; хеш, в строке задания с которым назван файл, записанный агентом в этой сессии, — хеш результата или заготовки: его сверка засчитывается в любом месте сессии, в пояснении «не выполнено» такие хеши идут отдельной частью «Нет сверки хеша файла, записанного в сессии: …», в пояснении «выполнено» — «из них у файлов, записанных в сессии: N»), гейты (typecheck, build, полный прогон тестов; полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`; `cargo test` засчитывается только полным: без имён тестов и фильтров, без `--test`, `--lib`, `--bin`, `--doc`, `--no-run` и других флагов выбора, допустимы `--manifest-path`, `--no-fail-fast`, `--workspace`, `--all-targets`, `--all-features`, `--release`, `--locked`, `--offline`, `--frozen`, `--quiet`/`-q` и после `--` только `--nocapture`, `--show-output`, `--include-ignored`, `--test-threads=N`; в `scripts/evidence.config.json` к гейту cargo test по-прежнему относится любая команда `cargo test`), мутации (не менее 4 на файл; N-я строка вывода, начинающаяся с `[mutation]`, относится к N-му запуску `mutation_check.mjs` в команде, засчитываются только `KILLED` и `SURVIVED`, а `INVALID` и ошибки не сдвигают следующие запуски; файл, у которого своих запусков меньше 4, засчитывается по выводу последнего запуска `verify_task`: строка `✔ Мутации [<файл>]: MUT-…`, в которой до первой `(` не меньше 4 разных номеров `MUT-N`, если этот запуск позже последней записи файла, — в пояснении у файла `✔ по verify_task (шаг N)`), `capture_evidence`, `verify_task` (засчитываются и внутри блока `{ … }`, например `if ($?) { node scripts/capture_evidence.mjs }`), замеры интерфейса, разделы отчёта («Не проверялось» и «Вне репозитория» ищутся только в своём тексте ответа: блоки кода и вставленный отчёт AOI не считаются, как и название сразу после открывающей кавычки, если строка не заголовок Markdown). «Не применимо» означает, что к этой сессии пункт не относится (например, Rust не менялся). Изменёнными в сессии считаются файлы, записанные инструментами записи, и файлы коммитов, созданных в сессии (строки `[ветка хеш] сообщение` в выводе команд; файлы и сообщение коммита CLI, MCP и окно читают из git): так виден и код, записанный командой (скрипт, `Set-Content`). Коммиты с трейлером `Role: tester`, `Role: orchestrator` или `Role: auditor` не учитываются (файлы верификатора, задание, служебный коммит). Мутации по файлам коммитов нужны, только если файлы с логикой в сессии инструментами не записывались; на сверку хешей файлы коммитов не влияют. Если в задании роль tester (первая названная роль: `Роль: tester`, `Role: tester` или `Ты — tester`), гейты, мутации, `capture_evidence`, `verify_task` и замеры интерфейса для этой сессии «не применимо»: это работа builder. Если в корне проекта нет `scripts/evidence.mjs` (CLI и MCP проверяют это по диску), все пункты процесса «не применимо» с пояснением «В проекте нет scripts/evidence.mjs»: это правила проекта AOI, в других проектах их нет. Если `scripts/evidence.mjs` есть и есть `scripts/evidence.config.json` (CLI и MCP читают его с диска), гейты и мутации проверяются по его правилам. Гейт нужен, если в сессии записан файл, подходящий под `applies_to` соответствующей команды из `verify.required_commands` или `suites` (команда относится к гейту по тем же правилам, что и запуск через evidence; у команды нет `applies_to` — как без файла правил); если команды для гейта в файле нет или записанные файлы под `applies_to` не подходят, гейт «не применимо» с пояснением «Не требуется по scripts/evidence.config.json». Мутации нужны только тем файлам с логикой, которые подходят под `verify.mutation_paths` и не подходят под `verify.mutation_exclude`, кроме файлов, освобождённых трейлером `Mutation-Exempt: <путь>` в успешной команде `git commit` этой сессии; освобождённые перечисляются в пояснении после `Mutation-Exempt:`. Маски — как в `verify_task` (маска без `/` ищется в любой папке, `**/` — любые папки, в том числе ни одной), регистр букв не учитывается. Если файл правил не читается как JSON или в нём нет `verify.mutation_paths`, действуют правила AOI по умолчанию. Гейт засчитывается и по запуску `scripts/capture_evidence.mjs` с кодом выхода 0: если в его выводе есть строка `[capture] <файл>: … (exit 0, RUN-<N>)`, а команда записи `suites` с этим `file` относится к гейту (пояснение «Запущено через capture_evidence, код выхода 0»); без файла правил так не засчитывается."
 ❯ src/analysis/process957.test.ts:1068:26
    1066| 
    1067|     expect(processLine).toBeDefined();
    1068|     expect(processLine!).toContain(expectedInsert);
       |                          ^
    1069|   });
    1070| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯
 Test Files  1 failed | 285 passed (286)
      Tests  17 failed | 4646 passed (4663)
   Start at  10:21:18
   Duration  117.69s (transform 10.84s, setup 0ms, collect 48.14s, tests 381.14s, environment 98.48s, prepare 39.45s)
```

### RUN-9301 — step 9.57 step0 red npm test
- Время: 2026-11-27T10:38:36.205Z · длительность 140.1s
- HEAD: `dee9854` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9301.log` (sha256 8158af6c4865bd40)

```text
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after 82ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты 18ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.1. Строк ровно runs → коды по порядку, exit=null, отрицательные коды и \r\n 2ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.2. Без маркера строк меньше или больше runs → null целиком 1ms
   × шаг 9.57: evidenceRunExitCodes без маркера обрезки (§4.2) > 2.3. runs = 0: без строк запуска → [], со строками запуска → null 0ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.1. Строки только в начале, только в конце, в обоих и нигде (заполнение дырок null) 1ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.2. Начало + конец = runs (без дырок) и начало + конец > runs (null целиком) 0ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.3. Учитывается только первый маркер обрезки; второй и последующие — обычные строки 0ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.1. Некорректные строки запуска (отступ, без →, exit=1x, RUN- без цифр и т. п.) не учитываются 0ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.2. Маркер не целиком в строке и другие маркеры не учитываются; маркер с \r в конце (\r\n) — маркер 0ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.1. Составная команда: упавший запуск при общем коде 0 → missing; успешный при общем коде 1 (или null) → done 2ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине 2ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда 3ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.4. Засчитывается первая по порядку шагов подходящая команда 2ms
   × шаг 9.57: checkEvidenceGate — capture_evidence по общему коду (§4.7) > 7.2. Сочетание evidence и capture_evidence в одной команде: evidence по своему коду, capture_evidence по общему коду 0 1ms
   × шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца 1ms
   × шаг 9.57: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит вставку §2 дословно в пункте «- Процесс:» 114ms
AssertionError: 018bb223: builder 8.8: шаг 37 — составная команда, npm test exit=1 и cargo test exit=101 (красный шаг 0), общий код 0 → гейты тестов засчитываются по настоящим зелёным прогонам (npm test шаг 78, cargo test — capture шаг 113): expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: 018bb223 actual vs before: expected [] to deeply equal [ 'gate_tests', 'gate_cargo_test' ]
AssertionError: упавший запуск при exitCode=0: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: один запуск со строкой exit=2 и общим кодом 0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: 2-й скрыт обрезкой → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: gate_tests засчитан по шагу 20, не 10 и не 30: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: упавший evidence (exit=1) + успешный capture_evidence при exitCode=0 → done через capture_evidence: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: gate_typecheck: упавший запуск при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: expected '- Процесс: сверка хешей (каждый 64-зн…' to contain 'Запуск через evidence засчитывается п…'
 Test Files  1 failed | 285 passed (286)
      Tests  17 failed | 4646 passed (4663)
--- tail ---
  }
 ❯ src/analysis/process957.test.ts:1012:9
    1010|         ]),
    1011|         `${tc.gate}: упавший запуск при exitCode=0 → missing`,
    1012|       ).toEqual(MISSING);
       |         ^
    1013| 
    1014|       expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯
 FAIL  src/analysis/process957.test.ts > шаг 9.57: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит вставку §2 дословно в пункте «- Процесс:»
AssertionError: expected '- Процесс: сверка хешей (каждый 64-зн…' to contain 'Запуск через evidence засчитывается п…'
Expected: "Запуск через evidence засчитывается по своему коду — из своей строки `[evidence] RUN-<N> exit=<код> → …` (N-я такая строка вывода — N-й запуск evidence в команде), а не по общему коду команды: в команде из нескольких запусков упавший запуск не засчитывается, даже если команда завершилась с кодом 0, а успешный засчитывается, даже если команда завершилась с ошибкой. Если вывод обрезан посередине (`<truncated … bytes from the middle of the output>`), строки до обрезки относятся к первым запускам, после — к последним; запуск, строки которого не видно, в команде из нескольких запусков не засчитывается, а единственный запуск — по общему коду команды. Если строки с запусками сопоставить нельзя (без обрезки их не столько же, сколько запусков, или их больше, чем запусков), запуски засчитываются по общему коду команды, как раньше."
Received: "- Процесс: сверка хешей (каждый 64-значный хеш из задания должен встретиться в выводе команды до первой записи в проект; хеш, в строке задания с которым назван файл, записанный агентом в этой сессии, — хеш результата или заготовки: его сверка засчитывается в любом месте сессии, в пояснении «не выполнено» такие хеши идут отдельной частью «Нет сверки хеша файла, записанного в сессии: …», в пояснении «выполнено» — «из них у файлов, записанных в сессии: N»), гейты (typecheck, build, полный прогон тестов; полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`; `cargo test` засчитывается только полным: без имён тестов и фильтров, без `--test`, `--lib`, `--bin`, `--doc`, `--no-run` и других флагов выбора, допустимы `--manifest-path`, `--no-fail-fast`, `--workspace`, `--all-targets`, `--all-features`, `--release`, `--locked`, `--offline`, `--frozen`, `--quiet`/`-q` и после `--` только `--nocapture`, `--show-output`, `--include-ignored`, `--test-threads=N`; в `scripts/evidence.config.json` к гейту cargo test по-прежнему относится любая команда `cargo test`), мутации (не менее 4 на файл; N-я строка вывода, начинающаяся с `[mutation]`, относится к N-му запуску `mutation_check.mjs` в команде, засчитываются только `KILLED` и `SURVIVED`, а `INVALID` и ошибки не сдвигают следующие запуски; файл, у которого своих запусков меньше 4, засчитывается по выводу последнего запуска `verify_task`: строка `✔ Мутации [<файл>]: MUT-…`, в которой до первой `(` не меньше 4 разных номеров `MUT-N`, если этот запуск позже последней записи файла, — в пояснении у файла `✔ по verify_task (шаг N)`), `capture_evidence`, `verify_task` (засчитываются и внутри блока `{ … }`, например `if ($?) { node scripts/capture_evidence.mjs }`), замеры интерфейса, разделы отчёта («Не проверялось» и «Вне репозитория» ищутся только в своём тексте ответа: блоки кода и вставленный отчёт AOI не считаются, как и название сразу после открывающей кавычки, если строка не заголовок Markdown). «Не применимо» означает, что к этой сессии пункт не относится (например, Rust не менялся). Изменёнными в сессии считаются файлы, записанные инструментами записи, и файлы коммитов, созданных в сессии (строки `[ветка хеш] сообщение` в выводе команд; файлы и сообщение коммита CLI, MCP и окно читают из git): так виден и код, записанный командой (скрипт, `Set-Content`). Коммиты с трейлером `Role: tester`, `Role: orchestrator` или `Role: auditor` не учитываются (файлы верификатора, задание, служебный коммит). Мутации по файлам коммитов нужны, только если файлы с логикой в сессии инструментами не записывались; на сверку хешей файлы коммитов не влияют. Если в задании роль tester (первая названная роль: `Роль: tester`, `Role: tester` или `Ты — tester`), гейты, мутации, `capture_evidence`, `verify_task` и замеры интерфейса для этой сессии «не применимо»: это работа builder. Если в корне проекта нет `scripts/evidence.mjs` (CLI и MCP проверяют это по диску), все пункты процесса «не применимо» с пояснением «В проекте нет scripts/evidence.mjs»: это правила проекта AOI, в других проектах их нет. Если `scripts/evidence.mjs` есть и есть `scripts/evidence.config.json` (CLI и MCP читают его с диска), гейты и мутации проверяются по его правилам. Гейт нужен, если в сессии записан файл, подходящий под `applies_to` соответствующей команды из `verify.required_commands` или `suites` (команда относится к гейту по тем же правилам, что и запуск через evidence; у команды нет `applies_to` — как без файла правил); если команды для гейта в файле нет или записанные файлы под `applies_to` не подходят, гейт «не применимо» с пояснением «Не требуется по scripts/evidence.config.json». Мутации нужны только тем файлам с логикой, которые подходят под `verify.mutation_paths` и не подходят под `verify.mutation_exclude`, кроме файлов, освобождённых трейлером `Mutation-Exempt: <путь>` в успешной команде `git commit` этой сессии; освобождённые перечисляются в пояснении после `Mutation-Exempt:`. Маски — как в `verify_task` (маска без `/` ищется в любой папке, `**/` — любые папки, в том числе ни одной), регистр букв не учитывается. Если файл правил не читается как JSON или в нём нет `verify.mutation_paths`, действуют правила AOI по умолчанию. Гейт засчитывается и по запуску `scripts/capture_evidence.mjs` с кодом выхода 0: если в его выводе есть строка `[capture] <файл>: … (exit 0, RUN-<N>)`, а команда записи `suites` с этим `file` относится к гейту (пояснение «Запущено через capture_evidence, код выхода 0»); без файла правил так не засчитывается."
 ❯ src/analysis/process957.test.ts:1068:26
    1066| 
    1067|     expect(processLine).toBeDefined();
    1068|     expect(processLine!).toContain(expectedInsert);
       |                          ^
    1069|   });
    1070| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯
 Test Files  1 failed | 285 passed (286)
      Tests  17 failed | 4646 passed (4663)
   Start at  11:38:37
   Duration  139.14s (transform 15.78s, setup 0ms, collect 57.05s, tests 453.72s, environment 107.47s, prepare 44.11s)
```

### RUN-9302 — step 9.57 step0 cargo test
- Время: 2026-11-27T10:41:06.480Z · длительность 5.8s
- HEAD: `dee9854` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9302.log` (sha256 3f80f3b752390754)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.68s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9303 — step 9.57 targeted tests
- Время: 2026-11-27T10:42:15.707Z · длительность 1.6s
- HEAD: `dee9854` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts src/analysis/process940.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9303.log` (sha256 e68f05c337786a13)

```text
 Test Files  2 passed (2)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts src/analysis/process940.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process940.test.ts (14 tests) 45ms
 ✓ src/analysis/process957.test.ts (21 tests) 171ms
 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  11:42:16
   Duration  624ms (transform 149ms, setup 0ms, collect 256ms, tests 216ms, environment 0ms, prepare 183ms)
```

### RUN-9304 — step 9.57 pre-commit typecheck
- Время: 2026-11-27T10:42:27.797Z · длительность 7.2s
- HEAD: `dee9854` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9304.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9305 — step 9.57 pre-commit analysis tests
- Время: 2026-11-27T10:42:35.115Z · длительность 15.0s
- HEAD: `dee9854` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9305.log` (sha256 283081861140e8f3)

```text
 Test Files  131 passed (131)
      Tests  2894 passed (2894)
--- tail ---
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 20ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 16ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 17ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 13ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 14ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 8ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 3ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 3ms
 Test Files  131 passed (131)
      Tests  2894 passed (2894)
   Start at  11:42:35
   Duration  13.98s (transform 5.88s, setup 0ms, collect 19.01s, tests 23.95s, environment 30ms, prepare 19.26s)
```

### RUN-9306 — step 9.57 typecheck
- Время: 2026-11-27T10:43:05.230Z · длительность 7.4s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9306.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9307 — step 9.57 build
- Время: 2026-11-27T10:43:12.821Z · длительность 9.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9307.log` (sha256 09181a1af493bdec)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 106 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-CX8cTdlu.css     50.24 kB │ gzip:   9.93 kB
dist/assets/index-BurPZMHz.js     508.50 kB │ gzip: 158.62 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.00s
```

### RUN-9308 — step 9.57 full npm test
- Время: 2026-11-27T10:43:34.642Z · длительность 132.5s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9308.log` (sha256 101c5e7f92a62456)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  342ms
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10550ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1483ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11698ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  9559ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6386ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3377ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3374ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1156ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  982ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3752ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3723ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3881ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  666ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  736ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  702ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  706ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  770ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  736ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  571ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  627ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  342ms
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
   Start at  11:43:35
   Duration  131.48s (transform 13.15s, setup 0ms, collect 51.31s, tests 443.93s, environment 104.15s, prepare 42.82s)
```

### MUT-001 — step 9.57: общий код вместо кода запуска (начат)
### RUN-9309 — MUT-001 baseline
- Время: 2026-11-27T10:46:07.532Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9309.log` (sha256 2d5cab80c84b2490)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 158ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:08
   Duration  609ms (transform 101ms, setup 0ms, collect 122ms, tests 158ms, environment 0ms, prepare 117ms)
```

### RUN-9310 — MUT-001 mutant
- Время: 2026-11-27T10:46:09.211Z · длительность 1.5s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9310.log` (sha256 b87f92c71d710f8c)

```text
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after 42ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты 11ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.1. Составная команда: упавший запуск при общем коде 0 → missing; успешный при общем коде 1 (или null) → done 1ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине 1ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда 2ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.4. Засчитывается первая по порядку шагов подходящая команда 1ms
   × шаг 9.57: checkEvidenceGate — capture_evidence по общему коду (§4.7) > 7.2. Сочетание evidence и capture_evidence в одной команде: evidence по своему коду, capture_evidence по общему коду 0 1ms
   × шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца 1ms
AssertionError: 018bb223: builder 8.8: шаг 37 — составная команда, npm test exit=1 и cargo test exit=101 (красный шаг 0), общий код 0 → гейты тестов засчитываются по настоящим зелёным прогонам (npm test шаг 78, cargo test — capture шаг 113): expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: 018bb223 actual vs before: expected [] to deeply equal [ 'gate_tests', 'gate_cargo_test' ]
AssertionError: упавший запуск при exitCode=0: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: один запуск со строкой exit=2 и общим кодом 0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: 2-й скрыт обрезкой → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: gate_tests засчитан по шагу 20, не 10 и не 30: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: упавший evidence (exit=1) + успешный capture_evidence при exitCode=0 → done через capture_evidence: expected { status: 'done', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: gate_typecheck: упавший запуск при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
 Test Files  1 failed (1)
      Tests  8 failed | 13 passed (21)
--- tail ---
 FAIL  src/analysis/process957.test.ts > шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца
AssertionError: gate_typecheck: упавший запуск при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
- Expected
+ Received
  {
-   "detail": "Нет успешного запуска через scripts/evidence.mjs",
+   "detail": "Запущено через evidence, код выхода 0",
    "severity": "error",
-   "status": "missing",
-   "stepIdx": null,
+   "status": "done",
+   "stepIdx": 10,
  }
 ❯ src/analysis/process957.test.ts:1012:9
    1010|         ]),
    1011|         `${tc.gate}: упавший запуск при exitCode=0 → missing`,
    1012|       ).toEqual(MISSING);
       |         ^
    1013| 
    1014|       expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 13 passed (21)
   Start at  11:46:10
   Duration  507ms (transform 95ms, setup 0ms, collect 117ms, tests 85ms, environment 0ms, prepare 91ms)
```

### RUN-9311 — MUT-001 restored
- Время: 2026-11-27T10:46:10.770Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9311.log` (sha256 775f4941e382a09d)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 167ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:11
   Duration  669ms (transform 114ms, setup 0ms, collect 131ms, tests 167ms, environment 0ms, prepare 129ms)
```

### MUT-001 — итог: step 9.57: общий код вместо кода запуска
- HEAD: `3e42189`
- blob: `703c706ed3d77bab2c7b067f9892290380cc6849`
- Файл: `src/analysis/processChecks.ts` (sha256: ca1aa5f5d9c65da5a7b21c19eabae5b6f88d7602cca754405902c1f62b09b549 · sha256 до/после: ca1aa5f5d9c6 / ca1aa5f5d9c6)
- Мутация: `: codes[i];` → `: c.exitCode;`
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Прогоны: baseline RUN-9309 (exit 0) · mutant RUN-9310 (exit 1) · restored RUN-9311 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 21 failed)**

### MUT-002 — step 9.57: строки конца сопоставляются с начала (начат)
### RUN-9312 — MUT-002 baseline
- Время: 2026-11-27T10:46:12.659Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9312.log` (sha256 eca6ae24d01bb3c0)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 163ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:13
   Duration  625ms (transform 99ms, setup 0ms, collect 121ms, tests 163ms, environment 0ms, prepare 100ms)
```

### RUN-9313 — MUT-002 mutant
- Время: 2026-11-27T10:46:14.339Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9313.log` (sha256 ec5aa6682d7d1e7d)

```text
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after 45ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты 32ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.3. Контрольный случай 22186a20 сохраняет все пункты процесса без изменений (after = before) 13ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.1. Строки только в начале, только в конце, в обоих и нигде (заполнение дырок null) 1ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.3. Учитывается только первый маркер обрезки; второй и последующие — обычные строки 0ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.2. Маркер не целиком в строке и другие маркеры не учитываются; маркер с \r в конце (\r\n) — маркер 1ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда 2ms
   × шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца 1ms
AssertionError: 018bb223: builder 8.8: шаг 37 — составная команда, npm test exit=1 и cargo test exit=101 (красный шаг 0), общий код 0 → гейты тестов засчитываются по настоящим зелёным прогонам (npm test шаг 78, cargo test — capture шаг 113): expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: efde12b3 actual vs before: expected [ 'gate_typecheck', 'gate_build' ] to deeply equal [ Array(3) ]
AssertionError: expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: 1 строка только в конце из 3: expected [ 1, null, null ] to deeply equal [ null, null, 1 ]
AssertionError: строка между 1-м и 2-м маркером относится к концу, а не к началу: expected [ +0, 1, 2, null ] to deeply equal [ +0, null, 1, 2 ]
AssertionError: маркер с \r\n между строками: expected [ +0, 1, null ] to deeply equal [ +0, null, 1 ]
AssertionError: 3-й запуск виден → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: gate_typecheck: запуск скрыт обрезкой в середине при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
 Test Files  1 failed (1)
      Tests  8 failed | 13 passed (21)
--- tail ---
 FAIL  src/analysis/process957.test.ts > шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца
AssertionError: gate_typecheck: запуск скрыт обрезкой в середине при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
- Expected
+ Received
  {
-   "detail": "Нет успешного запуска через scripts/evidence.mjs",
+   "detail": "Запущено через evidence, код выхода 0",
    "severity": "error",
-   "status": "missing",
-   "stepIdx": null,
+   "status": "done",
+   "stepIdx": 12,
  }
 ❯ src/analysis/process957.test.ts:1034:9
    1032|         ]),
    1033|         `${tc.gate}: запуск скрыт обрезкой в середине при exitCode=0 →…
    1034|       ).toEqual(MISSING);
       |         ^
    1035| 
    1036|       expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 13 passed (21)
   Start at  11:46:15
   Duration  556ms (transform 99ms, setup 0ms, collect 121ms, tests 112ms, environment 0ms, prepare 92ms)
```

### RUN-9314 — MUT-002 restored
- Время: 2026-11-27T10:46:15.975Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9314.log` (sha256 50efca5fea722b22)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 168ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:16
   Duration  628ms (transform 95ms, setup 0ms, collect 116ms, tests 168ms, environment 0ms, prepare 104ms)
```

### MUT-002 — итог: step 9.57: строки конца сопоставляются с начала
- HEAD: `3e42189`
- blob: `703c706ed3d77bab2c7b067f9892290380cc6849`
- Файл: `src/analysis/processChecks.ts` (sha256: ca1aa5f5d9c65da5a7b21c19eabae5b6f88d7602cca754405902c1f62b09b549 · sha256 до/после: ca1aa5f5d9c6 / ca1aa5f5d9c6)
- Мутация: `const tailStart = runs - tail.length;` → `const tailStart = head.length;`
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Прогоны: baseline RUN-9312 (exit 0) · mutant RUN-9313 (exit 1) · restored RUN-9314 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 21 failed)**

### MUT-003 — step 9.57: маркер обрезки не учитывается (начат)
### RUN-9315 — MUT-003 baseline
- Время: 2026-11-27T10:46:17.876Z · длительность 1.7s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9315.log` (sha256 99f7eb730a8a5349)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 163ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:18
   Duration  617ms (transform 101ms, setup 0ms, collect 123ms, tests 163ms, environment 0ms, prepare 106ms)
```

### RUN-9316 — MUT-003 mutant
- Время: 2026-11-27T10:46:19.642Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9316.log` (sha256 356000f48048548c)

```text
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.1. Для всех 7 реальных случаев checkProcess даёт все пункты равные after 44ms
   × шаг 9.57: реальные данные tests/fixtures/process957_real.json (§4.1) > 1.2. В 6 изменённых случаях actual ≠ before и меняются ровно ожидаемые гейты 30ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.1. Строки только в начале, только в конце, в обоих и нигде (заполнение дырок null) 1ms
   × шаг 9.57: evidenceRunExitCodes с маркером обрезки (§4.3) > 3.3. Учитывается только первый маркер обрезки; второй и последующие — обычные строки 1ms
   × шаг 9.57: вид строки запуска и маркера обрезки (§4.4) > 4.2. Маркер не целиком в строке и другие маркеры не учитываются; маркер с \r в конце (\r\n) — маркер 1ms
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.3. Запуск скрыт обрезкой (или exit=null) в команде из ≥2 запусков → не засчитано; засчитывается следующая команда 2ms
   × шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца 2ms
AssertionError: 018bb223: builder 8.8: шаг 37 — составная команда, npm test exit=1 и cargo test exit=101 (красный шаг 0), общий код 0 → гейты тестов засчитываются по настоящим зелёным прогонам (npm test шаг 78, cargo test — capture шаг 113): expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: efde12b3 actual vs before: expected [] to deeply equal [ Array(3) ]
AssertionError: 1 строка только в начале из 3: expected null to deeply equal [ +0, null, null ]
AssertionError: строка между 1-м и 2-м маркером относится к концу, а не к началу: expected null to deeply equal [ +0, null, 1, 2 ]
AssertionError: маркер с \r\n между строками: expected null to deeply equal [ +0, null, 1 ]
AssertionError: 2-й скрыт обрезкой → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
AssertionError: gate_typecheck: запуск скрыт обрезкой в середине при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
 Test Files  1 failed (1)
      Tests  7 failed | 14 passed (21)
--- tail ---
 FAIL  src/analysis/process957.test.ts > шаг 9.57: все шесть гейтов (§4.8) > 8.1. Для каждого из шести гейтов проверяются упавший при exitCode=0, успешный при exitCode=1, скрытый обрезкой и выравнивание с конца
AssertionError: gate_typecheck: запуск скрыт обрезкой в середине при exitCode=0 → missing: expected { status: 'done', …(3) } to deeply equal { status: 'missing', …(3) }
- Expected
+ Received
  {
-   "detail": "Нет успешного запуска через scripts/evidence.mjs",
+   "detail": "Запущено через evidence, код выхода 0",
    "severity": "error",
-   "status": "missing",
-   "stepIdx": null,
+   "status": "done",
+   "stepIdx": 12,
  }
 ❯ src/analysis/process957.test.ts:1034:9
    1032|         ]),
    1033|         `${tc.gate}: запуск скрыт обрезкой в середине при exitCode=0 →…
    1034|       ).toEqual(MISSING);
       |         ^
    1035| 
    1036|       expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 14 passed (21)
   Start at  11:46:20
   Duration  577ms (transform 101ms, setup 0ms, collect 122ms, tests 121ms, environment 0ms, prepare 92ms)
```

### RUN-9317 — MUT-003 restored
- Время: 2026-11-27T10:46:21.284Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9317.log` (sha256 70fbf489a7781f9c)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 161ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:22
   Duration  602ms (transform 96ms, setup 0ms, collect 118ms, tests 161ms, environment 0ms, prepare 90ms)
```

### MUT-003 — итог: step 9.57: маркер обрезки не учитывается
- HEAD: `3e42189`
- blob: `703c706ed3d77bab2c7b067f9892290380cc6849`
- Файл: `src/analysis/processChecks.ts` (sha256: ca1aa5f5d9c65da5a7b21c19eabae5b6f88d7602cca754405902c1f62b09b549 · sha256 до/после: ca1aa5f5d9c6 / ca1aa5f5d9c6)
- Мутация: `EVIDENCE_TRUNC_MARKER_RE.test(line)` → `false`
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Прогоны: baseline RUN-9315 (exit 0) · mutant RUN-9316 (exit 1) · restored RUN-9317 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 21 failed)**

### MUT-004 — step 9.57: один запуск без строки не засчитывается (начат)
### RUN-9318 — MUT-004 baseline
- Время: 2026-11-27T10:46:23.141Z · длительность 1.7s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9318.log` (sha256 57df672f1c14d32e)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 157ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:23
   Duration  661ms (transform 102ms, setup 0ms, collect 123ms, tests 157ms, environment 0ms, prepare 124ms)
```

### RUN-9319 — MUT-004 mutant
- Время: 2026-11-27T10:46:24.879Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9319.log` (sha256 565ecb4c18187f29)

```text
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине 10ms
AssertionError: один запуск без строки при обрезке посередине, exitCode=0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
--- tail ---
 FAIL  src/analysis/process957.test.ts > шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине
AssertionError: один запуск без строки при обрезке посередине, exitCode=0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
- Expected
+ Received
  {
-   "detail": "Запущено через evidence, код выхода 0",
+   "detail": "Нет успешного запуска через scripts/evidence.mjs",
    "severity": "error",
-   "status": "done",
-   "stepIdx": 14,
+   "status": "missing",
+   "stepIdx": null,
  }
 ❯ src/analysis/process957.test.ts:713:7
    711|       ]),
    712|       'один запуск без строки при обрезке посередине, exitCode=0 → don…
    713|     ).toEqual(doneEvidence(14));
       |       ^
    714|     expect(
    715|       runGate('gate_typecheck', [
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
   Start at  11:46:25
   Duration  659ms (transform 104ms, setup 0ms, collect 124ms, tests 177ms, environment 0ms, prepare 107ms)
```

### RUN-9320 — MUT-004 restored
- Время: 2026-11-27T10:46:26.577Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9320.log` (sha256 0306be5afbb98b40)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 158ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:27
   Duration  598ms (transform 96ms, setup 0ms, collect 116ms, tests 158ms, environment 0ms, prepare 100ms)
```

### MUT-004 — итог: step 9.57: один запуск без строки не засчитывается
- HEAD: `3e42189`
- blob: `703c706ed3d77bab2c7b067f9892290380cc6849`
- Файл: `src/analysis/processChecks.ts` (sha256: ca1aa5f5d9c65da5a7b21c19eabae5b6f88d7602cca754405902c1f62b09b549 · sha256 до/после: ca1aa5f5d9c6 / ca1aa5f5d9c6)
- Мутация: `codes === null || (inners.length === 1 && codes[i] === null)` → `codes === null`
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Прогоны: baseline RUN-9318 (exit 0) · mutant RUN-9319 (exit 1) · restored RUN-9320 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 21 failed)**

### MUT-005 — step 9.57: сопоставить нельзя — не по общему коду (начат)
### RUN-9321 — MUT-005 baseline
- Время: 2026-11-27T10:46:28.441Z · длительность 1.7s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9321.log` (sha256 a5789efcbb62bd54)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 153ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:29
   Duration  648ms (transform 140ms, setup 0ms, collect 161ms, tests 153ms, environment 0ms, prepare 95ms)
```

### RUN-9322 — MUT-005 mutant
- Время: 2026-11-27T10:46:30.172Z · длительность 1.6s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9322.log` (sha256 fdfd04d86c86e6a1)

```text
   × шаг 9.57: checkEvidenceGate — код своего запуска (§4.5) > 5.2. Один запуск: со строкой — по коду строки; без строки — по общему коду, в том числе при обрезке посередине 10ms
   × шаг 9.57: checkEvidenceGate — несопоставимые строки по общему коду (§4.6) > 6.1. Без маркера строк меньше или больше запусков → общий код (0 → done, ≠0 → missing), вопреки видимым строкам 2ms
   × шаг 9.57: checkEvidenceGate — несопоставимые строки по общему коду (§4.6) > 6.2. С маркером строк больше запусков → общий код (0 → done, ≠0 → missing), вопреки видимым строкам 1ms
AssertionError: один запуск без строки, без обрезки, exitCode=0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: 2 запуска, 1 строка (exit=1), общий код 0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
AssertionError: с маркером 3 строки (exit=1) на 2 запуска, общий код 0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
 Test Files  1 failed (1)
      Tests  3 failed | 18 passed (21)
--- tail ---
 FAIL  src/analysis/process957.test.ts > шаг 9.57: checkEvidenceGate — несопоставимые строки по общему коду (§4.6) > 6.2. С маркером строк больше запусков → общий код (0 → done, ≠0 → missing), вопреки видимым строкам
AssertionError: с маркером 3 строки (exit=1) на 2 запуска, общий код 0 → done: expected { status: 'missing', …(3) } to deeply equal { status: 'done', …(3) }
- Expected
+ Received
  {
-   "detail": "Запущено через evidence, код выхода 0",
+   "detail": "Нет успешного запуска через scripts/evidence.mjs",
    "severity": "error",
-   "status": "done",
-   "stepIdx": 10,
+   "status": "missing",
+   "stepIdx": null,
  }
 ❯ src/analysis/process957.test.ts:901:7
    899|       ]),
    900|       'с маркером 3 строки (exit=1) на 2 запуска, общий код 0 → done',
    901|     ).toEqual(doneEvidence(10));
       |       ^
    902| 
    903|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 18 passed (21)
   Start at  11:46:30
   Duration  614ms (transform 100ms, setup 0ms, collect 122ms, tests 171ms, environment 0ms, prepare 97ms)
```

### RUN-9323 — MUT-005 restored
- Время: 2026-11-27T10:46:31.844Z · длительность 1.5s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9323.log` (sha256 64186219fdba0eed)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/process957.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/process957.test.ts (21 tests) 160ms
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  11:46:32
   Duration  567ms (transform 91ms, setup 0ms, collect 112ms, tests 160ms, environment 0ms, prepare 99ms)
```

### MUT-005 — итог: step 9.57: сопоставить нельзя — не по общему коду
- HEAD: `3e42189`
- blob: `703c706ed3d77bab2c7b067f9892290380cc6849`
- Файл: `src/analysis/processChecks.ts` (sha256: ca1aa5f5d9c65da5a7b21c19eabae5b6f88d7602cca754405902c1f62b09b549 · sha256 до/после: ca1aa5f5d9c6 / ca1aa5f5d9c6)
- Мутация: `const codes = evidenceRunExitCodes(c.output, inners.length);` → `const codes = evidenceRunExitCodes(c.output, inners.length) ?? [];`
- Команда: `npm test -- --run src/analysis/process957.test.ts`
- Прогоны: baseline RUN-9321 (exit 0) · mutant RUN-9322 (exit 1) · restored RUN-9323 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 21 failed)**

### RUN-9324 — capture UNIT_RESULTS.md
- Время: 2026-11-27T10:46:49.494Z · длительность 136.3s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9324.log` (sha256 bf59d4adc1ded535)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  300ms
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10417ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1655ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11933ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6862ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6829ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3465ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3422ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1190ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  972ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3883ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3879ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4053ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  653ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  800ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  768ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  731ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  751ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  721ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  595ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  630ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  345ms
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
   Start at  11:46:50
   Duration  135.31s (transform 14.20s, setup 0ms, collect 53.24s, tests 445.66s, environment 103.64s, prepare 42.78s)
```

### RUN-9325 — capture RUST_RESULTS.md
- Время: 2026-11-27T10:49:05.889Z · длительность 5.9s
- HEAD: `3e42189` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9325.log` (sha256 6c6b91876237812f)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.70s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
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

### RUN-9326 — step 9.57 verify_task
- Время: 2026-11-27T10:50:18.573Z · длительность 0.8s
- HEAD: `d464b29` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base e8ed538`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9326.log` (sha256 153d4f83e0394191)

```text
Задача e8ed538..d464b29 · последний коммит с кодом 3e42189
✔ Роли (check_roles): ROLES OK, 5 коммитов
✔ Красный гейт [UNIT]: RUN-9301 на dee9854: exit 1, 4646 passed, 17 failed
✔ Зелёный гейт [UNIT]: RUN-9308 на 3e42189: 4663 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9306 на 3e42189: exit 0
✔ Обязательная команда «npm run build»: RUN-9307 на 3e42189: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9324 на 3e42189: 4663 passed, 0 failed
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 (5/4 разных KILLED на текущей версии, на 3e42189: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 29
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

