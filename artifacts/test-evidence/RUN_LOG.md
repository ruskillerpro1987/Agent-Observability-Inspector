# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-25T19:56:51.361Z, HEAD `bc6319e`

### RUN-8623 — step 8.9 red npm test
- Время: 2026-11-25T19:57:11.747Z · длительность 144.1s
- HEAD: `f8305f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8623.log` (sha256 c907ad39c4e8237b)

```text
   × App.css 8.8 — этап А > A7 шапка: правил подзаголовка нет; у значков шапки нет отступа справа — по .app-header (с шага 8.9 при любой ширине) 10ms
   × App.css 8.7 — правки по дизайн-разбору > F6 (с шага 8.9) блока @media (max-width: 879px) нет: подписей кнопок шапки нет совсем, у значков шапки нет отступа справа при любой ширине; подзаголовка нет 12ms
   × App.css 8.7 — правки по дизайн-разбору > F7 @-блоки (с шага 8.9): два @container и (max-width: 759px) последним, в конце файла 1ms
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9) 11ms
   × App.css 8.2 — 4.8: узкое окно @media (max-width: 759px) (п.2.6) > в файле ровно один @media-блок — (max-width: 759px) (блок 879px из 8.7 убран в 8.9), после всех правил верхнего уровня; правила с условием лежат только в нём 12ms
   × App.css 8.5 — 4.1: неизменяемые правила и целостность файла > целостность: 4 color-mix(, единственный @media (max-width: 759px) последним блоком файла (879px убран в 8.9), 11 правил с aoi-icon 12ms
   × App.css 8.9 — своя строка заголовка > C1 .app-header: прежние свойства и user-select: none последним (перетаскивание не выделяет текст) 13ms
   × App.css 8.9 — своя строка заголовка > C2 .window-controls: в строку, во всю высоту шапки, отступы шапки сняты (кнопки у правого края и от верха до линии) 3ms
   × App.css 8.9 — своя строка заголовка > C3 .window-btn: ширина 46px, без отступов, рамки, скругления и фона; цвет текста — токен 1ms
   × App.css 8.9 — своя строка заголовка > C4 наведение: кнопки окна — фон --aoi-bg-elevated; «Закрыть» — фон --aoi-error, значок цветом --aoi-bg 1ms
   × App.css 8.9 — своя строка заголовка > C5 порядок: .header-controls, значки шапки, .window-controls, .window-btn, наведение, «Закрыть», .header-controls label — подряд 2ms
   × App.css 8.9 — своя строка заголовка > C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни блока @media (max-width: 879px); правил с window- ровно четыре 10ms
   × App.css 8.6 — отступ вкладок при ширине строки ≤214px > D3 блок (max-width: 359px) и прочие @-блоки не меняются 10ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа, у кнопок шапки только значок (8.9), прежний текст прочих кнопок и пустых состояний 35ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком, без текста (8.9); обратно — то же 51ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки (с шага 8.9): только значок, подписи нет; title = aria-label = подпись; при сворачивании меняются оба 37ms
   × 8.9 inTauriWindow и windowControl > K1 inTauriWindow — по globalThis.isTauri 8ms
   × 8.9 inTauriWindow и windowControl > K2 windowControl: команда window_control с { action }, ответ — развёрнуто ли окно 4ms
   × 8.9 inTauriWindow и windowControl > K3 ошибка команды: null и console.error с текстом, действием и самой ошибкой; отказ не уходит наружу 2ms
   × 8.9 WindowControls — кнопки окна > B1 вне Tauri ничего не рисует и ничего не вызывает 23ms
   × 8.9 WindowControls — кнопки окна > B2 в Tauri: при появлении спрашивает state; три кнопки по порядку — «Свернуть», «Развернуть», «Закрыть», только значки 3ms
   × 8.9 WindowControls — кнопки окна > B3 окно уже развёрнуто при появлении → средняя кнопка «Восстановить окно» со значком chrome-restore 2ms
   × 8.9 WindowControls — кнопки окна > B4 «Развернуть» → toggle_maximize, кнопка становится «Восстановить»; ещё раз — обратно 2ms
   × 8.9 WindowControls — кнопки окна > B5 «Свернуть» → minimize, «Закрыть» → close; по одной команде на щелчок 2ms
   × 8.9 WindowControls — кнопки окна > B6 смена размера окна (Win+стрелки, двойной щелчок, прилипание) → state и новая кнопка; после ухода — не слушает 2ms
   × 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error 2ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D1 нажатие левой кнопки на пустом месте + движение → одна команда start_drag 2ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D2 на тексте внутри шапки (не элемент управления) — тоже перетаскивание 2ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D3 на кнопке, значке кнопки, выборе (в подписи и без), подписи, ссылке, поле, role=button — не перетаскивает 2ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D4 без движения, после отпускания, правой кнопкой, вторым нажатием двойного щелчка, без зажатой кнопки — не перетаскивает 1ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего 1ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D6 двойной щелчок отменяет начатое нажатие: движение после него не перетаскивает 1ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D7 вне Tauri ни нажатие с движением, ни двойной щелчок ничего не вызывают 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  389ms
   × 8.9 шапка — своя строка заголовка > A1 в Tauri: кнопка панели сессий, .header-controls, затем .window-controls последним; кнопок окна три 189ms
   × 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label 15ms
   × 8.9 шапка — своя строка заголовка > A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет 159ms
   × 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет 20ms
AssertionError: expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
AssertionError: expected 'Свернуть панель сессий' to be '' // Object.is equality
AssertionError: expected 'Развернуть панель сессий' to be '' // Object.is equality
AssertionError: expected [ <button …(5)>…(2)</button>, …(1) ] to have a length of 3 but got 2
AssertionError: expected …(2) to have a length of +0 but got 2
AssertionError: expected [] to deeply equal [ 'state' ]
AssertionError: expected [] to deeply equal [ 'state', 'toggle_maximize' ]
AssertionError: expected [ '(max-width: 879px)', …(1) ] to deeply equal [ '(max-width: 759px)' ]
AssertionError: expected [ '(max-width: 879px)', …(1) ] to deeply equal [ '(max-width: 759px)' ]
AssertionError: expected [ …(4) ] to deeply equal [ …(3) ]
AssertionError: expected [ { …(4) }, { …(4) } ] to deeply equal []
AssertionError: expected [ …(4) ] to deeply equal [ …(3) ]
AssertionError: верх: .app-header .codicon[class*='codicon-'].aoi-icon: expected [] to have a length of 1 but got +0
AssertionError: expected [ [ 'display', 'flex' ], …(4) ] to deeply equal [ [ 'display', 'flex' ], …(5) ]
AssertionError: верх: .window-controls: expected [] to have a length of 1 but got +0
AssertionError: верх: .window-btn: expected [] to have a length of 1 but got +0
AssertionError: верх: button.window-btn:where(:hover:not(:disabled)): expected [] to have a length of 1 but got +0
AssertionError: expected [ '.header-controls', …(6) ] to deeply equal [ '.header-controls', …(6) ]
AssertionError: expected ':root {\n  --aoi-font-ui: -apple-syst…' not to contain 'header-btn__label'
AssertionError: expected [ 'layout-sidebar-left', …(24) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
AssertionError: promise rejected "Error: CONTRACT-STUB: windowControl не ре…" instead of resolving
AssertionError: promise rejected "Error: CONTRACT-STUB: windowControl не ре…" instead of resolving
--- tail ---
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D6 двойной щелчок отменяет начатое нажатие: движение после него не перетаскивает
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D7 вне Tauri ни нажатие с движением, ни двойной щелчок ничего не вызывают
Error: CONTRACT-STUB: useWindowDrag не реализован (шаг 8.9)
 ❯ useWindowDrag src/components/shell/WindowControls.tsx:20:9
     18|   onDoubleClick: (e: React.MouseEvent) => void;
     19| } {
     20|   throw new Error('CONTRACT-STUB: useWindowDrag не реализован (шаг 8.9…
       |         ^
     21| }
     22| 
 ❯ Header src/components/shell/WindowControls89.test.tsx:225:16
 ❯ Object.react_stack_bottom_frame node_modules/react-dom/cjs/react-dom-client.development.js:28571:20
 ❯ renderWithHooks node_modules/react-dom/cjs/react-dom-client.development.js:8030:22
 ❯ updateFunctionComponent node_modules/react-dom/cjs/react-dom-client.development.js:10569:19
 ❯ beginWork node_modules/react-dom/cjs/react-dom-client.development.js:12205:18
 ❯ runWithFiberInDEV node_modules/react-dom/cjs/react-dom-client.development.js:1048:13
 ❯ performUnitOfWork node_modules/react-dom/cjs/react-dom-client.development.js:19176:22
 ❯ workLoopSync node_modules/react-dom/cjs/react-dom-client.development.js:19004:41
 ❯ renderRootSync node_modules/react-dom/cjs/react-dom-client.development.js:18985:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/37]⎯
 Test Files  11 failed | 257 passed (268)
      Tests  37 failed | 4410 passed (4447)
   Start at  20:57:12
   Duration  142.98s (transform 13.24s, setup 0ms, collect 51.24s, tests 454.82s, environment 112.44s, prepare 44.76s)
```

### RUN-8624 — step 8.9 red cargo test
- Время: 2026-11-25T19:59:36.148Z · длительность 46.3s
- HEAD: `f8305f4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8624.log` (sha256 92ac2f3b6f694239)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
test c1_known_actions ... FAILED
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
test c5_command_dispatches_window_calls ... FAILED
test c2_unknown_actions_are_errors ... FAILED
test c6_window_error_code_and_text ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (23952) panicked at tests\window_control89_test.rs:85:5:
thread 'c1_known_actions' (6632) panicked at src\interfaces\ipc_commands.rs:83:5:
thread 'c4_setup_removes_system_title_bar_of_main_window' (7084) panicked at tests\window_control89_test.rs:107:5:
thread 'c5_command_dispatches_window_calls' (13472) panicked at tests\window_control89_test.rs:129:10:
thread 'c2_unknown_actions_are_errors' (19940) panicked at src\interfaces\ipc_commands.rs:83:5:
thread 'c6_window_error_code_and_text' (26168) panicked at tests\window_control89_test.rs:15:49:
test result: FAILED. 0 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (14096) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
--- tail ---
failures:
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (14096) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 8 команд (с шага 8.9 — и window_control): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 7
 right: 8
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-8625 — step 8.9 typecheck
- Время: 2026-11-25T20:02:52.797Z · длительность 7.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8625.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8626 — step 8.9 build
- Время: 2026-11-25T20:02:59.944Z · длительность 9.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8626.log` (sha256 afb0815771c33388)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 99 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-DnalMnR0.css     48.51 kB │ gzip:   9.71 kB
dist/assets/index-Dum5O_21.js     494.63 kB │ gzip: 154.31 kB
✓ built in 2.02s
```

### RUN-8627 — step 8.9 cargo fmt
- Время: 2026-11-25T20:03:09.790Z · длительность 0.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8627.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8628 — step 8.9 cargo clippy
- Время: 2026-11-25T20:03:10.556Z · длительность 6.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8628.log` (sha256 f431084747db431a)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 6.39s
```

### RUN-8629 — step 8.9 cargo test
- Время: 2026-11-25T20:03:17.334Z · длительность 50.2s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8629.log` (sha256 3bb9507e330153dc)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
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
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8630 — step 8.9 npm test
- Время: 2026-11-25T20:04:07.683Z · длительность 141.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8630.log` (sha256 97b50b46d4b307cd)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  315ms
 Test Files  268 passed (268)
      Tests  4447 passed (4447)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4212ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  697ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4831ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4575ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6821ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3804ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3925ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1295ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  994ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4196ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4269ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4617ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  727ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  815ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  785ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  786ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1042ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  812ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  734ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  716ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  418ms
 Test Files  268 passed (268)
      Tests  4447 passed (4447)
   Start at  21:04:08
   Duration  140.33s (transform 14.11s, setup 0ms, collect 50.55s, tests 376.05s, environment 105.41s, prepare 41.76s)
```

### MUT-001 — 8.9 App.css no user-select (начат)
### RUN-8631 — MUT-001 baseline
- Время: 2026-11-25T20:07:06.092Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8631.log` (sha256 5aa5259ea234c0c5)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 5ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:06
   Duration  387ms (transform 34ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 103ms)
```

### RUN-8632 — MUT-001 mutant
- Время: 2026-11-25T20:07:07.523Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8632.log` (sha256 669226909d6b9f3d)

```text
   × App.css 8.9 — своя строка заголовка > C1 .app-header: прежние свойства и user-select: none последним (перетаскивание не выделяет текст) 9ms
AssertionError: expected [ [ 'display', 'flex' ], …(4) ] to deeply equal [ [ 'display', 'flex' ], …(5) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
- Expected
+ Received
@@ -17,10 +17,6 @@
    ],
    [
      "padding",
      "6px 12px",
    ],
-   [
-     "user-select",
-     "none",
-   ],
  ]
 ❯ tests/app_css89.test.ts:54:38
     52| describe('App.css 8.9 — своя строка заголовка', () => {
     53|   it('C1 .app-header: прежние свойства и user-select: none последним (…
     54|     expect(one('.app-header').decls).toEqual([
       |                                      ^
     55|       ['display', 'flex'],
     56|       ['flex-wrap', 'wrap'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  21:07:08
   Duration  380ms (transform 35ms, setup 0ms, collect 39ms, tests 12ms, environment 0ms, prepare 85ms)
```

### RUN-8633 — MUT-001 restored
- Время: 2026-11-25T20:07:08.944Z · длительность 1.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8633.log` (sha256 b40edb6277c020cb)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 5ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:09
   Duration  369ms (transform 33ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 92ms)
```

### MUT-001 — итог: 8.9 App.css no user-select
- HEAD: `10fa7ee`
- blob: `9337a9a34932970a0b44ac0af92702e26e778aa5`
- Файл: `src/App.css` (sha256: d3c115d663c419b30b218ed4b8368ca4e4dac9b5fa72af3f1340db90bf510f9a · sha256 до/после: d3c115d663c4 / d3c115d663c4)
- Мутация: `padding: 6px 12px;
  user-select: none;` → `padding: 6px 12px;`
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Прогоны: baseline RUN-8631 (exit 0) · mutant RUN-8632 (exit 1) · restored RUN-8633 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-002 — 8.9 App.css window-controls no negative margin (начат)
### RUN-8634 — MUT-002 baseline
- Время: 2026-11-25T20:07:10.511Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8634.log` (sha256 f94c76ba53fb7706)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 5ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:11
   Duration  362ms (transform 32ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 99ms)
```

### RUN-8635 — MUT-002 mutant
- Время: 2026-11-25T20:07:11.963Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8635.log` (sha256 aa837ea625557492)

```text
   × App.css 8.9 — своя строка заголовка > C2 .window-controls: в строку, во всю высоту шапки, отступы шапки сняты (кнопки у правого края и от верха до линии) 7ms
AssertionError: expected [ [ 'display', 'flex' ], …(2) ] to deeply equal [ [ 'display', 'flex' ], …(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
AssertionError: expected [ [ 'display', 'flex' ], …(2) ] to deeply equal [ [ 'display', 'flex' ], …(2) ]
- Expected
+ Received
@@ -7,8 +7,8 @@
      "align-self",
      "stretch",
    ],
    [
      "margin",
-     "-6px -12px -6px 0",
+     "0",
    ],
  ]
 ❯ tests/app_css89.test.ts:66:28
     64| 
     65|   it('C2 .window-controls: в строку, во всю высоту шапки, отступы шапк…
     66|     expect(one(WIN).decls).toEqual([
       |                            ^
     67|       ['display', 'flex'],
     68|       ['align-self', 'stretch'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  21:07:12
   Duration  371ms (transform 32ms, setup 0ms, collect 34ms, tests 12ms, environment 0ms, prepare 97ms)
```

### RUN-8636 — MUT-002 restored
- Время: 2026-11-25T20:07:13.412Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8636.log` (sha256 d08db63ec36dd2dc)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 8ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:14
   Duration  384ms (transform 33ms, setup 0ms, collect 33ms, tests 8ms, environment 0ms, prepare 95ms)
```

### MUT-002 — итог: 8.9 App.css window-controls no negative margin
- HEAD: `10fa7ee`
- blob: `9337a9a34932970a0b44ac0af92702e26e778aa5`
- Файл: `src/App.css` (sha256: d3c115d663c419b30b218ed4b8368ca4e4dac9b5fa72af3f1340db90bf510f9a · sha256 до/после: d3c115d663c4 / d3c115d663c4)
- Мутация: `margin: -6px -12px -6px 0;` → `margin: 0;`
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Прогоны: baseline RUN-8634 (exit 0) · mutant RUN-8635 (exit 1) · restored RUN-8636 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-003 — 8.9 App.css close hover no aoi-error (начат)
### RUN-8637 — MUT-003 baseline
- Время: 2026-11-25T20:07:15.091Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8637.log` (sha256 23f18bfb50eb19db)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:15
   Duration  389ms (transform 40ms, setup 0ms, collect 45ms, tests 6ms, environment 0ms, prepare 112ms)
```

### RUN-8638 — MUT-003 mutant
- Время: 2026-11-25T20:07:16.561Z · длительность 1.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8638.log` (sha256 d3738d1920f4cff7)

```text
   × App.css 8.9 — своя строка заголовка > C4 наведение: кнопки окна — фон --aoi-bg-elevated; «Закрыть» — фон --aoi-error, значок цветом --aoi-bg 7ms
AssertionError: expected [ [ 'background', …(1) ], …(1) ] to deeply equal [ [ 'background', …(1) ], …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
--- tail ---
- Expected
+ Received
@@ -1,9 +1,9 @@
  [
    [
      "background",
-     "var(--aoi-error)",
+     "var(--aoi-bg-elevated)",
    ],
    [
      "color",
      "var(--aoi-bg)",
    ],
 ❯ tests/app_css89.test.ts:87:30
     85|   it('C4 наведение: кнопки окна — фон --aoi-bg-elevated; «Закрыть» — ф…
     86|     expect(one(HOVER).decls).toEqual([['background', 'var(--aoi-bg-ele…
     87|     expect(one(CLOSE).decls).toEqual([
       |                              ^
     88|       ['background', 'var(--aoi-error)'],
     89|       ['color', 'var(--aoi-bg)'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  21:07:17
   Duration  357ms (transform 33ms, setup 0ms, collect 35ms, tests 11ms, environment 0ms, prepare 89ms)
```

### RUN-8639 — MUT-003 restored
- Время: 2026-11-25T20:07:17.970Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8639.log` (sha256 5e865d48c8f87fcd)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 5ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:18
   Duration  368ms (transform 32ms, setup 0ms, collect 36ms, tests 5ms, environment 0ms, prepare 85ms)
```

### MUT-003 — итог: 8.9 App.css close hover no aoi-error
- HEAD: `10fa7ee`
- blob: `9337a9a34932970a0b44ac0af92702e26e778aa5`
- Файл: `src/App.css` (sha256: d3c115d663c419b30b218ed4b8368ca4e4dac9b5fa72af3f1340db90bf510f9a · sha256 до/после: d3c115d663c4 / d3c115d663c4)
- Мутация: `background: var(--aoi-error);` → `background: var(--aoi-bg-elevated);`
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Прогоны: baseline RUN-8637 (exit 0) · mutant RUN-8638 (exit 1) · restored RUN-8639 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-004 — 8.9 App.css restore header-btn__label rule (начат)
### RUN-8640 — MUT-004 baseline
- Время: 2026-11-25T20:07:19.625Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8640.log` (sha256 75c932bf5fe0cefe)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 6ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:20
   Duration  402ms (transform 38ms, setup 0ms, collect 41ms, tests 6ms, environment 0ms, prepare 119ms)
```

### RUN-8641 — MUT-004 mutant
- Время: 2026-11-25T20:07:21.104Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8641.log` (sha256 45b97453054aaaed)

```text
   × App.css 8.9 — своя строка заголовка > C5 порядок: .header-controls, значки шапки, .window-controls, .window-btn, наведение, «Закрыть», .header-controls label — подряд 7ms
   × App.css 8.9 — своя строка заголовка > C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни блока @media (max-width: 879px); правил с window- ровно четыре 9ms
AssertionError: expected [ '.header-controls', …(6) ] to deeply equal [ '.header-controls', …(6) ]
AssertionError: expected ':root {\n  --aoi-font-ui: -apple-syst…' not to contain 'header-btn__label'
 Test Files  1 failed (1)
      Tests  2 failed | 4 passed (6)
--- tail ---
+
+   .resize-handle {
+     display: none;
+   }
+
+   .layout > section {
+     flex: 0 0 auto;
+     min-width: 0;
+     height: 85%;
+     min-height: 320px;
+   }
+ }
+
 ❯ tests/app_css89.test.ts:108:23
    106| 
    107|   it('C6 подписей кнопок шапки нет: ни правила .header-btn__label, ни …
    108|     expect(clean).not.toContain('header-btn__label');
       |                       ^
    109|     expect(clean).not.toContain('879px');
    110|     expect(rules.filter((r) => r.sel.includes('window-')).map((r) => r…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 4 passed (6)
   Start at  21:07:21
   Duration  370ms (transform 34ms, setup 0ms, collect 35ms, tests 20ms, environment 0ms, prepare 93ms)
```

### RUN-8642 — MUT-004 restored
- Время: 2026-11-25T20:07:22.659Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8642.log` (sha256 9b3019a34c33d944)

```text
 Test Files  1 passed (1)
      Tests  6 passed (6)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css89.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css89.test.ts (6 tests) 5ms
 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  21:07:23
   Duration  354ms (transform 34ms, setup 0ms, collect 35ms, tests 5ms, environment 0ms, prepare 106ms)
```

### MUT-004 — итог: 8.9 App.css restore header-btn__label rule
- HEAD: `10fa7ee`
- blob: `9337a9a34932970a0b44ac0af92702e26e778aa5`
- Файл: `src/App.css` (sha256: d3c115d663c419b30b218ed4b8368ca4e4dac9b5fa72af3f1340db90bf510f9a · sha256 до/после: d3c115d663c4 / d3c115d663c4)
- Мутация: `.header-controls label {` → `.header-btn__label { display: none; } .header-controls label {`
- Команда: `npm test -- --run tests/app_css89.test.ts`
- Прогоны: baseline RUN-8640 (exit 0) · mutant RUN-8641 (exit 1) · restored RUN-8642 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 6 failed)**

### MUT-005 — 8.9 App.tsx header without windowDrag (начат)
### RUN-8643 — MUT-005 baseline
- Время: 2026-11-25T20:08:08.937Z · длительность 2.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8643.log` (sha256 b4e606bd519f6af9)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 199ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:09
   Duration  1.99s (transform 389ms, setup 0ms, collect 694ms, tests 199ms, environment 717ms, prepare 105ms)
```

### RUN-8644 — MUT-005 mutant
- Время: 2026-11-25T20:08:11.955Z · длительность 3.2s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8644.log` (sha256 c42721370231b8d8)

```text
   × 8.9 шапка — своя строка заголовка > A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет 25ms
   × 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет 9ms
AssertionError: expected [ 'state' ] to deeply equal [ 'state', 'start_drag' ]
AssertionError: expected [ 'state' ] to deeply equal [ 'state', 'toggle_maximize' ]
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
    113|     expect(windowActions()).toEqual(['state', 'start_drag']);
       |                             ^
    114|   });
    115| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.titlebar89.test.tsx > 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет
AssertionError: expected [ 'state' ] to deeply equal [ 'state', 'toggle_maximize' ]
- Expected
+ Received
  [
    "state",
-   "toggle_maximize",
  ]
 ❯ src/App.titlebar89.test.tsx:120:29
    118|     fireEvent.doubleClick(header);
    119|     await flush();
    120|     expect(windowActions()).toEqual(['state', 'toggle_maximize']);
       |                             ^
    121|     // окно развернулось — Windows меняет размер страницы
    122|     window.dispatchEvent(new Event('resize'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  21:08:12
   Duration  2.21s (transform 447ms, setup 0ms, collect 801ms, tests 250ms, environment 801ms, prepare 122ms)
```

### RUN-8645 — MUT-005 restored
- Время: 2026-11-25T20:08:15.192Z · длительность 3.2s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8645.log` (sha256 288466bc56b07272)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 214ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:16
   Duration  2.21s (transform 415ms, setup 0ms, collect 774ms, tests 214ms, environment 863ms, prepare 114ms)
```

### MUT-005 — итог: 8.9 App.tsx header without windowDrag
- HEAD: `10fa7ee`
- blob: `740832d04b5347f3604ea9bd5509995bec0c4032`
- Файл: `src/App.tsx` (sha256: f87e265378c6daefda8d3a43fbb60e1331685609410b6c395b5704c23f9c26cd · sha256 до/после: f87e265378c6 / f87e265378c6)
- Мутация: ` {...windowDrag}>` → `>`
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Прогоны: baseline RUN-8643 (exit 0) · mutant RUN-8644 (exit 1) · restored RUN-8645 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 5 failed)**

### MUT-006 — 8.9 App.tsx without WindowControls (начат)
### RUN-8646 — MUT-006 baseline
- Время: 2026-11-25T20:08:18.767Z · длительность 3.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8646.log` (sha256 28309b2a531149d9)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 215ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:19
   Duration  2.21s (transform 411ms, setup 0ms, collect 747ms, tests 215ms, environment 884ms, prepare 108ms)
```

### RUN-8647 — MUT-006 mutant
- Время: 2026-11-25T20:08:22.148Z · длительность 3.1s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8647.log` (sha256 641f19d942e3e03d)

```text
   × 8.9 шапка — своя строка заголовка > A1 в Tauri: кнопка панели сессий, .header-controls, затем .window-controls последним; кнопок окна три 51ms
   × 8.9 шапка — своя строка заголовка > A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет 15ms
   × 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет 8ms
AssertionError: expected [ <button …(5)>…(1)</button>, …(1) ] to have a length of 3 but got 2
AssertionError: expected [] to deeply equal [ 'state' ]
AssertionError: expected [ 'toggle_maximize' ] to deeply equal [ 'state', 'toggle_maximize' ]
 Test Files  1 failed (1)
      Tests  3 failed | 2 passed (5)
--- tail ---
    109|     expect(windowActions()).toEqual(['state']);
       |                             ^
    110|     fireEvent.mouseDown(header, { button: 0, buttons: 1, detail: 1 });
    111|     fireEvent.mouseMove(header, { buttons: 1 });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.titlebar89.test.tsx > 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет
AssertionError: expected [ 'toggle_maximize' ] to deeply equal [ 'state', 'toggle_maximize' ]
- Expected
+ Received
  [
-   "state",
    "toggle_maximize",
  ]
 ❯ src/App.titlebar89.test.tsx:120:29
    118|     fireEvent.doubleClick(header);
    119|     await flush();
    120|     expect(windowActions()).toEqual(['state', 'toggle_maximize']);
       |                             ^
    121|     // окно развернулось — Windows меняет размер страницы
    122|     window.dispatchEvent(new Event('resize'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 2 passed (5)
   Start at  21:08:23
   Duration  2.01s (transform 397ms, setup 0ms, collect 724ms, tests 176ms, environment 746ms, prepare 107ms)
```

### RUN-8648 — MUT-006 restored
- Время: 2026-11-25T20:08:25.342Z · длительность 3.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8648.log` (sha256 9558f5db9d74ecc9)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 187ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:26
   Duration  1.99s (transform 384ms, setup 0ms, collect 681ms, tests 187ms, environment 771ms, prepare 91ms)
```

### MUT-006 — итог: 8.9 App.tsx without WindowControls
- HEAD: `10fa7ee`
- blob: `740832d04b5347f3604ea9bd5509995bec0c4032`
- Файл: `src/App.tsx` (sha256: f87e265378c6daefda8d3a43fbb60e1331685609410b6c395b5704c23f9c26cd · sha256 до/после: f87e265378c6 / f87e265378c6)
- Мутация: `<WindowControls />` → `{null}`
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Прогоны: baseline RUN-8646 (exit 0) · mutant RUN-8647 (exit 1) · restored RUN-8648 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 5 failed)**

### MUT-007 — 8.9 App.tsx restore left panel button label (начат)
### RUN-8649 — MUT-007 baseline
- Время: 2026-11-25T20:08:28.572Z · длительность 3.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8649.log` (sha256 ba6034a55fc27175)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 188ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:29
   Duration  2.00s (transform 413ms, setup 0ms, collect 723ms, tests 188ms, environment 723ms, prepare 127ms)
```

### RUN-8650 — MUT-007 mutant
- Время: 2026-11-25T20:08:31.659Z · длительность 3.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8650.log` (sha256 11dac8f5a5a1c955)

```text
   × 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label 15ms
AssertionError: expected <span class="header-btn__label"></span> to have a length of +0 but got 1
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
   ✓ 8.9 шапка — своя строка заголовка > A1 в Tauri: кнопка панели сессий, .header-controls, затем .window-controls последним; кнопок окна три 48ms
   ✓ 8.9 шапка — своя строка заголовка > A2 вне Tauri (демо-стенд): кнопок окна нет, команд окна нет 8ms
   × 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label 15ms
     → expected <span class="header-btn__label"></span> to have a length of +0 but got 1
   ✓ 8.9 шапка — своя строка заголовка > A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет 92ms
   ✓ 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет 21ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.titlebar89.test.tsx > 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label
AssertionError: expected <span class="header-btn__label"></span> to have a length of +0 but got 1
- Expected
+ Received
- 0
+ 1
 ❯ src/App.titlebar89.test.tsx:88:61
     86|   it('A3 кнопки панелей — только значок: без текста и без .header-btn_…
     87|     await renderApp(true);
     88|     expect(document.querySelectorAll('.header-btn__label')).toHaveLeng…
       |                                                             ^
     89|     for (const name of ['Свернуть панель сессий', 'Свернуть инспектор'…
     90|       const btn = screen.getByRole('button', { name });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  21:08:32
   Duration  2.00s (transform 400ms, setup 0ms, collect 711ms, tests 184ms, environment 743ms, prepare 133ms)
```

### RUN-8651 — MUT-007 restored
- Время: 2026-11-25T20:08:34.803Z · длительность 3.1s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8651.log` (sha256 0f28bd8a4a8edad8)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 205ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:35
   Duration  2.06s (transform 402ms, setup 0ms, collect 714ms, tests 205ms, environment 757ms, prepare 110ms)
```

### MUT-007 — итог: 8.9 App.tsx restore left panel button label
- HEAD: `10fa7ee`
- blob: `740832d04b5347f3604ea9bd5509995bec0c4032`
- Файл: `src/App.tsx` (sha256: f87e265378c6daefda8d3a43fbb60e1331685609410b6c395b5704c23f9c26cd · sha256 до/после: f87e265378c6 / f87e265378c6)
- Мутация: `<Icon name="layout-sidebar-left" />` → `<Icon name="layout-sidebar-left" /><span className="header-btn__label">Свернуть панель сессий</span>`
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Прогоны: baseline RUN-8649 (exit 0) · mutant RUN-8650 (exit 1) · restored RUN-8651 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-008 — 8.9 App.tsx restore right panel button label (начат)
### RUN-8652 — MUT-008 baseline
- Время: 2026-11-25T20:08:38.113Z · длительность 3.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8652.log` (sha256 e05fd312b7d32703)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 254ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:38
   Duration  2.32s (transform 426ms, setup 0ms, collect 776ms, tests 254ms, environment 844ms, prepare 134ms)
```

### RUN-8653 — MUT-008 mutant
- Время: 2026-11-25T20:08:41.491Z · длительность 3.1s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8653.log` (sha256 8b168f4cb91b12f4)

```text
   × 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label 18ms
AssertionError: expected <span class="header-btn__label"></span> to have a length of +0 but got 1
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
--- tail ---
   ✓ 8.9 шапка — своя строка заголовка > A1 в Tauri: кнопка панели сессий, .header-controls, затем .window-controls последним; кнопок окна три 57ms
   ✓ 8.9 шапка — своя строка заголовка > A2 вне Tauri (демо-стенд): кнопок окна нет, команд окна нет 11ms
   × 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label 18ms
     → expected <span class="header-btn__label"></span> to have a length of +0 but got 1
   ✓ 8.9 шапка — своя строка заголовка > A4 шапка перетаскивает окно: нажатие на пустом месте + движение → start_drag; на кнопке и выборе темы — нет 108ms
   ✓ 8.9 шапка — своя строка заголовка > A5 двойной щелчок по пустому месту шапки разворачивает окно, кнопка становится «Восстановить окно»; по кнопке окна — нет 21ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.titlebar89.test.tsx > 8.9 шапка — своя строка заголовка > A3 кнопки панелей — только значок: без текста и без .header-btn__label; подпись — в title и aria-label
AssertionError: expected <span class="header-btn__label"></span> to have a length of +0 but got 1
- Expected
+ Received
- 0
+ 1
 ❯ src/App.titlebar89.test.tsx:88:61
     86|   it('A3 кнопки панелей — только значок: без текста и без .header-btn_…
     87|     await renderApp(true);
     88|     expect(document.querySelectorAll('.header-btn__label')).toHaveLeng…
       |                                                             ^
     89|     for (const name of ['Свернуть панель сессий', 'Свернуть инспектор'…
     90|       const btn = screen.getByRole('button', { name });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  21:08:42
   Duration  2.11s (transform 411ms, setup 0ms, collect 713ms, tests 216ms, environment 783ms, prepare 147ms)
```

### RUN-8654 — MUT-008 restored
- Время: 2026-11-25T20:08:44.710Z · длительность 3.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8654.log` (sha256 18f6d5d918cd2efb)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.titlebar89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.titlebar89.test.tsx (5 tests) 229ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  21:08:45
   Duration  2.22s (transform 437ms, setup 0ms, collect 761ms, tests 229ms, environment 785ms, prepare 134ms)
```

### MUT-008 — итог: 8.9 App.tsx restore right panel button label
- HEAD: `10fa7ee`
- blob: `740832d04b5347f3604ea9bd5509995bec0c4032`
- Файл: `src/App.tsx` (sha256: f87e265378c6daefda8d3a43fbb60e1331685609410b6c395b5704c23f9c26cd · sha256 до/после: f87e265378c6 / f87e265378c6)
- Мутация: `<Icon name="layout-sidebar-right" />` → `<Icon name="layout-sidebar-right" /><span className="header-btn__label">Свернуть инспектор</span>`
- Команда: `npm test -- --run src/App.titlebar89.test.tsx`
- Прогоны: baseline RUN-8652 (exit 0) · mutant RUN-8653 (exit 1) · restored RUN-8654 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 5 failed)**

### MUT-009 — 8.9 Icon.tsx without chrome-close (начат)
### RUN-8655 — MUT-009 baseline
- Время: 2026-11-25T20:08:48.445Z · длительность 1.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8655.log` (sha256 4704f56ef23aabc0)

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
   Start at  21:08:49
   Duration  400ms (transform 41ms, setup 0ms, collect 51ms, tests 8ms, environment 0ms, prepare 102ms)
```

### RUN-8656 — MUT-009 mutant
- Время: 2026-11-25T20:08:50.031Z · длительность 1.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8656.log` (sha256 27cf18ddd7b477fb)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9) 9ms
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9)
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
- Expected
+ Received
@@ -25,7 +25,6 @@
    "json",
    "inbox",
    "chrome-minimize",
    "chrome-maximize",
    "chrome-restore",
-   "chrome-close",
  ]
 ❯ tests/codicons84.test.ts:159:29
    157| describe('5.3: список значков ICON_NAMES и авторство', () => {
    158|   it('ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и че…
    159|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    160|     expect(ICON_NAMES).toHaveLength(29);
    161|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  21:08:50
   Duration  545ms (transform 65ms, setup 0ms, collect 76ms, tests 18ms, environment 0ms, prepare 134ms)
```

### RUN-8657 — MUT-009 restored
- Время: 2026-11-25T20:08:51.688Z · длительность 1.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8657.log` (sha256 82363bd2290860dd)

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
   Start at  21:08:52
   Duration  480ms (transform 39ms, setup 0ms, collect 48ms, tests 8ms, environment 0ms, prepare 99ms)
```

### MUT-009 — итог: 8.9 Icon.tsx without chrome-close
- HEAD: `10fa7ee`
- blob: `580243a1d4908b6833cd760fbd2cd859e03d144b`
- Файл: `src/components/shell/Icon.tsx` (sha256: 142b6867bc561d95ffa69051ab701143c48f3555b69d39a28a448e6d5ec5d8b3 · sha256 до/после: 142b6867bc56 / 142b6867bc56)
- Мутация: `  'chrome-close',` → `  // chrome-close removed`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8655 (exit 0) · mutant RUN-8656 (exit 1) · restored RUN-8657 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-010 — 8.9 Icon.tsx without chrome-restore (начат)
### RUN-8658 — MUT-010 baseline
- Время: 2026-11-25T20:08:53.540Z · длительность 1.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8658.log` (sha256 2d1bc4b0d19d4e71)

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
   Start at  21:08:54
   Duration  540ms (transform 45ms, setup 0ms, collect 55ms, tests 8ms, environment 0ms, prepare 125ms)
```

### RUN-8659 — MUT-010 mutant
- Время: 2026-11-25T20:08:55.324Z · длительность 1.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8659.log` (sha256 111e6b3cef516b1a)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9) 9ms
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9)
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
- Expected
+ Received
@@ -24,8 +24,7 @@
    "copy",
    "json",
    "inbox",
    "chrome-minimize",
    "chrome-maximize",
-   "chrome-restore",
    "chrome-close",
  ]
 ❯ tests/codicons84.test.ts:159:29
    157| describe('5.3: список значков ICON_NAMES и авторство', () => {
    158|   it('ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и че…
    159|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    160|     expect(ICON_NAMES).toHaveLength(29);
    161|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  21:08:56
   Duration  553ms (transform 49ms, setup 0ms, collect 58ms, tests 17ms, environment 0ms, prepare 123ms)
```

### RUN-8660 — MUT-010 restored
- Время: 2026-11-25T20:08:57.125Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8660.log` (sha256 c6bd63f2f6c2f4ac)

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
   Start at  21:08:58
   Duration  408ms (transform 44ms, setup 0ms, collect 55ms, tests 9ms, environment 0ms, prepare 111ms)
```

### MUT-010 — итог: 8.9 Icon.tsx without chrome-restore
- HEAD: `10fa7ee`
- blob: `580243a1d4908b6833cd760fbd2cd859e03d144b`
- Файл: `src/components/shell/Icon.tsx` (sha256: 142b6867bc561d95ffa69051ab701143c48f3555b69d39a28a448e6d5ec5d8b3 · sha256 до/после: 142b6867bc56 / 142b6867bc56)
- Мутация: `  'chrome-restore',` → `  // chrome-restore removed`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8658 (exit 0) · mutant RUN-8659 (exit 1) · restored RUN-8660 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-011 — 8.9 Icon.tsx without chrome-maximize (начат)
### RUN-8661 — MUT-011 baseline
- Время: 2026-11-25T20:08:58.906Z · длительность 1.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8661.log` (sha256 68da268e4677b33b)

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
   Start at  21:08:59
   Duration  434ms (transform 52ms, setup 0ms, collect 61ms, tests 8ms, environment 0ms, prepare 128ms)
```

### RUN-8662 — MUT-011 mutant
- Время: 2026-11-25T20:09:00.471Z · длительность 1.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8662.log` (sha256 b2b5fe9ccca9f52d)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9) 9ms
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
- Expected
+ Received
@@ -23,9 +23,8 @@
    "pass",
    "copy",
    "json",
    "inbox",
    "chrome-minimize",
-   "chrome-maximize",
    "chrome-restore",
    "chrome-close",
  ]
 ❯ tests/codicons84.test.ts:159:29
    157| describe('5.3: список значков ICON_NAMES и авторство', () => {
    158|   it('ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и че…
    159|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    160|     expect(ICON_NAMES).toHaveLength(29);
    161|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  21:09:01
   Duration  411ms (transform 44ms, setup 0ms, collect 56ms, tests 17ms, environment 0ms, prepare 104ms)
```

### RUN-8663 — MUT-011 restored
- Время: 2026-11-25T20:09:02.198Z · длительность 1.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8663.log` (sha256 6c4e7b8d773b0679)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 11ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  21:09:03
   Duration  610ms (transform 54ms, setup 0ms, collect 67ms, tests 11ms, environment 0ms, prepare 131ms)
```

### MUT-011 — итог: 8.9 Icon.tsx without chrome-maximize
- HEAD: `10fa7ee`
- blob: `580243a1d4908b6833cd760fbd2cd859e03d144b`
- Файл: `src/components/shell/Icon.tsx` (sha256: 142b6867bc561d95ffa69051ab701143c48f3555b69d39a28a448e6d5ec5d8b3 · sha256 до/после: 142b6867bc56 / 142b6867bc56)
- Мутация: `  'chrome-maximize',` → `  // chrome-maximize removed`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8661 (exit 0) · mutant RUN-8662 (exit 1) · restored RUN-8663 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-012 — 8.9 Icon.tsx without chrome-minimize (начат)
### RUN-8664 — MUT-012 baseline
- Время: 2026-11-25T20:09:04.379Z · длительность 1.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8664.log` (sha256 d753d753d1ac50ac)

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
   Start at  21:09:05
   Duration  535ms (transform 58ms, setup 0ms, collect 68ms, tests 9ms, environment 0ms, prepare 172ms)
```

### RUN-8665 — MUT-012 mutant
- Время: 2026-11-25T20:09:06.148Z · длительность 1.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8665.log` (sha256 9ba98d37e5f6e7ca)

```text
   × 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и четыре кнопки окна шага 8.9) 9ms
AssertionError: expected [ 'layout-sidebar-left', …(27) ] to deeply equal [ 'layout-sidebar-left', …(28) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
- Expected
+ Received
@@ -22,10 +22,9 @@
    "warning",
    "pass",
    "copy",
    "json",
    "inbox",
-   "chrome-minimize",
    "chrome-maximize",
    "chrome-restore",
    "chrome-close",
  ]
 ❯ tests/codicons84.test.ts:159:29
    157| describe('5.3: список значков ICON_NAMES и авторство', () => {
    158|   it('ICON_NAMES равен списку (29 имён по порядку: 25 из шага 8.4 и че…
    159|     expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
       |                             ^
    160|     expect(ICON_NAMES).toHaveLength(29);
    161|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  21:09:07
   Duration  429ms (transform 44ms, setup 0ms, collect 53ms, tests 17ms, environment 0ms, prepare 106ms)
```

### RUN-8666 — MUT-012 restored
- Время: 2026-11-25T20:09:07.830Z · длительность 1.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8666.log` (sha256 6e759c5f18608270)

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
   Start at  21:09:08
   Duration  411ms (transform 38ms, setup 0ms, collect 49ms, tests 8ms, environment 0ms, prepare 96ms)
```

### MUT-012 — итог: 8.9 Icon.tsx without chrome-minimize
- HEAD: `10fa7ee`
- blob: `580243a1d4908b6833cd760fbd2cd859e03d144b`
- Файл: `src/components/shell/Icon.tsx` (sha256: 142b6867bc561d95ffa69051ab701143c48f3555b69d39a28a448e6d5ec5d8b3 · sha256 до/после: 142b6867bc56 / 142b6867bc56)
- Мутация: `  'chrome-minimize',` → `  // chrome-minimize removed`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8664 (exit 0) · mutant RUN-8665 (exit 1) · restored RUN-8666 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-013 — 8.9 WindowControls inTauriWindow always true (начат)
### RUN-8667 — MUT-013 baseline
- Время: 2026-11-25T20:09:09.520Z · длительность 2.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8667.log` (sha256 70eed3f926f1eee1)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 188ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:10
   Duration  1.52s (transform 63ms, setup 0ms, collect 205ms, tests 188ms, environment 775ms, prepare 127ms)
```

### RUN-8668 — MUT-013 mutant
- Время: 2026-11-25T20:09:12.170Z · длительность 2.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8668.log` (sha256 3730d16825c443cb)

```text
   × 8.9 inTauriWindow и windowControl > K1 inTauriWindow — по globalThis.isTauri 7ms
   × 8.9 WindowControls — кнопки окна > B1 вне Tauri ничего не рисует и ничего не вызывает 19ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D7 вне Tauri ни нажатие с движением, ни двойной щелчок ничего не вызывают 5ms
AssertionError: expected true to be false // Object.is equality
AssertionError: expected '<div class="window-controls"><button …' to be '' // Object.is equality
AssertionError: expected [ …(2) ] to deeply equal []
 Test Files  1 failed (1)
      Tests  3 failed | 14 passed (17)
--- tail ---
+   {
+     "args": {
+       "action": "start_drag",
+     },
+     "cmd": "window_control",
+   },
+   {
+     "args": {
+       "action": "toggle_maximize",
+     },
+     "cmd": "window_control",
+   },
+ ]
 ❯ src/components/shell/WindowControls89.test.tsx:351:19
    349|     fireEvent.doubleClick(hdr());
    350|     await flush();
    351|     expect(calls).toEqual([]);
       |                   ^
    352|   });
    353| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 14 passed (17)
   Start at  21:09:13
   Duration  1.55s (transform 63ms, setup 0ms, collect 195ms, tests 222ms, environment 774ms, prepare 100ms)
```

### RUN-8669 — MUT-013 restored
- Время: 2026-11-25T20:09:14.891Z · длительность 2.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8669.log` (sha256 d7d7351d99cbfb54)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 279ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:15
   Duration  1.92s (transform 76ms, setup 0ms, collect 231ms, tests 279ms, environment 971ms, prepare 135ms)
```

### MUT-013 — итог: 8.9 WindowControls inTauriWindow always true
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `return Boolean((globalThis as { isTauri?: unknown }).isTauri);` → `return true;`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8667 (exit 0) · mutant RUN-8668 (exit 1) · restored RUN-8669 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 17 failed)**

### MUT-014 — 8.9 WindowControls without console.error (начат)
### RUN-8670 — MUT-014 baseline
- Время: 2026-11-25T20:09:18.117Z · длительность 3.2s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8670.log` (sha256 2aa0b7f85a824a99)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 291ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:19
   Duration  1.93s (transform 89ms, setup 0ms, collect 324ms, tests 291ms, environment 836ms, prepare 147ms)
```

### RUN-8671 — MUT-014 mutant
- Время: 2026-11-25T20:09:21.390Z · длительность 2.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8671.log` (sha256 843d971d893bd4a7)

```text
   × 8.9 inTauriWindow и windowControl > K3 ошибка команды: null и console.error с текстом, действием и самой ошибкой; отказ не уходит наружу 6ms
   × 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error 8ms
AssertionError: expected "error" to be called 1 times, but got 0 times
AssertionError: expected "error" to be called 1 times, but got 0 times
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 inTauriWindow и windowControl > K3 ошибка команды: null и console.error с текстом, действием и самой ошибкой; отказ не уходит наружу
AssertionError: expected "error" to be called 1 times, but got 0 times
 ❯ src/components/shell/WindowControls89.test.tsx:108:17
    106|     fail = 'minimize';
    107|     await expect(windowControl('minimize')).resolves.toBeNull();
    108|     expect(err).toHaveBeenCalledTimes(1);
       |                 ^
    109|     const [text, action, cause] = err.mock.calls[0];
    110|     expect(text).toBe('AOI: не удалось выполнить действие с окном');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error
AssertionError: expected "error" to be called 1 times, but got 0 times
 ❯ src/components/shell/WindowControls89.test.tsx:200:17
    198|     await flush();
    199|     expectButtons('Развернуть окно');
    200|     expect(err).toHaveBeenCalledTimes(1);
       |                 ^
    201|     fail = 'state';
    202|     maximized = true;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  21:09:22
   Duration  1.77s (transform 87ms, setup 0ms, collect 303ms, tests 227ms, environment 855ms, prepare 126ms)
```

### RUN-8672 — MUT-014 restored
- Время: 2026-11-25T20:09:24.322Z · длительность 3.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8672.log` (sha256 7f71007ab0ad537c)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 246ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:25
   Duration  2.11s (transform 78ms, setup 0ms, collect 251ms, tests 246ms, environment 1.13s, prepare 109ms)
```

### MUT-014 — итог: 8.9 WindowControls without console.error
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `console.error('AOI: не удалось выполнить действие с окном', action, err);` → `// no console.error`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8670 (exit 0) · mutant RUN-8671 (exit 1) · restored RUN-8672 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 17 failed)**

### MUT-015 — 8.9 WindowControls drag any target (начат)
### RUN-8673 — MUT-015 baseline
- Время: 2026-11-25T20:09:28.160Z · длительность 2.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8673.log` (sha256 5c77375de28e7640)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 232ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:29
   Duration  1.65s (transform 71ms, setup 0ms, collect 212ms, tests 232ms, environment 809ms, prepare 136ms)
```

### RUN-8674 — MUT-015 mutant
- Время: 2026-11-25T20:09:31.169Z · длительность 2.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8674.log` (sha256 d95d09f0e4315891)

```text
   × 8.9 useWindowDrag — перетаскивание за шапку > D3 на кнопке, значке кнопки, выборе (в подписи и без), подписи, ссылке, поле, role=button — не перетаскивает 18ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего 4ms
AssertionError: expected [ 'start_drag', 'start_drag', …(7) ] to deeply equal []
AssertionError: expected [ 'toggle_maximize', …(4) ] to deeply equal [ Array(2) ]
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
--- tail ---
    297| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего
AssertionError: expected [ 'toggle_maximize', …(4) ] to deeply equal [ Array(2) ]
- Expected
+ Received
  [
    "toggle_maximize",
    "toggle_maximize",
+   "toggle_maximize",
+   "toggle_maximize",
+   "toggle_maximize",
  ]
 ❯ src/components/shell/WindowControls89.test.tsx:331:23
    329|     fireEvent.doubleClick(hdr(), { button: 2 });
    330|     await flush();
    331|     expect(actions()).toEqual(['toggle_maximize', 'toggle_maximize']);
       |                       ^
    332|   });
    333| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  21:09:32
   Duration  1.55s (transform 60ms, setup 0ms, collect 191ms, tests 188ms, environment 788ms, prepare 90ms)
```

### RUN-8675 — MUT-015 restored
- Время: 2026-11-25T20:09:33.891Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8675.log` (sha256 60af30429fffffc8)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 197ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:34
   Duration  1.51s (transform 60ms, setup 0ms, collect 199ms, tests 197ms, environment 754ms, prepare 90ms)
```

### MUT-015 — итог: 8.9 WindowControls drag any target
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `return target.closest(INTERACTIVE) === null;` → `return true;`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8673 (exit 0) · mutant RUN-8674 (exit 1) · restored RUN-8675 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 17 failed)**

### MUT-016 — 8.9 WindowControls onMouseMove no pending reset (начат)
### RUN-8676 — MUT-016 baseline
- Время: 2026-11-25T20:09:36.700Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8676.log` (sha256 b941545e5bf3fa4b)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 184ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:37
   Duration  1.46s (transform 66ms, setup 0ms, collect 226ms, tests 184ms, environment 733ms, prepare 106ms)
```

### RUN-8677 — MUT-016 mutant
- Время: 2026-11-25T20:09:39.272Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8677.log` (sha256 5a5182812176c1ad)

```text
   × 8.9 useWindowDrag — перетаскивание за шапку > D1 нажатие левой кнопки на пустом месте + движение → одна команда start_drag 14ms
   × 8.9 useWindowDrag — перетаскивание за шапку > D4 без движения, после отпускания, правой кнопкой, вторым нажатием двойного щелчка, без зажатой кнопки — не перетаскивает 7ms
AssertionError: expected [ 'start_drag', 'start_drag' ] to deeply equal [ 'start_drag' ]
AssertionError: expected [ 'start_drag' ] to deeply equal []
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
--- tail ---
    263|     expect(actions()).toEqual(['start_drag']);
       |                       ^
    264|   });
    265| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D4 без движения, после отпускания, правой кнопкой, вторым нажатием двойного щелчка, без зажатой кнопки — не перетаскивает
AssertionError: expected [ 'start_drag' ] to deeply equal []
- Expected
+ Received
- []
+ [
+   "start_drag",
+ ]
 ❯ src/components/shell/WindowControls89.test.tsx:314:23
    312|     fireEvent.mouseMove(hdr(), { buttons: 1 });
    313|     await flush();
    314|     expect(actions()).toEqual([]);
       |                       ^
    315|   });
    316| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  21:09:40
   Duration  1.59s (transform 59ms, setup 0ms, collect 193ms, tests 206ms, environment 824ms, prepare 100ms)
```

### RUN-8678 — MUT-016 restored
- Время: 2026-11-25T20:09:41.859Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8678.log` (sha256 444d74e010aa0c64)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 192ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:42
   Duration  1.54s (transform 54ms, setup 0ms, collect 181ms, tests 192ms, environment 820ms, prepare 93ms)
```

### MUT-016 — итог: 8.9 WindowControls onMouseMove no pending reset
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `if (!pending.current) return;
    pending.current = false;` → `if (!pending.current) return;`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8676 (exit 0) · mutant RUN-8677 (exit 1) · restored RUN-8678 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 17 failed)**

### MUT-017 — 8.9 WindowControls dblclick without target check (начат)
### RUN-8679 — MUT-017 baseline
- Время: 2026-11-25T20:09:44.640Z · длительность 2.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8679.log` (sha256 603b0bac8f6a5365)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 188ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:45
   Duration  1.58s (transform 72ms, setup 0ms, collect 262ms, tests 188ms, environment 776ms, prepare 95ms)
```

### RUN-8680 — MUT-017 mutant
- Время: 2026-11-25T20:09:47.323Z · длительность 2.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8680.log` (sha256 814cfc1de0428c3a)

```text
   × 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего 15ms
AssertionError: expected [ 'toggle_maximize', …(4) ] to deeply equal [ Array(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
--- tail ---
   ✓ 8.9 useWindowDrag — перетаскивание за шапку > D7 вне Tauri ни нажатие с движением, ни двойной щелчок ничего не вызывают 5ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 useWindowDrag — перетаскивание за шапку > D5 двойной щелчок по пустому месту → toggle_maximize; по элементам управления — ничего
AssertionError: expected [ 'toggle_maximize', …(4) ] to deeply equal [ Array(2) ]
- Expected
+ Received
  [
    "toggle_maximize",
    "toggle_maximize",
+   "toggle_maximize",
+   "toggle_maximize",
+   "toggle_maximize",
  ]
 ❯ src/components/shell/WindowControls89.test.tsx:331:23
    329|     fireEvent.doubleClick(hdr(), { button: 2 });
    330|     await flush();
    331|     expect(actions()).toEqual(['toggle_maximize', 'toggle_maximize']);
       |                       ^
    332|   });
    333| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  21:09:48
   Duration  1.66s (transform 62ms, setup 0ms, collect 207ms, tests 251ms, environment 867ms, prepare 93ms)
```

### RUN-8681 — MUT-017 restored
- Время: 2026-11-25T20:09:50.003Z · длительность 2.8s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8681.log` (sha256 0766b8f0450cc8ac)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 201ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:51
   Duration  1.55s (transform 62ms, setup 0ms, collect 212ms, tests 201ms, environment 770ms, prepare 109ms)
```

### MUT-017 — итог: 8.9 WindowControls dblclick without target check
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `if (!inTauriWindow() || e.button !== 0 || !isDragTarget(e.target)) return;` → `if (!inTauriWindow() || e.button !== 0) return;`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8679 (exit 0) · mutant RUN-8680 (exit 1) · restored RUN-8681 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 17 failed)**

### MUT-018 — 8.9 WindowControls without resize listener (начат)
### RUN-8682 — MUT-018 baseline
- Время: 2026-11-25T20:09:53.053Z · длительность 2.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8682.log` (sha256 05fc011cb0186b52)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 230ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:53
   Duration  1.62s (transform 59ms, setup 0ms, collect 195ms, tests 230ms, environment 821ms, prepare 102ms)
```

### RUN-8683 — MUT-018 mutant
- Время: 2026-11-25T20:09:55.750Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8683.log` (sha256 3ef82783ddde5254)

```text
   × 8.9 WindowControls — кнопки окна > B6 смена размера окна (Win+стрелки, двойной щелчок, прилипание) → state и новая кнопка; после ухода — не слушает 8ms
   × 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error 8ms
AssertionError: expected [ 'state' ] to deeply equal [ 'state', 'state' ]
AssertionError: expected "error" to be called 2 times, but got 1 times
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
--- tail ---
    "state",
-   "state",
  ]
 ❯ src/components/shell/WindowControls89.test.tsx:179:23
    177|     window.dispatchEvent(new Event('resize'));
    178|     await flush();
    179|     expect(actions()).toEqual(['state', 'state']);
       |                       ^
    180|     expectButtons('Восстановить окно');
    181|     maximized = false;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error
AssertionError: expected "error" to be called 2 times, but got 1 times
 ❯ src/components/shell/WindowControls89.test.tsx:206:17
    204|     await flush();
    205|     expectButtons('Развернуть окно');
    206|     expect(err).toHaveBeenCalledTimes(2);
       |                 ^
    207|     fail = null;
    208|     window.dispatchEvent(new Event('resize'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  21:09:56
   Duration  1.60s (transform 55ms, setup 0ms, collect 188ms, tests 201ms, environment 765ms, prepare 135ms)
```

### RUN-8684 — MUT-018 restored
- Время: 2026-11-25T20:09:58.368Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8684.log` (sha256 999c17e2ee627950)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 195ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:09:59
   Duration  1.48s (transform 57ms, setup 0ms, collect 189ms, tests 195ms, environment 767ms, prepare 112ms)
```

### MUT-018 — итог: 8.9 WindowControls without resize listener
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `window.addEventListener('resize', refresh);` → `// no resize listener`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8682 (exit 0) · mutant RUN-8683 (exit 1) · restored RUN-8684 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 17 failed)**

### MUT-019 — 8.9 WindowControls static maximizeLabel (начат)
### RUN-8685 — MUT-019 baseline
- Время: 2026-11-25T20:10:01.149Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8685.log` (sha256 df4d457291667d72)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 210ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:10:02
   Duration  1.45s (transform 55ms, setup 0ms, collect 177ms, tests 210ms, environment 736ms, prepare 99ms)
```

### RUN-8686 — MUT-019 mutant
- Время: 2026-11-25T20:10:03.694Z · длительность 2.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8686.log` (sha256 a4112c3dc9df8cec)

```text
   × 8.9 WindowControls — кнопки окна > B3 окно уже развёрнуто при появлении → средняя кнопка «Восстановить окно» со значком chrome-restore 11ms
   × 8.9 WindowControls — кнопки окна > B4 «Развернуть» → toggle_maximize, кнопка становится «Восстановить»; ещё раз — обратно 91ms
   × 8.9 WindowControls — кнопки окна > B6 смена размера окна (Win+стрелки, двойной щелчок, прилипание) → state и новая кнопка; после ухода — не слушает 3ms
   × 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error 7ms
AssertionError: expected [ 'Свернуть окно', …(2) ] to deeply equal [ 'Свернуть окно', …(2) ]
AssertionError: expected [ 'Свернуть окно', …(2) ] to deeply equal [ 'Свернуть окно', …(2) ]
AssertionError: expected [ 'Свернуть окно', …(2) ] to deeply equal [ 'Свернуть окно', …(2) ]
AssertionError: expected [ 'Свернуть окно', …(2) ] to deeply equal [ 'Свернуть окно', …(2) ]
 Test Files  1 failed (1)
      Tests  4 failed | 13 passed (17)
--- tail ---
 ❯ src/components/shell/WindowControls89.test.tsx:180:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/components/shell/WindowControls89.test.tsx > 8.9 WindowControls — кнопки окна > B7 ошибка команды: кнопка не меняется (и «Развернуть», и «Восстановить»), ошибка в console.error
AssertionError: expected [ 'Свернуть окно', …(2) ] to deeply equal [ 'Свернуть окно', …(2) ]
- Expected
+ Received
  [
    "Свернуть окно",
-   "Восстановить окно",
+   "Развернуть окно",
    "Закрыть окно",
  ]
 ❯ expectButtons src/components/shell/WindowControls89.test.tsx:64:57
     62| function expectButtons(middle: 'Развернуть окно' | 'Восстановить окно'…
     63|   const btns = winButtons();
     64|   expect(btns.map((b) => b.getAttribute('aria-label'))).toEqual(['Свер…
       |                                                         ^
     65|   expect(btns.map((b) => b.getAttribute('title'))).toEqual(['Свернуть …
     66|   expect(btns.map((b) => b.getAttribute('type'))).toEqual(['button', '…
 ❯ src/components/shell/WindowControls89.test.tsx:210:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 13 passed (17)
   Start at  21:10:04
   Duration  1.61s (transform 57ms, setup 0ms, collect 196ms, tests 197ms, environment 804ms, prepare 104ms)
```

### RUN-8687 — MUT-019 restored
- Время: 2026-11-25T20:10:06.312Z · длительность 2.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8687.log` (sha256 5bec7b9217e22dd8)

```text
 Test Files  1 passed (1)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/shell/WindowControls89.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/WindowControls89.test.tsx (17 tests) 197ms
 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  21:10:07
   Duration  1.48s (transform 53ms, setup 0ms, collect 195ms, tests 197ms, environment 764ms, prepare 109ms)
```

### MUT-019 — итог: 8.9 WindowControls static maximizeLabel
- HEAD: `10fa7ee`
- blob: `e890eeb6f81ea79c2ee14dc6b70a8a1dacbb2ab3`
- Файл: `src/components/shell/WindowControls.tsx` (sha256: 8d4af4c40e9feb5acb99378d68beb85cd35368b5aebdcbb83ce8cd83e5915d5b · sha256 до/после: 8d4af4c40e9f / 8d4af4c40e9f)
- Мутация: `const maximizeLabel = maximized ? 'Восстановить окно' : 'Развернуть окно';` → `const maximizeLabel = 'Развернуть окно';`
- Команда: `npm test -- --run src/components/shell/WindowControls89.test.tsx`
- Прогоны: baseline RUN-8685 (exit 0) · mutant RUN-8686 (exit 1) · restored RUN-8687 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 17 failed)**

### MUT-020 — 8.9 ipc_commands swap maximize/unmaximize (начат)
### RUN-8688 — MUT-020 baseline
- Время: 2026-11-25T20:10:44.510Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8688.log` (sha256 646c1c8acda6999c)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.43s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8689 — MUT-020 mutant
- Время: 2026-11-25T20:10:45.112Z · длительность 6.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8689.log` (sha256 b68fb5e524d9e244)

```text
test c5_command_dispatches_window_calls ... FAILED
thread 'c5_command_dispatches_window_calls' (6488) panicked at tests\window_control89_test.rs:162:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.87s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... FAILED
failures:
---- c5_command_dispatches_window_calls stdout ----
thread 'c5_command_dispatches_window_calls' (6488) panicked at tests\window_control89_test.rs:162:5:
развёрнуто → вернуть, иначе развернуть:  {
            if window.is_maximized().map_err(window_error)? {
                window.maximize().map_err(window_error)?
            } else {
                window.unmaximize().map_err(window_error)?
            }
        }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c5_command_dispatches_window_calls
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8690 — MUT-020 restored
- Время: 2026-11-25T20:10:52.124Z · длительность 8.1s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8690.log` (sha256 aaecb42be72f4204)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.05s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-020 — итог: 8.9 ipc_commands swap maximize/unmaximize
- HEAD: `10fa7ee`
- blob: `5ead1757cc2cc74fab2bd149e23c072ac69aac8e`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: a231b7c0ef61d72621fa1702c2fe8bcdb6c43c8916956287b8804fea98931aa8 · sha256 до/после: a231b7c0ef61 / a231b7c0ef61)
- Мутация: `window.unmaximize().map_err(window_error)?
            } else {
                window.maximize().map_err(window_error)?` → `window.maximize().map_err(window_error)?
            } else {
                window.unmaximize().map_err(window_error)?`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8688 (exit 0) · mutant RUN-8689 (exit 101) · restored RUN-8690 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-021 — 8.9 ipc_commands unknown action no error (начат)
### RUN-8691 — MUT-021 baseline
- Время: 2026-11-25T20:11:00.574Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8691.log` (sha256 5bfbbaa1d1af6512)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8692 — MUT-021 mutant
- Время: 2026-11-25T20:11:01.164Z · длительность 8.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8692.log` (sha256 d40d46d281a6c9ac)

```text
test c2_unknown_actions_are_errors ... FAILED
thread 'c2_unknown_actions_are_errors' (32944) panicked at tests\window_control89_test.rs:59:53:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.24s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... FAILED
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
failures:
---- c2_unknown_actions_are_errors stdout ----
thread 'c2_unknown_actions_are_errors' (32944) panicked at tests\window_control89_test.rs:59:53:
: State
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c2_unknown_actions_are_errors
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8693 — MUT-021 restored
- Время: 2026-11-25T20:11:09.566Z · длительность 7.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8693.log` (sha256 b597c6220b72ba3c)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.80s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-021 — итог: 8.9 ipc_commands unknown action no error
- HEAD: `10fa7ee`
- blob: `5ead1757cc2cc74fab2bd149e23c072ac69aac8e`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: a231b7c0ef61d72621fa1702c2fe8bcdb6c43c8916956287b8804fea98931aa8 · sha256 до/после: a231b7c0ef61 / a231b7c0ef61)
- Мутация: `other => Err(IpcError::new(` → `_ => Ok(WindowAction::State), #[allow(unreachable_patterns)] other => Err(IpcError::new(`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8691 (exit 0) · mutant RUN-8692 (exit 101) · restored RUN-8693 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-022 — 8.9 ipc_commands close returns Ok(true) (начат)
### RUN-8694 — MUT-022 baseline
- Время: 2026-11-25T20:11:17.723Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8694.log` (sha256 ad61aa52901f8bfa)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.39s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8695 — MUT-022 mutant
- Время: 2026-11-25T20:11:18.278Z · длительность 6.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8695.log` (sha256 c19c31fff20ed2cc)

```text
test c5_command_dispatches_window_calls ... FAILED
thread 'c5_command_dispatches_window_calls' (3764) panicked at tests\window_control89_test.rs:173:28:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.85s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... FAILED
failures:
---- c5_command_dispatches_window_calls stdout ----
thread 'c5_command_dispatches_window_calls' (3764) panicked at tests\window_control89_test.rs:173:28:
return Ok(false):  {
            window.close().map_err(window_error)?;
            return Ok(true);
        }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c5_command_dispatches_window_calls
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8696 — MUT-022 restored
- Время: 2026-11-25T20:11:25.271Z · длительность 6.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8696.log` (sha256 65a2527b6bf6438f)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.80s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-022 — итог: 8.9 ipc_commands close returns Ok(true)
- HEAD: `10fa7ee`
- blob: `5ead1757cc2cc74fab2bd149e23c072ac69aac8e`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: a231b7c0ef61d72621fa1702c2fe8bcdb6c43c8916956287b8804fea98931aa8 · sha256 до/после: a231b7c0ef61 / a231b7c0ef61)
- Мутация: `return Ok(false);` → `return Ok(true);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8694 (exit 0) · mutant RUN-8695 (exit 101) · restored RUN-8696 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-023 — 8.9 ipc_commands different window_error code (начат)
### RUN-8697 — MUT-023 baseline
- Время: 2026-11-25T20:11:32.424Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8697.log` (sha256 9fcb61654ae1c6b0)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.41s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8698 — MUT-023 mutant
- Время: 2026-11-25T20:11:33.005Z · длительность 6.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8698.log` (sha256 cc61fbac7aa34374)

```text
test c6_window_error_code_and_text ... FAILED
thread 'c6_window_error_code_and_text' (39048) panicked at tests\window_control89_test.rs:213:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.84s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... FAILED
failures:
---- c6_window_error_code_and_text stdout ----
thread 'c6_window_error_code_and_text' (39048) panicked at tests\window_control89_test.rs:213:5:
fn window_error(e: tauri::Error) -> IpcError { IpcError::new( "other_window_error", format!("Не удалось выполнить действие с окном: {e}"), )
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c6_window_error_code_and_text
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8699 — MUT-023 restored
- Время: 2026-11-25T20:11:39.987Z · длительность 7.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8699.log` (sha256 9f51b8d4296328a0)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.20s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-023 — итог: 8.9 ipc_commands different window_error code
- HEAD: `10fa7ee`
- blob: `5ead1757cc2cc74fab2bd149e23c072ac69aac8e`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: a231b7c0ef61d72621fa1702c2fe8bcdb6c43c8916956287b8804fea98931aa8 · sha256 до/после: a231b7c0ef61 / a231b7c0ef61)
- Мутация: `        "window_error",` → `        "other_window_error",`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8697 (exit 0) · mutant RUN-8698 (exit 101) · restored RUN-8699 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-024 — 8.9 lib.rs set_decorations(true) (начат)
### RUN-8700 — MUT-024 baseline
- Время: 2026-11-25T20:11:47.525Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8700.log` (sha256 07e95ee890a2e5e5)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8701 — MUT-024 mutant
- Время: 2026-11-25T20:11:48.093Z · длительность 9.3s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8701.log` (sha256 76e94e4a8c04e259)

```text
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
thread 'c4_setup_removes_system_title_bar_of_main_window' (12284) panicked at tests\window_control89_test.rs:118:10:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.22s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
failures:
---- c4_setup_removes_system_title_bar_of_main_window stdout ----
thread 'c4_setup_removes_system_title_bar_of_main_window' (12284) panicked at tests\window_control89_test.rs:118:10:
set_decorations(false)? — ошибка не глотается
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c4_setup_removes_system_title_bar_of_main_window
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8702 — MUT-024 restored
- Время: 2026-11-25T20:11:57.453Z · длительность 9.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8702.log` (sha256 468d57127969b0e8)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.36s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-024 — итог: 8.9 lib.rs set_decorations(true)
- HEAD: `10fa7ee`
- blob: `91b126b7174a00bf03493272a0404388828c3615`
- Файл: `src-tauri/src/lib.rs` (sha256: 5801d8bfaf3d04b87bf299e2e2ebf99ddfdf02dac0a51bad6ff56ae1585f9e98 · sha256 до/после: 5801d8bfaf3d / 5801d8bfaf3d)
- Мутация: `window.set_decorations(false)?;` → `window.set_decorations(true)?;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8700 (exit 0) · mutant RUN-8701 (exit 101) · restored RUN-8702 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-025 — 8.9 lib.rs swallow set_decorations error (начат)
### RUN-8703 — MUT-025 baseline
- Время: 2026-11-25T20:12:07.190Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8703.log` (sha256 ec82cf4954f59de9)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8704 — MUT-025 mutant
- Время: 2026-11-25T20:12:07.755Z · длительность 9.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8704.log` (sha256 ac0bc7fb3ef8f206)

```text
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
thread 'c4_setup_removes_system_title_bar_of_main_window' (12688) panicked at tests\window_control89_test.rs:118:10:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.33s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
failures:
---- c4_setup_removes_system_title_bar_of_main_window stdout ----
thread 'c4_setup_removes_system_title_bar_of_main_window' (12688) panicked at tests\window_control89_test.rs:118:10:
set_decorations(false)? — ошибка не глотается
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c4_setup_removes_system_title_bar_of_main_window
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8705 — MUT-025 restored
- Время: 2026-11-25T20:12:17.221Z · длительность 9.2s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8705.log` (sha256 ae694c6e8dac9603)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.15s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-025 — итог: 8.9 lib.rs swallow set_decorations error
- HEAD: `10fa7ee`
- blob: `91b126b7174a00bf03493272a0404388828c3615`
- Файл: `src-tauri/src/lib.rs` (sha256: 5801d8bfaf3d04b87bf299e2e2ebf99ddfdf02dac0a51bad6ff56ae1585f9e98 · sha256 до/после: 5801d8bfaf3d / 5801d8bfaf3d)
- Мутация: `window.set_decorations(false)?;` → `let _ = window.set_decorations(false);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8703 (exit 0) · mutant RUN-8704 (exit 101) · restored RUN-8705 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-026 — 8.9 lib.rs remove window_control registration (начат)
### RUN-8706 — MUT-026 baseline
- Время: 2026-11-25T20:12:26.744Z · длительность 0.6s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8706.log` (sha256 fa24271fcafe8df9)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.49s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8707 — MUT-026 mutant
- Время: 2026-11-25T20:12:27.423Z · длительность 10.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8707.log` (sha256 4c0a90992dd70547)

```text
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (36700) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.89s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... FAILED
failures:
---- c3_command_registered_once_after_set_window_theme stdout ----
thread 'c3_command_registered_once_after_set_window_theme' (36700) panicked at tests\window_control89_test.rs:85:5:
assertion `left == right` failed: в списке команд 8 команд: ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "// window_control removed\n            interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 7
 right: 8
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c3_command_registered_once_after_set_window_theme
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8708 — MUT-026 restored
- Время: 2026-11-25T20:12:37.468Z · длительность 9.8s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8708.log` (sha256 38a306ded4e6aade)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.71s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-026 — итог: 8.9 lib.rs remove window_control registration
- HEAD: `10fa7ee`
- blob: `91b126b7174a00bf03493272a0404388828c3615`
- Файл: `src-tauri/src/lib.rs` (sha256: 5801d8bfaf3d04b87bf299e2e2ebf99ddfdf02dac0a51bad6ff56ae1585f9e98 · sha256 до/после: 5801d8bfaf3d / 5801d8bfaf3d)
- Мутация: `            interfaces::ipc_commands::window_control,` → `            // window_control removed`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8706 (exit 0) · mutant RUN-8707 (exit 101) · restored RUN-8708 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-027 — 8.9 lib.rs wrong window label (начат)
### RUN-8709 — MUT-027 baseline
- Время: 2026-11-25T20:12:47.518Z · длительность 0.5s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8709.log` (sha256 9fcb61654ae1c6b0)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.41s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8710 — MUT-027 mutant
- Время: 2026-11-25T20:12:48.108Z · длительность 9.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8710.log` (sha256 7ac7734a7ea9281b)

```text
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
thread 'c4_setup_removes_system_title_bar_of_main_window' (23756) panicked at tests\window_control89_test.rs:115:10:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.82s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
failures:
---- c4_setup_removes_system_title_bar_of_main_window stdout ----
thread 'c4_setup_removes_system_title_bar_of_main_window' (23756) panicked at tests\window_control89_test.rs:115:10:
окно main через tauri::Manager::get_webview_window
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c4_setup_removes_system_title_bar_of_main_window
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
```

### RUN-8711 — MUT-027 restored
- Время: 2026-11-25T20:12:58.117Z · длительность 9.7s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8711.log` (sha256 9cbd413b1a9938c8)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.63s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-027 — итог: 8.9 lib.rs wrong window label
- HEAD: `10fa7ee`
- blob: `91b126b7174a00bf03493272a0404388828c3615`
- Файл: `src-tauri/src/lib.rs` (sha256: 5801d8bfaf3d04b87bf299e2e2ebf99ddfdf02dac0a51bad6ff56ae1585f9e98 · sha256 до/после: 5801d8bfaf3d / 5801d8bfaf3d)
- Мутация: `get_webview_window(app, "main")` → `get_webview_window(app, "other")`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test window_control89_test`
- Прогоны: baseline RUN-8709 (exit 0) · mutant RUN-8710 (exit 101) · restored RUN-8711 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### RUN-8712 — capture UNIT_RESULTS.md
- Время: 2026-11-25T20:13:08.193Z · длительность 151.4s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8712.log` (sha256 b4f51ff7ac99989d)

```text
 Test Files  268 passed (268)
      Tests  4447 passed (4447)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  17034ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1121ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5613ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4738ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6726ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3593ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3448ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1211ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  992ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3817ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3781ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4341ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  671ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  755ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  705ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  740ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  703ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  608ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  619ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  340ms
 Test Files  268 passed (268)
      Tests  4447 passed (4447)
   Start at  21:13:09
   Duration  150.28s (transform 19.04s, setup 0ms, collect 56.10s, tests 487.45s, environment 106.96s, prepare 45.79s)
```

### RUN-8713 — capture RUST_RESULTS.md
- Время: 2026-11-25T20:15:39.692Z · длительность 36.9s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8713.log` (sha256 cd32da2433487cfc)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8714 — step 8.9 demo measure
- Время: 2026-11-25T20:17:25.866Z · длительность 10.0s
- HEAD: `10fa7ee` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\ff3c8ccc-1a81-43e4-8726-851b5c426d3f\scratch\measure_step89.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8714.log` (sha256 421cff978b4e36e7)

```text
          "textContent": "",
          "title": "Свернуть панель сессий",
          "ariaLabel": "Свернуть панель сессий"
        },
        "rightBtn": {
          "width": 36,
          "height": 25.39,
          "textContent": "",
          "title": "Свернуть инспектор",
          "ariaLabel": "Свернуть инспектор"
        },
        "headerBtnLabelCount": 0,
        "windowControlsCount": 0,
        "scrollWidth": 320,
        "clientWidth": 320,
        "scrollHeight": 700,
        "clientHeight": 700,
        "horizOverflow": false,
        "codiconLoaded": true
      },
      "pageErrors": [],
      "consoleErrors": []
    }
  ]
}
```

### RUN-8715 — step 8.9 verify_task
- Время: 2026-11-25T20:18:58.404Z · длительность 1.2s
- HEAD: `790b9ad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base bc6319e`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8715.log` (sha256 e271960d933003b0)

```text
Задача bc6319e..790b9ad · последний коммит с кодом 10fa7ee
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8623 на f8305f4: exit 1, 4410 passed, 37 failed
✔ Красный гейт [RUST]: RUN-8624 на f8305f4: exit 101, 418 passed, 7 failed
✔ Зелёный гейт [UNIT]: RUN-8630 на 10fa7ee: 4447 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-8629 на 10fa7ee: 425 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8625 на 10fa7ee: exit 0
✔ Обязательная команда «npm run build»: RUN-8626 на 10fa7ee: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-8627 на 10fa7ee: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-8628 на 10fa7ee: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-8712 на 10fa7ee: 4447 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-8713 на 10fa7ee: 425 passed, 0 failed
✔ Мутации [src-tauri/src/interfaces/ipc_commands.rs]: MUT-020, MUT-021, MUT-022, MUT-023 (4/4 разных KILLED на текущей версии, на 10fa7ee: MUT-020, MUT-021, MUT-022, MUT-023)
✔ Мутации [src-tauri/src/lib.rs]: MUT-024, MUT-025, MUT-026, MUT-027 (4/4 разных KILLED на текущей версии, на 10fa7ee: MUT-024, MUT-025, MUT-026, MUT-027)
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 10fa7ee: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/App.tsx]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на 10fa7ee: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/components/shell/Icon.tsx]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на 10fa7ee: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src/components/shell/WindowControls.tsx]: MUT-013, MUT-014, MUT-015, MUT-016, MUT-017, MUT-018, MUT-019 (7/4 разных KILLED на текущей версии, на 10fa7ee: MUT-013, MUT-014, MUT-015, MUT-016, MUT-017, MUT-018, MUT-019)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 92
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
TASK DONE
```

