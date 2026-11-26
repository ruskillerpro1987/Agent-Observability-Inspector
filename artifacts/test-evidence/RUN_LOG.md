# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-26T03:50:55.932Z, HEAD `18b9261`

### RUN-8716 — step-8.10 red npm test
- Время: 2026-11-26T03:51:11.978Z · длительность 115.9s
- HEAD: `9fb03fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8716.log` (sha256 7c6780d2302411c5)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10) 11ms
   × App.css 8.10 — строка проблемных шагов > P1 .problem-nav: строка с переносом, мелкий приглушённый текст, отступ снизу 12ms
   × App.css 8.10 — строка проблемных шагов > P2 счёт: ошибки цветом ошибки, отменённые — цветом отмены (токены темы) 1ms
     → верх: .problem-nav__count--error: expected [] to have a length of 1 but got +0
   × App.css 8.10 — строка проблемных шагов > P3 блок кнопок прижат вправо; позиция с отступом справа 1ms
   × App.css 8.10 — строка проблемных шагов > P4 кнопки строки компактные; нажатая «Только проблемы» — рамка акцента и приподнятый фон 1ms
   × App.css 8.10 — строка проблемных шагов > P5 семь правил подряд на верхнем уровне сразу после .view-switch button:hover; других правил problem-nav нет 1ms
   × Разметка 8.2 — 4.5: сведения сессии в SessionPane > щелчок скрывает dl и телеметрию (первые три ребёнка: H2, BUTTON.session-info-toggle, DIV.view-switch); повторный щелчок возвращает их 35ms
   × Разметка 8.2 — 4.5: сведения сессии в SessionPane > скрытые сведения остаются скрытыми после переключения на «Аудит» и после смены сессии в хранилище 45ms
   × collectProblemSteps > N1 настоящие шаги 7363ff4a: проблемные 23 (код 1), 51 (отменён), 59 (ошибка) — ошибок 2, отменено 1 7ms
   × collectProblemSteps > N2 виды: код ≠ 0, статус результата 7, статус шага 7 — ошибка; статус результата 6, статус шага 6 — отменён; код 0 и обычные статусы — не проблема 1ms
   × collectProblemSteps > N3 код выхода важнее статуса отмены; номера по возрастанию при любом порядке шагов; пустой список 1ms
   × adjacentProblem > A1 пустой список — null в обе стороны, с выбором и без 1ms
   × adjacentProblem > A2 без выбора: вниз — первая, вверх — последняя 0ms
   × adjacentProblem > A3 вниз — первая с номером больше выбранного, после последней — снова первая 0ms
   × adjacentProblem > A4 вверх — последняя с номером меньше выбранного, перед первой — снова последняя 0ms
   × adjacentProblem > A5 одна проблема — она же в обе стороны 0ms
   × ProblemNav > R1 проблем нет: одна строка «Ошибок и отменённых шагов нет» со значком pass, кнопок нет 23ms
   × ProblemNav > R2 счёт: «ошибок N» и «отменено M» со значками и title, затем блок кнопок последним 3ms
   × ProblemNav > R3 нулевой счёт не показывается: только ошибки или только отменённые 2ms
   × ProblemNav > R4 кнопки по порядку: «Предыдущая проблема» (arrow-up), «Следующая проблема» (arrow-down) — без текста, с title; «Только проблемы» (filter) с aria-pressed 2ms
   × ProblemNav > R5 «Только проблемы» нажата, если onlyProblems; щелчок зовёт onToggleOnlyProblems один раз и не меняет выбор шага 6ms
   × ProblemNav > R6 позиция «N из M» — первым в блоке кнопок, только когда выбран проблемный шаг; следует за выбором в хранилище 2ms
   × ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59 5ms
   × ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59 3ms
   × StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 89ms
   × SessionPane: структура для вёрстки с аудитом > W2: переключатель — прямой ребёнок секции, между шапкой телеметрии (шаг 5.2-B) и содержимым, в обоих видах; кнопка сведений — сразу после h2 (шаг 8.2); в «Ленте» после переключателя — строка проблем (шаг 8.10) 41ms
   × SessionPane 8.10: строка проблемных шагов > I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней 432ms
   × SessionPane 8.10: строка проблемных шагов > I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна 144ms
   × SessionPane 8.10: строка проблемных шагов > I3 «Следующая проблема» выделяет шаг 23 в ленте (aria-current) и показывает «1 из 3» 154ms
   × SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 152ms
   × SessionPane 8.10: строка проблемных шагов > I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии 145ms
   × SessionPane 8.10: строка проблемных шагов > I6 сессия без проблемных шагов: «Ошибок и отменённых шагов нет», кнопок перехода и фильтра нет, лента целиком 63ms
   × SessionPane 8.10: строка проблемных шагов > I7 сессия без шагов: строка «Ошибок и отменённых шагов нет» и «В сессии нет шагов» 51ms
AssertionError: expected 'DIV' to be 'DIV.problem-nav' // Object.is equality
AssertionError: верх: .problem-nav: expected [] to have a length of 1 but got +0
AssertionError: верх: .problem-nav__count--error: expected [] to have a length of 1 but got +0
AssertionError: верх: .problem-nav__actions: expected [] to have a length of 1 but got +0
AssertionError: верх: .problem-nav button: expected [] to have a length of 1 but got +0
AssertionError: верх: .problem-nav: expected [] to have a length of 1 but got +0
AssertionError: expected [ 'layout-sidebar-left', …(28) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
AssertionError: expected [ 'H2', …(5) ] to have a length of 7 but got 6
AssertionError: expected  to have a length of 1 but got +0
AssertionError: expected [ 'Шаг 0', 'Шаг 1', 'Шаг 2', …(9) ] to deeply equal [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ]
 Test Files  6 failed | 265 passed (271)
      Tests  33 failed | 4445 passed (4478)
--- tail ---
+   "Шаг 0",
+   "Шаг 1",
+   "Шаг 2",
+   "Шаг 12",
+   "Шаг 13",
+   "Шаг 18",
+   "Шаг 19",
    "Шаг 23",
+   "Шаг 24",
+   "Шаг 47",
    "Шаг 51",
    "Шаг 59",
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:253:20
    251|   it('L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, …
    252|     render(<StepStream steps={REAL_STEPS} onlyProblems />);
    253|     expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
       |                    ^
    254|     expect(screen.getAllByRole('listitem').map((li) => li.getAttribute…
    255|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/33]⎯
 Test Files  6 failed | 265 passed (271)
      Tests  33 failed | 4445 passed (4478)
   Start at  04:51:12
   Duration  114.96s (transform 11.20s, setup 0ms, collect 45.67s, tests 361.29s, environment 89.84s, prepare 37.41s)
```

### RUN-8717 — step-8.10 red cargo test
- Время: 2026-11-26T03:53:08.084Z · длительность 6.2s
- HEAD: `9fb03fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8717.log` (sha256 37e9a3792d3bf395)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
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
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8718 — step-8.10 typecheck
- Время: 2026-11-26T03:54:58.079Z · длительность 6.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8718.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8719 — step-8.10 build
- Время: 2026-11-26T03:55:04.625Z · длительность 9.0s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8719.log` (sha256 ab0dd294065484e1)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 100 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-Bza57s7i.css     49.04 kB │ gzip:   9.78 kB
dist/assets/index-D2C_NV8g.js     496.94 kB │ gzip: 155.03 kB
✓ built in 1.85s
```

### RUN-8720 — step-8.10 cargo fmt
- Время: 2026-11-26T03:55:13.790Z · длительность 0.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8720.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8721 — step-8.10 cargo clippy
- Время: 2026-11-26T03:55:14.617Z · длительность 4.9s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8721.log` (sha256 c445980a6cf9fcbc)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 4.76s
```

### RUN-8722 — step-8.10 cargo test
- Время: 2026-11-26T03:55:19.770Z · длительность 5.1s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8722.log` (sha256 4367fbbaa589143f)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8723 — step-8.10 npm test
- Время: 2026-11-26T03:55:25.047Z · длительность 138.0s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8723.log` (sha256 09d466c443c5ec49)

```text
 Test Files  271 passed (271)
      Tests  4478 passed (4478)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4312ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  696ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4945ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4918ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6832ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3609ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3634ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1227ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1002ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3952ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3985ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4101ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  696ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  753ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  751ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  741ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  789ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  744ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  590ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  656ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  356ms
 Test Files  271 passed (271)
      Tests  4478 passed (4478)
   Start at  04:55:25
   Duration  137.04s (transform 11.79s, setup 0ms, collect 48.19s, tests 374.40s, environment 106.13s, prepare 43.17s)
```

### MUT-001 — 8.10 App.css: no flex-wrap (начат)
### RUN-8724 — MUT-001 baseline
- Время: 2026-11-26T03:59:29.390Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8724.log` (sha256 52ac1b6a52f085c0)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 6ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:30
   Duration  372ms (transform 30ms, setup 0ms, collect 32ms, tests 6ms, environment 0ms, prepare 85ms)
```

### RUN-8725 — MUT-001 mutant
- Время: 2026-11-26T03:59:30.831Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8725.log` (sha256 8144c9364b5851b7)

```text
   × App.css 8.10 — строка проблемных шагов > P1 .problem-nav: строка с переносом, мелкий приглушённый текст, отступ снизу 10ms
AssertionError: expected [ [ 'display', 'flex' ], …(5) ] to deeply equal [ [ 'display', 'flex' ], …(6) ]
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
      "display",
      "flex",
    ],
    [
-     "flex-wrap",
-     "wrap",
-   ],
-   [
      "align-items",
      "center",
    ],
    [
      "gap",
 ❯ tests/app_css810.test.ts:59:39
     57| describe('App.css 8.10 — строка проблемных шагов', () => {
     58|   it('P1 .problem-nav: строка с переносом, мелкий приглушённый текст, …
     59|     expect(one('.problem-nav').decls).toEqual([
       |                                       ^
     60|       ['display', 'flex'],
     61|       ['flex-wrap', 'wrap'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  04:59:31
   Duration  377ms (transform 34ms, setup 0ms, collect 36ms, tests 14ms, environment 0ms, prepare 123ms)
```

### RUN-8726 — MUT-001 restored
- Время: 2026-11-26T03:59:32.237Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8726.log` (sha256 2923d8d2d0fa159e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 5ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:33
   Duration  375ms (transform 33ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 91ms)
```

### MUT-001 — итог: 8.10 App.css: no flex-wrap
- HEAD: `d886bad`
- blob: `85f7542735eab464aa97ff6de6ca6c2ba2aa994b`
- Файл: `src/App.css` (sha256: 9f04b828e9051a32efedbf358d042154ee7a87dd6af8e6b7c68bc13bea1e076c · sha256 до/после: 9f04b828e905 / 9f04b828e905)
- Мутация: `.problem-nav {
  display: flex;
  flex-wrap: wrap;` → `.problem-nav {
  display: flex;`
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Прогоны: baseline RUN-8724 (exit 0) · mutant RUN-8725 (exit 1) · restored RUN-8726 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-002 — 8.10 App.css: no margin-left auto (начат)
### RUN-8727 — MUT-002 baseline
- Время: 2026-11-26T03:59:33.859Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8727.log` (sha256 52816c05f825603b)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 5ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:34
   Duration  396ms (transform 38ms, setup 0ms, collect 42ms, tests 5ms, environment 0ms, prepare 110ms)
```

### RUN-8728 — MUT-002 mutant
- Время: 2026-11-26T03:59:35.344Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8728.log` (sha256 65572c599af71a04)

```text
   × App.css 8.10 — строка проблемных шагов > P3 блок кнопок прижат вправо; позиция с отступом справа 6ms
AssertionError: expected [ [ 'display', 'flex' ], …(2) ] to deeply equal [ [ 'display', 'flex' ], …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
- Expected
+ Received
@@ -9,10 +9,6 @@
    ],
    [
      "gap",
      "4px",
    ],
-   [
-     "margin-left",
-     "auto",
-   ],
  ]
 ❯ tests/app_css810.test.ts:76:48
     74| 
     75|   it('P3 блок кнопок прижат вправо; позиция с отступом справа', () => {
     76|     expect(one('.problem-nav__actions').decls).toEqual([
       |                                                ^
     77|       ['display', 'flex'],
     78|       ['align-items', 'center'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  04:59:36
   Duration  375ms (transform 32ms, setup 0ms, collect 33ms, tests 11ms, environment 0ms, prepare 96ms)
```

### RUN-8729 — MUT-002 restored
- Время: 2026-11-26T03:59:36.815Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8729.log` (sha256 dbeca61def8e950c)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 5ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:37
   Duration  356ms (transform 33ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 98ms)
```

### MUT-002 — итог: 8.10 App.css: no margin-left auto
- HEAD: `d886bad`
- blob: `85f7542735eab464aa97ff6de6ca6c2ba2aa994b`
- Файл: `src/App.css` (sha256: 9f04b828e9051a32efedbf358d042154ee7a87dd6af8e6b7c68bc13bea1e076c · sha256 до/после: 9f04b828e905 / 9f04b828e905)
- Мутация: `.problem-nav__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;` → `.problem-nav__actions {
  display: flex;
  align-items: center;
  gap: 4px;`
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Прогоны: baseline RUN-8727 (exit 0) · mutant RUN-8728 (exit 1) · restored RUN-8729 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-003 — 8.10 App.css: error color cancelled (начат)
### RUN-8730 — MUT-003 baseline
- Время: 2026-11-26T03:59:38.398Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8730.log` (sha256 510f384224054e37)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 6ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:39
   Duration  362ms (transform 33ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 99ms)
```

### RUN-8731 — MUT-003 mutant
- Время: 2026-11-26T03:59:39.920Z · длительность 1.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8731.log` (sha256 d193bbb427db2e9c)

```text
   × App.css 8.10 — строка проблемных шагов > P2 счёт: ошибки цветом ошибки, отменённые — цветом отмены (токены темы) 7ms
AssertionError: expected [ [ 'color', 'var(--aoi-cancelled)' ] ] to deeply equal [ [ 'color', 'var(--aoi-error)' ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
   ✓ App.css 8.10 — строка проблемных шагов > P5 семь правил подряд на верхнем уровне сразу после .view-switch button:hover; других правил problem-nav нет 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css810.test.ts > App.css 8.10 — строка проблемных шагов > P2 счёт: ошибки цветом ошибки, отменённые — цветом отмены (токены темы)
AssertionError: expected [ [ 'color', 'var(--aoi-cancelled)' ] ] to deeply equal [ [ 'color', 'var(--aoi-error)' ] ]
- Expected
+ Received
  [
    [
      "color",
-     "var(--aoi-error)",
+     "var(--aoi-cancelled)",
    ],
  ]
 ❯ tests/app_css810.test.ts:71:53
     69| 
     70|   it('P2 счёт: ошибки цветом ошибки, отменённые — цветом отмены (токен…
     71|     expect(one('.problem-nav__count--error').decls).toEqual([['color',…
       |                                                     ^
     72|     expect(one('.problem-nav__count--cancelled').decls).toEqual([['col…
     73|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  04:59:40
   Duration  442ms (transform 37ms, setup 0ms, collect 36ms, tests 12ms, environment 0ms, prepare 146ms)
```

### RUN-8732 — MUT-003 restored
- Время: 2026-11-26T03:59:41.620Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8732.log` (sha256 c2388723b65abadb)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 5ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:42
   Duration  363ms (transform 31ms, setup 0ms, collect 34ms, tests 5ms, environment 0ms, prepare 85ms)
```

### MUT-003 — итог: 8.10 App.css: error color cancelled
- HEAD: `d886bad`
- blob: `85f7542735eab464aa97ff6de6ca6c2ba2aa994b`
- Файл: `src/App.css` (sha256: 9f04b828e9051a32efedbf358d042154ee7a87dd6af8e6b7c68bc13bea1e076c · sha256 до/после: 9f04b828e905 / 9f04b828e905)
- Мутация: `.problem-nav__count--error {
  color: var(--aoi-error);` → `.problem-nav__count--error {
  color: var(--aoi-cancelled);`
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Прогоны: baseline RUN-8730 (exit 0) · mutant RUN-8731 (exit 1) · restored RUN-8732 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-004 — 8.10 App.css: pressed filter no accent border (начат)
### RUN-8733 — MUT-004 baseline
- Время: 2026-11-26T03:59:43.235Z · длительность 1.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8733.log` (sha256 fd0fc6a522dcf902)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 7ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:44
   Duration  475ms (transform 30ms, setup 0ms, collect 33ms, tests 7ms, environment 0ms, prepare 103ms)
```

### RUN-8734 — MUT-004 mutant
- Время: 2026-11-26T03:59:44.783Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8734.log` (sha256 f492b16891eb947e)

```text
   × App.css 8.10 — строка проблемных шагов > P4 кнопки строки компактные; нажатая «Только проблемы» — рамка акцента и приподнятый фон 7ms
AssertionError: expected [ [ 'background', …(1) ], …(1) ] to deeply equal [ [ 'border-color', …(1) ], …(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
+ Received
@@ -1,11 +1,7 @@
  [
    [
-     "border-color",
-     "var(--aoi-accent)",
-   ],
-   [
      "background",
      "var(--aoi-bg-elevated)",
    ],
    [
      "color",
 ❯ tests/app_css810.test.ts:90:68
     88|       ['font-size', '12px'],
     89|     ]);
     90|     expect(one('.problem-nav__filter[aria-pressed="true"]').decls).toE…
       |                                                                    ^
     91|       ['border-color', 'var(--aoi-accent)'],
     92|       ['background', 'var(--aoi-bg-elevated)'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  04:59:45
   Duration  452ms (transform 34ms, setup 0ms, collect 38ms, tests 12ms, environment 0ms, prepare 134ms)
```

### RUN-8735 — MUT-004 restored
- Время: 2026-11-26T03:59:46.309Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8735.log` (sha256 a91af533deed9a27)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css810.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css810.test.ts (5 tests) 6ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  04:59:47
   Duration  362ms (transform 32ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 101ms)
```

### MUT-004 — итог: 8.10 App.css: pressed filter no accent border
- HEAD: `d886bad`
- blob: `85f7542735eab464aa97ff6de6ca6c2ba2aa994b`
- Файл: `src/App.css` (sha256: 9f04b828e9051a32efedbf358d042154ee7a87dd6af8e6b7c68bc13bea1e076c · sha256 до/после: 9f04b828e905 / 9f04b828e905)
- Мутация: `  border-color: var(--aoi-accent);
  background: var(--aoi-bg-elevated);` → `  background: var(--aoi-bg-elevated);`
- Команда: `npm test -- --run tests/app_css810.test.ts`
- Прогоны: baseline RUN-8733 (exit 0) · mutant RUN-8734 (exit 1) · restored RUN-8735 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-005 — 8.10 Icon.tsx: remove filter (начат)
### RUN-8736 — MUT-005 baseline
- Время: 2026-11-26T03:59:47.935Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8736.log` (sha256 be0cf45cbfb7b24d)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  04:59:48
   Duration  389ms (transform 40ms, setup 0ms, collect 49ms, tests 8ms, environment 0ms, prepare 116ms)
```

### RUN-8737 — MUT-005 mutant
- Время: 2026-11-26T03:59:49.401Z · длительность 1.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8737.log` (sha256 6e7bb3bdb9f0abb2)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10) 9ms
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10)
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
- Expected
+ Received
@@ -28,7 +28,6 @@
    "chrome-maximize",
    "chrome-restore",
    "chrome-close",
    "arrow-up",
    "arrow-down",
-   "filter",
  ]
 ❯ tests/codicons84.test.ts:162:29
    160| describe('5.3: список значков ICON_NAMES и авторство', () => {
    161|   it('ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, че…
    162|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    163|     expect(ICON_NAMES).toHaveLength(32);
    164|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  04:59:50
   Duration  428ms (transform 60ms, setup 0ms, collect 82ms, tests 23ms, environment 0ms, prepare 116ms)
```

### RUN-8738 — MUT-005 restored
- Время: 2026-11-26T03:59:50.963Z · длительность 1.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8738.log` (sha256 ccda8b9769764bd0)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 9ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  04:59:51
   Duration  364ms (transform 44ms, setup 0ms, collect 55ms, tests 9ms, environment 0ms, prepare 103ms)
```

### MUT-005 — итог: 8.10 Icon.tsx: remove filter
- HEAD: `d886bad`
- blob: `3d9ca73f7ac476da833c77640841d4af20f97688`
- Файл: `src/components/shell/Icon.tsx` (sha256: b9befac9e6372eca987dd32902d13b99d8770491def7c42530ecb32c899cdf43 · sha256 до/после: b9befac9e637 / b9befac9e637)
- Мутация: `  'arrow-down',
  'filter',` → `  'arrow-down',`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8736 (exit 0) · mutant RUN-8737 (exit 1) · restored RUN-8738 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-006 — 8.10 Icon.tsx: remove arrow-up (начат)
### RUN-8739 — MUT-006 baseline
- Время: 2026-11-26T03:59:52.715Z · длительность 1.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8739.log` (sha256 69f5e510a2116220)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 9ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  04:59:53
   Duration  413ms (transform 47ms, setup 0ms, collect 55ms, tests 9ms, environment 0ms, prepare 115ms)
```

### RUN-8740 — MUT-006 mutant
- Время: 2026-11-26T03:59:54.230Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8740.log` (sha256 ef843f8f11455790)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10) 7ms
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
- Expected
+ Received
@@ -26,9 +26,8 @@
    "inbox",
    "chrome-minimize",
    "chrome-maximize",
    "chrome-restore",
    "chrome-close",
-   "arrow-up",
    "arrow-down",
    "filter",
  ]
 ❯ tests/codicons84.test.ts:162:29
    160| describe('5.3: список значков ICON_NAMES и авторство', () => {
    161|   it('ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, че…
    162|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    163|     expect(ICON_NAMES).toHaveLength(32);
    164|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  04:59:55
   Duration  355ms (transform 36ms, setup 0ms, collect 46ms, tests 14ms, environment 0ms, prepare 109ms)
```

### RUN-8741 — MUT-006 restored
- Время: 2026-11-26T03:59:55.608Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8741.log` (sha256 71bfecf757c72408)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  04:59:56
   Duration  359ms (transform 36ms, setup 0ms, collect 45ms, tests 8ms, environment 0ms, prepare 90ms)
```

### MUT-006 — итог: 8.10 Icon.tsx: remove arrow-up
- HEAD: `d886bad`
- blob: `3d9ca73f7ac476da833c77640841d4af20f97688`
- Файл: `src/components/shell/Icon.tsx` (sha256: b9befac9e6372eca987dd32902d13b99d8770491def7c42530ecb32c899cdf43 · sha256 до/после: b9befac9e637 / b9befac9e637)
- Мутация: `  'arrow-up',
  'arrow-down',` → `  'arrow-down',`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8739 (exit 0) · mutant RUN-8740 (exit 1) · restored RUN-8741 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-007 — 8.10 Icon.tsx: swap arrow-up and arrow-down (начат)
### RUN-8742 — MUT-007 baseline
- Время: 2026-11-26T03:59:57.101Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8742.log` (sha256 298d55cab87af6df)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  04:59:57
   Duration  337ms (transform 38ms, setup 0ms, collect 46ms, tests 8ms, environment 0ms, prepare 93ms)
```

### RUN-8743 — MUT-007 mutant
- Время: 2026-11-26T03:59:58.465Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8743.log` (sha256 ef4a35dca1aa2920)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10) 7ms
AssertionError: expected [ 'layout-sidebar-left', …(31) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
- Expected
+ Received
@@ -26,9 +26,9 @@
    "inbox",
    "chrome-minimize",
    "chrome-maximize",
    "chrome-restore",
    "chrome-close",
-   "arrow-up",
    "arrow-down",
+   "arrow-up",
    "filter",
  ]
 ❯ tests/codicons84.test.ts:162:29
    160| describe('5.3: список значков ICON_NAMES и авторство', () => {
    161|   it('ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, че…
    162|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    163|     expect(ICON_NAMES).toHaveLength(32);
    164|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  04:59:59
   Duration  362ms (transform 38ms, setup 0ms, collect 46ms, tests 15ms, environment 0ms, prepare 84ms)
```

### RUN-8744 — MUT-007 restored
- Время: 2026-11-26T03:59:59.790Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8744.log` (sha256 7dc82d1136de5651)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:00:00
   Duration  351ms (transform 37ms, setup 0ms, collect 47ms, tests 8ms, environment 0ms, prepare 94ms)
```

### MUT-007 — итог: 8.10 Icon.tsx: swap arrow-up and arrow-down
- HEAD: `d886bad`
- blob: `3d9ca73f7ac476da833c77640841d4af20f97688`
- Файл: `src/components/shell/Icon.tsx` (sha256: b9befac9e6372eca987dd32902d13b99d8770491def7c42530ecb32c899cdf43 · sha256 до/после: b9befac9e637 / b9befac9e637)
- Мутация: `  'arrow-up',
  'arrow-down',` → `  'arrow-down',
  'arrow-up',`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8742 (exit 0) · mutant RUN-8743 (exit 1) · restored RUN-8744 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-008 — 8.10 Icon.tsx: remove arrow-down (начат)
### RUN-8745 — MUT-008 baseline
- Время: 2026-11-26T04:00:01.313Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8745.log` (sha256 3384ff9f1638fd98)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 7ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:00:02
   Duration  349ms (transform 36ms, setup 0ms, collect 46ms, tests 7ms, environment 0ms, prepare 89ms)
```

### RUN-8746 — MUT-008 mutant
- Время: 2026-11-26T04:00:02.680Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8746.log` (sha256 9912722e5a23a245)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10) 7ms
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10)
AssertionError: expected [ 'layout-sidebar-left', …(30) ] to deeply equal [ 'layout-sidebar-left', …(31) ]
- Expected
+ Received
@@ -27,8 +27,7 @@
    "chrome-minimize",
    "chrome-maximize",
    "chrome-restore",
    "chrome-close",
    "arrow-up",
-   "arrow-down",
    "filter",
  ]
 ❯ tests/codicons84.test.ts:162:29
    160| describe('5.3: список значков ICON_NAMES и авторство', () => {
    161|   it('ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, че…
    162|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    163|     expect(ICON_NAMES).toHaveLength(32);
    164|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  05:00:03
   Duration  374ms (transform 35ms, setup 0ms, collect 45ms, tests 13ms, environment 0ms, prepare 89ms)
```

### RUN-8747 — MUT-008 restored
- Время: 2026-11-26T04:00:04.052Z · длительность 1.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8747.log` (sha256 37cf947e16e8074a)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 9ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:00:04
   Duration  350ms (transform 37ms, setup 0ms, collect 45ms, tests 9ms, environment 0ms, prepare 92ms)
```

### MUT-008 — итог: 8.10 Icon.tsx: remove arrow-down
- HEAD: `d886bad`
- blob: `3d9ca73f7ac476da833c77640841d4af20f97688`
- Файл: `src/components/shell/Icon.tsx` (sha256: b9befac9e6372eca987dd32902d13b99d8770491def7c42530ecb32c899cdf43 · sha256 до/после: b9befac9e637 / b9befac9e637)
- Мутация: `  'arrow-down',
  'filter',` → `  'filter',`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8745 (exit 0) · mutant RUN-8746 (exit 1) · restored RUN-8747 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-009 — 8.10 ProblemNav.tsx: no sort (начат)
### RUN-8748 — MUT-009 baseline
- Время: 2026-11-26T04:00:39.026Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8748.log` (sha256 cd3faefaa8e89fee)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 291ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:00:39
   Duration  1.65s (transform 90ms, setup 0ms, collect 253ms, tests 291ms, environment 762ms, prepare 102ms)
```

### RUN-8749 — MUT-009 mutant
- Время: 2026-11-26T04:00:41.750Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8749.log` (sha256 b2a4ac39fcc5b2d3)

```text
   × collectProblemSteps > N3 код выхода важнее статуса отмены; номера по возрастанию при любом порядке шагов; пустой список 8ms
AssertionError: expected { Object (idxs, errors, ...) } to deeply equal { Object (idxs, errors, ...) }
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
AssertionError: expected { Object (idxs, errors, ...) } to deeply equal { Object (idxs, errors, ...) }
- Expected
+ Received
  {
    "cancelled": 1,
    "errors": 2,
    "idxs": [
+     40,
      3,
      17,
-     40,
    ],
  }
 ❯ src/components/stream/ProblemNav810.test.tsx:68:100
     66|   it('N3 код выхода важнее статуса отмены; номера по возрастанию при л…
     67|     expect(collectProblemSteps([st(9, { exit: 1, status: 6 })])).toEqu…
     68|     expect(collectProblemSteps([st(40, { exit: 1 }), st(3, { rstatus: …
       |                                                                                                    ^
     69|       idxs: [3, 17, 40],
     70|       errors: 2,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:00:42
   Duration  1.70s (transform 97ms, setup 0ms, collect 262ms, tests 299ms, environment 808ms, prepare 105ms)
```

### RUN-8750 — MUT-009 restored
- Время: 2026-11-26T04:00:44.467Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8750.log` (sha256 421b8e1b0f064157)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 305ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:00:45
   Duration  1.70s (transform 98ms, setup 0ms, collect 274ms, tests 305ms, environment 784ms, prepare 104ms)
```

### MUT-009 — итог: 8.10 ProblemNav.tsx: no sort
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `idxs.sort((a, b) => a - b);` → `void idxs;`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8748 (exit 0) · mutant RUN-8749 (exit 1) · restored RUN-8750 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-010 — 8.10 ProblemNav.tsx: next no wrap (начат)
### RUN-8751 — MUT-010 baseline
- Время: 2026-11-26T04:00:47.449Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8751.log` (sha256 84165727ce14db28)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 292ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:00:48
   Duration  1.69s (transform 102ms, setup 0ms, collect 266ms, tests 292ms, environment 782ms, prepare 91ms)
```

### RUN-8752 — MUT-010 mutant
- Время: 2026-11-26T04:00:50.200Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8752.log` (sha256 b3cc4cc8e1fbe210)

```text
   × adjacentProblem > A3 вниз — первая с номером больше выбранного, после последней — снова первая 6ms
   × adjacentProblem > A5 одна проблема — она же в обе стороны 1ms
   × ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59 14ms
AssertionError: expected null to be 5 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected [ 23, 51, 59, 59 ] to deeply equal [ 23, 51, 59, 23 ]
 Test Files  1 failed (1)
      Tests  3 failed | 16 passed (19)
--- tail ---
    108|     expect(adjacentProblem([4], 1, -1)).toBe(4);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59
AssertionError: expected [ 23, 51, 59, 59 ] to deeply equal [ 23, 51, 59, 23 ]
- Expected
+ Received
  [
    23,
    51,
    59,
-   23,
+   59,
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:212:18
    210|       seen.push(useSessionStore.getState().selectedStepIdx);
    211|     }
    212|     expect(seen).toEqual([23, 51, 59, 23]);
       |                  ^
    213|     expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe…
    214|     act(() => useSessionStore.getState().selectStep(null));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 16 passed (19)
   Start at  05:00:51
   Duration  1.75s (transform 99ms, setup 0ms, collect 269ms, tests 368ms, environment 762ms, prepare 99ms)
```

### RUN-8753 — MUT-010 restored
- Время: 2026-11-26T04:00:53.059Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8753.log` (sha256 459c241c3f0602ab)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 310ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:00:53
   Duration  1.60s (transform 91ms, setup 0ms, collect 253ms, tests 310ms, environment 722ms, prepare 81ms)
```

### MUT-010 — итог: 8.10 ProblemNav.tsx: next no wrap
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `return next ?? idxs[0];` → `return next ?? null;`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8751 (exit 0) · mutant RUN-8752 (exit 1) · restored RUN-8753 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 19 failed)**

### MUT-011 — 8.10 ProblemNav.tsx: prev <= instead of < (начат)
### RUN-8754 — MUT-011 baseline
- Время: 2026-11-26T04:00:55.907Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8754.log` (sha256 afe67cfafe0cdc13)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 272ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:00:56
   Duration  1.58s (transform 95ms, setup 0ms, collect 254ms, tests 272ms, environment 725ms, prepare 95ms)
```

### RUN-8755 — MUT-011 mutant
- Время: 2026-11-26T04:00:58.498Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8755.log` (sha256 b8e7a6ce9c019eac)

```text
   × adjacentProblem > A4 вверх — последняя с номером меньше выбранного, перед первой — снова последняя 8ms
   × ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59 10ms
AssertionError: expected 20 to be 9 // Object.is equality
AssertionError: expected 23 to be 59 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
     97|   it('A4 вверх — последняя с номером меньше выбранного, перед первой —…
     98|     expect(adjacentProblem(I, 25, -1)).toBe(20);
     99|     expect(adjacentProblem(I, 20, -1)).toBe(9);
       |                                        ^
    100|     expect(adjacentProblem(I, 10, -1)).toBe(9);
    101|     expect(adjacentProblem(I, 9, -1)).toBe(5);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59
AssertionError: expected 23 to be 59 // Object.is equality
- Expected
+ Received
- 59
+ 23
 ❯ src/components/stream/ProblemNav810.test.tsx:231:56
    229|     act(() => useSessionStore.getState().selectStep(23));
    230|     fireEvent.click(prev);
    231|     expect(useSessionStore.getState().selectedStepIdx).toBe(59);
       |                                                        ^
    232|   });
    233| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  05:00:59
   Duration  1.57s (transform 90ms, setup 0ms, collect 244ms, tests 287ms, environment 731ms, prepare 102ms)
```

### RUN-8756 — MUT-011 restored
- Время: 2026-11-26T04:01:01.072Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8756.log` (sha256 f2509223fefbe73f)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 285ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:01
   Duration  1.58s (transform 90ms, setup 0ms, collect 259ms, tests 285ms, environment 718ms, prepare 108ms)
```

### MUT-011 — итог: 8.10 ProblemNav.tsx: prev <= instead of <
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `if (idxs[i] < selected)` → `if (idxs[i] <= selected)`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8754 (exit 0) · mutant RUN-8755 (exit 1) · restored RUN-8756 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-012 — 8.10 ProblemNav.tsx: position without + 1 (начат)
### RUN-8757 — MUT-012 baseline
- Время: 2026-11-26T04:01:03.939Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8757.log` (sha256 cfdfcbd0ec1b87ff)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 284ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:04
   Duration  1.57s (transform 90ms, setup 0ms, collect 247ms, tests 284ms, environment 716ms, prepare 100ms)
```

### RUN-8758 — MUT-012 mutant
- Время: 2026-11-26T04:01:06.530Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8758.log` (sha256 bcf9455b7d366dd4)

```text
   × ProblemNav > R6 позиция «N из M» — первым в блоке кнопок, только когда выбран проблемный шаг; следует за выбором в хранилище 13ms
   × ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59 12ms
AssertionError: expected '1 из 3' to be '2 из 3' // Object.is equality
AssertionError: expected '0 из 3' to be '1 из 3' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
Received: "1 из 3"
 ❯ src/components/stream/ProblemNav810.test.tsx:198:45
    196|     expect(actions.children[0].className).toBe('problem-nav__pos');
    197|     expect(actions.children[0].tagName).toBe('SPAN');
    198|     expect(actions.children[0].textContent).toBe('2 из 3');
       |                                             ^
    199|     act(() => useSessionStore.getState().selectStep(59));
    200|     expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59
AssertionError: expected '0 из 3' to be '1 из 3' // Object.is equality
Expected: "1 из 3"
Received: "0 из 3"
 ❯ src/components/stream/ProblemNav810.test.tsx:213:67
    211|     }
    212|     expect(seen).toEqual([23, 51, 59, 23]);
    213|     expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe…
       |                                                                   ^
    214|     act(() => useSessionStore.getState().selectStep(null));
    215|     fireEvent.click(screen.getByRole('button', { name: 'Предыдущая про…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  05:01:07
   Duration  1.61s (transform 90ms, setup 0ms, collect 244ms, tests 277ms, environment 755ms, prepare 119ms)
```

### RUN-8759 — MUT-012 restored
- Время: 2026-11-26T04:01:09.110Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8759.log` (sha256 75fc51a4fbb49008)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 276ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:09
   Duration  1.60s (transform 96ms, setup 0ms, collect 251ms, tests 276ms, environment 764ms, prepare 102ms)
```

### MUT-012 — итог: 8.10 ProblemNav.tsx: position without + 1
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `position + 1` → `position`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8757 (exit 0) · mutant RUN-8758 (exit 1) · restored RUN-8759 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-013 — 8.10 ProblemNav.tsx: show zero errors count (начат)
### RUN-8760 — MUT-013 baseline
- Время: 2026-11-26T04:01:11.915Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8760.log` (sha256 71da0b0d6133558c)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 276ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:12
   Duration  1.58s (transform 93ms, setup 0ms, collect 257ms, tests 276ms, environment 734ms, prepare 102ms)
```

### RUN-8761 — MUT-013 mutant
- Время: 2026-11-26T04:01:14.512Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8761.log` (sha256 a5bacde7b841d4c1)

```text
   × ProblemNav > R3 нулевой счёт не показывается: только ошибки или только отменённые 16ms
AssertionError: expected [ …(3) ] to deeply equal [ …(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ StepStream: onlyProblems > L1 без onlyProblems и с onlyProblems={false} — все 12 шагов 76ms
   ✓ StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 15ms
   ✓ StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 36ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R3 нулевой счёт не показывается: только ошибки или только отменённые
AssertionError: expected [ …(3) ] to deeply equal [ …(2) ]
- Expected
+ Received
  [
+   "problem-nav__count problem-nav__count--error",
    "problem-nav__count problem-nav__count--cancelled",
    "problem-nav__actions",
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:151:57
    149|     cleanup();
    150|     render(<ProblemNav problems={{ idxs: [3], errors: 0, cancelled: 1 …
    151|     expect([...nav().children].map((k) => k.className)).toEqual([
       |                                                         ^
    152|       'problem-nav__count problem-nav__count--cancelled',
    153|       'problem-nav__actions',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:01:15
   Duration  1.63s (transform 87ms, setup 0ms, collect 245ms, tests 335ms, environment 711ms, prepare 85ms)
```

### RUN-8762 — MUT-013 restored
- Время: 2026-11-26T04:01:17.158Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8762.log` (sha256 b8368e5f48972631)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 286ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:17
   Duration  1.57s (transform 88ms, setup 0ms, collect 245ms, tests 286ms, environment 728ms, prepare 100ms)
```

### MUT-013 — итог: 8.10 ProblemNav.tsx: show zero errors count
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `problems.errors > 0` → `problems.errors >= 0`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8760 (exit 0) · mutant RUN-8761 (exit 1) · restored RUN-8762 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-014 — 8.10 ProblemNav.tsx: inverted aria-pressed (начат)
### RUN-8763 — MUT-014 baseline
- Время: 2026-11-26T04:01:19.980Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8763.log` (sha256 7286f09c0bb32ad5)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 273ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:20
   Duration  1.57s (transform 90ms, setup 0ms, collect 244ms, tests 273ms, environment 736ms, prepare 87ms)
```

### RUN-8764 — MUT-014 mutant
- Время: 2026-11-26T04:01:22.572Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8764.log` (sha256 9a987d069d1019d0)

```text
   × ProblemNav > R4 кнопки по порядку: «Предыдущая проблема» (arrow-up), «Следующая проблема» (arrow-down) — без текста, с title; «Только проблемы» (filter) с aria-pressed 10ms
   × ProblemNav > R5 «Только проблемы» нажата, если onlyProblems; щелчок зовёт onToggleOnlyProblems один раз и не меняет выбор шага 13ms
AssertionError: expected 'true' to be 'false' // Object.is equality
AssertionError: expected 'false' to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
Received: "true"
 ❯ src/components/stream/ProblemNav810.test.tsx:169:53
    167|     expect(buttons.map((b) => iconOf(b))).toEqual([['codicon-arrow-up'…
    168|     expect(buttons[2].className).toBe('problem-nav__filter');
    169|     expect(buttons[2].getAttribute('aria-pressed')).toBe('false');
       |                                                     ^
    170|     expect(buttons[0].hasAttribute('aria-pressed')).toBe(false);
    171|     expect(buttons[1].hasAttribute('aria-pressed')).toBe(false);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R5 «Только проблемы» нажата, если onlyProblems; щелчок зовёт onToggleOnlyProblems один раз и не меняет выбор шага
AssertionError: expected 'false' to be 'true' // Object.is equality
Expected: "true"
Received: "false"
 ❯ src/components/stream/ProblemNav810.test.tsx:179:44
    177|     render(<ProblemNav problems={P} onlyProblems={true} onToggleOnlyPr…
    178|     const f = screen.getByRole('button', { name: 'Только проблемы' });
    179|     expect(f.getAttribute('aria-pressed')).toBe('true');
       |                                            ^
    180|     fireEvent.click(f);
    181|     expect(toggle).toHaveBeenCalledTimes(1);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  05:01:23
   Duration  1.59s (transform 93ms, setup 0ms, collect 259ms, tests 284ms, environment 722ms, prepare 96ms)
```

### RUN-8765 — MUT-014 restored
- Время: 2026-11-26T04:01:25.179Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8765.log` (sha256 dc9003347fdf2314)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 280ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:25
   Duration  1.56s (transform 91ms, setup 0ms, collect 246ms, tests 280ms, environment 706ms, prepare 94ms)
```

### MUT-014 — итог: 8.10 ProblemNav.tsx: inverted aria-pressed
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `aria-pressed={onlyProblems}` → `aria-pressed={!onlyProblems}`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8763 (exit 0) · mutant RUN-8764 (exit 1) · restored RUN-8765 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-015 — 8.10 ProblemNav.tsx: button does not select step (начат)
### RUN-8766 — MUT-015 baseline
- Время: 2026-11-26T04:01:27.927Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8766.log` (sha256 017e28934eac78cb)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 271ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:28
   Duration  1.59s (transform 95ms, setup 0ms, collect 246ms, tests 271ms, environment 727ms, prepare 131ms)
```

### RUN-8767 — MUT-015 mutant
- Время: 2026-11-26T04:01:30.562Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8767.log` (sha256 62cf662f215c3f52)

```text
   × ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59 12ms
   × ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59 6ms
AssertionError: expected [ null, null, null, null ] to deeply equal [ 23, 51, 59, 23 ]
AssertionError: expected 24 to be 23 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
    210|       seen.push(useSessionStore.getState().selectedStepIdx);
    211|     }
    212|     expect(seen).toEqual([23, 51, 59, 23]);
       |                  ^
    213|     expect(nav().querySelector('.problem-nav__pos')!.textContent).toBe…
    214|     act(() => useSessionStore.getState().selectStep(null));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59
AssertionError: expected 24 to be 23 // Object.is equality
- Expected
+ Received
- 23
+ 24
 ❯ src/components/stream/ProblemNav810.test.tsx:225:56
    223|     act(() => useSessionStore.getState().selectStep(24));
    224|     fireEvent.click(prev);
    225|     expect(useSessionStore.getState().selectedStepIdx).toBe(23);
       |                                                        ^
    226|     act(() => useSessionStore.getState().selectStep(47));
    227|     fireEvent.click(prev);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  05:01:31
   Duration  1.62s (transform 90ms, setup 0ms, collect 246ms, tests 268ms, environment 782ms, prepare 110ms)
```

### RUN-8768 — MUT-015 restored
- Время: 2026-11-26T04:01:33.161Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8768.log` (sha256 fe90171bb03a685e)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 287ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:33
   Duration  1.58s (transform 109ms, setup 0ms, collect 278ms, tests 287ms, environment 709ms, prepare 99ms)
```

### MUT-015 — итог: 8.10 ProblemNav.tsx: button does not select step
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `selectStep(idx);` → `void idx;`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8766 (exit 0) · mutant RUN-8767 (exit 1) · restored RUN-8768 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-016 — 8.10 StepStream.tsx: filter not applied (начат)
### RUN-8769 — MUT-016 baseline
- Время: 2026-11-26T04:01:35.884Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8769.log` (sha256 95139b674590c7b6)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 329ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:36
   Duration  1.63s (transform 88ms, setup 0ms, collect 242ms, tests 329ms, environment 740ms, prepare 99ms)
```

### RUN-8770 — MUT-016 mutant
- Время: 2026-11-26T04:01:38.523Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8770.log` (sha256 2dd7fc0c1bb8e88c)

```text
   × StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 27ms
AssertionError: expected [ 'Шаг 0', 'Шаг 1', 'Шаг 2', …(9) ] to deeply equal [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ]
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
+   "Шаг 0",
+   "Шаг 1",
+   "Шаг 2",
+   "Шаг 12",
+   "Шаг 13",
+   "Шаг 18",
+   "Шаг 19",
    "Шаг 23",
+   "Шаг 24",
+   "Шаг 47",
    "Шаг 51",
    "Шаг 59",
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:253:20
    251|   it('L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, …
    252|     render(<StepStream steps={REAL_STEPS} onlyProblems />);
    253|     expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
       |                    ^
    254|     expect(screen.getAllByRole('listitem').map((li) => li.getAttribute…
    255|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:01:39
   Duration  1.61s (transform 94ms, setup 0ms, collect 248ms, tests 305ms, environment 739ms, prepare 103ms)
```

### RUN-8771 — MUT-016 restored
- Время: 2026-11-26T04:01:41.130Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8771.log` (sha256 1d22ae63a481dc4b)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 277ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:41
   Duration  1.57s (transform 89ms, setup 0ms, collect 243ms, tests 277ms, environment 733ms, prepare 89ms)
```

### MUT-016 — итог: 8.10 StepStream.tsx: filter not applied
- HEAD: `d886bad`
- blob: `382b16c6026913f2dc91d64d09541189ec714021`
- Файл: `src/components/stream/StepStream.tsx` (sha256: a2f28a5a6b585ccebf1694989e4b747a5310aefae1dd1a6a910038467da8b072 · sha256 до/после: a2f28a5a6b58 / a2f28a5a6b58)
- Мутация: `onlyProblems ? allSteps.filter((step) => stepProblem(step) !== null) : allSteps` → `allSteps`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8769 (exit 0) · mutant RUN-8770 (exit 1) · restored RUN-8771 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-017 — 8.10 StepStream.tsx: inverted filter (начат)
### RUN-8772 — MUT-017 baseline
- Время: 2026-11-26T04:01:43.892Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8772.log` (sha256 cfa61f129d7eb8c0)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 275ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:44
   Duration  1.57s (transform 94ms, setup 0ms, collect 250ms, tests 275ms, environment 724ms, prepare 96ms)
```

### RUN-8773 — MUT-017 mutant
- Время: 2026-11-26T04:01:46.522Z · длительность 2.6s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8773.log` (sha256 9d5bbf6a2b645fc4)

```text
   × StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 23ms
   × StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 68ms
AssertionError: expected [ 'Шаг 0', 'Шаг 1', 'Шаг 2', …(6) ] to deeply equal [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ]
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
              Загружено: PROJECT_RULES.md, orchestration, task-analysis
            </span>
          </article>
        </div>
      </div>
    </div>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/stream/ProblemNav810.test.tsx:262:71
    260|     cleanup();
    261|     render(<StepStream steps={REAL_STEPS} onlyProblems />);
    262|     const filtered = ['Шаг 23', 'Шаг 51', 'Шаг 59'].map((n) => screen.…
       |                                                                       ^
    263|     expect(filtered).toEqual(full);
    264|     expect(filtered[0]).toContain('Get-Item');
 ❯ src/components/stream/ProblemNav810.test.tsx:262:53
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  05:01:47
   Duration  1.65s (transform 95ms, setup 0ms, collect 256ms, tests 323ms, environment 717ms, prepare 87ms)
```

### RUN-8774 — MUT-017 restored
- Время: 2026-11-26T04:01:49.192Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8774.log` (sha256 f0e0c39c07b1d633)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 271ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:49
   Duration  1.61s (transform 94ms, setup 0ms, collect 245ms, tests 271ms, environment 756ms, prepare 85ms)
```

### MUT-017 — итог: 8.10 StepStream.tsx: inverted filter
- HEAD: `d886bad`
- blob: `382b16c6026913f2dc91d64d09541189ec714021`
- Файл: `src/components/stream/StepStream.tsx` (sha256: a2f28a5a6b585ccebf1694989e4b747a5310aefae1dd1a6a910038467da8b072 · sha256 до/после: a2f28a5a6b58 / a2f28a5a6b58)
- Мутация: `stepProblem(step) !== null` → `stepProblem(step) === null`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8772 (exit 0) · mutant RUN-8773 (exit 1) · restored RUN-8774 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-018 — 8.10 StepStream.tsx: call index over filtered steps (начат)
### RUN-8775 — MUT-018 baseline
- Время: 2026-11-26T04:01:51.971Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8775.log` (sha256 6acdc98235a7cbab)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 275ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:52
   Duration  1.58s (transform 93ms, setup 0ms, collect 244ms, tests 275ms, environment 746ms, prepare 88ms)
```

### RUN-8776 — MUT-018 mutant
- Время: 2026-11-26T04:01:54.531Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8776.log` (sha256 b189ff7edefcbfca)

```text
   × StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 43ms
AssertionError: expected [ '23Результатrun_commandкод 1', …(2) ] to deeply equal [ …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   × StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 43ms
     → expected [ '23Результатrun_commandкод 1', …(2) ] to deeply equal [ …(3) ]
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам
AssertionError: expected [ '23Результатrun_commandкод 1', …(2) ] to deeply equal [ …(3) ]
- Expected
+ Received
  [
-   "23Результатrun_command Get-Item \"non_existent_file_test_error_12345.xyz\"код 1",
+   "23Результатrun_commandкод 1",
    "51Результатrun_commandотменён",
    "59Результатview_fileошибка",
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:263:22
    261|     render(<StepStream steps={REAL_STEPS} onlyProblems />);
    262|     const filtered = ['Шаг 23', 'Шаг 51', 'Шаг 59'].map((n) => screen.…
    263|     expect(filtered).toEqual(full);
       |                      ^
    264|     expect(filtered[0]).toContain('Get-Item');
    265|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:01:55
   Duration  1.59s (transform 99ms, setup 0ms, collect 273ms, tests 283ms, environment 736ms, prepare 93ms)
```

### RUN-8777 — MUT-018 restored
- Время: 2026-11-26T04:01:57.111Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8777.log` (sha256 b6952f29165008aa)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 443ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:01:57
   Duration  1.89s (transform 148ms, setup 0ms, collect 419ms, tests 443ms, environment 707ms, prepare 84ms)
```

### MUT-018 — итог: 8.10 StepStream.tsx: call index over filtered steps
- HEAD: `d886bad`
- blob: `382b16c6026913f2dc91d64d09541189ec714021`
- Файл: `src/components/stream/StepStream.tsx` (sha256: a2f28a5a6b585ccebf1694989e4b747a5310aefae1dd1a6a910038467da8b072 · sha256 до/после: a2f28a5a6b58 / a2f28a5a6b58)
- Мутация: `buildCallIndex(allSteps)` → `buildCallIndex(onlyProblems ? allSteps.filter((step) => stepProblem(step) !== null) : allSteps)`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8775 (exit 0) · mutant RUN-8776 (exit 1) · restored RUN-8777 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-019 — 8.10 StepStream.tsx: onlyProblems defaults to true (начат)
### RUN-8778 — MUT-019 baseline
- Время: 2026-11-26T04:02:00.159Z · длительность 2.5s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8778.log` (sha256 944f92808ec0238b)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 300ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:02:00
   Duration  1.50s (transform 85ms, setup 0ms, collect 236ms, tests 300ms, environment 685ms, prepare 90ms)
```

### RUN-8779 — MUT-019 mutant
- Время: 2026-11-26T04:02:02.733Z · длительность 2.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8779.log` (sha256 7420531fe0c4fcc7)

```text
   × StepStream: onlyProblems > L1 без onlyProblems и с onlyProblems={false} — все 12 шагов 23ms
AssertionError: expected [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ] to have a length of 12 but got 3
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ ProblemNav > R7 «Следующая проблема» выбирает шаг в хранилище: 23 → 51 → 59 → снова 23; «Предыдущая» без выбора — 59 14ms
   ✓ ProblemNav > R8 «Предыдущая проблема» от обычного шага 24 — 23, от 47 — 23, от 23 — по кругу 59 8ms
   × StepStream: onlyProblems > L1 без onlyProblems и с onlyProblems={false} — все 12 шагов 23ms
     → expected [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ] to have a length of 12 but got 3
   ✓ StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 10ms
   ✓ StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 21ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > StepStream: onlyProblems > L1 без onlyProblems и с onlyProblems={false} — все 12 шагов
AssertionError: expected [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ] to have a length of 12 but got 3
- Expected
+ Received
- 12
+ 3
 ❯ src/components/stream/ProblemNav810.test.tsx:245:20
    243|   it('L1 без onlyProblems и с onlyProblems={false} — все 12 шагов', ()…
    244|     render(<StepStream steps={REAL_STEPS} />);
    245|     expect(rows()).toHaveLength(12);
       |                    ^
    246|     cleanup();
    247|     render(<StepStream steps={REAL_STEPS} onlyProblems={false} />);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:02:03
   Duration  1.42s (transform 85ms, setup 0ms, collect 234ms, tests 222ms, environment 683ms, prepare 95ms)
```

### RUN-8780 — MUT-019 restored
- Время: 2026-11-26T04:02:05.081Z · длительность 2.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8780.log` (sha256 e86d23669d47a910)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 258ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:02:05
   Duration  1.49s (transform 91ms, setup 0ms, collect 240ms, tests 258ms, environment 703ms, prepare 92ms)
```

### MUT-019 — итог: 8.10 StepStream.tsx: onlyProblems defaults to true
- HEAD: `d886bad`
- blob: `382b16c6026913f2dc91d64d09541189ec714021`
- Файл: `src/components/stream/StepStream.tsx` (sha256: a2f28a5a6b585ccebf1694989e4b747a5310aefae1dd1a6a910038467da8b072 · sha256 до/после: a2f28a5a6b58 / a2f28a5a6b58)
- Мутация: `onlyProblems = false,` → `onlyProblems = true,`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8778 (exit 0) · mutant RUN-8779 (exit 1) · restored RUN-8780 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-020 — 8.10 SessionPane.tsx: no ProblemNav (начат)
### RUN-8781 — MUT-020 baseline
- Время: 2026-11-26T04:02:07.737Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8781.log` (sha256 464b9cef830838be)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 377ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:08
   Duration  1.88s (transform 276ms, setup 0ms, collect 500ms, tests 377ms, environment 686ms, prepare 115ms)
```

### RUN-8782 — MUT-020 mutant
- Время: 2026-11-26T04:02:10.588Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8782.log` (sha256 f4f6126f6c5d4545)

```text
   × SessionPane 8.10: строка проблемных шагов > I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней 191ms
   × SessionPane 8.10: строка проблемных шагов > I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна 53ms
   × SessionPane 8.10: строка проблемных шагов > I3 «Следующая проблема» выделяет шаг 23 в ленте (aria-current) и показывает «1 из 3» 61ms
   × SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 55ms
   × SessionPane 8.10: строка проблемных шагов > I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии 57ms
   × SessionPane 8.10: строка проблемных шагов > I6 сессия без проблемных шагов: «Ошибок и отменённых шагов нет», кнопок перехода и фильтра нет, лента целиком 31ms
   × SessionPane 8.10: строка проблемных шагов > I7 сессия без шагов: строка «Ошибок и отменённых шагов нет» и «В сессии нет шагов» 14ms
AssertionError: expected  to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  7 failed (7)
--- tail ---
          Файлы
        </button>
      </div>
      <p>
        В сессии нет шагов
      </p>
    </section>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/session/SessionPane.problems810.test.tsx:123:19
    121|     seed(A, []);
    122|     render(<SessionPane />);
    123|     expect(screen.getByRole('toolbar', { name: 'Проблемные шаги' }).te…
       |                   ^
    124|     expect(screen.getByText('В сессии нет шагов')).toBeTruthy();
    125|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed (7)
   Start at  05:02:11
   Duration  1.97s (transform 268ms, setup 0ms, collect 496ms, tests 463ms, environment 720ms, prepare 93ms)
```

### RUN-8783 — MUT-020 restored
- Время: 2026-11-26T04:02:13.492Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8783.log` (sha256 0fb5f2a571a84e0c)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 386ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:14
   Duration  1.89s (transform 270ms, setup 0ms, collect 497ms, tests 386ms, environment 704ms, prepare 101ms)
```

### MUT-020 — итог: 8.10 SessionPane.tsx: no ProblemNav
- HEAD: `d886bad`
- blob: `33b64eb3564adb3a5803de5220a2934850aeb424`
- Файл: `src/components/session/SessionPane.tsx` (sha256: af6888d43d7e1e81f36b48ace03f508521971ac32cb87ec8d6b98b48bc88a0eb · sha256 до/после: af6888d43d7e / af6888d43d7e)
- Мутация: `view === 'stream' && (
        <ProblemNav` → `false && (
        <ProblemNav`
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Прогоны: baseline RUN-8781 (exit 0) · mutant RUN-8782 (exit 1) · restored RUN-8783 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 7 failed)**

### MUT-021 — 8.10 SessionPane.tsx: ProblemNav on all tabs (начат)
### RUN-8784 — MUT-021 baseline
- Время: 2026-11-26T04:02:16.465Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8784.log` (sha256 1f4a101cefd62d2e)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 388ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:17
   Duration  1.92s (transform 268ms, setup 0ms, collect 498ms, tests 388ms, environment 724ms, prepare 97ms)
```

### RUN-8785 — MUT-021 mutant
- Время: 2026-11-26T04:02:19.333Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8785.log` (sha256 8d897a5550ab981f)

```text
   × SessionPane 8.10: строка проблемных шагов > I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна 39ms
AssertionError: expected <div class="problem-nav" …(2)>…(3)</div> to have a length of +0 but got 1
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
     → expected <div class="problem-nav" …(2)>…(3)</div> to have a length of +0 but got 1
   ✓ SessionPane 8.10: строка проблемных шагов > I3 «Следующая проблема» выделяет шаг 23 в ленте (aria-current) и показывает «1 из 3» 39ms
   ✓ SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 68ms
   ✓ SessionPane 8.10: строка проблемных шагов > I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии 75ms
   ✓ SessionPane 8.10: строка проблемных шагов > I6 сессия без проблемных шагов: «Ошибок и отменённых шагов нет», кнопок перехода и фильтра нет, лента целиком 15ms
   ✓ SessionPane 8.10: строка проблемных шагов > I7 сессия без шагов: строка «Ошибок и отменённых шагов нет» и «В сессии нет шагов» 6ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.problems810.test.tsx > SessionPane 8.10: строка проблемных шагов > I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна
AssertionError: expected <div class="problem-nav" …(2)>…(3)</div> to have a length of +0 but got 1
- Expected
+ Received
- 0
+ 1
 ❯ src/components/session/SessionPane.problems810.test.tsx:68:20
     66|     fireEvent.click(btn('Аудит'));
     67|     expect(screen.getByTestId('audit')).toBeTruthy();
     68|     expect(navs()).toHaveLength(0);
       |                    ^
     69|     fireEvent.click(btn('Файлы'));
     70|     expect(screen.getByTestId('files')).toBeTruthy();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  05:02:20
   Duration  1.85s (transform 265ms, setup 0ms, collect 489ms, tests 370ms, environment 714ms, prepare 91ms)
```

### RUN-8786 — MUT-021 restored
- Время: 2026-11-26T04:02:22.122Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8786.log` (sha256 610254a2ad8baef8)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 371ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:22
   Duration  1.86s (transform 271ms, setup 0ms, collect 510ms, tests 371ms, environment 688ms, prepare 87ms)
```

### MUT-021 — итог: 8.10 SessionPane.tsx: ProblemNav on all tabs
- HEAD: `d886bad`
- blob: `33b64eb3564adb3a5803de5220a2934850aeb424`
- Файл: `src/components/session/SessionPane.tsx` (sha256: af6888d43d7e1e81f36b48ace03f508521971ac32cb87ec8d6b98b48bc88a0eb · sha256 до/после: af6888d43d7e / af6888d43d7e)
- Мутация: `view === 'stream' && (
        <ProblemNav` → `true && (
        <ProblemNav`
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Прогоны: baseline RUN-8784 (exit 0) · mutant RUN-8785 (exit 1) · restored RUN-8786 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-022 — 8.10 SessionPane.tsx: toggle only enables (начат)
### RUN-8787 — MUT-022 baseline
- Время: 2026-11-26T04:02:25.089Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8787.log` (sha256 3231862810d5858e)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 375ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:25
   Duration  1.87s (transform 284ms, setup 0ms, collect 517ms, tests 375ms, environment 687ms, prepare 80ms)
```

### RUN-8788 — MUT-022 mutant
- Время: 2026-11-26T04:02:27.936Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8788.log` (sha256 790bd41998c1f3fe)

```text
   × SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 47ms
AssertionError: expected 'true' to be 'false' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ SessionPane 8.10: строка проблемных шагов > I1 «Лента»: строка «Проблемные шаги» — прямой ребёнок секции сразу после переключателя вида, лента последней 129ms
   ✓ SessionPane 8.10: строка проблемных шагов > I2 на «Аудите» и «Файлах» строки нет; при возврате на «Ленту» она снова одна 58ms
   ✓ SessionPane 8.10: строка проблемных шагов > I3 «Следующая проблема» выделяет шаг 23 в ленте (aria-current) и показывает «1 из 3» 35ms
   × SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 47ms
     → expected 'true' to be 'false' // Object.is equality
   ✓ SessionPane 8.10: строка проблемных шагов > I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии 65ms
   ✓ SessionPane 8.10: строка проблемных шагов > I6 сессия без проблемных шагов: «Ошибок и отменённых шагов нет», кнопок перехода и фильтра нет, лента целиком 15ms
   ✓ SessionPane 8.10: строка проблемных шагов > I7 сессия без шагов: строка «Ошибок и отменённых шагов нет» и «В сессии нет шагов» 6ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.problems810.test.tsx > SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12
AssertionError: expected 'true' to be 'false' // Object.is equality
Expected: "false"
Received: "true"
 ❯ src/components/session/SessionPane.problems810.test.tsx:93:65
     91|     expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
     92|     fireEvent.click(btn('Только проблемы'));
     93|     expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('…
       |                                                                 ^
     94|     expect(rows()).toHaveLength(12);
     95|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  05:02:28
   Duration  1.84s (transform 275ms, setup 0ms, collect 514ms, tests 356ms, environment 686ms, prepare 89ms)
```

### RUN-8789 — MUT-022 restored
- Время: 2026-11-26T04:02:30.718Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8789.log` (sha256 046e7d47cd939472)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 403ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:31
   Duration  1.88s (transform 270ms, setup 0ms, collect 505ms, tests 403ms, environment 680ms, prepare 91ms)
```

### MUT-022 — итог: 8.10 SessionPane.tsx: toggle only enables
- HEAD: `d886bad`
- blob: `33b64eb3564adb3a5803de5220a2934850aeb424`
- Файл: `src/components/session/SessionPane.tsx` (sha256: af6888d43d7e1e81f36b48ace03f508521971ac32cb87ec8d6b98b48bc88a0eb · sha256 до/после: af6888d43d7e / af6888d43d7e)
- Мутация: `setOnlyProblems((on) => !on)` → `setOnlyProblems(true)`
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Прогоны: baseline RUN-8787 (exit 0) · mutant RUN-8788 (exit 1) · restored RUN-8789 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-023 — 8.10 SessionPane.tsx: onlyProblems not passed to StepStream (начат)
### RUN-8790 — MUT-023 baseline
- Время: 2026-11-26T04:02:33.690Z · длительность 2.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8790.log` (sha256 bdb7817efabab8b2)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 401ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:34
   Duration  1.87s (transform 271ms, setup 0ms, collect 499ms, tests 401ms, environment 681ms, prepare 90ms)
```

### RUN-8791 — MUT-023 mutant
- Время: 2026-11-26T04:02:36.535Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8791.log` (sha256 edaac9df367210bb)

```text
   × SessionPane 8.10: строка проблемных шагов > I4 «Только проблемы»: в ленте 23, 51, 59; повторный щелчок — снова все 12 53ms
   × SessionPane 8.10: строка проблемных шагов > I5 фильтр сохраняется при переходе на «Аудит» и обратно и сбрасывается при смене сессии 55ms
AssertionError: expected [ 'Шаг 0', 'Шаг 1', 'Шаг 2', …(9) ] to deeply equal [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ]
AssertionError: expected [ 'Шаг 0', 'Шаг 1', 'Шаг 2', …(9) ] to deeply equal [ 'Шаг 23', 'Шаг 51', 'Шаг 59' ]
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
--- tail ---
+   "Шаг 0",
+   "Шаг 1",
+   "Шаг 2",
+   "Шаг 12",
+   "Шаг 13",
+   "Шаг 18",
+   "Шаг 19",
    "Шаг 23",
+   "Шаг 24",
+   "Шаг 47",
    "Шаг 51",
    "Шаг 59",
  ]
 ❯ src/components/session/SessionPane.problems810.test.tsx:104:20
    102|     fireEvent.click(btn('Лента'));
    103|     expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('…
    104|     expect(rows()).toEqual(['Шаг 23', 'Шаг 51', 'Шаг 59']);
       |                    ^
    105|     act(() => seed(B, REAL_STEPS));
    106|     expect(btn('Только проблемы').getAttribute('aria-pressed')).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  05:02:37
   Duration  1.83s (transform 273ms, setup 0ms, collect 504ms, tests 352ms, environment 679ms, prepare 90ms)
```

### RUN-8792 — MUT-023 restored
- Время: 2026-11-26T04:02:39.323Z · длительность 2.7s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8792.log` (sha256 873de1171a3ff4e7)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.problems810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.problems810.test.tsx (7 tests) 379ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  05:02:40
   Duration  1.87s (transform 277ms, setup 0ms, collect 524ms, tests 379ms, environment 683ms, prepare 85ms)
```

### MUT-023 — итог: 8.10 SessionPane.tsx: onlyProblems not passed to StepStream
- HEAD: `d886bad`
- blob: `33b64eb3564adb3a5803de5220a2934850aeb424`
- Файл: `src/components/session/SessionPane.tsx` (sha256: af6888d43d7e1e81f36b48ace03f508521971ac32cb87ec8d6b98b48bc88a0eb · sha256 до/после: af6888d43d7e / af6888d43d7e)
- Мутация: `<StepStream steps={details.steps} onlyProblems={onlyProblems} />` → `<StepStream steps={details.steps} />`
- Команда: `npm test -- --run src/components/session/SessionPane.problems810.test.tsx`
- Прогоны: baseline RUN-8790 (exit 0) · mutant RUN-8791 (exit 1) · restored RUN-8792 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 7 failed)**

### MUT-024 — 8.10 ProblemNav.tsx: swap prev and next buttons (начат)
### RUN-8793 — MUT-024 baseline
- Время: 2026-11-26T04:02:59.886Z · длительность 2.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8793.log` (sha256 49aacf22c8c9b960)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 257ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:03:00
   Duration  1.48s (transform 84ms, setup 0ms, collect 235ms, tests 257ms, environment 683ms, prepare 86ms)
```

### RUN-8794 — MUT-024 mutant
- Время: 2026-11-26T04:03:02.302Z · длительность 2.4s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8794.log` (sha256 d1cf247f69b1819f)

```text
   × ProblemNav > R4 кнопки по порядку: «Предыдущая проблема» (arrow-up), «Следующая проблема» (arrow-down) — без текста, с title; «Только проблемы» (filter) с aria-pressed 11ms
AssertionError: expected [ 'Следующая проблема', …(2) ] to deeply equal [ 'Предыдущая проблема', …(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ StepStream: onlyProblems > L2 onlyProblems — только проблемные шаги 23, 51, 59 по порядку, data-index с нуля 9ms
   ✓ StepStream: onlyProblems > L3 строки при фильтре те же, что без него: подпись результата берётся из вызова по всем шагам 32ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/stream/ProblemNav810.test.tsx > ProblemNav > R4 кнопки по порядку: «Предыдущая проблема» (arrow-up), «Следующая проблема» (arrow-down) — без текста, с title; «Только проблемы» (filter) с aria-pressed
AssertionError: expected [ 'Следующая проблема', …(2) ] to deeply equal [ 'Предыдущая проблема', …(2) ]
- Expected
+ Received
  [
-   "Предыдущая проблема",
    "Следующая проблема",
+   "Предыдущая проблема",
    null,
  ]
 ❯ src/components/stream/ProblemNav810.test.tsx:164:62
    162|     expect(buttons.map((b) => b.tagName)).toEqual(['BUTTON', 'BUTTON',…
    163|     expect(buttons.map((b) => b.getAttribute('type'))).toEqual(['butto…
    164|     expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual([…
       |                                                              ^
    165|     expect(buttons.map((b) => b.getAttribute('title'))).toEqual(['Пред…
    166|     expect(buttons.map((b) => b.textContent)).toEqual(['', '', 'Только…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  05:03:03
   Duration  1.50s (transform 89ms, setup 0ms, collect 247ms, tests 264ms, environment 706ms, prepare 91ms)
```

### RUN-8795 — MUT-024 restored
- Время: 2026-11-26T04:03:04.725Z · длительность 2.3s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8795.log` (sha256 a88cad4910df8293)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/stream/ProblemNav810.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/stream/ProblemNav810.test.tsx (19 tests) 266ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  05:03:05
   Duration  1.49s (transform 92ms, setup 0ms, collect 250ms, tests 266ms, environment 678ms, prepare 91ms)
```

### MUT-024 — итог: 8.10 ProblemNav.tsx: swap prev and next buttons
- HEAD: `d886bad`
- blob: `63b337747d07a1d6c53faa18974f2a32f28f7141`
- Файл: `src/components/stream/ProblemNav.tsx` (sha256: b6167f14db1629acf9d55d8be2ed77b77a531769b02dd2abeb4ddb9a3c62cc78 · sha256 до/после: b6167f14db16 / b6167f14db16)
- Мутация: `        <button
          type="button"
          aria-label="Предыдущая проблема"
          title="Предыдущая проблема"
          onClick={() => go(-1)}
        >
          <Icon name="arrow-up" />
        </button>
        <button
          type="button"
          aria-label="Следующая проблема"
          title="Следующая проблема"
          onClick={() => go(1)}
        >
          <Icon name=" …` → `        <button
          type="button"
          aria-label="Следующая проблема"
          title="Следующая проблема"
          onClick={() => go(1)}
        >
          <Icon name="arrow-down" />
        </button>
        <button
          type="button"
          aria-label="Предыдущая проблема"
          title="Предыдущая проблема"
          onClick={() => go(-1)}
        >
          <Icon name …`
- Команда: `npm test -- --run src/components/stream/ProblemNav810.test.tsx`
- Прогоны: baseline RUN-8793 (exit 0) · mutant RUN-8794 (exit 1) · restored RUN-8795 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### RUN-8796 — capture UNIT_RESULTS.md
- Время: 2026-11-26T04:03:43.352Z · длительность 138.8s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8796.log` (sha256 124671cd02f94a85)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  312ms
 Test Files  271 passed (271)
      Tests  4478 passed (4478)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  13525ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1676ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11554ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4642ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6892ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3427ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3426ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1160ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  960ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3722ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3783ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3924ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  654ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  716ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  743ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  709ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  762ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  709ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  605ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  621ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  326ms
 Test Files  271 passed (271)
      Tests  4478 passed (4478)
   Start at  05:03:44
   Duration  137.87s (transform 13.56s, setup 0ms, collect 49.83s, tests 448.92s, environment 102.84s, prepare 42.06s)
```

### RUN-8797 — capture RUST_RESULTS.md
- Время: 2026-11-26T04:06:02.191Z · длительность 5.1s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8797.log` (sha256 12b9958c67e933b0)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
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
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8798 — step-8.10 demo chrome measure
- Время: 2026-11-26T04:06:18.313Z · длительность 9.9s
- HEAD: `d886bad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\258e4aa5-9598-4cd3-b027-06033e4a4c30\scratch\measure_810.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8798.log` (sha256 5376cacbb4770be1)

```text
    "afterFilter": {
      "listitemCount": 10,
      "ariaPressed": "true",
      "filterBorderAfter": "rgb(47, 95, 208)",
      "filterBgAfter": "rgb(255, 255, 255)"
    },
    "session99115745": {
      "textContent": "Ошибок и отменённых шагов нет",
      "buttonCount": 0
    },
    "w320": {
      "exists": true,
      "height": 42.78,
      "textContent": "ошибок 8отменено 2Только проблемы",
      "scrollWidth": 320,
      "clientWidth": 320,
      "scrollHeight": 700,
      "clientHeight": 700,
      "horizScroll": false,
      "codiconReady": true
    },
    "pageErrors": [],
    "consoleErrors": []
  }
}
```

### RUN-8799 — step-8.10 verify_task
- Время: 2026-11-26T04:07:35.802Z · длительность 0.8s
- HEAD: `fc456db` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 18b9261`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8799.log` (sha256 51f5008bd49b8dcd)

```text
Задача 18b9261..fc456db · последний коммит с кодом d886bad
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8716 на 9fb03fe: exit 1, 4445 passed, 33 failed
✔ Зелёный гейт [UNIT]: RUN-8723 на d886bad: 4478 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8718 на d886bad: exit 0
✔ Обязательная команда «npm run build»: RUN-8719 на d886bad: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-8796 на d886bad: 4478 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на d886bad: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-020, MUT-021, MUT-022, MUT-023 (4/4 разных KILLED на текущей версии, на d886bad: MUT-020, MUT-021, MUT-022, MUT-023)
✔ Мутации [src/components/shell/Icon.tsx]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на d886bad: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/components/stream/ProblemNav.tsx]: MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-024 (8/4 разных KILLED на текущей версии, на d886bad: MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-024)
✔ Мутации [src/components/stream/StepStream.tsx]: MUT-016, MUT-017, MUT-018, MUT-019 (4/4 разных KILLED на текущей версии, на d886bad: MUT-016, MUT-017, MUT-018, MUT-019)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 83
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

