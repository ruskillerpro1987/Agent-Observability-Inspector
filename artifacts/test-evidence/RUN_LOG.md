# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-26T06:01:41.652Z, HEAD `4ebb828`

### RUN-8800 — step 8.11 step 0 red npm test
- Время: 2026-11-26T06:02:00.041Z · длительность 153.4s
- HEAD: `b28f785` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8800.log` (sha256 23f16be89230eea7)

```text
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цветом (токен темы) 13ms
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q2 summary «Без замечаний» — указатель и отступ строки аудита 1ms
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q3 два правила подряд на верхнем уровне сразу после .audit-panel ul; других правил audit-quiet и audit-empty нет 2ms
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 399ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 161ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 164ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 118ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 89ms
   × «Аудит» 8.11 — «Без замечаний» > Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)» 74ms
   × «Аудит» 8.11 — «Без замечаний» > Q2 «Процесс» 7363ff4a: предупреждение видно, 11 «не применимо» свёрнуты; раздел — заголовок, список, блок 83ms
   × «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг 118ms
   × «Аудит» 8.11 — «Без замечаний» > Q7 раздел только из строк без замечаний: заголовок и свёрнутый блок, прямого списка нет; строка — кнопка шага 18 86ms
   × «Аудит» 8.11 — строка «Пусто» > E1 пустые разделы — одной строкой по прежнему порядку; заголовков, «— нет —» и «— не заданы —» у них нет 65ms
   × «Аудит» 8.11 — строка «Пусто» > E2 место строки «Пусто»: после последнего раздела, перед «Финальным ответом агента» 75ms
   × «Аудит» 8.11 — строка «Пусто» > E3 включённые проверки кода, поведения и целостности: пустые — в «Пусто» на своих местах 162ms
   × «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок 41ms
   × AuditPanel: разделы > S1: заголовки разделов — по порядку 8.11 (проверки с ошибкой, с предупреждением, сведения) и со счётчиками; пустые — строкой «Пусто» 124ms
   × AuditPanel: разделы > S1b: каждый раздел — область с доступным именем «Название (N)» (aria-labelledby указывает на заголовок) 61ms
   × AuditPanel: разделы > S3: чтение навыков агента и запись в его папку brain не нарушения; «Нарушения» и «Вне проекта» пусты, но файлы в списках остаются 81ms
   × AuditPanel: разделы > S5: пустые разделы (8.11): без заголовка и «— нет —», названы в строке «Пусто» (обязательные действия тоже) 57ms
   × AuditPanel: настройки меняют результат > F3: обязательное действие: найденное ✔ со ссылкой на шаг, ненайденное ✘ и ошибка итога 81ms
   × AuditPanel: настройки меняют результат > F4: строка с шагом в обязательных действиях — кнопка, без шага — нет 74ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  427ms
   × AuditPanel: флажки и разделы 7.2-A > порядок заголовков разделов соответствует ТЗ при всех включённых разделах 153ms
   × Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Сверка с отчётом агента (span.audit-row): confirmed → ok, contradicted → error, unverified → warning 116ms
   × Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Обязательные действия: выполнено (button) → ok, нет (span) → error 96ms
   × Разметка 8.3 — 4.1б: тона строк аудита на синтетическом пакете > Процесс: done → ok, missing error → error, missing warning → warning, na → na 149ms
   × X2: строки новых разделов аудита = Markdown-отчёт > все флажки включены: процесс, код, поведение, целостность совпадают построчно 500ms
   × «Сабы» 8.11 — тон строк заявлений > T1 99115745: ✔ — ok, ✘ — error (3 и 3), по порядку карточек и отчётов 120ms
   × «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть 77ms
AssertionError: audit-sec-claims[0] text: expected '✔ «Утверждение-подтверждено» — деталь…' to be '✘ «Утверждение-опровергнуто» — деталь…' // Object.is equality
AssertionError: audit-sec-required[0] tag: expected 'BUTTON' to be 'SPAN' // Object.is equality
AssertionError: audit-sec-process[0] tag: expected 'BUTTON' to be 'SPAN' // Object.is equality
AssertionError: верх: .audit-quiet > summary, .audit-empty: expected [] to have a length of 1 but got +0
AssertionError: верх: .audit-quiet > summary: expected [] to have a length of 1 but got +0
AssertionError: верх: .audit-quiet > summary, .audit-empty: expected [] to have a length of 1 but got +0
AssertionError: expected [ …(12) ] to deeply equal [ …(12) ]
AssertionError: expected [ 'Нарушения (1)', …(13) ] to have a length of 8 but got 14
AssertionError: expected [ 'Нарушения (0)', …(10) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(5) ]
AssertionError: expected [ 'Аудит сессии', …(11) ] to have a length of 7 but got 12
AssertionError: expected [ '' ] to include 'Нарушения'
AssertionError: Прогоны тестов: expected <section …(1)>…(2)</section> to be null
AssertionError: expected [ '✔ Смотрел папку (шаг 18)', …(1) ] to deeply equal [ '✘ Где тесты', …(1) ]
AssertionError: expected [ 'Нарушения (2)', …(10) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ 'Нарушения (0)', …(10) ] to deeply equal [ …(8) ]
AssertionError: expected [ 'Нарушения (0)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Нарушения (0)', …(10) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Сверка с отчётом агента (5)' to be 'Обязательные действия (1)' // Object.is equality
AssertionError: expected [ 'ok', 'ok', 'ok', 'ok', 'ok', …(1) ] to deeply equal [ 'error' ]
AssertionError: expected [ 'na', 'na', 'na', 'na', 'na', …(7) ] to deeply equal [ 'warning' ]
AssertionError: expected [ 'ok', 'ok', 'ok', 'error', …(8) ] to deeply equal [ 'error' ]
AssertionError: expected [ 'H3', 'UL' ] to deeply equal [ 'H3', 'DETAILS' ]
AssertionError: expected <section …(1)>…(2)</section>
AssertionError: expected [ Array(6) ] to deeply equal [ Array(6) ]
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
 Test Files  7 failed | 267 passed (274)
      Tests  29 failed | 4477 passed (4506)
--- tail ---
     39|       ['✔ ', 'ok'], ['✔ ', 'ok'], ['✔ ', 'ok'],
     40|       ['✘ ', 'error'], ['✘ ', 'error'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[28/29]⎯
 FAIL  src/components/subagents/subagents811.test.tsx > «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
- Expected
+ Received
  {
-   "? ": "warning",
-   "✔ ": "ok",
+   "? ": null,
+   "✔ ": null,
  }
 ❯ src/components/subagents/subagents811.test.tsx:50:39
     48|     expect(rows).toHaveLength(18);
     49|     const tones = new Map(marks(rows).map(([m, t]) => [m, t]));
     50|     expect(Object.fromEntries(tones)).toEqual({ '✔ ': 'ok', '? ': 'war…
       |                                       ^
     51|     expect(rows.filter((el) => el.getAttribute('data-tone') === 'warni…
     52|     expect(rows.every((el) => el.hasAttribute('data-tone'))).toBe(true…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[29/29]⎯
 Test Files  7 failed | 267 passed (274)
      Tests  29 failed | 4477 passed (4506)
   Start at  07:02:01
   Duration  152.19s (transform 13.86s, setup 0ms, collect 55.00s, tests 502.01s, environment 110.01s, prepare 43.79s)
```

### RUN-8801 — step 8.11 step 0 cargo test
- Время: 2026-11-26T06:04:33.755Z · длительность 14.8s
- HEAD: `b28f785` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8801.log` (sha256 c1f4fbbd44e2e0d6)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.79s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8802 — step 8.11 typecheck
- Время: 2026-11-26T06:06:17.195Z · длительность 10.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8802.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8803 — step 8.11 build
- Время: 2026-11-26T06:06:27.482Z · длительность 12.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8803.log` (sha256 aec7384af371925b)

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
dist/assets/index-BF8kOvsY.css     49.16 kB │ gzip:   9.80 kB
dist/assets/index-GHkYZ3_w.js     498.21 kB │ gzip: 155.36 kB
✓ built in 2.57s
```

### RUN-8804 — step 8.11 cargo fmt
- Время: 2026-11-26T06:06:39.860Z · длительность 0.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8804.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8805 — step 8.11 cargo clippy
- Время: 2026-11-26T06:06:40.763Z · длительность 0.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8805.log` (sha256 93a9750a90ebd973)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.71s
```

### RUN-8806 — step 8.11 cargo test
- Время: 2026-11-26T06:06:41.898Z · длительность 6.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8806.log` (sha256 8eef4b867cffa3a8)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8807 — step 8.11 npm test
- Время: 2026-11-26T06:06:48.260Z · длительность 166.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8807.log` (sha256 ac3b26b4f3c672f3)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  404ms
   ✓ StepStream: фиксированная высота карточек > F5: позиции не зависят от прокрутки глубоко: на отметке 100000 первая карточка стоит на своём i × 64  311ms
   × repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*) 5113ms
 Test Files  1 failed | 273 passed (274)
      Tests  1 failed | 4505 passed (4506)
--- tail ---
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  702ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  754ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  703ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  706ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  771ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  777ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  610ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  611ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  337ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/repo_check_real.test.ts > repoCheck на реальных данных сессии 404239c0 > RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/3a452ba, RUN_LOG*)
Error: Test timed out in 5000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ tests/repo_check_real.test.ts:49:3
     47|   });
     48| 
     49|   it('RL1: реальная сессия 404239c0 (174 шага, 9 пар, 4727495/89e516a/…
       |   ^
     50|     expect(extracted.steps).toHaveLength(174);
     51| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 273 passed (274)
      Tests  1 failed | 4505 passed (4506)
   Start at  07:06:49
   Duration  164.86s (transform 17.20s, setup 0ms, collect 61.82s, tests 465.29s, environment 145.13s, prepare 48.58s)
```

### RUN-8808 — step 8.11 npm test
- Время: 2026-11-26T06:09:52.105Z · длительность 148.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8808.log` (sha256 76adea1bb82666c9)

```text
 Test Files  274 passed (274)
      Tests  4506 passed (4506)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  14838ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2240ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7990ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5176ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7162ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3593ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3580ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1229ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1046ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4401ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4942ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4834ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  675ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  769ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1035ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  794ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  791ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  834ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  678ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  658ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  348ms
 Test Files  274 passed (274)
      Tests  4506 passed (4506)
   Start at  07:09:52
   Duration  147.09s (transform 13.92s, setup 0ms, collect 51.60s, tests 461.41s, environment 110.97s, prepare 44.39s)
```

### MUT-001 — App.css: цвет var(--aoi-text) вместо приглушённого (начат)
### RUN-8809 — MUT-001 baseline
- Время: 2026-11-26T06:13:21.768Z · длительность 1.6s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8809.log` (sha256 0ebaa41c40ff4fdd)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 5ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:22
   Duration  480ms (transform 46ms, setup 0ms, collect 47ms, tests 5ms, environment 0ms, prepare 127ms)
```

### RUN-8810 — MUT-001 mutant
- Время: 2026-11-26T06:13:23.412Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8810.log` (sha256 b7620b1e47a2b204)

```text
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цветом (токен темы) 16ms
AssertionError: expected [ [ 'color', 'var(--aoi-text)' ] ] to deeply equal [ Array(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
   ✓ App.css 8.11 — «Без замечаний» и «Пусто» > Q3 два правила подряд на верхнем уровне сразу после .audit-panel ul; других правил audit-quiet и audit-empty нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css811.test.ts > App.css 8.11 — «Без замечаний» и «Пусто» > Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цветом (токен темы)
AssertionError: expected [ [ 'color', 'var(--aoi-text)' ] ] to deeply equal [ Array(1) ]
- Expected
+ Received
  [
    [
      "color",
-     "var(--aoi-text-muted)",
+     "var(--aoi-text)",
    ],
  ]
 ❯ tests/app_css811.test.ts:51:31
     49| describe('App.css 8.11 — «Без замечаний» и «Пусто»', () => {
     50|   it('Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цвето…
     51|     expect(one(NEW[0]).decls).toEqual([['color', 'var(--aoi-text-muted…
       |                               ^
     52|   });
     53| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  07:13:24
   Duration  557ms (transform 45ms, setup 0ms, collect 52ms, tests 20ms, environment 0ms, prepare 139ms)
```

### RUN-8811 — MUT-001 restored
- Время: 2026-11-26T06:13:25.196Z · длительность 2.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8811.log` (sha256 8fc1452b12e33f80)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 6ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:26
   Duration  779ms (transform 40ms, setup 0ms, collect 48ms, tests 6ms, environment 0ms, prepare 128ms)
```

### MUT-001 — итог: App.css: цвет var(--aoi-text) вместо приглушённого
- HEAD: `99d0a13`
- blob: `1148c7f90634cceaf63a2054e8f1cc5f5dfec58c`
- Файл: `src/App.css` (sha256: 6db2a3f03cc89bb706eb8510e31ef85785b03abf1ee943458ae11e2b52509fa3 · sha256 до/после: 6db2a3f03cc8 / 6db2a3f03cc8)
- Мутация: `.audit-empty {
  color: var(--aoi-text-muted);` → `.audit-empty {
  color: var(--aoi-text);`
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Прогоны: baseline RUN-8809 (exit 0) · mutant RUN-8810 (exit 1) · restored RUN-8811 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-002 — App.css: .audit-empty выпал из общего правила (начат)
### RUN-8812 — MUT-002 baseline
- Время: 2026-11-26T06:13:27.555Z · длительность 2.4s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8812.log` (sha256 49ce300f2a750d95)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 8ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:28
   Duration  881ms (transform 52ms, setup 0ms, collect 52ms, tests 8ms, environment 0ms, prepare 211ms)
```

### RUN-8813 — MUT-002 mutant
- Время: 2026-11-26T06:13:30.079Z · длительность 2.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8813.log` (sha256 8b613a386aa414c1)

```text
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q1 summary «Без замечаний» и строка «Пусто» — приглушённым цветом (токен темы) 10ms
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q2 summary «Без замечаний» — указатель и отступ строки аудита 1ms
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q3 два правила подряд на верхнем уровне сразу после .audit-panel ul; других правил audit-quiet и audit-empty нет 1ms
AssertionError: верх: .audit-quiet > summary, .audit-empty: expected [] to have a length of 1 but got +0
AssertionError: верх: .audit-quiet > summary: expected [ { at: null, …(3) }, …(1) ] to have a length of 1 but got 2
AssertionError: верх: .audit-quiet > summary, .audit-empty: expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  3 failed (3)
--- tail ---
     42|   return m[0];
     43| };
 ❯ tests/app_css811.test.ts:55:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/app_css811.test.ts > App.css 8.11 — «Без замечаний» и «Пусто» > Q3 два правила подряд на верхнем уровне сразу после .audit-panel ul; других правил audit-quiet и audit-empty нет
AssertionError: верх: .audit-quiet > summary, .audit-empty: expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ one tests/app_css811.test.ts:41:40
     39| const one = (sel: string, at: string | null = null): R => {
     40|   const m = rules.filter((r) => r.sel === sel && r.at === at);
     41|   expect(m, `${at ?? 'верх'}: ${sel}`).toHaveLength(1);
       |                                        ^
     42|   return m[0];
     43| };
 ❯ idx tests/app_css811.test.ts:44:78
 ❯ tests/app_css811.test.ts:63:36
 ❯ tests/app_css811.test.ts:63:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed (3)
   Start at  07:13:31
   Duration  671ms (transform 40ms, setup 0ms, collect 42ms, tests 13ms, environment 0ms, prepare 216ms)
```

### RUN-8814 — MUT-002 restored
- Время: 2026-11-26T06:13:32.214Z · длительность 2.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8814.log` (sha256 00721022067cc71a)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 6ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:33
   Duration  572ms (transform 36ms, setup 0ms, collect 40ms, tests 6ms, environment 0ms, prepare 155ms)
```

### MUT-002 — итог: App.css: .audit-empty выпал из общего правила
- HEAD: `99d0a13`
- blob: `1148c7f90634cceaf63a2054e8f1cc5f5dfec58c`
- Файл: `src/App.css` (sha256: 6db2a3f03cc89bb706eb8510e31ef85785b03abf1ee943458ae11e2b52509fa3 · sha256 до/после: 6db2a3f03cc8 / 6db2a3f03cc8)
- Мутация: `.audit-quiet > summary,
.audit-empty {` → `.audit-quiet > summary {`
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Прогоны: baseline RUN-8812 (exit 0) · mutant RUN-8813 (exit 1) · restored RUN-8814 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 3 failed)**

### MUT-003 — App.css: cursor: default (начат)
### RUN-8815 — MUT-003 baseline
- Время: 2026-11-26T06:13:34.548Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8815.log` (sha256 c241e7e3e17bdf3a)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 5ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:35
   Duration  464ms (transform 38ms, setup 0ms, collect 41ms, tests 5ms, environment 0ms, prepare 97ms)
```

### RUN-8816 — MUT-003 mutant
- Время: 2026-11-26T06:13:36.350Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8816.log` (sha256 8d03aea0d3f6937a)

```text
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q2 summary «Без замечаний» — указатель и отступ строки аудита 9ms
AssertionError: expected [ [ 'cursor', 'default' ], …(1) ] to deeply equal [ [ 'cursor', 'pointer' ], …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
- Expected
+ Received
@@ -1,9 +1,9 @@
  [
    [
      "cursor",
-     "pointer",
+     "default",
    ],
    [
      "padding",
      "2px 4px",
    ],
 ❯ tests/app_css811.test.ts:55:31
     53| 
     54|   it('Q2 summary «Без замечаний» — указатель и отступ строки аудита', …
     55|     expect(one(NEW[1]).decls).toEqual([
       |                               ^
     56|       ['cursor', 'pointer'],
     57|       ['padding', '2px 4px'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  07:13:37
   Duration  521ms (transform 48ms, setup 0ms, collect 49ms, tests 14ms, environment 0ms, prepare 133ms)
```

### RUN-8817 — MUT-003 restored
- Время: 2026-11-26T06:13:38.173Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8817.log` (sha256 fd899b2fc231d9ec)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 5ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:39
   Duration  470ms (transform 40ms, setup 0ms, collect 46ms, tests 5ms, environment 0ms, prepare 133ms)
```

### MUT-003 — итог: App.css: cursor: default
- HEAD: `99d0a13`
- blob: `1148c7f90634cceaf63a2054e8f1cc5f5dfec58c`
- Файл: `src/App.css` (sha256: 6db2a3f03cc89bb706eb8510e31ef85785b03abf1ee943458ae11e2b52509fa3 · sha256 до/после: 6db2a3f03cc8 / 6db2a3f03cc8)
- Мутация: `.audit-quiet > summary {
  cursor: pointer;` → `.audit-quiet > summary {
  cursor: default;`
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Прогоны: baseline RUN-8815 (exit 0) · mutant RUN-8816 (exit 1) · restored RUN-8817 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-004 — App.css: нет отступа у summary (начат)
### RUN-8818 — MUT-004 baseline
- Время: 2026-11-26T06:13:40.127Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8818.log` (sha256 c4beb74927ce44e6)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 5ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:41
   Duration  439ms (transform 32ms, setup 0ms, collect 38ms, tests 5ms, environment 0ms, prepare 99ms)
```

### RUN-8819 — MUT-004 mutant
- Время: 2026-11-26T06:13:41.879Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8819.log` (sha256 102af5e38dfc4179)

```text
   × App.css 8.11 — «Без замечаний» и «Пусто» > Q2 summary «Без замечаний» — указатель и отступ строки аудита 8ms
AssertionError: expected [ [ 'cursor', 'pointer' ] ] to deeply equal [ [ 'cursor', 'pointer' ], …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
AssertionError: expected [ [ 'cursor', 'pointer' ] ] to deeply equal [ [ 'cursor', 'pointer' ], …(1) ]
- Expected
+ Received
  [
    [
      "cursor",
      "pointer",
    ],
-   [
-     "padding",
-     "2px 4px",
-   ],
  ]
 ❯ tests/app_css811.test.ts:55:31
     53| 
     54|   it('Q2 summary «Без замечаний» — указатель и отступ строки аудита', …
     55|     expect(one(NEW[1]).decls).toEqual([
       |                               ^
     56|       ['cursor', 'pointer'],
     57|       ['padding', '2px 4px'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  07:13:42
   Duration  507ms (transform 40ms, setup 0ms, collect 45ms, tests 13ms, environment 0ms, prepare 130ms)
```

### RUN-8820 — MUT-004 restored
- Время: 2026-11-26T06:13:43.713Z · длительность 1.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8820.log` (sha256 d542b5b565fea038)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css811.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css811.test.ts (3 tests) 4ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  07:13:44
   Duration  495ms (transform 37ms, setup 0ms, collect 38ms, tests 4ms, environment 0ms, prepare 167ms)
```

### MUT-004 — итог: App.css: нет отступа у summary
- HEAD: `99d0a13`
- blob: `1148c7f90634cceaf63a2054e8f1cc5f5dfec58c`
- Файл: `src/App.css` (sha256: 6db2a3f03cc89bb706eb8510e31ef85785b03abf1ee943458ae11e2b52509fa3 · sha256 до/после: 6db2a3f03cc8 / 6db2a3f03cc8)
- Мутация: `.audit-quiet > summary {
  cursor: pointer;
  padding: 2px 4px;
}` → `.audit-quiet > summary {
  cursor: pointer;
}`
- Команда: `npm test -- --run tests/app_css811.test.ts`
- Прогоны: baseline RUN-8818 (exit 0) · mutant RUN-8819 (exit 1) · restored RUN-8820 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-005 — AuditPanel: без сортировки разделов (начат)
### RUN-8821 — MUT-005 baseline
- Время: 2026-11-26T06:13:45.782Z · длительность 4.8s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8821.log` (sha256 35f6cffd24ae32a5)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1411ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:13:46
   Duration  3.42s (transform 307ms, setup 0ms, collect 591ms, tests 1.41s, environment 951ms, prepare 121ms)
```

### RUN-8822 — MUT-005 mutant
- Время: 2026-11-26T06:13:50.642Z · длительность 4.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8822.log` (sha256 868dc74b6cb54a1d)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 206ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 78ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 70ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 48ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 86ms
AssertionError: expected [ 'Нарушения (2)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ Array(8) ] to deeply equal [ …(8) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Обязательные действия (1)' to be 'Проблемы выполнения (11)' // Object.is equality
 Test Files  1 failed (1)
      Tests  5 failed | 15 passed (20)
--- tail ---
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:125:24
    123|     mount(REAL);
    124|     type(reqBox(), FOUND);
    125|     expect(headings()).toEqual([
       |                        ^
    126|       'Сверка с отчётом агента (5)',
    127|       'Проблемы выполнения (11)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок
AssertionError: expected 'Обязательные действия (1)' to be 'Проблемы выполнения (11)' // Object.is equality
Expected: "Проблемы выполнения (11)"
Received: "Обязательные действия (1)"
 ❯ src/components/audit/AuditPanel811.test.tsx:141:27
    139|     expect(headings()[1]).toBe('Обязательные действия (1)');
    140|     type(reqBox(), FOUND);
    141|     expect(headings()[1]).toBe('Проблемы выполнения (11)');
       |                           ^
    142|     expect(headings()[3]).toBe('Обязательные действия (1)');
    143|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 15 passed (20)
   Start at  07:13:51
   Duration  3.49s (transform 313ms, setup 0ms, collect 613ms, tests 1.50s, environment 913ms, prepare 124ms)
```

### RUN-8823 — MUT-005 restored
- Время: 2026-11-26T06:13:55.444Z · длительность 4.8s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8823.log` (sha256 c1bc5a40376c5ddf)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1476ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:13:56
   Duration  3.63s (transform 313ms, setup 0ms, collect 591ms, tests 1.48s, environment 1.08s, prepare 162ms)
```

### MUT-005 — итог: AuditPanel: без сортировки разделов
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `.sort((a, b) => sectionRank(a) - sectionRank(b));` → `.sort(() => 0);`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8821 (exit 0) · mutant RUN-8822 (exit 1) · restored RUN-8823 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 20 failed)**

### MUT-006 — AuditPanel: сортировка наоборот (начат)
### RUN-8824 — MUT-006 baseline
- Время: 2026-11-26T06:14:00.565Z · длительность 5.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8824.log` (sha256 f3e8755735198496)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1678ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:01
   Duration  3.76s (transform 328ms, setup 0ms, collect 616ms, tests 1.68s, environment 931ms, prepare 151ms)
```

### RUN-8825 — MUT-006 mutant
- Время: 2026-11-26T06:14:05.694Z · длительность 4.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8825.log` (sha256 31146f492b780901)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 173ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 60ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 58ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 55ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 36ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 33ms
AssertionError: expected [ 'Файлы: прочитано (10)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ 'Файлы: прочитано (21)', …(7) ] to deeply equal [ …(8) ]
AssertionError: expected 2 to be greater than 6
AssertionError: expected [ 'Файлы: прочитано (2)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Файлы: прочитано (2)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Файлы: записано (2)' to be 'Обязательные действия (1)' // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
--- tail ---
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:125:24
    123|     mount(REAL);
    124|     type(reqBox(), FOUND);
    125|     expect(headings()).toEqual([
       |                        ^
    126|       'Сверка с отчётом агента (5)',
    127|       'Проблемы выполнения (11)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок
AssertionError: expected 'Файлы: записано (2)' to be 'Обязательные действия (1)' // Object.is equality
Expected: "Обязательные действия (1)"
Received: "Файлы: записано (2)"
 ❯ src/components/audit/AuditPanel811.test.tsx:139:27
    137|     mount(REAL);
    138|     type(reqBox(), MISSING);
    139|     expect(headings()[1]).toBe('Обязательные действия (1)');
       |                           ^
    140|     type(reqBox(), FOUND);
    141|     expect(headings()[1]).toBe('Проблемы выполнения (11)');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
   Start at  07:14:06
   Duration  2.82s (transform 241ms, setup 0ms, collect 469ms, tests 1.11s, environment 817ms, prepare 136ms)
```

### RUN-8826 — MUT-006 restored
- Время: 2026-11-26T06:14:09.976Z · длительность 4.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8826.log` (sha256 84d20fecfe6f7e1e)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1330ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:10
   Duration  3.05s (transform 253ms, setup 0ms, collect 464ms, tests 1.33s, environment 849ms, prepare 145ms)
```

### MUT-006 — итог: AuditPanel: сортировка наоборот
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `sectionRank(a) - sectionRank(b)` → `sectionRank(b) - sectionRank(a)`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8824 (exit 0) · mutant RUN-8825 (exit 1) · restored RUN-8826 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 20 failed)**

### MUT-007 — AuditPanel: сведения на месте 0 (начат)
### RUN-8827 — MUT-007 baseline
- Время: 2026-11-26T06:14:14.329Z · длительность 5.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8827.log` (sha256 a60b0c25ae6cb53b)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 2101ms
   ✓ «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет  337ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:15
   Duration  4.52s (transform 382ms, setup 0ms, collect 783ms, tests 2.10s, environment 1.14s, prepare 134ms)
```

### RUN-8828 — MUT-007 mutant
- Время: 2026-11-26T06:14:20.151Z · длительность 5.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8828.log` (sha256 dbd77ed188926882)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 219ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 84ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 82ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 72ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 67ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 78ms
AssertionError: expected [ 'Сверка с отчётом агента (6)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ …(8) ] to deeply equal [ …(8) ]
AssertionError: expected 3 to be greater than 7
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Файлы: записано (2)' to be 'Обязательные действия (1)' // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
--- tail ---
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:125:24
    123|     mount(REAL);
    124|     type(reqBox(), FOUND);
    125|     expect(headings()).toEqual([
       |                        ^
    126|       'Сверка с отчётом агента (5)',
    127|       'Проблемы выполнения (11)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок
AssertionError: expected 'Файлы: записано (2)' to be 'Обязательные действия (1)' // Object.is equality
Expected: "Обязательные действия (1)"
Received: "Файлы: записано (2)"
 ❯ src/components/audit/AuditPanel811.test.tsx:142:27
    140|     type(reqBox(), FOUND);
    141|     expect(headings()[1]).toBe('Проблемы выполнения (11)');
    142|     expect(headings()[3]).toBe('Обязательные действия (1)');
       |                           ^
    143|   });
    144| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
   Start at  07:14:21
   Duration  4.13s (transform 329ms, setup 0ms, collect 667ms, tests 1.75s, environment 1.17s, prepare 135ms)
```

### RUN-8829 — MUT-007 restored
- Время: 2026-11-26T06:14:26.009Z · длительность 5.6s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8829.log` (sha256 1617012eff9f6425)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1851ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:27
   Duration  4.25s (transform 339ms, setup 0ms, collect 653ms, tests 1.85s, environment 1.02s, prepare 224ms)
```

### MUT-007 — итог: AuditPanel: сведения на месте 0
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `if (sec.kind === 'facts') {
    return 3;
  }` → `if (sec.kind === 'facts') {
    return 0;
  }`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8827 (exit 0) · mutant RUN-8828 (exit 1) · restored RUN-8829 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 20 failed)**

### MUT-008 — AuditPanel: ошибка на месте предупреждения (начат)
### RUN-8830 — MUT-008 baseline
- Время: 2026-11-26T06:14:31.931Z · длительность 5.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8830.log` (sha256 b7fb4474345cc514)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1464ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:33
   Duration  3.83s (transform 373ms, setup 0ms, collect 660ms, tests 1.46s, environment 1.23s, prepare 156ms)
```

### RUN-8831 — MUT-008 mutant
- Время: 2026-11-26T06:14:37.240Z · длительность 5.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8831.log` (sha256 1de29203cac71fba)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 207ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 78ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 61ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 47ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 70ms
AssertionError: expected [ 'Нарушения (2)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ Array(8) ] to deeply equal [ …(8) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Процесс (1 из 1 не выполнено)' to be 'Проблемы выполнения (11)' // Object.is equality
 Test Files  1 failed (1)
      Tests  5 failed | 15 passed (20)
--- tail ---
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:125:24
    123|     mount(REAL);
    124|     type(reqBox(), FOUND);
    125|     expect(headings()).toEqual([
       |                        ^
    126|       'Сверка с отчётом агента (5)',
    127|       'Проблемы выполнения (11)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок
AssertionError: expected 'Процесс (1 из 1 не выполнено)' to be 'Проблемы выполнения (11)' // Object.is equality
Expected: "Проблемы выполнения (11)"
Received: "Процесс (1 из 1 не выполнено)"
 ❯ src/components/audit/AuditPanel811.test.tsx:141:27
    139|     expect(headings()[1]).toBe('Обязательные действия (1)');
    140|     type(reqBox(), FOUND);
    141|     expect(headings()[1]).toBe('Проблемы выполнения (11)');
       |                           ^
    142|     expect(headings()[3]).toBe('Обязательные действия (1)');
    143|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 15 passed (20)
   Start at  07:14:38
   Duration  3.74s (transform 302ms, setup 0ms, collect 580ms, tests 1.60s, environment 1.02s, prepare 147ms)
```

### RUN-8832 — MUT-008 restored
- Время: 2026-11-26T06:14:42.350Z · длительность 4.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8832.log` (sha256 cc8c2d4404424dd3)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1416ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:43
   Duration  3.43s (transform 275ms, setup 0ms, collect 532ms, tests 1.42s, environment 1.00s, prepare 107ms)
```

### MUT-008 — итог: AuditPanel: ошибка на месте предупреждения
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `if (sec.items.some((item) => item.tone === 'error')) {
    return 0;
  }` → `if (sec.items.some((item) => item.tone === 'error')) {
    return 1;
  }`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8830 (exit 0) · mutant RUN-8831 (exit 1) · restored RUN-8832 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 20 failed)**

### MUT-009 — AuditPanel: Команды — проверка (начат)
### RUN-8833 — MUT-009 baseline
- Время: 2026-11-26T06:14:47.534Z · длительность 4.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8833.log` (sha256 99d5b2d697a540fb)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1360ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:48
   Duration  3.40s (transform 311ms, setup 0ms, collect 605ms, tests 1.36s, environment 940ms, prepare 118ms)
```

### RUN-8834 — MUT-009 mutant
- Время: 2026-11-26T06:14:52.377Z · длительность 4.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8834.log` (sha256 d6407447e647a06d)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 220ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 73ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 76ms
   × «Аудит» 8.11 — порядок разделов > O4 невыполненное обязательное действие (ошибка) поднимает раздел в группу ошибок на его прежнее место 62ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 46ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 112ms
AssertionError: expected [ 'Сверка с отчётом агента (6)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ …(8) ] to deeply equal [ …(8) ]
AssertionError: expected 1 to be greater than 3
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(4) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(4) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Процесс (1 из 1 не выполнено)' to be 'Обязательные действия (1)' // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
--- tail ---
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:125:24
    123|     mount(REAL);
    124|     type(reqBox(), FOUND);
    125|     expect(headings()).toEqual([
       |                        ^
    126|       'Сверка с отчётом агента (5)',
    127|       'Проблемы выполнения (11)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок
AssertionError: expected 'Процесс (1 из 1 не выполнено)' to be 'Обязательные действия (1)' // Object.is equality
Expected: "Обязательные действия (1)"
Received: "Процесс (1 из 1 не выполнено)"
 ❯ src/components/audit/AuditPanel811.test.tsx:142:27
    140|     type(reqBox(), FOUND);
    141|     expect(headings()[1]).toBe('Проблемы выполнения (11)');
    142|     expect(headings()[3]).toBe('Обязательные действия (1)');
       |                           ^
    143|   });
    144| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
   Start at  07:14:53
   Duration  3.72s (transform 313ms, setup 0ms, collect 684ms, tests 1.50s, environment 1.01s, prepare 139ms)
```

### RUN-8835 — MUT-009 restored
- Время: 2026-11-26T06:14:57.393Z · длительность 4.6s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8835.log` (sha256 3305ba7cfc931cdc)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1419ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:14:58
   Duration  3.42s (transform 305ms, setup 0ms, collect 579ms, tests 1.42s, environment 1.02s, prepare 156ms)
```

### MUT-009 — итог: AuditPanel: Команды — проверка
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `id: 'audit-sec-commands',
      title: 'Команды',
      kind: 'facts',` → `id: 'audit-sec-commands',
      title: 'Команды',
      kind: 'check',`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8833 (exit 0) · mutant RUN-8834 (exit 1) · restored RUN-8835 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 20 failed)**

### MUT-010 — AuditPanel: Процесс — сведения (начат)
### RUN-8836 — MUT-010 baseline
- Время: 2026-11-26T06:15:02.289Z · длительность 5.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8836.log` (sha256 f3a4ccb03ccc5dea)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1502ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:03
   Duration  3.75s (transform 307ms, setup 0ms, collect 577ms, tests 1.50s, environment 1.11s, prepare 188ms)
```

### RUN-8837 — MUT-010 mutant
- Время: 2026-11-26T06:15:07.475Z · длительность 4.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8837.log` (sha256 8cfa4bbc9c74d045)

```text
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 83ms
   × «Аудит» 8.11 — порядок разделов > O5 раздел-проверка без ошибок и предупреждений — после предупреждений, но до сведений 49ms
   × «Аудит» 8.11 — порядок разделов > O6 при пересчёте порядок меняется: действие стало найденным — раздел уходит из группы ошибок 63ms
   × «Аудит» 8.11 — «Без замечаний» > Q2 «Процесс» 7363ff4a: предупреждение видно, 11 «не применимо» свёрнуты; раздел — заголовок, список, блок 36ms
   × «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг 53ms
   × «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок 21ms
AssertionError: expected [ Array(8) ] to deeply equal [ …(8) ]
AssertionError: expected [ 'Сверка с отчётом агента (5)', …(6) ] to deeply equal [ 'Сверка с отчётом агента (5)', …(6) ]
AssertionError: expected 'Процесс (1 из 1 не выполнено)' to be 'Обязательные действия (1)' // Object.is equality
AssertionError: expected [ 'na', 'na', 'na', 'na', 'na', …(7) ] to deeply equal [ 'warning' ]
AssertionError: expected [ 'ok', 'ok', 'ok', 'error', …(8) ] to deeply equal [ 'error' ]
AssertionError: expected [ 'H3', 'UL' ] to deeply equal [ 'H3', 'DETAILS' ]
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
--- tail ---
       |                             ^
    171|     expect(quiet(s)!.querySelector(':scope > summary')!.textContent).t…
    172|     const q = quietRows(s);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок
AssertionError: expected [ 'H3', 'UL' ] to deeply equal [ 'H3', 'DETAILS' ]
- Expected
+ Received
  [
    "H3",
-   "DETAILS",
+   "UL",
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:284:71
    282|     expect(headings()).toHaveLength(1);
    283|     expect(headings()[0]).toMatch(/^Процесс \(/);
    284|     expect(Array.from(sec('Процесс').children).map((c) => c.tagName)).…
       |                                                                       ^
    285|   });
    286| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 14 passed (20)
   Start at  07:15:08
   Duration  3.48s (transform 330ms, setup 0ms, collect 610ms, tests 1.43s, environment 956ms, prepare 139ms)
```

### RUN-8838 — MUT-010 restored
- Время: 2026-11-26T06:15:12.222Z · длительность 4.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8838.log` (sha256 793002635a84dc22)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1455ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:13
   Duration  3.41s (transform 307ms, setup 0ms, collect 585ms, tests 1.46s, environment 911ms, prepare 124ms)
```

### MUT-010 — итог: AuditPanel: Процесс — сведения
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `id: 'audit-sec-process',
      title: 'Процесс',
      kind: 'check',` → `id: 'audit-sec-process',
      title: 'Процесс',
      kind: 'facts',`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8836 (exit 0) · mutant RUN-8837 (exit 1) · restored RUN-8838 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 20 failed)**

### MUT-011 — AuditPanel: сворачиваются только na (начат)
### RUN-8839 — MUT-011 baseline
- Время: 2026-11-26T06:15:17.230Z · длительность 4.7s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8839.log` (sha256 d8395f42fc6a5dd0)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1521ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:18
   Duration  3.51s (transform 293ms, setup 0ms, collect 569ms, tests 1.52s, environment 995ms, prepare 108ms)
```

### RUN-8840 — MUT-011 mutant
- Время: 2026-11-26T06:15:22.069Z · длительность 5.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8840.log` (sha256 cb0f960236a50c6f)

```text
   × «Аудит» 8.11 — «Без замечаний» > Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)» 58ms
   × «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг 63ms
   × «Аудит» 8.11 — «Без замечаний» > Q7 раздел только из строк без замечаний: заголовок и свёрнутый блок, прямого списка нет; строка — кнопка шага 18 42ms
AssertionError: expected [ 'ok', 'ok', 'ok', 'ok', 'ok', …(1) ] to deeply equal [ 'error' ]
AssertionError: expected [ 'ok', 'ok', 'ok', 'error', …(4) ] to deeply equal [ 'error' ]
AssertionError: expected [ 'H3', 'UL' ] to deeply equal [ 'H3', 'DETAILS' ]
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
--- tail ---
       |                             ^
    171|     expect(quiet(s)!.querySelector(':scope > summary')!.textContent).t…
    172|     const q = quietRows(s);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — «Без замечаний» > Q7 раздел только из строк без замечаний: заголовок и свёрнутый блок, прямого списка нет; строка — кнопка шага 18
AssertionError: expected [ 'H3', 'UL' ] to deeply equal [ 'H3', 'DETAILS' ]
- Expected
+ Received
  [
    "H3",
-   "DETAILS",
+   "UL",
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:223:58
    221|     type(reqBox(), FOUND);
    222|     const s = sec('Обязательные действия');
    223|     expect(Array.from(s.children).map((c) => c.tagName)).toEqual(['H3'…
       |                                                          ^
    224|     const rows = quietRows(s);
    225|     expect(rows.map((r) => [r.tagName, r.getAttribute('data-tone'), r.…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
   Start at  07:15:23
   Duration  3.70s (transform 332ms, setup 0ms, collect 659ms, tests 1.52s, environment 1.08s, prepare 143ms)
```

### RUN-8841 — MUT-011 restored
- Время: 2026-11-26T06:15:27.125Z · длительность 4.3s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8841.log` (sha256 125eebe5da48f55f)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1199ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:28
   Duration  3.17s (transform 267ms, setup 0ms, collect 502ms, tests 1.20s, environment 886ms, prepare 151ms)
```

### MUT-011 — итог: AuditPanel: сворачиваются только na
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `const QUIET_TONES: readonly (AuditTone | null)[] = ['ok', 'na'];` → `const QUIET_TONES: readonly (AuditTone | null)[] = ['na'];`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8839 (exit 0) · mutant RUN-8840 (exit 1) · restored RUN-8841 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 20 failed)**

### MUT-012 — AuditPanel: сворачиваются и разделы сведений (начат)
### RUN-8842 — MUT-012 baseline
- Время: 2026-11-26T06:15:31.636Z · длительность 4.5s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8842.log` (sha256 410be117c327ecb9)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1286ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:32
   Duration  3.47s (transform 341ms, setup 0ms, collect 697ms, tests 1.29s, environment 983ms, prepare 159ms)
```

### RUN-8843 — MUT-012 mutant
- Время: 2026-11-26T06:15:36.265Z · длительность 4.3s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8843.log` (sha256 68a3d1bf592d3290)

```text
   × «Аудит» 8.11 — «Без замечаний» > Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строки ok видны сразу; у сведений блока нет 51ms
AssertionError: expected [ 'error', 'error', 'error', 'error' ] to deeply equal [ 'error', 'error', 'ok', …(5) ]
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
AssertionError: expected [ 'error', 'error', 'error', 'error' ] to deeply equal [ 'error', 'error', 'ok', …(5) ]
- Expected
+ Received
  [
    "error",
    "error",
-   "ok",
    "error",
-   "ok",
-   "ok",
-   "ok",
    "error",
  ]
 ❯ src/components/audit/AuditPanel811.test.tsx:212:49
    210|   it('Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строк…
    211|     mount(D75);
    212|     expect(tones(shown(sec('Прогоны тестов')))).toEqual(['error', 'err…
       |                                                 ^
    213|     for (const t of ['Прогоны тестов', 'Файлы: прочитано', 'Файлы: зап…
    214|       expect(quiet(sec(t)), t).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  07:15:37
   Duration  3.06s (transform 345ms, setup 0ms, collect 598ms, tests 1.17s, environment 842ms, prepare 124ms)
```

### RUN-8844 — MUT-012 restored
- Время: 2026-11-26T06:15:40.726Z · длительность 4.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8844.log` (sha256 21c3c5aadfa56c25)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1202ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:41
   Duration  2.90s (transform 251ms, setup 0ms, collect 478ms, tests 1.20s, environment 824ms, prepare 137ms)
```

### MUT-012 — итог: AuditPanel: сворачиваются и разделы сведений
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `sec.kind === 'check' ? sec.items.filter((item) => QUIET_TONES.includes(item.tone)) : [];` → `sec.items.filter((item) => QUIET_TONES.includes(item.tone));`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8842 (exit 0) · mutant RUN-8843 (exit 1) · restored RUN-8844 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-013 — AuditPanel: блок открыт (начат)
### RUN-8845 — MUT-013 baseline
- Время: 2026-11-26T06:15:44.977Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8845.log` (sha256 772a23fdfbeeab83)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1199ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:45
   Duration  2.86s (transform 250ms, setup 0ms, collect 477ms, tests 1.20s, environment 828ms, prepare 103ms)
```

### RUN-8846 — MUT-013 mutant
- Время: 2026-11-26T06:15:48.956Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8846.log` (sha256 85cb15b40d20bec4)

```text
   × «Аудит» 8.11 — «Без замечаний» > Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)» 43ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ «Аудит» 8.11 — строка «Пусто» > E1 пустые разделы — одной строкой по прежнему порядку; заголовков, «— нет —» и «— не заданы —» у них нет 81ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E2 место строки «Пусто»: после последнего раздела, перед «Финальным ответом агента» 36ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E3 включённые проверки кода, поведения и целостности: пустые — в «Пусто» на своих местах 65ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок 14ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием 125ms
   ✓ «Аудит» 8.11 — строка «Пусто» > E5 без корня проекта строки «Пусто» нет (как и разделов) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — «Без замечаний» > Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)»
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ src/components/audit/AuditPanel811.test.tsx:153:20
    151|     const d = quiet(s)!;
    152|     expect(d).not.toBeNull();
    153|     expect(d.open).toBe(false);
       |                    ^
    154|     expect(d.querySelector(':scope > summary')!.textContent).toBe('Без…
    155|     expect(tones(quietRows(s))).toEqual(['ok', 'ok', 'ok', 'ok', 'ok']…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  07:15:49
   Duration  2.90s (transform 251ms, setup 0ms, collect 478ms, tests 1.19s, environment 858ms, prepare 108ms)
```

### RUN-8847 — MUT-013 restored
- Время: 2026-11-26T06:15:52.962Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8847.log` (sha256 3c0ad0b56c827a11)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1173ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:53
   Duration  2.83s (transform 261ms, setup 0ms, collect 490ms, tests 1.17s, environment 811ms, prepare 108ms)
```

### MUT-013 — итог: AuditPanel: блок открыт
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `<details className="audit-quiet">` → `<details className="audit-quiet" open>`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8845 (exit 0) · mutant RUN-8846 (exit 1) · restored RUN-8847 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-014 — AuditPanel: в подписи всё число строк раздела (начат)
### RUN-8848 — MUT-014 baseline
- Время: 2026-11-26T06:15:57.096Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8848.log` (sha256 5939dd76be82161f)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1228ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:15:57
   Duration  2.91s (transform 259ms, setup 0ms, collect 486ms, tests 1.23s, environment 824ms, prepare 100ms)
```

### RUN-8849 — MUT-014 mutant
- Время: 2026-11-26T06:16:01.124Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8849.log` (sha256 3ac8b542e5bfc738)

```text
   × «Аудит» 8.11 — «Без замечаний» > Q1 «Сверка» 7363ff4a: ошибка видна сразу, 5 подтверждённых — в свёрнутом блоке «Без замечаний (5)» 38ms
   × «Аудит» 8.11 — «Без замечаний» > Q2 «Процесс» 7363ff4a: предупреждение видно, 11 «не применимо» свёрнуты; раздел — заголовок, список, блок 31ms
   × «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг 45ms
AssertionError: expected 'Без замечаний (6)' to be 'Без замечаний (5)' // Object.is equality
AssertionError: expected 'Без замечаний (12)' to be 'Без замечаний (11)' // Object.is equality
AssertionError: expected 'Без замечаний (12)' to be 'Без замечаний (11)' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
--- tail ---
Received: "Без замечаний (12)"
 ❯ src/components/audit/AuditPanel811.test.tsx:162:70
    160|     const s = sec('Процесс');
    161|     expect(tones(shown(s))).toEqual(['warning']);
    162|     expect(quiet(s)!.querySelector(':scope > summary')!.textContent).t…
       |                                                                      ^
    163|     expect(tones(quietRows(s))).toEqual(Array(11).fill('na'));
    164|     expect(Array.from(s.children).map((c) => c.tagName)).toEqual(['H3'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — «Без замечаний» > Q3 «Процесс» 75424907: ok и na вместе в одном блоке «Без замечаний (11)»; строки с шагом в блоке — кнопки, щелчок выбирает шаг
AssertionError: expected 'Без замечаний (12)' to be 'Без замечаний (11)' // Object.is equality
Expected: "Без замечаний (11)"
Received: "Без замечаний (12)"
 ❯ src/components/audit/AuditPanel811.test.tsx:171:70
    169|     const s = sec('Процесс');
    170|     expect(tones(shown(s))).toEqual(['error']);
    171|     expect(quiet(s)!.querySelector(':scope > summary')!.textContent).t…
       |                                                                      ^
    172|     const q = quietRows(s);
    173|     expect(tones(q)).toEqual(['ok', 'ok', 'ok', 'na', 'na', 'na', 'ok'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
   Start at  07:16:01
   Duration  2.86s (transform 245ms, setup 0ms, collect 474ms, tests 1.19s, environment 813ms, prepare 110ms)
```

### RUN-8850 — MUT-014 restored
- Время: 2026-11-26T06:16:05.071Z · длительность 3.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8850.log` (sha256 c081d98d02af9abe)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1235ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:16:05
   Duration  2.90s (transform 262ms, setup 0ms, collect 495ms, tests 1.23s, environment 801ms, prepare 114ms)
```

### MUT-014 — итог: AuditPanel: в подписи всё число строк раздела
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `<summary>{'Без замечаний (${quiet.length})'}</summary>` → `<summary>{'Без замечаний (${sec.items.length})'}</summary>`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8848 (exit 0) · mutant RUN-8849 (exit 1) · restored RUN-8850 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 20 failed)**

### MUT-015 — AuditPanel: строка «Пусто» всегда (начат)
### RUN-8851 — MUT-015 baseline
- Время: 2026-11-26T06:16:09.255Z · длительность 4.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8851.log` (sha256 7b37ab82454493cb)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1332ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:16:10
   Duration  3.19s (transform 282ms, setup 0ms, collect 526ms, tests 1.33s, environment 934ms, prepare 149ms)
```

### RUN-8852 — MUT-015 mutant
- Время: 2026-11-26T06:16:13.574Z · длительность 4.6s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8852.log` (sha256 da65af53c90f261b)

```text
   × «Аудит» 8.11 — строка «Пусто» > E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием 226ms
AssertionError: expected <p class="audit-empty"></p> to be null
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
     → expected <p class="audit-empty"></p> to be null
   ✓ «Аудит» 8.11 — строка «Пусто» > E5 без корня проекта строки «Пусто» нет (как и разделов) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — строка «Пусто» > E6 пустых разделов нет — строки «Пусто» нет: 75424907 с чужим корнем (всё вне проекта) и обязательным действием
AssertionError: expected <p class="audit-empty"></p> to be null
- Expected: 
null
+ Received: 
<p
  class="audit-empty"
>
  Пусто: 
</p>
 ❯ src/components/audit/AuditPanel811.test.tsx:292:25
    290|     type(reqBox(), 'Статус = git status');
    291|     expect(headings()).toHaveLength(11);
    292|     expect(emptyLine()).toBeNull();
       |                         ^
    293|     expect(panel().textContent).not.toContain('Пусто');
    294|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  07:16:14
   Duration  3.36s (transform 264ms, setup 0ms, collect 505ms, tests 1.44s, environment 951ms, prepare 145ms)
```

### RUN-8853 — MUT-015 restored
- Время: 2026-11-26T06:16:18.229Z · длительность 4.8s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8853.log` (sha256 ed4b95230e2e7607)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1286ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:16:19
   Duration  3.80s (transform 356ms, setup 0ms, collect 715ms, tests 1.29s, environment 1.32s, prepare 207ms)
```

### MUT-015 — итог: AuditPanel: строка «Пусто» всегда
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `{emptySections.length > 0 && (` → `{emptySections.length >= 0 && (`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8851 (exit 0) · mutant RUN-8852 (exit 1) · restored RUN-8853 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-016 — AuditPanel: в «Пусто» заголовки со счётом (начат)
### RUN-8854 — MUT-016 baseline
- Время: 2026-11-26T06:16:23.339Z · длительность 4.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8854.log` (sha256 7028b8c4b56da2d3)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1282ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:16:24
   Duration  3.00s (transform 315ms, setup 0ms, collect 568ms, tests 1.28s, environment 766ms, prepare 109ms)
```

### RUN-8855 — MUT-016 mutant
- Время: 2026-11-26T06:16:27.452Z · длительность 4.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8855.log` (sha256 1c76d1c2a699bd33)

```text
   × «Аудит» 8.11 — строка «Пусто» > E1 пустые разделы — одной строкой по прежнему порядку; заголовков, «— нет —» и «— не заданы —» у них нет 55ms
   × «Аудит» 8.11 — строка «Пусто» > E3 включённые проверки кода, поведения и целостности: пустые — в «Пусто» на своих местах 95ms
   × «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок 16ms
AssertionError: expected 'Пусто: Обязательные действия (0), Вне…' to be 'Пусто: Обязательные действия, Вне про…' // Object.is equality
AssertionError: expected 'Пусто: Нарушения (0), Обязательные де…' to be 'Пусто: Нарушения, Обязательные действ…' // Object.is equality
AssertionError: expected 'Пусто: Нарушения (0), Сверка с отчёто…' to be 'Пусто: Нарушения, Сверка с отчётом аг…' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
--- tail ---
Received: "Пусто: Нарушения (0), Обязательные действия (0), Код: заглушки, ослабление проверок, фиктивные тесты (0), Поведение: зацикливание, застревание, пустые ходы (0), Целостность свидетельств: правка журналов, заявления о мутациях (0), Вне проекта (0), Прогоны тестов (0), Коммиты (0)"
 ❯ src/components/audit/AuditPanel811.test.tsx:270:38
    268|     fireEvent.click(screen.getByLabelText(/Поведение: зацикливание и з…
    269|     fireEvent.click(screen.getByLabelText(/Целостность свидетельств/));
    270|     expect(emptyLine()!.textContent).toBe(
       |                                      ^
    271|       'Пусто: Нарушения, Обязательные действия, Код, Поведение, Целост…
    272|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/audit/AuditPanel811.test.tsx > «Аудит» 8.11 — строка «Пусто» > E4 пустая сессия с корнем: все разделы, кроме «Процесса», в строке «Пусто»; «Процесс» — заголовок и свёрнутый блок
AssertionError: expected 'Пусто: Нарушения (0), Сверка с отчёто…' to be 'Пусто: Нарушения, Сверка с отчётом аг…' // Object.is equality
Expected: "Пусто: Нарушения, Сверка с отчётом агента, Обязательные действия, Проблемы выполнения, Вне проекта, Файлы: прочитано, Файлы: записано, Команды, Прогоны тестов, Коммиты"
Received: "Пусто: Нарушения (0), Сверка с отчётом агента (0), Обязательные действия (0), Проблемы выполнения (0), Вне проекта (0), Файлы: прочитано (0), Файлы: записано (0), Команды (0), Прогоны тестов (0), Коммиты (0)"
 ❯ src/components/audit/AuditPanel811.test.tsx:278:38
    276|     mount([]);
    277|     type(screen.getByLabelText('Корень проекта'), ROOT);
    278|     expect(emptyLine()!.textContent).toBe(
       |                                      ^
    279|       'Пусто: Нарушения, Сверка с отчётом агента, Обязательные действи…
    280|         'Файлы: прочитано, Файлы: записано, Команды, Прогоны тестов, К…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 17 passed (20)
   Start at  07:16:28
   Duration  2.94s (transform 231ms, setup 0ms, collect 446ms, tests 1.39s, environment 773ms, prepare 103ms)
```

### RUN-8856 — MUT-016 restored
- Время: 2026-11-26T06:16:31.493Z · длительность 4.5s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8856.log` (sha256 c7bb8d919a0c9333)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1421ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  07:16:32
   Duration  3.30s (transform 281ms, setup 0ms, collect 546ms, tests 1.42s, environment 887ms, prepare 118ms)
```

### MUT-016 — итог: AuditPanel: в «Пусто» заголовки со счётом
- HEAD: `99d0a13`
- blob: `ca632b59bfa64969ac2a048f7767b1a88d2b7c40`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: c581f98d296ffb8a47448ef3daadd0c81022b9bc21517d163b688fe5a42cf40e · sha256 до/после: c581f98d296f / c581f98d296f)
- Мутация: `emptySections.map((sec) => sec.title).join(', ')` → `emptySections.map((sec) => sec.heading).join(', ')`
- Команда: `npm test -- --run src/components/audit/AuditPanel811.test.tsx`
- Прогоны: baseline RUN-8854 (exit 0) · mutant RUN-8855 (exit 1) · restored RUN-8856 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 20 failed)**

### MUT-017 — SubagentsPanel: тона нет (начат)
### RUN-8857 — MUT-017 baseline
- Время: 2026-11-26T06:16:36.288Z · длительность 3.3s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8857.log` (sha256 791eed43428910fc)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 348ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:16:37
   Duration  2.07s (transform 156ms, setup 0ms, collect 347ms, tests 348ms, environment 914ms, prepare 167ms)
```

### RUN-8858 — MUT-017 mutant
- Время: 2026-11-26T06:16:39.692Z · длительность 3.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8858.log` (sha256 a26dbae7aa1bc946)

```text
   × «Сабы» 8.11 — тон строк заявлений > T1 99115745: ✔ — ok, ✘ — error (3 и 3), по порядку карточек и отчётов 86ms
   × «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть 35ms
AssertionError: expected [ Array(6) ] to deeply equal [ Array(6) ]
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
     39|       ['✔ ', 'ok'], ['✔ ', 'ok'], ['✔ ', 'ok'],
     40|       ['✘ ', 'error'], ['✘ ', 'error'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/subagents/subagents811.test.tsx > «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
- Expected
+ Received
  {
-   "? ": "warning",
-   "✔ ": "ok",
+   "? ": null,
+   "✔ ": null,
  }
 ❯ src/components/subagents/subagents811.test.tsx:50:39
     48|     expect(rows).toHaveLength(18);
     49|     const tones = new Map(marks(rows).map(([m, t]) => [m, t]));
     50|     expect(Object.fromEntries(tones)).toEqual({ '✔ ': 'ok', '? ': 'war…
       |                                       ^
     51|     expect(rows.filter((el) => el.getAttribute('data-tone') === 'warni…
     52|     expect(rows.every((el) => el.hasAttribute('data-tone'))).toBe(true…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  07:16:40
   Duration  2.06s (transform 158ms, setup 0ms, collect 399ms, tests 321ms, environment 863ms, prepare 137ms)
```

### RUN-8859 — MUT-017 restored
- Время: 2026-11-26T06:16:42.986Z · длительность 3.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8859.log` (sha256 145fbc75c95ec717)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 273ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:16:43
   Duration  1.87s (transform 115ms, setup 0ms, collect 297ms, tests 273ms, environment 888ms, prepare 110ms)
```

### MUT-017 — итог: SubagentsPanel: тона нет
- HEAD: `99d0a13`
- blob: `9b3cd8adc43637f2def46a1534532928a48bd59d`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 8d92c47edbd36f0ed882dc480442855078bb01f018c661646d7e8129650c00f5 · sha256 до/после: 8d92c47edbd3 / 8d92c47edbd3)
- Мутация: `data-tone={CLAIM_TONES[claim.slice(0, 2)]}` → `data-tone={undefined}`
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Прогоны: baseline RUN-8857 (exit 0) · mutant RUN-8858 (exit 1) · restored RUN-8859 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 5 failed)**

### MUT-018 — SubagentsPanel: ✘ — warning (начат)
### RUN-8860 — MUT-018 baseline
- Время: 2026-11-26T06:16:46.209Z · длительность 3.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8860.log` (sha256 dacec5bb42e9052e)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 266ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:16:47
   Duration  2.05s (transform 127ms, setup 0ms, collect 330ms, tests 266ms, environment 958ms, prepare 119ms)
```

### RUN-8861 — MUT-018 mutant
- Время: 2026-11-26T06:16:49.462Z · длительность 3.2s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8861.log` (sha256 a50d02d7615af556)

```text
   × «Сабы» 8.11 — тон строк заявлений > T1 99115745: ✔ — ok, ✘ — error (3 и 3), по порядку карточек и отчётов 83ms
AssertionError: expected [ Array(6) ] to deeply equal [ Array(6) ]
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
+     "warning",
    ],
    [
      "✘ ",
-     "error",
+     "warning",
    ],
    [
      "✘ ",
-     "error",
+     "warning",
    ],
  ]
 ❯ src/components/subagents/subagents811.test.tsx:38:25
     36|     mount('99115745');
     37|     const rows = claimRows().filter((el) => el.tagName === 'SPAN');
     38|     expect(marks(rows)).toEqual([
       |                         ^
     39|       ['✔ ', 'ok'], ['✔ ', 'ok'], ['✔ ', 'ok'],
     40|       ['✘ ', 'error'], ['✘ ', 'error'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  07:16:50
   Duration  2.03s (transform 117ms, setup 0ms, collect 291ms, tests 318ms, environment 898ms, prepare 180ms)
```

### RUN-8862 — MUT-018 restored
- Время: 2026-11-26T06:16:52.804Z · длительность 3.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8862.log` (sha256 e8bb63e4d6d96828)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 262ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:16:53
   Duration  1.88s (transform 104ms, setup 0ms, collect 274ms, tests 262ms, environment 872ms, prepare 132ms)
```

### MUT-018 — итог: SubagentsPanel: ✘ — warning
- HEAD: `99d0a13`
- blob: `9b3cd8adc43637f2def46a1534532928a48bd59d`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 8d92c47edbd36f0ed882dc480442855078bb01f018c661646d7e8129650c00f5 · sha256 до/после: 8d92c47edbd3 / 8d92c47edbd3)
- Мутация: `'✘ ': 'error',` → `'✘ ': 'warning',`
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Прогоны: baseline RUN-8860 (exit 0) · mutant RUN-8861 (exit 1) · restored RUN-8862 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-019 — SubagentsPanel: ? — error (начат)
### RUN-8863 — MUT-019 baseline
- Время: 2026-11-26T06:16:56.030Z · длительность 3.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8863.log` (sha256 321f23a110a20e9b)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 273ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:16:57
   Duration  1.83s (transform 106ms, setup 0ms, collect 276ms, tests 273ms, environment 860ms, prepare 122ms)
```

### RUN-8864 — MUT-019 mutant
- Время: 2026-11-26T06:16:59.191Z · длительность 3.6s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8864.log` (sha256 61fae4b0e8e2e85d)

```text
   × «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть 67ms
AssertionError: expected { '✔ ': 'ok', '? ': 'error' } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
   ✓ «Сабы» 8.11 — тон строк заявлений > T3 заголовок отчёта («Отчёт N: получен на шаге …») — без тона 25ms
   ✓ «Сабы» 8.11 — тон строк заявлений > T4 значок отметки прежний: у ✘ — error, у ✔ — pass, у ? — question; символ отметки скрыт в .audit-mark 64ms
   ✓ «Сабы» 8.11 — тон строк заявлений > T5 строки «Что нашёл AOI», «Саб» и списки файлов тона не получают 139ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/subagents/subagents811.test.tsx > «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть
AssertionError: expected { '✔ ': 'ok', '? ': 'error' } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
- Expected
+ Received
  {
-   "? ": "warning",
+   "? ": "error",
    "✔ ": "ok",
  }
 ❯ src/components/subagents/subagents811.test.tsx:50:39
     48|     expect(rows).toHaveLength(18);
     49|     const tones = new Map(marks(rows).map(([m, t]) => [m, t]));
     50|     expect(Object.fromEntries(tones)).toEqual({ '✔ ': 'ok', '? ': 'war…
       |                                       ^
     51|     expect(rows.filter((el) => el.getAttribute('data-tone') === 'warni…
     52|     expect(rows.every((el) => el.hasAttribute('data-tone'))).toBe(true…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  07:17:00
   Duration  2.46s (transform 183ms, setup 0ms, collect 427ms, tests 391ms, environment 1.09s, prepare 129ms)
```

### RUN-8865 — MUT-019 restored
- Время: 2026-11-26T06:17:02.926Z · длительность 3.3s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8865.log` (sha256 c7b19a994fb4b5d1)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 296ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:17:03
   Duration  2.11s (transform 131ms, setup 0ms, collect 316ms, tests 296ms, environment 871ms, prepare 118ms)
```

### MUT-019 — итог: SubagentsPanel: ? — error
- HEAD: `99d0a13`
- blob: `9b3cd8adc43637f2def46a1534532928a48bd59d`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 8d92c47edbd36f0ed882dc480442855078bb01f018c661646d7e8129650c00f5 · sha256 до/после: 8d92c47edbd3 / 8d92c47edbd3)
- Мутация: `'? ': 'warning',` → `'? ': 'error',`
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Прогоны: baseline RUN-8863 (exit 0) · mutant RUN-8864 (exit 1) · restored RUN-8865 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-020 — SubagentsPanel: ключ по одному знаку (начат)
### RUN-8866 — MUT-020 baseline
- Время: 2026-11-26T06:17:06.467Z · длительность 3.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8866.log` (sha256 1ef070399e83d7ba)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 259ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:17:07
   Duration  1.91s (transform 115ms, setup 0ms, collect 287ms, tests 259ms, environment 936ms, prepare 115ms)
```

### RUN-8867 — MUT-020 mutant
- Время: 2026-11-26T06:17:09.631Z · длительность 2.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8867.log` (sha256 f439014a5dc39054)

```text
   × «Сабы» 8.11 — тон строк заявлений > T1 99115745: ✔ — ok, ✘ — error (3 и 3), по порядку карточек и отчётов 65ms
   × «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть 36ms
AssertionError: expected [ Array(6) ] to deeply equal [ Array(6) ]
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
     39|       ['✔ ', 'ok'], ['✔ ', 'ok'], ['✔ ', 'ok'],
     40|       ['✘ ', 'error'], ['✘ ', 'error'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/subagents/subagents811.test.tsx > «Сабы» 8.11 — тон строк заявлений > T2 fbb4319e: ? — warning, ✔ — ok; у каждого заявления тон есть
AssertionError: expected { '✔ ': null, '? ': null } to deeply equal { '✔ ': 'ok', '? ': 'warning' }
- Expected
+ Received
  {
-   "? ": "warning",
-   "✔ ": "ok",
+   "? ": null,
+   "✔ ": null,
  }
 ❯ src/components/subagents/subagents811.test.tsx:50:39
     48|     expect(rows).toHaveLength(18);
     49|     const tones = new Map(marks(rows).map(([m, t]) => [m, t]));
     50|     expect(Object.fromEntries(tones)).toEqual({ '✔ ': 'ok', '? ': 'war…
       |                                       ^
     51|     expect(rows.filter((el) => el.getAttribute('data-tone') === 'warni…
     52|     expect(rows.every((el) => el.hasAttribute('data-tone'))).toBe(true…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  07:17:10
   Duration  1.81s (transform 107ms, setup 0ms, collect 274ms, tests 277ms, environment 843ms, prepare 120ms)
```

### RUN-8868 — MUT-020 restored
- Время: 2026-11-26T06:17:12.641Z · длительность 2.9s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8868.log` (sha256 4da78e673e9114e1)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/subagents/subagents811.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/subagents/subagents811.test.tsx (5 tests) 277ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  07:17:13
   Duration  1.83s (transform 111ms, setup 0ms, collect 290ms, tests 277ms, environment 858ms, prepare 134ms)
```

### MUT-020 — итог: SubagentsPanel: ключ по одному знаку
- HEAD: `99d0a13`
- blob: `9b3cd8adc43637f2def46a1534532928a48bd59d`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 8d92c47edbd36f0ed882dc480442855078bb01f018c661646d7e8129650c00f5 · sha256 до/после: 8d92c47edbd3 / 8d92c47edbd3)
- Мутация: `CLAIM_TONES[claim.slice(0, 2)]` → `CLAIM_TONES[claim.slice(0, 1)]`
- Команда: `npm test -- --run src/components/subagents/subagents811.test.tsx`
- Прогоны: baseline RUN-8866 (exit 0) · mutant RUN-8867 (exit 1) · restored RUN-8868 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 5 failed)**

### RUN-8869 — capture UNIT_RESULTS.md
- Время: 2026-11-26T06:17:30.572Z · длительность 181.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8869.log` (sha256 4aef4cef0071f13a)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  369ms
 Test Files  274 passed (274)
      Tests  4506 passed (4506)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  17039ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2177ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7092ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5392ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8043ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4485ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  5446ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1884ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1766ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5641ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4713ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4791ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  717ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  830ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  805ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  820ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  845ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  892ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  673ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  711ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  382ms
 Test Files  274 passed (274)
      Tests  4506 passed (4506)
   Start at  07:17:31
   Duration  179.85s (transform 23.38s, setup 0ms, collect 69.28s, tests 573.70s, environment 131.54s, prepare 56.52s)
```

### RUN-8870 — capture RUST_RESULTS.md
- Время: 2026-11-26T06:20:31.636Z · длительность 6.1s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8870.log` (sha256 4ab07be238fc82a3)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.97s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.36s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8871 — step 8.11 demo measure
- Время: 2026-11-26T06:20:38.033Z · длительность 14.0s
- HEAD: `99d0a13` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:/Users/Admin/.gemini/antigravity/brain/efde12b3-9123-489f-a3d1-e6ad38d2e3ac/scratch/measure_811.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8871.log` (sha256 b1f540a9cdeafcbb)

```text
        "totalClaimRows": 6,
        "byTone": {
          "ok": 3,
          "error": 3
        },
        "borderColorsByTone": {
          "ok": "rgb(23, 112, 63)",
          "error": "rgb(183, 42, 54)"
        },
        "panelScrollHeight": 4272,
        "panelClientHeight": 222,
        "panelScrollWidth": 268,
        "panelClientWidth": 268,
        "windowMetrics": {
          "scrollWidth": 320,
          "clientWidth": 320,
          "scrollHeight": 700,
          "clientHeight": 700
        }
      }
    },
    "pageErrors": [],
    "consoleErrors": []
  }
}
```

### RUN-8872 — step 8.11 verify_task
- Время: 2026-11-26T06:22:12.701Z · длительность 0.6s
- HEAD: `e69a479` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 4ebb828`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8872.log` (sha256 ca740b3195e17f5d)

```text
Задача 4ebb828..e69a479 · последний коммит с кодом 99d0a13
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8800 на b28f785: exit 1, 4477 passed, 29 failed
✔ Зелёный гейт [UNIT]: RUN-8808 на 99d0a13: 4506 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8802 на 99d0a13: exit 0
✔ Обязательная команда «npm run build»: RUN-8803 на 99d0a13: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-8869 на 99d0a13: 4506 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 99d0a13: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-016 (12/4 разных KILLED на текущей версии, на 99d0a13: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/components/subagents/SubagentsPanel.tsx]: MUT-017, MUT-018, MUT-019, MUT-020 (4/4 разных KILLED на текущей версии, на 99d0a13: MUT-017, MUT-018, MUT-019, MUT-020)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 72
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

