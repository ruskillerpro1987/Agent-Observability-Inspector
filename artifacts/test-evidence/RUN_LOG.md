# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-26T12:43:29.826Z, HEAD `d2226cd`

### RUN-9011 — step 8.13 red npm test
- Время: 2026-11-26T12:44:44.631Z · длительность 129.6s
- HEAD: `c3a9ae6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9011.log` (sha256 76ecb282b390aefe)

```text
   × App.css 8.13: метки и полоса вкладок вида > V1 .view-switch — контейнер по ширине (container-type последним), прочие свойства прежние 14ms
   × App.css 8.13: метки и полоса вкладок вида > V2 .view-switch button — подпись не переносится (white-space: nowrap вторым), прочие свойства прежние 2ms
   × App.css 8.13: метки и полоса вкладок вида > V3 пять правил метки по порядку с точными свойствами; цвета только токенами 3ms
   × App.css 8.13: метки и полоса вкладок вида > V4 правила метки подряд сразу после .problem-nav__filter[aria-pressed="true"], затем два блока @container, затем .layout > section > .audit-panel 2ms
   × App.css 8.13: метки и полоса вкладок вида > V5 @container (max-width: 359px) у вкладок вида — одно правило: отступ 5px 6px 1ms
   × App.css 8.13: метки и полоса вкладок вида > V6 @container (max-width: 299px): у невыбранных вкладок подпись скрыта визуально (не display/visibility), у значка нет отступа справа 1ms
   × App.css 8.13: метки и полоса вкладок вида > V7 других правил с view-switch__label и view-badge нет; блоков (max-width: 299px) один 1ms
   × App.css 8.5 — 4.1: .inspector-tabs и блоки @container (п.2.1, п.2.2) > @container-блоков инспектора ровно два: (max-width: 359px) и (max-width: 214px), оба после .inspector-tab:hover и до .inspector-pre 12ms
   × App.css 8.5 — 4.1: неизменяемые правила и целостность файла > целостность: 4 color-mix(, единственный @media (max-width: 759px) последним блоком файла (879px убран в 8.9), 13 правил с aoi-icon (8.13: +2) 2ms
   × App.css 8.7 — правки по дизайн-разбору > F7 @-блоки (с шага 8.9; 8.13: +2 @container вкладок вида): четыре @container и (max-width: 759px) последним, в конце файла 10ms
   × App.css 8.4 — 5.8: целостность файла > правил с aoi-icon ровно 10 (8.7: +3 цвета значков отметок, +1 значок кнопок шапки в @media (max-width: 879px); 8.13: +1 значок метки вкладки), правил с codicon без aoi-icon нет 12ms
   × App.css 8.6 — отступ вкладок при ширине строки ≤214px > D3 блок (max-width: 359px) и прочие @-блоки не меняются 10ms
   × App.css 8.6 — отступ вкладок при ширине строки ≤214px > D4 других правил с padding внутри @container нет (кроме вкладок вида 8.13) 1ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 198ms
   × §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка 24ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  310ms
   × 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно 1084ms
   × 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же 1034ms
   × 8.13: метка «Аудита» > B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка 144ms
   × 8.13: метка «Аудита» > B4 метка следует за настройками «Аудита» (одно состояние на сессию): 7363ff4a без проверки процесса 139ms
   × 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки 43ms
   × 8.13: метка «Сабов» > S2 никто не требует внимания — значок pass, тон ok, без числа (99115745 только с подтверждённым сабом) 1050ms
   × 8.13: метка «Сабов» > S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой 1038ms
   × 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий) 1029ms
   × 8.13: метка «Сабов» > S5 другая сессия — сразу новая загрузка и своя метка 1027ms
   × 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы» 1036ms
   × 8.13: auditBadge > A1 проверки ещё нет (null) — метки нет 6ms
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 1ms
   × 8.13: subagentsBadge > S1 сводки ещё нет (idle, loading, error) — метки нет 1ms
   × 8.13: subagentsBadge > S2 настоящие сводки: warning и число «нужно посмотреть»; подсказка — строка сводки 1ms
   × 8.13: subagentsBadge > S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке 1ms
   × 8.13: ViewBadgeMark > M1 без метки — ничего 22ms
   × 8.13: ViewBadgeMark > M2 разметка: span.view-badge с тоном и aria-hidden, внутри значок и число 2ms
   × 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 2ms
AssertionError: expected [ undefined, undefined, …(2) ] to deeply equal [ 'Лента', 'Аудит', 'Файлы', 'Сабы' ]
AssertionError: expected [ [ 'display', 'flex' ], …(3) ] to deeply equal [ [ 'display', 'flex' ], …(4) ]
AssertionError: expected [ [ 'padding', '5px 12px' ], …(6) ] to deeply equal [ [ 'padding', '5px 12px' ], …(7) ]
AssertionError: верх: .view-badge: expected [] to have a length of 1 but got +0
AssertionError: expected [ …(5) ] to deeply equal [ '.view-badge', …(4) ]
AssertionError: верх: .view-badge[data-tone="ok"]: expected [] to have a length of 1 but got +0
AssertionError: expected [] to deeply equal [ …(2) ]
AssertionError: expected [] to deeply equal [ '@container (max-width: 299px)' ]
AssertionError: expected [ { media: null, …(5) }, …(8) ] to have a length of 10 but got 9
AssertionError: expected [ { …(5) }, { …(5) } ] to have a length of 4 but got 2
AssertionError: expected [ { media: null, …(6) }, …(10) ] to have a length of 13 but got 11
AssertionError: expected [ …(3) ] to deeply equal [ …(5) ]
AssertionError: expected [ '.inspector-tab' ] to deeply equal [ '.inspector-tab', …(1) ]
AssertionError: expected [ …(3) ] to deeply equal [ …(5) ]
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null to be 'Аудит' // Object.is equality
AssertionError: expected null to deeply equal { tone: 'error', icon: 'error', …(1) }
AssertionError: 99115745: expected 0 to be greater than 0
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
AssertionError: expected undefined to be '3' // Object.is equality
AssertionError: expected null not to be null
AssertionError: expected "spy" to be called 1 times, but got 0 times
 Test Files  9 failed | 271 passed (280)
--- tail ---
     27| 
 ❯ Object.react_stack_bottom_frame node_modules/react-dom/cjs/react-dom-client.development.js:28571:20
 ❯ renderWithHooks node_modules/react-dom/cjs/react-dom-client.development.js:8030:22
 ❯ updateFunctionComponent node_modules/react-dom/cjs/react-dom-client.development.js:10569:19
 ❯ beginWork node_modules/react-dom/cjs/react-dom-client.development.js:12205:18
 ❯ runWithFiberInDEV node_modules/react-dom/cjs/react-dom-client.development.js:1048:13
 ❯ performUnitOfWork node_modules/react-dom/cjs/react-dom-client.development.js:19176:22
 ❯ workLoopSync node_modules/react-dom/cjs/react-dom-client.development.js:19004:41
 ❯ renderRootSync node_modules/react-dom/cjs/react-dom-client.development.js:18985:11
 ❯ performWorkOnRoot node_modules/react-dom/cjs/react-dom-client.development.js:18094:35
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/33]⎯
 FAIL  src/components/subagents/subagents101c.test.tsx > §7.15: SessionPane — вкладка «Сабы» (§5) > T7.15.2 (шаг 8.13): загрузка сразу при открытии сессии, без повторной загрузки при смене вкладок, другая сессия → новая загрузка
AssertionError: expected "spy" to be called 1 times, but got 0 times
 ❯ src/components/subagents/subagents101c.test.tsx:1673:38
    1671|     // Загрузка стартует при открытии сессии, на вкладке «Лента» (для …
    1672|     expect(screen.getByRole('button', { name: 'Лента' }).getAttribute(…
    1673|     expect(loadSubagentSessionsMock).toHaveBeenCalledTimes(1);
       |                                      ^
    1674|     expect(loadSubagentSessionsMock).toHaveBeenLastCalledWith(
    1675|       sess99.subagents.subagents.map((s) => s.conversation_id),
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/33]⎯
 Test Files  9 failed | 271 passed (280)
      Tests  33 failed | 4565 passed (4598)
   Start at  13:44:45
   Duration  128.63s (transform 11.86s, setup 0ms, collect 47.96s, tests 425.88s, environment 99.41s, prepare 39.46s)
```

### RUN-9012 — step 8.13 red cargo test
- Время: 2026-11-26T12:46:54.402Z · длительность 6.6s
- HEAD: `c3a9ae6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9012.log` (sha256 d797514e4f4bdf80)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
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
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w1_none_follows_system ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9013 — step 8.13 typecheck
- Время: 2026-11-26T12:49:21.513Z · длительность 7.2s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9013.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9014 — step 8.13 build
- Время: 2026-11-26T12:49:28.839Z · длительность 9.7s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9014.log` (sha256 2b2551c6d716b881)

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
dist/assets/index-BiY9shLj.css     49.88 kB │ gzip:   9.87 kB
dist/assets/index-Cqs6R8wy.js     505.42 kB │ gzip: 157.64 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.92s
```

### RUN-9015 — step 8.13 cargo fmt
- Время: 2026-11-26T12:49:38.638Z · длительность 0.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9015.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9016 — step 8.13 cargo clippy
- Время: 2026-11-26T12:49:39.310Z · длительность 4.0s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9016.log` (sha256 86a06b71c0c10b5d)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.91s
```

### RUN-9017 — step 8.13 cargo test
- Время: 2026-11-26T12:49:43.564Z · длительность 5.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9017.log` (sha256 439a58d0d7cf3f33)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9018 — step 8.13 npm test
- Время: 2026-11-26T12:49:49.098Z · длительность 150.6s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9018.log` (sha256 2d9d59de23ce3bd6)

```text
 Test Files  280 passed (280)
      Tests  4598 passed (4598)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4403ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  800ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5497ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4976ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7087ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3625ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3682ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1285ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1037ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4039ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4104ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4324ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  692ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  742ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  785ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  872ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  776ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  757ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  649ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  669ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  356ms
 Test Files  280 passed (280)
      Tests  4598 passed (4598)
   Start at  13:49:50
   Duration  149.54s (transform 23.61s, setup 0ms, collect 62.70s, tests 398.94s, environment 114.51s, prepare 45.01s)
```

### MUT-001 — App.css: без container-type (начат)
### RUN-9019 — MUT-001 baseline
- Время: 2026-11-26T12:53:58.912Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9019.log` (sha256 75058a2eeb035425)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:53:59
   Duration  394ms (transform 35ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 106ms)
```

### RUN-9020 — MUT-001 mutant
- Время: 2026-11-26T12:54:00.426Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9020.log` (sha256 5be9d2859044d2e4)

```text
   × App.css 8.13: метки и полоса вкладок вида > V1 .view-switch — контейнер по ширине (container-type последним), прочие свойства прежние 9ms
AssertionError: expected [ [ 'display', 'flex' ], …(3) ] to deeply equal [ [ 'display', 'flex' ], …(4) ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
- Expected
+ Received
@@ -13,10 +13,6 @@
    ],
    [
      "border-bottom",
      "1px solid var(--aoi-border)",
    ],
-   [
-     "container-type",
-     "inline-size",
-   ],
  ]
 ❯ tests/app_css813.test.ts:70:39
     68| describe('App.css 8.13: метки и полоса вкладок вида', () => {
     69|   it('V1 .view-switch — контейнер по ширине (container-type последним)…
     70|     expect(one('.view-switch').decls).toEqual([
       |                                       ^
     71|       ['display', 'flex'],
     72|       ['gap', '2px'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  13:54:01
   Duration  380ms (transform 36ms, setup 0ms, collect 37ms, tests 13ms, environment 0ms, prepare 106ms)
```

### RUN-9021 — MUT-001 restored
- Время: 2026-11-26T12:54:01.935Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9021.log` (sha256 ec008c8713963778)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:02
   Duration  378ms (transform 35ms, setup 0ms, collect 38ms, tests 6ms, environment 0ms, prepare 109ms)
```

### MUT-001 — итог: App.css: без container-type
- HEAD: `0841a02`
- blob: `0a63cf92e0d492f6f36ed8fa6183789710c18d98`
- Файл: `src/App.css` (sha256: 07d5f8b9722ce854e2e4dabea5ae0b84f06de74974a91f48dcbfa4de9bbf8876 · sha256 до/после: 07d5f8b9722c / 07d5f8b9722c)
- Мутация: `margin: 0 0 8px;
  border-bottom: 1px solid var(--aoi-border);
  container-type: inline-size;` → `margin: 0 0 8px;
  border-bottom: 1px solid var(--aoi-border);`
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Прогоны: baseline RUN-9019 (exit 0) · mutant RUN-9020 (exit 1) · restored RUN-9021 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-002 — App.css: без white-space nowrap (начат)
### RUN-9022 — MUT-002 baseline
- Время: 2026-11-26T12:54:03.584Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9022.log` (sha256 6dda2ee13af768ab)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:04
   Duration  388ms (transform 36ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 102ms)
```

### RUN-9023 — MUT-002 mutant
- Время: 2026-11-26T12:54:05.055Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9023.log` (sha256 047b955d983d2fe9)

```text
   × App.css 8.13: метки и полоса вкладок вида > V2 .view-switch button — подпись не переносится (white-space: nowrap вторым), прочие свойства прежние 8ms
AssertionError: expected [ [ 'padding', '5px 12px' ], …(6) ] to deeply equal [ [ 'padding', '5px 12px' ], …(7) ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
      "padding",
      "5px 12px",
    ],
    [
-     "white-space",
-     "nowrap",
-   ],
-   [
      "border",
      "none",
    ],
    [
      "border-bottom",
 ❯ tests/app_css813.test.ts:80:46
     78| 
     79|   it('V2 .view-switch button — подпись не переносится (white-space: no…
     80|     expect(one('.view-switch button').decls).toEqual([
       |                                              ^
     81|       ['padding', '5px 12px'],
     82|       ['white-space', 'nowrap'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  13:54:05
   Duration  391ms (transform 38ms, setup 0ms, collect 42ms, tests 13ms, environment 0ms, prepare 90ms)
```

### RUN-9024 — MUT-002 restored
- Время: 2026-11-26T12:54:06.521Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9024.log` (sha256 783760de905cd76b)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:07
   Duration  377ms (transform 40ms, setup 0ms, collect 43ms, tests 6ms, environment 0ms, prepare 99ms)
```

### MUT-002 — итог: App.css: без white-space nowrap
- HEAD: `0841a02`
- blob: `0a63cf92e0d492f6f36ed8fa6183789710c18d98`
- Файл: `src/App.css` (sha256: 07d5f8b9722ce854e2e4dabea5ae0b84f06de74974a91f48dcbfa4de9bbf8876 · sha256 до/после: 07d5f8b9722c / 07d5f8b9722c)
- Мутация: `padding: 5px 12px;
  white-space: nowrap;` → `padding: 5px 12px;`
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Прогоны: baseline RUN-9022 (exit 0) · mutant RUN-9023 (exit 1) · restored RUN-9024 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-003 — App.css: цвет warning метки --aoi-error (начат)
### RUN-9025 — MUT-003 baseline
- Время: 2026-11-26T12:54:08.124Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9025.log` (sha256 1c06aa2bcde50295)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 7ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:09
   Duration  378ms (transform 37ms, setup 0ms, collect 37ms, tests 7ms, environment 0ms, prepare 127ms)
```

### RUN-9026 — MUT-003 mutant
- Время: 2026-11-26T12:54:09.639Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9026.log` (sha256 f4b2c475cc2164bb)

```text
   × App.css 8.13: метки и полоса вкладок вида > V3 пять правил метки по порядку с точными свойствами; цвета только токенами 9ms
AssertionError: expected [ [ 'color', 'var(--aoi-error)' ] ] to deeply equal [ [ 'color', 'var(--aoi-cancelled)' ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ App.css 8.13: метки и полоса вкладок вида > V7 других правил с view-switch__label и view-badge нет; блоков (max-width: 299px) один 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css813.test.ts > App.css 8.13: метки и полоса вкладок вида > V3 пять правил метки по порядку с точными свойствами; цвета только токенами
AssertionError: expected [ [ 'color', 'var(--aoi-error)' ] ] to deeply equal [ [ 'color', 'var(--aoi-cancelled)' ] ]
- Expected
+ Received
  [
    [
      "color",
-     "var(--aoi-cancelled)",
+     "var(--aoi-error)",
    ],
  ]
 ❯ tests/app_css813.test.ts:104:59
    102|     ]);
    103|     expect(one('.view-badge[data-tone="error"]').decls).toEqual([['col…
    104|     expect(one('.view-badge[data-tone="warning"]').decls).toEqual([['c…
       |                                                           ^
    105|     expect(one('.view-badge[data-tone="ok"]').decls).toEqual([['color'…
    106|     expect(rules.filter((r) => r.sel.includes('view-badge')).map((r) =…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  13:54:10
   Duration  399ms (transform 32ms, setup 0ms, collect 36ms, tests 14ms, environment 0ms, prepare 108ms)
```

### RUN-9027 — MUT-003 restored
- Время: 2026-11-26T12:54:11.133Z · длительность 1.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9027.log` (sha256 cc3314bc2a1611a2)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:11
   Duration  361ms (transform 36ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 108ms)
```

### MUT-003 — итог: App.css: цвет warning метки --aoi-error
- HEAD: `0841a02`
- blob: `0a63cf92e0d492f6f36ed8fa6183789710c18d98`
- Файл: `src/App.css` (sha256: 07d5f8b9722ce854e2e4dabea5ae0b84f06de74974a91f48dcbfa4de9bbf8876 · sha256 до/после: 07d5f8b9722c / 07d5f8b9722c)
- Мутация: `color: var(--aoi-cancelled);
}

.view-badge` → `color: var(--aoi-error);
}

.view-badge`
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Прогоны: baseline RUN-9025 (exit 0) · mutant RUN-9026 (exit 1) · restored RUN-9027 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-004 — App.css: в блоке 299px скрыты подписи всех вкладок (начат)
### RUN-9028 — MUT-004 baseline
- Время: 2026-11-26T12:54:12.762Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9028.log` (sha256 3eb8be8344c40152)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:13
   Duration  386ms (transform 36ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 112ms)
```

### RUN-9029 — MUT-004 mutant
- Время: 2026-11-26T12:54:14.236Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9029.log` (sha256 b6deb1cdc0a2d7e1)

```text
   × App.css 8.13: метки и полоса вкладок вида > V6 @container (max-width: 299px): у невыбранных вкладок подпись скрыта визуально (не display/visibility), у значка нет отступа справа 7ms
   × App.css 8.13: метки и полоса вкладок вида > V7 других правил с view-switch__label и view-badge нет; блоков (max-width: 299px) один 1ms
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: expected [ 'верх .view-switch', …(6) ] to deeply equal [ 'верх .view-switch', …(6) ]
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
--- tail ---
AssertionError: expected [ 'верх .view-switch', …(6) ] to deeply equal [ 'верх .view-switch', …(6) ]
- Expected
+ Received
@@ -2,8 +2,8 @@
    "верх .view-switch",
    "верх .view-switch button",
    "верх .view-switch button[aria-pressed=\"true\"]",
    "верх .view-switch button:hover",
    "@container (max-width: 359px) .view-switch button",
-   "@container (max-width: 299px) .view-switch button[aria-pressed=\"false\"] > .view-switch__label",
+   "@container (max-width: 299px) .view-switch button > .view-switch__label",
    "@container (max-width: 299px) .view-switch button[aria-pressed=\"false\"] > .codicon[class*='codicon-'].aoi-icon",
  ]
 ❯ tests/app_css813.test.ts:141:106
    139|     expect(rules.filter((r) => r.sel.includes('view-switch__label')).m…
    140|     expect(blocks.filter((b) => b.at === C299)).toHaveLength(1);
    141|     expect(rules.filter((r) => r.sel.includes('.view-switch')).map((r)…
       |                                                                                                          ^
    142|       'верх .view-switch',
    143|       'верх .view-switch button',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  13:54:15
   Duration  390ms (transform 34ms, setup 0ms, collect 37ms, tests 14ms, environment 0ms, prepare 102ms)
```

### RUN-9030 — MUT-004 restored
- Время: 2026-11-26T12:54:15.709Z · длительность 1.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9030.log` (sha256 86c52ab98e2e5c6d)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css813.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css813.test.ts (7 tests) 5ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  13:54:16
   Duration  394ms (transform 42ms, setup 0ms, collect 47ms, tests 5ms, environment 0ms, prepare 113ms)
```

### MUT-004 — итог: App.css: в блоке 299px скрыты подписи всех вкладок
- HEAD: `0841a02`
- blob: `0a63cf92e0d492f6f36ed8fa6183789710c18d98`
- Файл: `src/App.css` (sha256: 07d5f8b9722ce854e2e4dabea5ae0b84f06de74974a91f48dcbfa4de9bbf8876 · sha256 до/после: 07d5f8b9722c / 07d5f8b9722c)
- Мутация: `.view-switch button[aria-pressed="false"] > .view-switch__label` → `.view-switch button > .view-switch__label`
- Команда: `npm test -- --run tests/app_css813.test.ts`
- Прогоны: baseline RUN-9028 (exit 0) · mutant RUN-9029 (exit 1) · restored RUN-9030 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 7 failed)**

### MUT-005 — verdictLabels: другая подпись warnings (начат)
### RUN-9031 — MUT-005 baseline
- Время: 2026-11-26T12:54:17.347Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9031.log` (sha256 96efa9b9a87532ca)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:18
   Duration  1.53s (transform 79ms, setup 0ms, collect 225ms, tests 26ms, environment 938ms, prepare 96ms)
```

### RUN-9032 — MUT-005 mutant
- Время: 2026-11-26T12:54:19.925Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9032.log` (sha256 0c1d4143b81aa963)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 9ms
AssertionError: warnings 0/3: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: warnings 0/3: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
- Expected
+ Received
  {
    "count": 3,
    "icon": "warning",
-   "title": "Вердикт: Предупреждения · ошибок 0 · предупреждений 3",
+   "title": "Вердикт: Замечания · ошибок 0 · предупреждений 3",
    "tone": "warning",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:20
   Duration  1.40s (transform 69ms, setup 0ms, collect 217ms, tests 35ms, environment 799ms, prepare 93ms)
```

### RUN-9033 — MUT-005 restored
- Время: 2026-11-26T12:54:22.419Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9033.log` (sha256 c63780f8fefe103d)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 25ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:23
   Duration  1.39s (transform 78ms, setup 0ms, collect 224ms, tests 25ms, environment 794ms, prepare 105ms)
```

### MUT-005 — итог: verdictLabels: другая подпись warnings
- HEAD: `0841a02`
- blob: `eb3f8d2249475ab232ca1bc4131ad49eddc941a1`
- Файл: `src/components/audit/verdictLabels.ts` (sha256: 4cff4d3784886296f0eac5ca0b13e9b6184dc21ffb1f56a4b4c23b01d64f47cf · sha256 до/после: 4cff4d378488 / 4cff4d378488)
- Мутация: `warnings: 'Предупреждения',` → `warnings: 'Замечания',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9031 (exit 0) · mutant RUN-9032 (exit 1) · restored RUN-9033 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-006 — verdictLabels: значок violations — warning (начат)
### RUN-9034 — MUT-006 baseline
- Время: 2026-11-26T12:54:25.082Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9034.log` (sha256 a14d69398dcda1ee)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 28ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:25
   Duration  1.43s (transform 73ms, setup 0ms, collect 214ms, tests 28ms, environment 842ms, prepare 111ms)
```

### RUN-9035 — MUT-006 mutant
- Время: 2026-11-26T12:54:27.593Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9035.log` (sha256 d396f67962242137)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 8ms
AssertionError: violations 1/13: expected { Object (icon, tone, ...) } to deeply equal { icon: 'error', tone: 'error', …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 5ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: violations 1/13: expected { Object (icon, tone, ...) } to deeply equal { icon: 'error', tone: 'error', …(2) }
- Expected
+ Received
  {
    "count": 14,
-   "icon": "error",
+   "icon": "warning",
    "title": "Вердикт: Нарушения · ошибок 1 · предупреждений 13",
    "tone": "error",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:28
   Duration  1.40s (transform 74ms, setup 0ms, collect 215ms, tests 34ms, environment 810ms, prepare 112ms)
```

### RUN-9036 — MUT-006 restored
- Время: 2026-11-26T12:54:30.124Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9036.log` (sha256 7a1510a91f66c3e1)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 31ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:30
   Duration  1.38s (transform 78ms, setup 0ms, collect 219ms, tests 31ms, environment 790ms, prepare 111ms)
```

### MUT-006 — итог: verdictLabels: значок violations — warning
- HEAD: `0841a02`
- blob: `eb3f8d2249475ab232ca1bc4131ad49eddc941a1`
- Файл: `src/components/audit/verdictLabels.ts` (sha256: 4cff4d3784886296f0eac5ca0b13e9b6184dc21ffb1f56a4b4c23b01d64f47cf · sha256 до/после: 4cff4d378488 / 4cff4d378488)
- Мутация: `violations: 'error',` → `violations: 'warning',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9034 (exit 0) · mutant RUN-9035 (exit 1) · restored RUN-9036 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-007 — verdictLabels: другая подпись clean (начат)
### RUN-9037 — MUT-007 baseline
- Время: 2026-11-26T12:54:32.729Z · длительность 2.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9037.log` (sha256 8df160b213da51c3)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:33
   Duration  1.36s (transform 66ms, setup 0ms, collect 194ms, tests 26ms, environment 790ms, prepare 107ms)
```

### RUN-9038 — MUT-007 mutant
- Время: 2026-11-26T12:54:35.128Z · длительность 2.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9038.log` (sha256 96f70a6f3ef871dd)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 7ms
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
    "count": null,
    "icon": "pass",
-   "title": "Вердикт: Чисто · ошибок 0 · предупреждений 0",
+   "title": "Вердикт: Норма · ошибок 0 · предупреждений 0",
    "tone": "ok",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:35
   Duration  1.32s (transform 70ms, setup 0ms, collect 199ms, tests 32ms, environment 732ms, prepare 89ms)
```

### RUN-9039 — MUT-007 restored
- Время: 2026-11-26T12:54:37.475Z · длительность 2.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9039.log` (sha256 5ab0d5e3b65d3bd6)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 25ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:38
   Duration  1.36s (transform 76ms, setup 0ms, collect 215ms, tests 25ms, environment 773ms, prepare 114ms)
```

### MUT-007 — итог: verdictLabels: другая подпись clean
- HEAD: `0841a02`
- blob: `eb3f8d2249475ab232ca1bc4131ad49eddc941a1`
- Файл: `src/components/audit/verdictLabels.ts` (sha256: 4cff4d3784886296f0eac5ca0b13e9b6184dc21ffb1f56a4b4c23b01d64f47cf · sha256 до/после: 4cff4d378488 / 4cff4d378488)
- Мутация: `clean: 'Чисто',` → `clean: 'Норма',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9037 (exit 0) · mutant RUN-9038 (exit 1) · restored RUN-9039 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-008 — verdictLabels: значок clean — warning (начат)
### RUN-9040 — MUT-008 baseline
- Время: 2026-11-26T12:54:40.013Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9040.log` (sha256 7aefbc877a63a9da)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:40
   Duration  1.42s (transform 78ms, setup 0ms, collect 211ms, tests 26ms, environment 793ms, prepare 153ms)
```

### RUN-9041 — MUT-008 mutant
- Время: 2026-11-26T12:54:42.525Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9041.log` (sha256 acebb042bb72bc06)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 7ms
AssertionError: clean 0/0: expected { icon: 'warning', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: clean 0/0: expected { icon: 'warning', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
    "count": null,
-   "icon": "pass",
+   "icon": "warning",
    "title": "Вердикт: Чисто · ошибок 0 · предупреждений 0",
    "tone": "ok",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:43
   Duration  1.47s (transform 80ms, setup 0ms, collect 219ms, tests 34ms, environment 809ms, prepare 108ms)
```

### RUN-9042 — MUT-008 restored
- Время: 2026-11-26T12:54:45.067Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9042.log` (sha256 ece7ea09b185bf7c)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 25ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:45
   Duration  1.37s (transform 77ms, setup 0ms, collect 222ms, tests 25ms, environment 776ms, prepare 106ms)
```

### MUT-008 — итог: verdictLabels: значок clean — warning
- HEAD: `0841a02`
- blob: `eb3f8d2249475ab232ca1bc4131ad49eddc941a1`
- Файл: `src/components/audit/verdictLabels.ts` (sha256: 4cff4d3784886296f0eac5ca0b13e9b6184dc21ffb1f56a4b4c23b01d64f47cf · sha256 до/после: 4cff4d378488 / 4cff4d378488)
- Мутация: `clean: 'pass',` → `clean: 'warning',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9040 (exit 0) · mutant RUN-9041 (exit 1) · restored RUN-9042 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-009 — viewBadges: число только ошибок (начат)
### RUN-9043 — MUT-009 baseline
- Время: 2026-11-26T12:54:47.671Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9043.log` (sha256 e0e9e9dccc28808c)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:48
   Duration  1.42s (transform 73ms, setup 0ms, collect 235ms, tests 26ms, environment 807ms, prepare 119ms)
```

### RUN-9044 — MUT-009 mutant
- Время: 2026-11-26T12:54:50.173Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9044.log` (sha256 91080da0bc3a2024)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 8ms
AssertionError: warnings 0/3: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 4ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: warnings 0/3: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
- Expected
+ Received
  {
-   "count": 3,
+   "count": null,
    "icon": "warning",
    "title": "Вердикт: Предупреждения · ошибок 0 · предупреждений 3",
    "tone": "warning",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:51
   Duration  1.36s (transform 74ms, setup 0ms, collect 212ms, tests 34ms, environment 789ms, prepare 94ms)
```

### RUN-9045 — MUT-009 restored
- Время: 2026-11-26T12:54:52.675Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9045.log` (sha256 7a209d1d7b8bdc35)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 28ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:53
   Duration  1.40s (transform 75ms, setup 0ms, collect 217ms, tests 28ms, environment 795ms, prepare 99ms)
```

### MUT-009 — итог: viewBadges: число только ошибок
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `const total = packet.counts.errors + packet.counts.warnings;` → `const total = packet.counts.errors;`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9043 (exit 0) · mutant RUN-9044 (exit 1) · restored RUN-9045 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-010 — viewBadges: ноль показывается (начат)
### RUN-9046 — MUT-010 baseline
- Время: 2026-11-26T12:54:55.370Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9046.log` (sha256 97f90135cefb294f)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 24ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:54:56
   Duration  1.45s (transform 82ms, setup 0ms, collect 221ms, tests 24ms, environment 803ms, prepare 150ms)
```

### RUN-9047 — MUT-010 mutant
- Время: 2026-11-26T12:54:57.913Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9047.log` (sha256 dd5c3918a07f28bd)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 8ms
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
-   "count": null,
+   "count": 0,
    "icon": "pass",
    "title": "Вердикт: Чисто · ошибок 0 · предупреждений 0",
    "tone": "ok",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:54:58
   Duration  1.38s (transform 76ms, setup 0ms, collect 221ms, tests 32ms, environment 803ms, prepare 99ms)
```

### RUN-9048 — MUT-010 restored
- Время: 2026-11-26T12:55:00.406Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9048.log` (sha256 37ac3301cbf04ce9)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 33ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:01
   Duration  1.38s (transform 75ms, setup 0ms, collect 226ms, tests 33ms, environment 775ms, prepare 102ms)
```

### MUT-010 — итог: viewBadges: ноль показывается
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `count: total > 0 ? total : null,` → `count: total,`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9046 (exit 0) · mutant RUN-9047 (exit 1) · restored RUN-9048 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-011 — viewBadges: тон clean не ok (начат)
### RUN-9049 — MUT-011 baseline
- Время: 2026-11-26T12:55:03.032Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9049.log` (sha256 12311abf362b9212)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:03
   Duration  1.38s (transform 75ms, setup 0ms, collect 216ms, tests 26ms, environment 783ms, prepare 116ms)
```

### RUN-9050 — MUT-011 mutant
- Время: 2026-11-26T12:55:05.497Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9050.log` (sha256 1cd49b8c30c9b6d4)

```text
   × 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом 8ms
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'warning', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: auditBadge > A2 значок и тон по вердикту, число = ошибки + предупреждения, при нуле числа нет; подсказка с вердиктом и счётом
AssertionError: clean 0/0: expected { icon: 'pass', tone: 'warning', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
    "count": null,
    "icon": "pass",
    "title": "Вердикт: Чисто · ошибок 0 · предупреждений 0",
-   "tone": "ok",
+   "tone": "warning",
  }
 ❯ src/components/session/viewBadges813.test.tsx:47:97
     45|     ];
     46|     for (const [verdict, errors, warnings, want] of rows) {
     47|       expect(auditBadge(packet(verdict, errors, warnings)), `${verdict…
       |                                                                                                 ^
     48|     }
     49|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:55:06
   Duration  1.39s (transform 74ms, setup 0ms, collect 218ms, tests 32ms, environment 792ms, prepare 107ms)
```

### RUN-9051 — MUT-011 restored
- Время: 2026-11-26T12:55:07.977Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9051.log` (sha256 851ccedca9188387)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 29ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:08
   Duration  1.47s (transform 81ms, setup 0ms, collect 229ms, tests 29ms, environment 848ms, prepare 115ms)
```

### MUT-011 — итог: viewBadges: тон clean не ok
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `clean: 'ok',` → `clean: 'warning',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9049 (exit 0) · mutant RUN-9050 (exit 1) · restored RUN-9051 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-012 — viewBadges: метка сабов при загрузке (начат)
### RUN-9052 — MUT-012 baseline
- Время: 2026-11-26T12:55:10.673Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9052.log` (sha256 82fbecdcd20ad0fb)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 27ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:11
   Duration  1.50s (transform 81ms, setup 0ms, collect 220ms, tests 27ms, environment 878ms, prepare 111ms)
```

### RUN-9053 — MUT-012 mutant
- Время: 2026-11-26T12:55:13.272Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9053.log` (sha256 b1272c956205ec62)

```text
   × 8.13: subagentsBadge > S1 сводки ещё нет (idle, loading, error) — метки нет 6ms
AssertionError: expected { icon: 'warning', …(3) } to be null
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: subagentsBadge > S1 сводки ещё нет (idle, loading, error) — метки нет
AssertionError: expected { icon: 'warning', …(3) } to be null
- Expected: 
null
+ Received: 
{
  "count": null,
  "icon": "warning",
  "title": "",
  "tone": "warning",
}
 ❯ src/components/session/viewBadges813.test.tsx:55:51
     53|   it('S1 сводки ещё нет (idle, loading, error) — метки нет', () => {
     54|     expect(subagentsBadge({ status: 'idle' })).toBeNull();
     55|     expect(subagentsBadge({ status: 'loading' })).toBeNull();
       |                                                   ^
     56|     expect(subagentsBadge({ status: 'error', message: 'диск недоступен…
     57|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:55:14
   Duration  1.37s (transform 68ms, setup 0ms, collect 201ms, tests 31ms, environment 800ms, prepare 100ms)
```

### RUN-9054 — MUT-012 restored
- Время: 2026-11-26T12:55:15.726Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9054.log` (sha256 4aed09243099f74f)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 27ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:16
   Duration  1.39s (transform 78ms, setup 0ms, collect 225ms, tests 27ms, environment 780ms, prepare 103ms)
```

### MUT-012 — итог: viewBadges: метка сабов при загрузке
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `if (state.status !== 'success') {
    return null;
  }` → `if (state.status !== 'success') {
    return state.status === 'loading' ? { icon: 'warning', tone: 'warning', count: null, title: '' } : null;
  }`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9052 (exit 0) · mutant RUN-9053 (exit 1) · restored RUN-9054 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-013 — viewBadges: число сабов = total (начат)
### RUN-9055 — MUT-013 baseline
- Время: 2026-11-26T12:55:18.306Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9055.log` (sha256 bb54138f8b31ff04)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 29ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:19
   Duration  1.38s (transform 77ms, setup 0ms, collect 219ms, tests 29ms, environment 782ms, prepare 117ms)
```

### RUN-9056 — MUT-013 mutant
- Время: 2026-11-26T12:55:20.776Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9056.log` (sha256 39f0164b1294a86a)

```text
   × 8.13: subagentsBadge > S2 настоящие сводки: warning и число «нужно посмотреть»; подсказка — строка сводки 7ms
   × 8.13: subagentsBadge > S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке 1ms
AssertionError: 99115745: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
AssertionError: expected { icon: 'warning', …(3) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: subagentsBadge > S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке
AssertionError: expected { icon: 'warning', …(3) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
-   "count": null,
-   "icon": "pass",
+   "count": 4,
+   "icon": "warning",
    "title": "Сабов 4 · нужно посмотреть 0 · ошибок чтения 0",
-   "tone": "ok",
+   "tone": "warning",
  }
 ❯ src/components/session/viewBadges813.test.tsx:84:62
     82|     const r = review('99115745');
     83|     r.summary.needs_attention = 0;
     84|     expect(subagentsBadge({ status: 'success', review: r })).toEqual({
       |                                                              ^
     85|       icon: 'pass',
     86|       tone: 'ok',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  13:55:21
   Duration  1.35s (transform 67ms, setup 0ms, collect 211ms, tests 31ms, environment 778ms, prepare 107ms)
```

### RUN-9057 — MUT-013 restored
- Время: 2026-11-26T12:55:23.243Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9057.log` (sha256 e3e1be9edef2dab0)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:24
   Duration  1.40s (transform 72ms, setup 0ms, collect 219ms, tests 26ms, environment 837ms, prepare 111ms)
```

### MUT-013 — итог: viewBadges: число сабов = total
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `const attention = state.review.summary.needs_attention;` → `const attention = state.review.summary.total;`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9055 (exit 0) · mutant RUN-9056 (exit 1) · restored RUN-9057 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-014 — viewBadges: подсказка сабов без сводки (начат)
### RUN-9058 — MUT-014 baseline
- Время: 2026-11-26T12:55:25.913Z · длительность 2.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9058.log` (sha256 61f356cca62c7bbd)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 24ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:26
   Duration  1.39s (transform 74ms, setup 0ms, collect 215ms, tests 24ms, environment 776ms, prepare 99ms)
```

### RUN-9059 — MUT-014 mutant
- Время: 2026-11-26T12:55:28.323Z · длительность 2.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9059.log` (sha256 cd4bc2e975539297)

```text
   × 8.13: subagentsBadge > S2 настоящие сводки: warning и число «нужно посмотреть»; подсказка — строка сводки 8ms
   × 8.13: subagentsBadge > S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке 1ms
AssertionError: 99115745: expected { icon: 'warning', …(3) } to deeply equal { icon: 'warning', …(3) }
AssertionError: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
     71|         tone: 'warning',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: subagentsBadge > S3 никто не требует внимания — pass, ok, без числа; ошибки чтения видны только в подсказке
AssertionError: expected { icon: 'pass', tone: 'ok', …(2) } to deeply equal { icon: 'pass', tone: 'ok', …(2) }
- Expected
+ Received
  {
    "count": null,
    "icon": "pass",
-   "title": "Сабов 4 · нужно посмотреть 0 · ошибок чтения 0",
+   "title": "Сабы",
    "tone": "ok",
  }
 ❯ src/components/session/viewBadges813.test.tsx:84:62
     82|     const r = review('99115745');
     83|     r.summary.needs_attention = 0;
     84|     expect(subagentsBadge({ status: 'success', review: r })).toEqual({
       |                                                              ^
     85|       icon: 'pass',
     86|       tone: 'ok',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  13:55:29
   Duration  1.37s (transform 75ms, setup 0ms, collect 212ms, tests 33ms, environment 787ms, prepare 105ms)
```

### RUN-9060 — MUT-014 restored
- Время: 2026-11-26T12:55:30.729Z · длительность 2.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9060.log` (sha256 4647baed63eca3c3)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 26ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:31
   Duration  1.40s (transform 83ms, setup 0ms, collect 243ms, tests 26ms, environment 777ms, prepare 114ms)
```

### MUT-014 — итог: viewBadges: подсказка сабов без сводки
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `title: summaryLine(state.review.summary),` → `title: 'Сабы',`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9058 (exit 0) · mutant RUN-9059 (exit 1) · restored RUN-9060 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-015 — viewBadges: ViewBadgeMark без aria-hidden (начат)
### RUN-9061 — MUT-015 baseline
- Время: 2026-11-26T12:55:33.362Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9061.log` (sha256 a4e887ef4a8e9a22)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 27ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:34
   Duration  1.44s (transform 84ms, setup 0ms, collect 236ms, tests 27ms, environment 791ms, prepare 116ms)
```

### RUN-9062 — MUT-015 mutant
- Время: 2026-11-26T12:55:35.944Z · длительность 2.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9062.log` (sha256 11adfbb6702d7963)

```text
   × 8.13: ViewBadgeMark > M2 разметка: span.view-badge с тоном и aria-hidden, внутри значок и число 12ms
   × 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются) 2ms
AssertionError: expected '<span class="view-badge" data-tone="e…' to be '<span class="view-badge" data-tone="e…' // Object.is equality
AssertionError: expected '<span class="view-badge" data-tone="o…' to be '<span class="view-badge" data-tone="o…' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
Received: "<span class="view-badge" data-tone="error"><span class="codicon codicon-error aoi-icon" aria-hidden="true"></span>14</span>"
 ❯ src/components/session/viewBadges813.test.tsx:111:33
    109|       <ViewBadgeMark badge={{ icon: 'error', tone: 'error', count: 14,…
    110|     );
    111|     expect(container.innerHTML).toBe(
       |                                 ^
    112|       '<span class="view-badge" data-tone="error" aria-hidden="true">'…
    113|         '<span class="codicon codicon-error aoi-icon" aria-hidden="tru…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/viewBadges813.test.tsx > 8.13: ViewBadgeMark > M3 без числа — только значок; число 0 выводится как есть (null и 0 различаются)
AssertionError: expected '<span class="view-badge" data-tone="o…' to be '<span class="view-badge" data-tone="o…' // Object.is equality
Expected: "<span class="view-badge" data-tone="ok" aria-hidden="true"><span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span></span>"
Received: "<span class="view-badge" data-tone="ok"><span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span></span>"
 ❯ src/components/session/viewBadges813.test.tsx:119:37
    117|   it('M3 без числа — только значок; число 0 выводится как есть (null и…
    118|     const one = render(<ViewBadgeMark badge={{ icon: 'pass', tone: 'ok…
    119|     expect(one.container.innerHTML).toBe(
       |                                     ^
    120|       '<span class="view-badge" data-tone="ok" aria-hidden="true">' +
    121|         '<span class="codicon codicon-pass aoi-icon" aria-hidden="true…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  13:55:36
   Duration  1.44s (transform 73ms, setup 0ms, collect 213ms, tests 30ms, environment 852ms, prepare 93ms)
```

### RUN-9063 — MUT-015 restored
- Время: 2026-11-26T12:55:38.472Z · длительность 2.6s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9063.log` (sha256 2fefc9a986a05c15)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/viewBadges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/viewBadges813.test.tsx (8 tests) 27ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  13:55:39
   Duration  1.53s (transform 79ms, setup 0ms, collect 239ms, tests 27ms, environment 883ms, prepare 91ms)
```

### MUT-015 — итог: viewBadges: ViewBadgeMark без aria-hidden
- HEAD: `0841a02`
- blob: `85c977631105fb706c051e89aa9ce5888bedb39c`
- Файл: `src/components/session/viewBadges.tsx` (sha256: 65eb4103adf450091639f22fd62dc3749494184e4c6dd01630b085bf5b3bab97 · sha256 до/после: 65eb4103adf4 / 65eb4103adf4)
- Мутация: `<span className="view-badge" data-tone={badge.tone} aria-hidden="true">` → `<span className="view-badge" data-tone={badge.tone}>`
- Команда: `npm test -- --run src/components/session/viewBadges813.test.tsx`
- Прогоны: baseline RUN-9061 (exit 0) · mutant RUN-9062 (exit 1) · restored RUN-9063 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-016 — AuditPanel: вердикт без подписи (начат)
### RUN-9064 — MUT-016 baseline
- Время: 2026-11-26T12:55:41.255Z · длительность 4.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9064.log` (sha256 caee145977e3a613)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1530ms
 ✓ src/App.icons84.test.tsx (12 tests) 1611ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  366ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  315ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:55:42
   Duration  3.38s (transform 628ms, setup 0ms, collect 1.12s, tests 3.14s, environment 1.63s, prepare 200ms)
```

### RUN-9065 — MUT-016 mutant
- Время: 2026-11-26T12:55:45.740Z · длительность 4.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9065.log` (sha256 7389a6f0f7215dfd)

```text
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 212ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 60ms
   × AuditPanel: корень и итог > A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 4 (папка агента не в счёт, процесс без задания) 44ms
   × AuditPanel: корень и итог > A4: ручной ввод корня на пустой сессии включает результаты: «Чисто», 0/0 25ms
   × AuditPanel: корень и итог > A5: пробелы вокруг корня игнорируются; пустая строка возвращает подсказку 56ms
AssertionError: expected 'Вердикт: ' to be 'Вердикт: Нарушения' // Object.is equality
AssertionError: expected 'Вердикт: ' to be 'Вердикт: Нарушения' // Object.is equality
 Test Files  2 failed (2)
      Tests  5 failed | 43 passed (48)
--- tail ---
                «orchestration» — Файл открыт инструментом чтение
              </span>
            </li>
            <li>
              <span
                class="audit-row"
                data-tone="ok"
              >[...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ verdict src/components/audit/AuditPanel.test.tsx:55:30
     53| const outsideBox = () => screen.getByLabelText(/Разрешённые пути вне п…
     54| const reqBox = () => screen.getByLabelText(/Обязательные действия \(по…
     55| const verdict = () => screen.getByText(/^Вердикт: /);
       |                              ^
     56| 
     57| const writeText = vi.fn();
 ❯ src/components/audit/AuditPanel.test.tsx:103:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  2 failed (2)
      Tests  5 failed | 43 passed (48)
   Start at  13:55:46
   Duration  3.54s (transform 693ms, setup 0ms, collect 1.25s, tests 3.29s, environment 1.75s, prepare 221ms)
```

### RUN-9066 — MUT-016 restored
- Время: 2026-11-26T12:55:50.366Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9066.log` (sha256 6e444146f7286be9)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1702ms
 ✓ src/App.icons84.test.tsx (12 tests) 1754ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  398ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  414ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:55:51
   Duration  3.78s (transform 730ms, setup 0ms, collect 1.25s, tests 3.46s, environment 1.89s, prepare 224ms)
```

### MUT-016 — итог: AuditPanel: вердикт без подписи
- HEAD: `0841a02`
- blob: `59f48f6474f565684c149c9b11393e3be997230a`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 79d15ac8f06a1633ac0bf110c796be2d6d87ac9dac37a6164af11ea7ed8a0bf2 · sha256 до/после: 79d15ac8f06a / 79d15ac8f06a)
- Мутация: `VERDICT_LABELS[packet.verdict]` → `''`
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Прогоны: baseline RUN-9064 (exit 0) · mutant RUN-9065 (exit 1) · restored RUN-9066 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 48 failed)**

### MUT-017 — AuditPanel: значок вердикта постоянный (начат)
### RUN-9067 — MUT-017 baseline
- Время: 2026-11-26T12:55:55.361Z · длительность 4.7s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9067.log` (sha256 242969d80b67cdce)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1672ms
 ✓ src/App.icons84.test.tsx (12 tests) 1755ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  433ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  383ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:55:56
   Duration  3.66s (transform 742ms, setup 0ms, collect 1.23s, tests 3.43s, environment 1.76s, prepare 205ms)
```

### RUN-9068 — MUT-017 mutant
- Время: 2026-11-26T12:56:00.182Z · длительность 4.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9068.log` (sha256 0c6fea1173d26aac)

```text
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 196ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 62ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-error aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-error aoi-icon' // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 46 passed (48)
--- tail ---
     78|   const span = first as HTMLElement;
     79|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     80|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     81|     `codicon codicon-${expectedName} aoi-icon`,
     82|   );
 ❯ src/App.icons84.test.tsx:269:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования
AssertionError: Аудит 7363ff4a verdict: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-error aoi-icon' // Object.is equality
Expected: "codicon codicon-error aoi-icon"
Received: "codicon codicon-pass aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:80:70
     78|   const span = first as HTMLElement;
     79|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     80|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     81|     `codicon codicon-${expectedName} aoi-icon`,
     82|   );
 ❯ src/App.icons84.test.tsx:508:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 46 passed (48)
   Start at  13:56:01
   Duration  3.42s (transform 603ms, setup 0ms, collect 1.12s, tests 3.21s, environment 1.72s, prepare 219ms)
```

### RUN-9069 — MUT-017 restored
- Время: 2026-11-26T12:56:04.712Z · длительность 4.6s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9069.log` (sha256 29c73a4b3aa90315)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1708ms
 ✓ src/App.icons84.test.tsx (12 tests) 1760ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  475ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  367ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:56:05
   Duration  3.60s (transform 640ms, setup 0ms, collect 1.14s, tests 3.47s, environment 1.72s, prepare 216ms)
```

### MUT-017 — итог: AuditPanel: значок вердикта постоянный
- HEAD: `0841a02`
- blob: `59f48f6474f565684c149c9b11393e3be997230a`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 79d15ac8f06a1633ac0bf110c796be2d6d87ac9dac37a6164af11ea7ed8a0bf2 · sha256 до/после: 79d15ac8f06a / 79d15ac8f06a)
- Мутация: `<Icon name={VERDICT_ICONS[packet.verdict]} />` → `<Icon name="pass" />`
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Прогоны: baseline RUN-9067 (exit 0) · mutant RUN-9068 (exit 1) · restored RUN-9069 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 48 failed)**

### MUT-018 — AuditPanel: data-verdict постоянный clean (начат)
### RUN-9070 — MUT-018 baseline
- Время: 2026-11-26T12:56:09.500Z · длительность 4.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9070.log` (sha256 002d19c8733cca5c)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1526ms
 ✓ src/App.icons84.test.tsx (12 tests) 1626ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  400ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  332ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:56:10
   Duration  3.37s (transform 612ms, setup 0ms, collect 1.06s, tests 3.15s, environment 1.66s, prepare 214ms)
```

### RUN-9071 — MUT-018 mutant
- Время: 2026-11-26T12:56:13.937Z · длительность 4.1s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9071.log` (sha256 447785ace0242721)

```text
   × AuditPanel: корень и итог > A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 4 (папка агента не в счёт, процесс без задания) 33ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 203ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 57ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: точный class значка: expected 'codicon codicon-error aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: точный class значка: expected 'codicon codicon-error aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
AssertionError: expected 'clean' to be 'violations' // Object.is equality
 Test Files  2 failed (2)
      Tests  3 failed | 45 passed (48)
--- tail ---
 ❯ expectElementIcon src/App.icons84.test.tsx:80:70
     78|   const span = first as HTMLElement;
     79|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     80|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     81|     `codicon codicon-${expectedName} aoi-icon`,
     82|   );
 ❯ src/App.icons84.test.tsx:508:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/audit/AuditPanel.test.tsx > AuditPanel: корень и итог > A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 4 (папка агента не в счёт, процесс без задания)
AssertionError: expected 'clean' to be 'violations' // Object.is equality
Expected: "violations"
Received: "clean"
 ❯ src/components/audit/AuditPanel.test.tsx:79:52
     77|     mount();
     78|     expect(verdict().textContent).toBe('Вердикт: Нарушения');
     79|     expect(verdict().getAttribute('data-verdict')).toBe('violations');
       |                                                    ^
     80|     expect(screen.getByText('Ошибок: 1 · Предупреждений: 4')).toBeTrut…
     81|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed (2)
      Tests  3 failed | 45 passed (48)
   Start at  13:56:14
   Duration  3.18s (transform 601ms, setup 0ms, collect 1.06s, tests 2.96s, environment 1.67s, prepare 201ms)
```

### RUN-9072 — MUT-018 restored
- Время: 2026-11-26T12:56:18.152Z · длительность 4.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9072.log` (sha256 3721014bd1d43f05)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1664ms
 ✓ src/App.icons84.test.tsx (12 tests) 1768ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  473ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  396ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:56:18
   Duration  3.59s (transform 563ms, setup 0ms, collect 1.08s, tests 3.43s, environment 1.74s, prepare 207ms)
```

### MUT-018 — итог: AuditPanel: data-verdict постоянный clean
- HEAD: `0841a02`
- blob: `59f48f6474f565684c149c9b11393e3be997230a`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 79d15ac8f06a1633ac0bf110c796be2d6d87ac9dac37a6164af11ea7ed8a0bf2 · sha256 до/после: 79d15ac8f06a / 79d15ac8f06a)
- Мутация: `data-verdict={packet.verdict}` → `data-verdict="clean"`
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Прогоны: baseline RUN-9070 (exit 0) · mutant RUN-9071 (exit 1) · restored RUN-9072 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 48 failed)**

### MUT-019 — AuditPanel: счёт предупреждений всегда 0 (начат)
### RUN-9073 — MUT-019 baseline
- Время: 2026-11-26T12:56:22.938Z · длительность 4.3s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9073.log` (sha256 d07867b6766a74e9)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1540ms
 ✓ src/App.icons84.test.tsx (12 tests) 1610ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  387ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  333ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:56:23
   Duration  3.38s (transform 598ms, setup 0ms, collect 1.10s, tests 3.15s, environment 1.69s, prepare 220ms)
```

### RUN-9074 — MUT-019 mutant
- Время: 2026-11-26T12:56:27.342Z · длительность 4.7s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9074.log` (sha256 205ede663e279380)

```text
   × AuditPanel: корень и итог > A2: итог по реальной сессии — «Нарушения», ошибок 1 (заявленный, но не прочитанный task-analysis), предупреждений 4 (папка агента не в счёт, процесс без задания) 41ms
   × AuditPanel: разделы > S3c: при другом корне агентская папка всё равно не нарушение, а файлы бывшего проекта — нарушения; строки совпадают с отчётом 57ms
   × AuditPanel: настройки меняют результат > F1: allowedOutside убирает обращения вне проекта: при чужом корне разрешён прежний корень — нарушений нет, итог как при верном корне 69ms
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 45 passed (48)
--- tail ---
                  ✔ 
                </span>
                «orchestration» — Файл открыт инструментом чтение
              </span>
            </li>
            <li>
              <span
                class="audit-row"
       ...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/AuditPanel.test.tsx:258:19
    256|     type(outsideBox(), 'f:/AI/Antigravity');
    257|     expect(rows('Нарушения')).toEqual([]);
    258|     expect(screen.getByText('Ошибок: 1 · Предупреждений: 4')).toBeTrut…
       |                   ^
    259|   });
    260|   it('F2: пустые строки и пробелы в списке разрешённых путей ничего не…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 45 passed (48)
   Start at  13:56:28
   Duration  3.65s (transform 595ms, setup 0ms, collect 1.13s, tests 3.57s, environment 1.71s, prepare 188ms)
```

### RUN-9075 — MUT-019 restored
- Время: 2026-11-26T12:56:32.068Z · длительность 4.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9075.log` (sha256 481c8ac1c3c419e9)

```text
 Test Files  2 passed (2)
      Tests  48 passed (48)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/AuditPanel.test.tsx (36 tests) 1533ms
 ✓ src/App.icons84.test.tsx (12 tests) 1709ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  414ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  353ms
 Test Files  2 passed (2)
      Tests  48 passed (48)
   Start at  13:56:32
   Duration  3.54s (transform 581ms, setup 0ms, collect 1.08s, tests 3.24s, environment 1.75s, prepare 258ms)
```

### MUT-019 — итог: AuditPanel: счёт предупреждений всегда 0
- HEAD: `0841a02`
- blob: `59f48f6474f565684c149c9b11393e3be997230a`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 79d15ac8f06a1633ac0bf110c796be2d6d87ac9dac37a6164af11ea7ed8a0bf2 · sha256 до/после: 79d15ac8f06a / 79d15ac8f06a)
- Мутация: `Предупреждений: ${packet.counts.warnings}` → `Предупреждений: 0`
- Команда: `npm test -- --run src/components/audit/AuditPanel.test.tsx src/App.icons84.test.tsx`
- Прогоны: baseline RUN-9073 (exit 0) · mutant RUN-9074 (exit 1) · restored RUN-9075 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 48 failed)**

### MUT-020 — SessionPane: сводка сабов только по щелчку (начат)
### RUN-9076 — MUT-020 baseline
- Время: 2026-11-26T12:56:36.801Z · длительность 4.9s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9076.log` (sha256 b21b6fd20b6bd5a5)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 2062ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  650ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  502ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:56:37
   Duration  4.02s (transform 385ms, setup 0ms, collect 694ms, tests 2.06s, environment 873ms, prepare 129ms)
```

### RUN-9077 — MUT-020 mutant
- Время: 2026-11-26T12:56:41.826Z · длительность 7.0s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9077.log` (sha256 b822c77fb652079d)

```text
   × 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки 16ms
   × 8.13: метка «Сабов» > S2 никто не требует внимания — значок pass, тон ok, без числа (99115745 только с подтверждённым сабом) 1015ms
   × 8.13: метка «Сабов» > S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой 29ms
   × 8.13: метка «Сабов» > S5 другая сессия — сразу новая загрузка и своя метка 1014ms
   × 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы» 1018ms
AssertionError: 99115745: expected 0 to be greater than 0
AssertionError: expected null not to be null
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected undefined to be '3' // Object.is equality
AssertionError: expected null not to be null
 Test Files  1 failed (1)
      Tests  5 failed | 5 passed (10)
--- tail ---
        </div>
        <div
          aria-label="Лента шагов"
          data-testid="stream"
          role="list"
        />
      </section>
    </div>
  </body>
</html>
 ❯ src/components/session/SessionPane.badges813.test.tsx:304:53
    302|     seed(details('99115745'));
    303|     render(<SessionPane />);
    304|     await waitFor(() => expect(badgeOf('Сабы')).not.toBeNull());
       |                                                     ^
    305|     const group = screen.getByRole('group', { name: 'Вид сессии' });
    306|     const buttons = within(group).getAllByRole('button');
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/@testing-library/dom/dist/wait-for.js:118:16
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 5 passed (10)
   Start at  13:56:42
   Duration  6.00s (transform 358ms, setup 0ms, collect 653ms, tests 4.29s, environment 735ms, prepare 100ms)
```

### RUN-9078 — MUT-020 restored
- Время: 2026-11-26T12:56:48.882Z · длительность 4.7s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9078.log` (sha256 3757f40bc3f85395)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1881ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  527ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  467ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:56:49
   Duration  3.71s (transform 394ms, setup 0ms, collect 684ms, tests 1.88s, environment 786ms, prepare 100ms)
```

### MUT-020 — итог: SessionPane: сводка сабов только по щелчку
- HEAD: `0841a02`
- blob: `fc84a4f8ac5a7043280d896cec59c25729c8b9e6`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 836fa5d2f4fd5de837e9a34f8fa96dd11d2592859114195bd0da8cdf7e35c36e · sha256 до/после: 836fa5d2f4fd / 836fa5d2f4fd)
- Мутация: `useOrchestratorReview(
    details,
    hasSubagentsTab,
  );` → `useOrchestratorReview(
    details,
    view === 'subagents',
  );`
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Прогоны: baseline RUN-9076 (exit 0) · mutant RUN-9077 (exit 1) · restored RUN-9078 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 10 failed)**

### MUT-021 — SessionPane: метки Аудита нет (начат)
### RUN-9079 — MUT-021 baseline
- Время: 2026-11-26T12:56:53.816Z · длительность 4.7s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9079.log` (sha256 abfd20026bf81216)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1969ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  584ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  466ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:56:54
   Duration  3.77s (transform 367ms, setup 0ms, collect 660ms, tests 1.97s, environment 776ms, prepare 92ms)
```

### RUN-9080 — MUT-021 mutant
- Время: 2026-11-26T12:56:58.610Z · длительность 8.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9080.log` (sha256 6869dc58e85468e6)

```text
   × 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно 1049ms
   × 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же 1030ms
   × 8.13: метка «Аудита» > B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка 1166ms
   × 8.13: метка «Аудита» > B4 метка следует за настройками «Аудита» (одно состояние на сессию): 7363ff4a без проверки процесса 70ms
   × 8.13: метка «Сабов» > S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой 1015ms
   × 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий) 1018ms
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null to deeply equal { tone: 'error', icon: 'error', …(1) }
AssertionError: expected null not to be null
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
 Test Files  1 failed (1)
      Tests  6 failed | 4 passed (10)
--- tail ---
        </div>
        <div
          aria-label="Лента шагов"
          data-testid="stream"
          role="list"
        />
      </section>
    </div>
  </body>
</html>
 ❯ src/components/session/SessionPane.badges813.test.tsx:279:60
    277|       seed(structuredClone(DEMO.sessions[id]));
    278|       const view = render(<SessionPane />);
    279|       await waitFor(() => expect(badgeOf('Аудит'), id).not.toBeNull());
       |                                                            ^
    280|       expect(within(screen.getByRole('group', { name: 'Вид сессии' }))…
    281|       expect(subsCalls(), id).toEqual([]);
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/@testing-library/dom/dist/wait-for.js:118:16
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 4 passed (10)
   Start at  13:56:59
   Duration  7.80s (transform 354ms, setup 0ms, collect 665ms, tests 5.99s, environment 809ms, prepare 96ms)
```

### RUN-9081 — MUT-021 restored
- Время: 2026-11-26T12:57:07.509Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9081.log` (sha256 5ae49740a827ca71)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1977ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  601ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  451ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:08
   Duration  3.76s (transform 347ms, setup 0ms, collect 636ms, tests 1.98s, environment 764ms, prepare 128ms)
```

### MUT-021 — итог: SessionPane: метки Аудита нет
- HEAD: `0841a02`
- blob: `fc84a4f8ac5a7043280d896cec59c25729c8b9e6`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 836fa5d2f4fd5de837e9a34f8fa96dd11d2592859114195bd0da8cdf7e35c36e · sha256 до/после: 836fa5d2f4fd / 836fa5d2f4fd)
- Мутация: `<ViewBadgeMark badge={auditMark} />` → `<ViewBadgeMark badge={null} />`
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Прогоны: baseline RUN-9079 (exit 0) · mutant RUN-9080 (exit 1) · restored RUN-9081 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 10 failed)**

### MUT-022 — SessionPane: метки поменяны местами (начат)
### RUN-9082 — MUT-022 baseline
- Время: 2026-11-26T12:57:12.500Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9082.log` (sha256 d40a5081d5c3d3c2)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1978ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  596ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  447ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:13
   Duration  3.76s (transform 356ms, setup 0ms, collect 641ms, tests 1.98s, environment 787ms, prepare 92ms)
```

### RUN-9083 — MUT-022 mutant
- Время: 2026-11-26T12:57:17.376Z · длительность 8.4s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9083.log` (sha256 f03863987645ed9e)

```text
   × 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно 1053ms
   × 8.13: метка «Аудита» > B2 метка = вердикт на самой вкладке «Аудит» (7363ff4a, 99115745, 75424907); после перехода метка та же 142ms
   × 8.13: метка «Аудита» > B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка 1148ms
   × 8.13: метка «Аудита» > B4 метка следует за настройками «Аудита» (одно состояние на сессию): 7363ff4a без проверки процесса 73ms
   × 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки 42ms
   × 8.13: метка «Сабов» > S2 никто не требует внимания — значок pass, тон ok, без числа (99115745 только с подтверждённым сабом) 28ms
   × 8.13: метка «Сабов» > S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой 1017ms
   × 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий) 1019ms
   × 8.13: метка «Сабов» > S5 другая сессия — сразу новая загрузка и своя метка 1025ms
   × 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы» 36ms
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
AssertionError: expected 'Сабов 5 · нужно посмотреть 5 · ошибок…' to be 'Вердикт: Нарушения · ошибок 1 · преду…' // Object.is equality
AssertionError: expected null not to be null
AssertionError: expected { tone: 'warning', …(2) } to deeply equal { tone: 'error', icon: 'error', …(1) }
AssertionError: 99115745: expected { tone: 'ok', icon: 'pass', text: '' } to deeply equal { tone: 'warning', …(2) }
AssertionError: expected 'Вердикт: Чисто · ошибок 0 · предупреж…' to be 'Сабов 1 · нужно посмотреть 0 · ошибок…' // Object.is equality
AssertionError: expected null not to be null
AssertionError: 1113c47e-fc8f-43b0-aece-699d1fd533b7: expected null not to be null
AssertionError: expected '' to be '3' // Object.is equality
AssertionError: expected 'Аудит3' to be 'Аудит' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed (10)
--- tail ---
    288|     render(<SessionPane />);
    289|     await waitFor(() => expect(readBadge('Сабы')?.text).toBe('3'));
       |                                                         ^
    290|     expect(subsCalls()).toHaveLength(1);
    291|     act(() => seed(details('16d2fec1')));
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/@testing-library/dom/dist/wait-for.js:118:16
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/components/session/SessionPane.badges813.test.tsx > 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы»
AssertionError: expected 'Аудит3' to be 'Аудит' // Object.is equality
Expected: "Аудит"
Received: "Аудит3"
 ❯ src/components/session/SessionPane.badges813.test.tsx:331:36
    329|     expect(buttons[0].textContent).toBe('Лента');
    330|     expect(buttons[2].textContent).toBe('Файлы');
    331|     expect(buttons[1].textContent).toBe('Аудит');
       |                                    ^
    332|     expect(buttons[3].textContent).toBe('Сабы3');
    333|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed (10)
   Start at  13:57:18
   Duration  7.38s (transform 363ms, setup 0ms, collect 660ms, tests 5.59s, environment 793ms, prepare 99ms)
```

### RUN-9084 — MUT-022 restored
- Время: 2026-11-26T12:57:25.840Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9084.log` (sha256 15327c5f22e724fb)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1898ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  584ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  469ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:26
   Duration  3.73s (transform 381ms, setup 0ms, collect 672ms, tests 1.90s, environment 814ms, prepare 106ms)
```

### MUT-022 — итог: SessionPane: метки поменяны местами
- HEAD: `0841a02`
- blob: `fc84a4f8ac5a7043280d896cec59c25729c8b9e6`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 836fa5d2f4fd5de837e9a34f8fa96dd11d2592859114195bd0da8cdf7e35c36e · sha256 до/после: 836fa5d2f4fd / 836fa5d2f4fd)
- Мутация: `const auditMark = auditBadge(audit.packet);
  const subagentsMark = subagentsBadge(reviewState);` → `const auditMark = subagentsBadge(reviewState);
  const subagentsMark = auditBadge(audit.packet);`
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Прогоны: baseline RUN-9082 (exit 0) · mutant RUN-9083 (exit 1) · restored RUN-9084 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 10 failed)**

### MUT-023 — SessionPane: подсказка без названия, пока метки нет (начат)
### RUN-9085 — MUT-023 baseline
- Время: 2026-11-26T12:57:30.869Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9085.log` (sha256 bd9ce31b475ecf41)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1982ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  596ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  454ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:31
   Duration  3.79s (transform 352ms, setup 0ms, collect 645ms, tests 1.98s, environment 807ms, prepare 109ms)
```

### RUN-9086 — MUT-023 mutant
- Время: 2026-11-26T12:57:35.788Z · длительность 4.8s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9086.log` (sha256 f39e3acf896747d5)

```text
   × 8.13: метка «Аудита» > B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка 123ms
AssertionError: expected null to be 'Аудит' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
--- tail ---
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  439ms
   ✓ 8.13: метка «Сабов» > S2 никто не требует внимания — значок pass, тон ok, без числа (99115745 только с подтверждённым сабом) 40ms
   ✓ 8.13: метка «Сабов» > S3 пока сводка грузится и при ошибке загрузки — метки нет, подсказка «Сабы»; вкладка «Аудит» со своей меткой 70ms
   ✓ 8.13: метка «Сабов» > S4 у сессий без сабов нет ни вкладки «Сабы», ни загрузки сводки (7 демо-сессий) 176ms
   ✓ 8.13: метка «Сабов» > S5 другая сессия — сразу новая загрузка и своя метка 64ms
   ✓ 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы» 35ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.badges813.test.tsx > 8.13: метка «Аудита» > B3 пока файлы правил проекта читаются — метки нет, подсказка «Аудит»; после ответа — метка
AssertionError: expected null to be 'Аудит' // Object.is equality
- Expected: 
"Аудит"
+ Received: 
null
 ❯ src/components/session/SessionPane.badges813.test.tsx:163:48
    161|     });
    162|     expect(badgeOf('Аудит')).toBeNull();
    163|     expect(tab('Аудит').getAttribute('title')).toBe('Аудит');
       |                                                ^
    164|     await act(async () => {
    165|       gate.resolve();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  13:57:36
   Duration  3.78s (transform 372ms, setup 0ms, collect 661ms, tests 1.94s, environment 802ms, prepare 120ms)
```

### RUN-9087 — MUT-023 restored
- Время: 2026-11-26T12:57:40.620Z · длительность 4.9s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9087.log` (sha256 c5b67a24a0e5e646)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1945ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  572ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  480ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:41
   Duration  3.80s (transform 371ms, setup 0ms, collect 703ms, tests 1.94s, environment 817ms, prepare 109ms)
```

### MUT-023 — итог: SessionPane: подсказка без названия, пока метки нет
- HEAD: `0841a02`
- blob: `fc84a4f8ac5a7043280d896cec59c25729c8b9e6`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 836fa5d2f4fd5de837e9a34f8fa96dd11d2592859114195bd0da8cdf7e35c36e · sha256 до/после: 836fa5d2f4fd / 836fa5d2f4fd)
- Мутация: `title={auditMark?.title ?? 'Аудит'}` → `title={auditMark?.title}`
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Прогоны: baseline RUN-9085 (exit 0) · mutant RUN-9086 (exit 1) · restored RUN-9087 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-024 — SessionPane: подпись без span.view-switch__label (начат)
### RUN-9088 — MUT-024 baseline
- Время: 2026-11-26T12:57:45.702Z · длительность 4.6s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9088.log` (sha256 9d62aa265ed492b7)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 1865ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  562ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  417ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:46
   Duration  3.58s (transform 344ms, setup 0ms, collect 628ms, tests 1.87s, environment 747ms, prepare 95ms)
```

### RUN-9089 — MUT-024 mutant
- Время: 2026-11-26T12:57:50.351Z · длительность 4.6s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9089.log` (sha256 17cf5bdceab8cac6)

```text
   × 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы» 35ms
AssertionError: expected [ undefined, 'Аудит', 'Файлы', 'Сабы' ] to deeply equal [ 'Лента', 'Аудит', 'Файлы', 'Сабы' ]
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
--- tail ---
     → expected [ undefined, 'Аудит', 'Файлы', 'Сабы' ] to deeply equal [ 'Лента', 'Аудит', 'Файлы', 'Сабы' ]
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.badges813.test.tsx > 8.13: вкладки вида > T1 подпись каждой вкладки — span.view-switch__label сразу после значка; имена кнопок прежние; подсказки «Лента» и «Файлы»
AssertionError: expected [ undefined, 'Аудит', 'Файлы', 'Сабы' ] to deeply equal [ 'Лента', 'Аудит', 'Файлы', 'Сабы' ]
- Expected
+ Received
  [
-   "Лента",
+   undefined,
    "Аудит",
    "Файлы",
    "Сабы",
  ]
 ❯ src/components/session/SessionPane.badges813.test.tsx:307:85
    305|     const group = screen.getByRole('group', { name: 'Вид сессии' });
    306|     const buttons = within(group).getAllByRole('button');
    307|     expect(buttons.map((b) => b.querySelector('.view-switch__label')?.…
       |                                                                                     ^
    308|       'Лента',
    309|       'Аудит',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  13:57:51
   Duration  3.66s (transform 331ms, setup 0ms, collect 603ms, tests 1.90s, environment 802ms, prepare 90ms)
```

### RUN-9090 — MUT-024 restored
- Время: 2026-11-26T12:57:55.059Z · длительность 4.9s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9090.log` (sha256 34f0f26f74a5ee77)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/session/SessionPane.badges813.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/session/SessionPane.badges813.test.tsx (10 tests) 2052ms
   ✓ 8.13: метка «Аудита» > B1 у всех 12 демо-сессий метка на «Ленте» = вердикт и счёт aoi_audit; вкладку «Аудит» открывать не нужно  634ms
   ✓ 8.13: метка «Сабов» > S1 у 5 оркестраторов сводка грузится сразу при открытии (один раз; у посредников — вторым вызовом их сабы), метка = «нужно посмотреть», подсказка = строка сводки  457ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  13:57:55
   Duration  3.89s (transform 362ms, setup 0ms, collect 651ms, tests 2.05s, environment 845ms, prepare 98ms)
```

### MUT-024 — итог: SessionPane: подпись без span.view-switch__label
- HEAD: `0841a02`
- blob: `fc84a4f8ac5a7043280d896cec59c25729c8b9e6`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 836fa5d2f4fd5de837e9a34f8fa96dd11d2592859114195bd0da8cdf7e35c36e · sha256 до/после: 836fa5d2f4fd / 836fa5d2f4fd)
- Мутация: `<span className="view-switch__label">Лента</span>` → `Лента`
- Команда: `npm test -- --run src/components/session/SessionPane.badges813.test.tsx`
- Прогоны: baseline RUN-9088 (exit 0) · mutant RUN-9089 (exit 1) · restored RUN-9090 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### RUN-9091 — step 8.13 demo stand measure
- Время: 2026-11-26T12:58:21.367Z · длительность 15.5s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\97c8d054-5bee-42e0-bc1a-2ac9788c9198\scratch\measure_813.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9091.log` (sha256 cda18d2742089dbf)

```text
          "pressed": "false",
          "width": 52,
          "widthExact": 52.47,
          "height": 29,
          "heightExact": 29.39,
          "padding": "5px 6px",
          "whiteSpace": "nowrap",
          "labelPosition": "absolute",
          "labelWidth": "1px",
          "badgeColor": "rgb(138, 90, 0)"
        }
      ],
      "page": {
        "clientWidth": 320,
        "scrollWidth": 320,
        "clientHeight": 700,
        "scrollHeight": 700,
        "horizontalOverflow": false
      },
      "fontsLoaded": true,
      "pageErrors": [],
      "consoleErrors": []
    }
  ]
}
```

### RUN-9092 — capture UNIT_RESULTS.md
- Время: 2026-11-26T12:58:51.643Z · длительность 138.2s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9092.log` (sha256 fec91377fca0fe1b)

```text
 Test Files  280 passed (280)
      Tests  4598 passed (4598)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  12317ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1969ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  12827ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5010ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7039ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3584ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3573ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1195ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1007ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3984ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4248ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4161ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  629ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  725ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  733ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  770ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  754ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  749ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  610ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  642ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  357ms
 Test Files  280 passed (280)
      Tests  4598 passed (4598)
   Start at  13:58:52
   Duration  137.14s (transform 12.97s, setup 0ms, collect 50.86s, tests 443.75s, environment 105.94s, prepare 42.31s)
```

### RUN-9093 — capture RUST_RESULTS.md
- Время: 2026-11-26T13:01:09.880Z · длительность 5.1s
- HEAD: `0841a02` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9093.log` (sha256 b62be471eca47022)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9094 — step 8.13 verify_task
- Время: 2026-11-26T13:02:20.414Z · длительность 0.8s
- HEAD: `1ffd801` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base d2226cd`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9094.log` (sha256 fead3fbd33a45d34)

```text
Задача d2226cd..1ffd801 · последний коммит с кодом 0841a02
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-9011 на c3a9ae6: exit 1, 4565 passed, 33 failed
✔ Зелёный гейт [UNIT]: RUN-9018 на 0841a02: 4598 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9013 на 0841a02: exit 0
✔ Обязательная команда «npm run build»: RUN-9014 на 0841a02: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9092 на 0841a02: 4598 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 0841a02: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-016, MUT-017, MUT-018, MUT-019 (4/4 разных KILLED на текущей версии, на 0841a02: MUT-016, MUT-017, MUT-018, MUT-019)
✔ Мутации [src/components/audit/verdictLabels.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на 0841a02: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-020, MUT-021, MUT-022, MUT-023, MUT-024 (5/4 разных KILLED на текущей версии, на 0841a02: MUT-020, MUT-021, MUT-022, MUT-023, MUT-024)
✔ Мутации [src/components/session/viewBadges.tsx]: MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015 (7/4 разных KILLED на текущей версии, на 0841a02: MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 83
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

