# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-26T15:33:57.442Z, HEAD `89db588`

### RUN-9095 — step-8.14 step0 red npm test
- Время: 2026-11-26T15:34:17.343Z · длительность 130.1s
- HEAD: `250e6fc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9095.log` (sha256 19a64088750bc33d)

```text
   × App.css 8.14: шапка окна в узком окне > H1 .app-header — контейнер по ширине (container-type последним), прочие свойства прежние 13ms
   × App.css 8.14: шапка окна в узком окне > H2 два блока @container шапки сразу после .header-controls label, до .layout: сначала (max-width: 349px), потом (max-width: 286px) 4ms
   × App.css 8.14: шапка окна в узком окне > H3 @container (max-width: 349px): у подписи «Тема» нет промежутка, подпись скрыта визуально, кнопки окна 36px 2ms
   × App.css 8.14: шапка окна в узком окне > H4 @container (max-width: 286px): «инспектор + тема» отдельной строкой справа после кнопок окна, кнопки окна прижаты вправо 1ms
   × App.css 8.14: шапка окна в узком окне > H5 правило .header-controls__label одно и только в блоке 349px (скрыта визуально — без display и visibility) 1ms
   × App.css 8.14: шапка окна в узком окне > H6 прежние правила шапки верхнего уровня не меняются 3ms
   × App.css 8.5 — 4.1: .inspector-tabs и блоки @container (п.2.1, п.2.2) > @container-блоков инспектора ровно два: (max-width: 359px) и (max-width: 214px), оба после .inspector-tab:hover и до .inspector-pre 14ms
   × App.css 8.7 — правки по дизайн-разбору > F7 @-блоки (с шага 8.9; 8.13: +2 @container вкладок вида; 8.14: +2 @container шапки первыми): шесть @container и (max-width: 759px) последним, в конце файла 10ms
   × App.css 8.8 — этап А > A7 шапка: правил подзаголовка нет; у значков шапки нет отступа справа — по .app-header (с шага 8.9 при любой ширине) 11ms
   × App.css 8.9 — своя строка заголовка > C1 .app-header: прежние свойства и user-select: none (перетаскивание не выделяет текст); шаг 8.14: container-type последним 13ms
   × App.css 8.9 — своя строка заголовка > C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни блока @media (max-width: 879px); правил с window- на верхнем уровне ровно четыре (шаг 8.14: ещё два в @container шапки) 2ms
   × App.css 8.6 — отступ вкладок при ширине строки ≤214px > D3 блок (max-width: 359px) и прочие @-блоки не меняются 9ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  323ms
   × 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 99ms
   × 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 184ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 19ms
   × 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 38ms
AssertionError: expected [ '#3', 'SELECT' ] to deeply equal [ 'SPAN', 'SELECT' ]
AssertionError: expected '' to be 'header-controls__label' // Object.is equality
AssertionError: expected [ [ 'display', 'flex' ], …(5) ] to deeply equal [ [ 'display', 'flex' ], …(6) ]
AssertionError: expected [] to deeply equal [ …(2) ]
AssertionError: expected [] to deeply equal [ …(3) ]
AssertionError: expected [] to deeply equal [ [ '.header-controls', …(1) ], …(1) ]
AssertionError: expected [] to deeply equal [ Array(1) ]
AssertionError: expected [ 'верх .app-header', …(7) ] to deeply equal [ 'верх .app-header', …(12) ]
AssertionError: expected [ { …(5) }, { …(5) }, { …(5) }, …(1) ] to have a length of 6 but got 4
AssertionError: expected [ …(5) ] to deeply equal [ …(7) ]
AssertionError: expected [ …(5) ] to deeply equal [ …(7) ]
AssertionError: expected [ [ 'display', 'flex' ], …(5) ] to deeply equal [ [ 'display', 'flex' ], …(6) ]
AssertionError: expected [ [ 'display', 'flex' ], …(5) ] to deeply equal [ [ 'display', 'flex' ], …(6) ]
AssertionError: expected [] to deeply equal [ …(2) ]
 Test Files  7 failed | 275 passed (282)
      Tests  16 failed | 4593 passed (4609)
--- tail ---
       |                                      ^
     55|       ['display', 'flex'],
     56|       ['flex-wrap', 'wrap'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/16]⎯
 FAIL  tests/app_css89.test.ts > App.css 8.9 — своя строка заголовка > C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни блока @media (max-width: 879px); правил с window- на верхнем уровне ровно четыре (шаг 8.14: ещё два в @container шапки)
AssertionError: expected [] to deeply equal [ …(2) ]
- Expected
+ Received
- [
-   "@container (max-width: 349px) .window-btn",
-   "@container (max-width: 286px) .window-controls",
- ]
+ []
 ❯ tests/app_css89.test.ts:113:77
    111|     const win = rules.filter((r) => r.sel.includes('window-'));
    112|     expect(win.filter((r) => r.at === null).map((r) => r.sel)).toEqual…
    113|     expect(win.filter((r) => r.at !== null).map((r) => `${r.at} ${r.se…
       |                                                                             ^
    114|       `@container (max-width: 349px) ${BTN}`,
    115|       `@container (max-width: 286px) ${WIN}`,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/16]⎯
 Test Files  7 failed | 275 passed (282)
      Tests  16 failed | 4593 passed (4609)
   Start at  16:34:18
   Duration  129.10s (transform 11.79s, setup 0ms, collect 48.34s, tests 417.71s, environment 102.92s, prepare 40.30s)
```

### RUN-9096 — step-8.14 step0 cargo test
- Время: 2026-11-26T15:36:27.722Z · длительность 9.4s
- HEAD: `250e6fc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9096.log` (sha256 7404fe603a206d55)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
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
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9097 — step-8.14 typecheck
- Время: 2026-11-26T15:37:49.030Z · длительность 7.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9097.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9098 — step-8.14 build
- Время: 2026-11-26T15:37:56.612Z · длительность 9.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9098.log` (sha256 b4478e9d0ef3771d)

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
dist/assets/index-N61XgpSD.css     50.24 kB │ gzip:   9.93 kB
dist/assets/index-BG8-FGfY.js     505.48 kB │ gzip: 157.65 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.90s
```

### RUN-9099 — step-8.14 cargo fmt
- Время: 2026-11-26T15:38:06.201Z · длительность 0.5s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9099.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9100 — step-8.14 cargo clippy
- Время: 2026-11-26T15:38:06.828Z · длительность 0.6s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9100.log` (sha256 45d8f7d972875790)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.49s
```

### RUN-9101 — step-8.14 cargo test
- Время: 2026-11-26T15:38:07.660Z · длительность 5.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9101.log` (sha256 9c36d55e2a6a58d0)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9102 — step-8.14 npm test
- Время: 2026-11-26T15:38:13.120Z · длительность 145.5s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9102.log` (sha256 53ba0cbcf08a856e)

```text
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4837ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  885ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5660ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5503ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7977ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3722ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3579ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1252ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1017ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3958ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3983ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4186ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  669ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  738ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  787ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  769ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  805ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  753ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  590ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  665ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  354ms
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
   Start at  16:38:13
   Duration  144.49s (transform 13.57s, setup 0ms, collect 51.95s, tests 388.23s, environment 108.81s, prepare 42.66s)
```

### MUT-001 — step-8.14 App.css: без container-type у шапки (начат)
### RUN-9103 — MUT-001 baseline
- Время: 2026-11-26T15:41:28.978Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9103.log` (sha256 3fb1b9325330910e)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:29
   Duration  369ms (transform 37ms, setup 0ms, collect 40ms, tests 6ms, environment 0ms, prepare 98ms)
```

### RUN-9104 — MUT-001 mutant
- Время: 2026-11-26T15:41:30.421Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9104.log` (sha256 7c8363878def3d8f)

```text
   × App.css 8.14: шапка окна в узком окне > H1 .app-header — контейнер по ширине (container-type последним), прочие свойства прежние 10ms
AssertionError: expected [ [ 'display', 'flex' ], …(5) ] to deeply equal [ [ 'display', 'flex' ], …(6) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
- Expected
+ Received
@@ -21,10 +21,6 @@
    ],
    [
      "user-select",
      "none",
    ],
-   [
-     "container-type",
-     "inline-size",
-   ],
  ]
 ❯ tests/app_css814.test.ts:62:38
     60| describe('App.css 8.14: шапка окна в узком окне', () => {
     61|   it('H1 .app-header — контейнер по ширине (container-type последним),…
     62|     expect(one('.app-header').decls).toEqual([
       |                                      ^
     63|       ['display', 'flex'],
     64|       ['flex-wrap', 'wrap'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  16:41:31
   Duration  383ms (transform 34ms, setup 0ms, collect 37ms, tests 14ms, environment 0ms, prepare 93ms)
```

### RUN-9105 — MUT-001 restored
- Время: 2026-11-26T15:41:31.872Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9105.log` (sha256 aa7ae64195bed904)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:32
   Duration  397ms (transform 35ms, setup 0ms, collect 38ms, tests 6ms, environment 0ms, prepare 96ms)
```

### MUT-001 — итог: step-8.14 App.css: без container-type у шапки
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `  user-select: none;
  container-type: inline-size;` → `  user-select: none;`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9103 (exit 0) · mutant RUN-9104 (exit 1) · restored RUN-9105 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-002 — step-8.14 App.css: порог 349px заменён на 373px (начат)
### RUN-9106 — MUT-002 baseline
- Время: 2026-11-26T15:41:33.544Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9106.log` (sha256 61ebf7e98a7b28da)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:34
   Duration  355ms (transform 35ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 93ms)
```

### RUN-9107 — MUT-002 mutant
- Время: 2026-11-26T15:41:34.979Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9107.log` (sha256 e771b464fcd40252)

```text
   × App.css 8.14: шапка окна в узком окне > H2 два блока @container шапки сразу после .header-controls label, до .layout: сначала (max-width: 349px), потом (max-width: 286px) 8ms
   × App.css 8.14: шапка окна в узком окне > H3 @container (max-width: 349px): у подписи «Тема» нет промежутка, подпись скрыта визуально, кнопки окна 36px 2ms
   × App.css 8.14: шапка окна в узком окне > H5 правило .header-controls__label одно и только в блоке 349px (скрыта визуально — без display и visibility) 1ms
   × App.css 8.14: шапка окна в узком окне > H6 прежние правила шапки верхнего уровня не меняются 2ms
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: expected [] to deeply equal [ …(3) ]
AssertionError: expected [ Array(1) ] to deeply equal [ Array(1) ]
AssertionError: expected [ 'верх .app-header', …(12) ] to deeply equal [ 'верх .app-header', …(12) ]
 Test Files  1 failed (1)
      Tests  4 failed | 2 passed (6)
--- tail ---
    "верх .window-btn",
    "верх button.window-btn:where(:hover:not(:disabled))",
    "верх button.window-btn--close:where(:hover:not(:disabled))",
    "верх .header-controls label",
-   "@container (max-width: 349px) .header-controls label",
-   "@container (max-width: 349px) .header-controls__label",
-   "@container (max-width: 349px) .window-btn",
+   "@container (max-width: 373px) .header-controls label",
+   "@container (max-width: 373px) .header-controls__label",
+   "@container (max-width: 373px) .window-btn",
    "@container (max-width: 286px) .header-controls",
    "@container (max-width: 286px) .window-controls",
  ]
 ❯ tests/app_css814.test.ts:141:124
    139|       ['color', 'var(--aoi-text-muted)'],
    140|     ]);
    141|     expect(rules.filter((r) => /header-controls|window-|app-header/.te…
       |                                                                                                                            ^
    142|       'верх .app-header',
    143|       'верх .header-controls',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 2 passed (6)
   Start at  16:41:35
   Duration  389ms (transform 39ms, setup 0ms, collect 39ms, tests 16ms, environment 0ms, prepare 99ms)
```

### RUN-9108 — MUT-002 restored
- Время: 2026-11-26T15:41:36.481Z · длительность 1.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9108.log` (sha256 32f3c1c2c30e7d05)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:37
   Duration  352ms (transform 35ms, setup 0ms, collect 38ms, tests 6ms, environment 0ms, prepare 106ms)
```

### MUT-002 — итог: step-8.14 App.css: порог 349px заменён на 373px
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `@container (max-width: 349px)` → `@container (max-width: 373px)`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9106 (exit 0) · mutant RUN-9107 (exit 1) · restored RUN-9108 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 6 failed)**

### MUT-003 — step-8.14 App.css: подпись скрыта через display: none (начат)
### RUN-9109 — MUT-003 baseline
- Время: 2026-11-26T15:41:38.074Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9109.log` (sha256 840be6f01b85d435)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:38
   Duration  360ms (transform 34ms, setup 0ms, collect 37ms, tests 6ms, environment 0ms, prepare 101ms)
```

### RUN-9110 — MUT-003 mutant
- Время: 2026-11-26T15:41:39.565Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9110.log` (sha256 a757db431d6620ea)

```text
   × App.css 8.14: шапка окна в узком окне > H3 @container (max-width: 349px): у подписи «Тема» нет промежутка, подпись скрыта визуально, кнопки окна 36px 8ms
   × App.css 8.14: шапка окна в узком окне > H5 правило .header-controls__label одно и только в блоке 349px (скрыта визуально — без display и visibility) 1ms
AssertionError: expected [ …(3) ] to deeply equal [ …(3) ]
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 4 passed (6)
--- tail ---
     89| 
     90|   it('H3 @container (max-width: 349px): у подписи «Тема» нет промежутк…
     91|     expect(rules.filter((r) => r.at === C349).map((r) => [r.sel, r.dec…
       |                                                                             ^
     92|       ['.header-controls label', [['gap', '0']]],
     93|       ['.header-controls__label', HIDE],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/app_css814.test.ts > App.css 8.14: шапка окна в узком окне > H5 правило .header-controls__label одно и только в блоке 349px (скрыта визуально — без display и visibility)
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ tests/app_css814.test.ts:108:79
    106|     const lbl = rules.filter((r) => r.sel.includes('header-controls__l…
    107|     expect(lbl.map((r) => `${r.at} ${r.sel}`)).toEqual([`${C349} .head…
    108|     expect(lbl[0].decls.some(([k]) => k === 'display' || k === 'visibi…
       |                                                                               ^
    109|     expect(clean).not.toMatch(/header-controls__label[^{]*:(hover|focu…
    110|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 4 passed (6)
   Start at  16:41:40
   Duration  384ms (transform 37ms, setup 0ms, collect 38ms, tests 15ms, environment 0ms, prepare 106ms)
```

### RUN-9111 — MUT-003 restored
- Время: 2026-11-26T15:41:41.047Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9111.log` (sha256 2bb9bf5d6a273132)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 7ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:41
   Duration  390ms (transform 38ms, setup 0ms, collect 39ms, tests 7ms, environment 0ms, prepare 100ms)
```

### MUT-003 — итог: step-8.14 App.css: подпись скрыта через display: none
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `  .header-controls__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }` → `  .header-controls__label {
    display: none;
  }`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9109 (exit 0) · mutant RUN-9110 (exit 1) · restored RUN-9111 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 6 failed)**

### MUT-004 — step-8.14 App.css: кнопки окна 40px (начат)
### RUN-9112 — MUT-004 baseline
- Время: 2026-11-26T15:41:42.725Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9112.log` (sha256 04b1eed6df1100d5)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:43
   Duration  366ms (transform 34ms, setup 0ms, collect 38ms, tests 6ms, environment 0ms, prepare 105ms)
```

### RUN-9113 — MUT-004 mutant
- Время: 2026-11-26T15:41:44.201Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9113.log` (sha256 6c539d63da9819e3)

```text
   × App.css 8.14: шапка окна в узком окне > H3 @container (max-width: 349px): у подписи «Тема» нет промежутка, подпись скрыта визуально, кнопки окна 36px 8ms
AssertionError: expected [ …(3) ] to deeply equal [ …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
+ Received
@@ -40,10 +40,10 @@
    [
      ".window-btn",
      [
        [
          "width",
-         "36px",
+         "40px",
        ],
      ],
    ],
  ]
 ❯ tests/app_css814.test.ts:91:77
     89| 
     90|   it('H3 @container (max-width: 349px): у подписи «Тема» нет промежутк…
     91|     expect(rules.filter((r) => r.at === C349).map((r) => [r.sel, r.dec…
       |                                                                             ^
     92|       ['.header-controls label', [['gap', '0']]],
     93|       ['.header-controls__label', HIDE],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  16:41:45
   Duration  389ms (transform 35ms, setup 0ms, collect 38ms, tests 15ms, environment 0ms, prepare 94ms)
```

### RUN-9114 — MUT-004 restored
- Время: 2026-11-26T15:41:45.680Z · длительность 1.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9114.log` (sha256 e6b0c3f48e9e2df1)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:46
   Duration  357ms (transform 34ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 107ms)
```

### MUT-004 — итог: step-8.14 App.css: кнопки окна 40px
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `width: 36px;` → `width: 40px;`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9112 (exit 0) · mutant RUN-9113 (exit 1) · restored RUN-9114 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-005 — step-8.14 App.css: без order: 1 (начат)
### RUN-9115 — MUT-005 baseline
- Время: 2026-11-26T15:41:47.276Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9115.log` (sha256 26eaf050dfa3d003)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:48
   Duration  372ms (transform 33ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 104ms)
```

### RUN-9116 — MUT-005 mutant
- Время: 2026-11-26T15:41:48.737Z · длительность 1.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9116.log` (sha256 2af91db6fc1493c6)

```text
   × App.css 8.14: шапка окна в узком окне > H4 @container (max-width: 286px): «инспектор + тема» отдельной строкой справа после кнопок окна, кнопки окна прижаты вправо 7ms
AssertionError: expected [ …(2) ] to deeply equal [ [ '.header-controls', …(1) ], …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
    [
      ".header-controls",
      [
        [
-         "order",
-         "1",
-       ],
-       [
          "flex-basis",
          "100%",
        ],
        [
          "justify-content",
 ❯ tests/app_css814.test.ts:99:77
     97| 
     98|   it('H4 @container (max-width: 286px): «инспектор + тема» отдельной с…
     99|     expect(rules.filter((r) => r.at === C286).map((r) => [r.sel, r.dec…
       |                                                                             ^
    100|       ['.header-controls', [['order', '1'], ['flex-basis', '100%'], ['…
    101|       ['.window-controls', [['margin-left', 'auto']]],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  16:41:49
   Duration  366ms (transform 34ms, setup 0ms, collect 37ms, tests 13ms, environment 0ms, prepare 91ms)
```

### RUN-9117 — MUT-005 restored
- Время: 2026-11-26T15:41:50.106Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9117.log` (sha256 d0a1c177daa8861c)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:50
   Duration  369ms (transform 35ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 91ms)
```

### MUT-005 — итог: step-8.14 App.css: без order: 1
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `    order: 1;
    flex-basis: 100%;` → `    flex-basis: 100%;`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9115 (exit 0) · mutant RUN-9116 (exit 1) · restored RUN-9117 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-006 — step-8.14 App.css: без margin-left: auto у кнопок окна (начат)
### RUN-9118 — MUT-006 baseline
- Время: 2026-11-26T15:41:51.762Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9118.log` (sha256 8fd17d3f1b0c42ee)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:52
   Duration  361ms (transform 35ms, setup 0ms, collect 37ms, tests 6ms, environment 0ms, prepare 97ms)
```

### RUN-9119 — MUT-006 mutant
- Время: 2026-11-26T15:41:53.226Z · длительность 1.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9119.log` (sha256 5c733fa35847d9c6)

```text
   × App.css 8.14: шапка окна в узком окне > H4 @container (max-width: 286px): «инспектор + тема» отдельной строкой справа после кнопок окна, кнопки окна прижаты вправо 7ms
AssertionError: expected [ [ '.header-controls', …(1) ], …(1) ] to deeply equal [ [ '.header-controls', …(1) ], …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
      ],
    ],
    [
      ".window-controls",
-     [
-       [
-         "margin-left",
-         "auto",
-       ],
-     ],
+     [],
    ],
  ]
 ❯ tests/app_css814.test.ts:99:77
     97| 
     98|   it('H4 @container (max-width: 286px): «инспектор + тема» отдельной с…
     99|     expect(rules.filter((r) => r.at === C286).map((r) => [r.sel, r.dec…
       |                                                                             ^
    100|       ['.header-controls', [['order', '1'], ['flex-basis', '100%'], ['…
    101|       ['.window-controls', [['margin-left', 'auto']]],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  16:41:54
   Duration  380ms (transform 34ms, setup 0ms, collect 36ms, tests 13ms, environment 0ms, prepare 92ms)
```

### RUN-9120 — MUT-006 restored
- Время: 2026-11-26T15:41:54.655Z · длительность 1.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9120.log` (sha256 c409e5f1412f04e7)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css814.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css814.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  16:41:55
   Duration  361ms (transform 33ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 107ms)
```

### MUT-006 — итог: step-8.14 App.css: без margin-left: auto у кнопок окна
- HEAD: `79a7091`
- blob: `83ac2fd1e1fa330563e04800557778dbe8b3b244`
- Файл: `src/App.css` (sha256: d0a6a134fb90149007eab996ccb1f84c1d33e2c8bb648f471546e8856b5c5212 · sha256 до/после: d0a6a134fb90 / d0a6a134fb90)
- Мутация: `  .window-controls {
    margin-left: auto;
  }` → `  .window-controls {
  }`
- Команда: `npm test -- --run tests/app_css814.test.ts`
- Прогоны: baseline RUN-9118 (exit 0) · mutant RUN-9119 (exit 1) · restored RUN-9120 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-007 — step-8.14 App.tsx: подпись без span (начат)
### RUN-9121 — MUT-007 baseline
- Время: 2026-11-26T15:41:56.245Z · длительность 3.1s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9121.log` (sha256 99ba9bb4857f6a15)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 181ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:41:57
   Duration  2.03s (transform 433ms, setup 0ms, collect 764ms, tests 181ms, environment 755ms, prepare 107ms)
```

### RUN-9122 — MUT-007 mutant
- Время: 2026-11-26T15:41:59.386Z · длительность 3.0s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9122.log` (sha256 e91d5e2e06c553f9)

```text
   × 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 59ms
   × 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 95ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 7ms
   × 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 19ms
AssertionError: expected [ '#3', 'SELECT' ] to deeply equal [ 'SPAN', 'SELECT' ]
AssertionError: expected '' to be 'header-controls__label' // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
--- tail ---
     53|     it(`L1 ${where}: в label ровно два узла — span.header-controls__la…
     54|       const label = await renderApp(tauri);
     55|       expect([...label.childNodes].map((n) => (n.nodeType === Node.ELE…
       |                                                                                                                                ^
     56|         'SPAN',
     57|         'SELECT',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
AssertionError: expected '' to be 'header-controls__label' // Object.is equality
- Expected
+ Received
- header-controls__label
 ❯ src/App.header814.test.tsx:80:43
     78|       fireEvent.change(select, { target: { value: 'dark' } });
     79|       expect((screen.getByRole('combobox', { name: 'Тема' }) as HTMLSe…
     80|       expect(label.children[0].className).toBe('header-controls__label…
       |                                           ^
     81|     });
     82|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
   Start at  16:42:00
   Duration  2.03s (transform 423ms, setup 0ms, collect 767ms, tests 192ms, environment 742ms, prepare 88ms)
```

### RUN-9123 — MUT-007 restored
- Время: 2026-11-26T15:42:02.502Z · длительность 3.0s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9123.log` (sha256 3f0577548324838d)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 174ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:03
   Duration  2.02s (transform 418ms, setup 0ms, collect 762ms, tests 174ms, environment 753ms, prepare 98ms)
```

### MUT-007 — итог: step-8.14 App.tsx: подпись без span
- HEAD: `79a7091`
- blob: `2872bc4cfce69584adeea79848d90e77a6727c9d`
- Файл: `src/App.tsx` (sha256: 65c90181baaea6d677e6d315b4b1d9227c06faefb1a1456907ac51c827041428 · sha256 до/после: 65c90181baae / 65c90181baae)
- Мутация: `<span className="header-controls__label">Тема</span>` → `Тема`
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Прогоны: baseline RUN-9121 (exit 0) · mutant RUN-9122 (exit 1) · restored RUN-9123 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 5 failed)**

### MUT-008 — step-8.14 App.tsx: другой класс span (начат)
### RUN-9124 — MUT-008 baseline
- Время: 2026-11-26T15:42:05.771Z · длительность 3.0s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9124.log` (sha256 945de10a4557c9aa)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 180ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:06
   Duration  2.01s (transform 417ms, setup 0ms, collect 753ms, tests 180ms, environment 760ms, prepare 101ms)
```

### RUN-9125 — MUT-008 mutant
- Время: 2026-11-26T15:42:08.882Z · длительность 3.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9125.log` (sha256 a7b033462a6b42b1)

```text
   × 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 57ms
   × 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 101ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 9ms
   × 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 22ms
AssertionError: expected 'header-controls__text' to be 'header-controls__label' // Object.is equality
AssertionError: expected 'header-controls__text' to be 'header-controls__label' // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
--- tail ---
 ❯ src/App.header814.test.tsx:60:30
     58|       ]);
     59|       const span = label.children[0] as HTMLElement;
     60|       expect(span.className).toBe('header-controls__label');
       |                              ^
     61|       expect(span.textContent).toBe('Тема');
     62|       expect(span.attributes).toHaveLength(1);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
AssertionError: expected 'header-controls__text' to be 'header-controls__label' // Object.is equality
Expected: "header-controls__label"
Received: "header-controls__text"
 ❯ src/App.header814.test.tsx:80:43
     78|       fireEvent.change(select, { target: { value: 'dark' } });
     79|       expect((screen.getByRole('combobox', { name: 'Тема' }) as HTMLSe…
     80|       expect(label.children[0].className).toBe('header-controls__label…
       |                                           ^
     81|     });
     82|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
   Start at  16:42:09
   Duration  2.21s (transform 449ms, setup 0ms, collect 796ms, tests 203ms, environment 844ms, prepare 95ms)
```

### RUN-9126 — MUT-008 restored
- Время: 2026-11-26T15:42:12.252Z · длительность 3.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9126.log` (sha256 c71e587f34331b69)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 242ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:13
   Duration  2.35s (transform 475ms, setup 0ms, collect 886ms, tests 242ms, environment 839ms, prepare 131ms)
```

### MUT-008 — итог: step-8.14 App.tsx: другой класс span
- HEAD: `79a7091`
- blob: `2872bc4cfce69584adeea79848d90e77a6727c9d`
- Файл: `src/App.tsx` (sha256: 65c90181baaea6d677e6d315b4b1d9227c06faefb1a1456907ac51c827041428 · sha256 до/после: 65c90181baae / 65c90181baae)
- Мутация: `header-controls__label` → `header-controls__text`
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Прогоны: baseline RUN-9124 (exit 0) · mutant RUN-9125 (exit 1) · restored RUN-9126 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 5 failed)**

### MUT-009 — step-8.14 App.tsx: span с aria-hidden (начат)
### RUN-9127 — MUT-009 baseline
- Время: 2026-11-26T15:42:15.965Z · длительность 3.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9127.log` (sha256 c1f7293a4c558900)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 201ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:16
   Duration  2.24s (transform 485ms, setup 0ms, collect 856ms, tests 201ms, environment 807ms, prepare 104ms)
```

### RUN-9128 — MUT-009 mutant
- Время: 2026-11-26T15:42:19.350Z · длительность 3.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9128.log` (sha256 78ad4d7f2169f8e9)

```text
   × 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 68ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 11ms
AssertionError: expected NamedNodeMap{ '0': Attr{}, …(3) } to have a length of 1 but got 2
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
   ✓ 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 113ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 11ms
     → expected NamedNodeMap{ '0': Attr{}, …(3) } to have a length of 1 but got 2
   ✓ 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 23ms
   ✓ 8.14 подпись «Тема» в шапке > L3 прочее в шапке не меняется: в Tauri три ребёнка (кнопка панели сессий, .header-controls, .window-controls), в .header-controls — кнопка инспектора и label 12ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет
AssertionError: expected NamedNodeMap{ '0': Attr{}, …(3) } to have a length of 1 but got 2
- Expected
+ Received
- 1
+ 2
 ❯ src/App.header814.test.tsx:62:31
     60|       expect(span.className).toBe('header-controls__label');
     61|       expect(span.textContent).toBe('Тема');
     62|       expect(span.attributes).toHaveLength(1);
       |                               ^
     63|       expect(label.textContent?.startsWith('Тема')).toBe(true);
     64|       expect(document.querySelectorAll('.header-controls__label')).toH…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  16:42:20
   Duration  2.31s (transform 458ms, setup 0ms, collect 833ms, tests 228ms, environment 875ms, prepare 113ms)
```

### RUN-9129 — MUT-009 restored
- Время: 2026-11-26T15:42:22.797Z · длительность 3.2s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9129.log` (sha256 df8684fc0b34a847)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 198ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:23
   Duration  2.24s (transform 441ms, setup 0ms, collect 794ms, tests 198ms, environment 888ms, prepare 115ms)
```

### MUT-009 — итог: step-8.14 App.tsx: span с aria-hidden
- HEAD: `79a7091`
- blob: `2872bc4cfce69584adeea79848d90e77a6727c9d`
- Файл: `src/App.tsx` (sha256: 65c90181baaea6d677e6d315b4b1d9227c06faefb1a1456907ac51c827041428 · sha256 до/после: 65c90181baae / 65c90181baae)
- Мутация: `<span ` → `<span aria-hidden `
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Прогоны: baseline RUN-9127 (exit 0) · mutant RUN-9128 (exit 1) · restored RUN-9129 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 5 failed)**

### MUT-010 — step-8.14 App.tsx: подписи нет совсем (начат)
### RUN-9130 — MUT-010 baseline
- Время: 2026-11-26T15:42:26.318Z · длительность 3.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9130.log` (sha256 b95799859066328d)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 189ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:27
   Duration  2.27s (transform 463ms, setup 0ms, collect 832ms, tests 189ms, environment 859ms, prepare 142ms)
```

### RUN-9131 — MUT-010 mutant
- Время: 2026-11-26T15:42:29.769Z · длительность 3.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9131.log` (sha256 31cddfd3a6ac1111)

```text
   × 8.14 подпись «Тема» в шапке > L1 в Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 61ms
   × 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 111ms
   × 8.14 подпись «Тема» в шапке > L1 вне Tauri: в label ровно два узла — span.header-controls__label «Тема» и select; текста вне span нет 11ms
   × 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system» 20ms
AssertionError: expected [ 'SELECT' ] to deeply equal [ 'SPAN', 'SELECT' ]
AssertionError: expected '' to be 'header-controls__label' // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
--- tail ---
     53|     it(`L1 ${where}: в label ровно два узла — span.header-controls__la…
     54|       const label = await renderApp(tauri);
     55|       expect([...label.childNodes].map((n) => (n.nodeType === Node.ELE…
       |                                                                                                                                ^
     56|         'SPAN',
     57|         'SELECT',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 в Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
 FAIL  src/App.header814.test.tsx > 8.14 подпись «Тема» в шапке > L2 вне Tauri: выбор темы прежний — select с aria-label «Тема», три варианта, по умолчанию «system»
AssertionError: expected '' to be 'header-controls__label' // Object.is equality
- Expected
+ Received
- header-controls__label
 ❯ src/App.header814.test.tsx:80:43
     78|       fireEvent.change(select, { target: { value: 'dark' } });
     79|       expect((screen.getByRole('combobox', { name: 'Тема' }) as HTMLSe…
     80|       expect(label.children[0].className).toBe('header-controls__label…
       |                                           ^
     81|     });
     82|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 1 passed (5)
   Start at  16:42:30
   Duration  2.28s (transform 452ms, setup 0ms, collect 811ms, tests 216ms, environment 866ms, prepare 93ms)
```

### RUN-9132 — MUT-010 restored
- Время: 2026-11-26T15:42:33.234Z · длительность 3.3s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9132.log` (sha256 b091242ead403994)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.header814.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.header814.test.tsx (5 tests) 203ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  16:42:34
   Duration  2.22s (transform 459ms, setup 0ms, collect 830ms, tests 203ms, environment 839ms, prepare 110ms)
```

### MUT-010 — итог: step-8.14 App.tsx: подписи нет совсем
- HEAD: `79a7091`
- blob: `2872bc4cfce69584adeea79848d90e77a6727c9d`
- Файл: `src/App.tsx` (sha256: 65c90181baaea6d677e6d315b4b1d9227c06faefb1a1456907ac51c827041428 · sha256 до/после: 65c90181baae / 65c90181baae)
- Мутация: `<span className="header-controls__label">Тема</span>` → `{/* removed */}`
- Команда: `npm test -- --run src/App.header814.test.tsx`
- Прогоны: baseline RUN-9130 (exit 0) · mutant RUN-9131 (exit 1) · restored RUN-9132 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 5 failed)**

### RUN-9133 — step-8.14 demo measure
- Время: 2026-11-26T15:42:57.719Z · длительность 7.8s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:/Users/Admin/.gemini/antigravity/brain/b9573761-e22a-4a5a-bdc4-0c999b15c36f/scratch/measure_814.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9133.log` (sha256 690acb626083a7d5)

```text
        },
        "labelStyle": {
          "position": "absolute",
          "width": "1px"
        },
        "windowBtnWidth": "36px",
        "page": {
          "clientWidth": 200,
          "scrollWidth": 200,
          "clientHeight": 600,
          "scrollHeight": 600,
          "horizontalOverflow": false
        }
      }
    ]
  },
  "uniquePageErrors": [],
  "uniqueConsoleErrors": [
    "Failed to load resource: the server responded with a status of 404 (Not Found)",
    "AOI: не удалось выполнить действие с окном state Command window_control not found",
    "AOI: не удалось сменить тему окна Command set_window_theme not found"
  ],
  "pageErrorsCount": 0,
  "consoleErrorsCount": 21
}
```

### RUN-9134 — capture UNIT_RESULTS.md
- Время: 2026-11-26T15:43:05.792Z · длительность 117.4s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9134.log` (sha256 c135e49efa4e3413)

```text
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8325ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1307ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9107ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  9085ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7710ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3286ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3303ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1152ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  935ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3637ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3612ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3776ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  599ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  693ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  685ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  696ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  706ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  687ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  554ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  617ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  321ms
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
   Start at  16:43:06
   Duration  116.46s (transform 10.02s, setup 0ms, collect 44.91s, tests 389.90s, environment 96.68s, prepare 38.03s)
```

### RUN-9135 — capture RUST_RESULTS.md
- Время: 2026-11-26T15:45:03.310Z · длительность 5.0s
- HEAD: `79a7091` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9135.log` (sha256 e35cbd1390d8b8d4)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9136 — step-8.14 verify_task
- Время: 2026-11-26T15:46:27.263Z · длительность 0.7s
- HEAD: `230ebd9` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 89db588`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9136.log` (sha256 9d48c2f6cdff0ea2)

```text
Задача 89db588..230ebd9 · последний коммит с кодом 79a7091
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-9095 на 250e6fc: exit 1, 4593 passed, 16 failed
✔ Зелёный гейт [UNIT]: RUN-9102 на 79a7091: 4609 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9097 на 79a7091: exit 0
✔ Обязательная команда «npm run build»: RUN-9098 на 79a7091: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9134 на 79a7091: 4609 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006 (6/4 разных KILLED на текущей версии, на 79a7091: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006)
✔ Мутации [src/App.tsx]: MUT-007, MUT-008, MUT-009, MUT-010 (4/4 разных KILLED на текущей версии, на 79a7091: MUT-007, MUT-008, MUT-009, MUT-010)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 41
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

