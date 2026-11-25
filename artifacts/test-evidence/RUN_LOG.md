# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-25T09:13:10.296Z, HEAD `fc434f8`

### RUN-8423 — step-8.7 step0 red npm test
- Время: 2026-11-25T09:13:23.001Z · длительность 125.2s
- HEAD: `9452a39` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8423.log` (sha256 ab686323bf57fcbc)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 421ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 161ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 87ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ готово» (tone undefined) 19ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone undefined) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone error) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone warning) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone null) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ » (tone ok) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔  два» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔» (tone undefined) 5ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔x» (tone undefined) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «— не применимо» (tone na) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «[ошибка] шаг 3» (tone error) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «x ✔ a» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 2ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 35ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 295ms
   × App.css 8.2 — 4.8: узкое окно @media (max-width: 759px) (п.2.6) > в файле ровно два @media-блока — (max-width: 879px) из 8.7 и (max-width: 759px) последним, оба после всех правил верхнего уровня; правила с условием лежат только в них 12ms
   × App.css 8.1 — 4.4: боковая панель (п.2.3) > .sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr)) (8.7), поле поиска занимает всю ширину (grid-column: 1 / -1) 10ms
   × App.css 8.7 — правки по дизайн-разбору > F1 .sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr)), остальное как было; поле поиска на всю ширину 12ms
   × App.css 8.7 — правки по дизайн-разбору > F2 строка сессии без переключателя сдвинута на ширину переключателя + зазор (18 + 2 = 20 px), правило сразу перед .tree-row:hover 3ms
   × App.css 8.7 — правки по дизайн-разбору > F3 заголовок карточки шага: своё правило сразу после .step-card — без фона и рамок шапки окна, только линия снизу 1ms
   × App.css 8.7 — правки по дизайн-разбору > F4 «Файлы»: заголовок с путём — мелкий моноширинный приглушённый 2ms
   × App.css 8.7 — правки по дизайн-разбору > F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row 1ms
   × App.css 8.7 — правки по дизайн-разбору > F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа 1ms
   × App.css 8.7 — правки по дизайн-разбору > F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла 1ms
   × App.css 8.5 — 4.1: неизменяемые правила и целостность файла > целостность: 4 color-mix(, @media (max-width: 879px) из 8.7 и @media (max-width: 759px) последним блоком файла, 11 правил с aoi-icon 14ms
   × App.css 8.4 — 5.8: целостность файла > правил с aoi-icon ровно 9 (8.7: +3 цвета значков отметок, +1 значок кнопок шапки в @media (max-width: 879px)), правил с codicon без aoi-icon нет 12ms
   × App.css 8.6 — отступ вкладок при ширине строки ≤214px > D3 блок (max-width: 359px) и прочие @-блоки не меняются 10ms
AssertionError: 7363ff4a: три узла в «✔ «PROJECT_RULES.md» — Файл открыт инстр»: expected '✔ «PROJECT_RULES.md» — Файл открыт ин…' to have a length of 3 but got 1
AssertionError: 75424907: три узла в «✔ «PROJECT_RULES.md» — Файл открыт инстр»: expected '✔ «PROJECT_RULES.md» — Файл открыт ин…' to have a length of 3 but got 1
AssertionError: процесс: три узла в «✘ [предупреждение] Сверка хешей тестов в»: expected '✘ [предупреждение] Сверка хешей тесто…' to have a length of 3 but got 1
AssertionError: expected null to be 'Свернуть панель сессий' // Object.is equality
AssertionError: заявление: три узла в «✔ src/calc.mjs (шаг саба 3) — Файл запис»: expected '✔ src/calc.mjs (шаг саба 3) — Файл за…' to have a length of 3 but got 1
AssertionError: expected '1fr 1fr' to be 'repeat(auto-fit, minmax(122px, 1fr))' // Object.is equality
AssertionError: expected [ '(max-width: 759px)' ] to deeply equal [ '(max-width: 879px)', …(1) ]
AssertionError: expected [ { media: null, …(5) }, …(4) ] to have a length of 9 but got 5
AssertionError: expected [ '(max-width: 759px)' ] to deeply equal [ '(max-width: 879px)', …(1) ]
AssertionError: expected [ …(3) ] to deeply equal [ …(4) ]
AssertionError: expected [ [ 'display', 'grid' ], …(2) ] to deeply equal [ [ 'display', 'grid' ], …(2) ]
AssertionError: верх: .sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row: expected [] to have a length of 1 but got +0
AssertionError: верх: article.step-card > header: expected [] to have a length of 1 but got +0
AssertionError: expected [ [ 'overflow-wrap', 'anywhere' ] ] to deeply equal [ [ 'margin', '8px 0 4px' ], …(5) ]
AssertionError: верх: .audit-row:has(> .audit-mark): expected [] to have a length of 1 but got +0
AssertionError: expected [] to deeply equal [ '.app-header > p', …(2) ]
AssertionError: expected [ …(3) ] to deeply equal [ …(4) ]
 Test Files  7 failed | 253 passed (260)
      Tests  34 failed | 4335 passed (4369)
--- tail ---
    139|     expect(inside[0].decls).toEqual([['display', 'none']]);
    140|     expect(inside[1].decls).toEqual(HIDE);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/34]⎯
 FAIL  tests/app_css87.test.ts > App.css 8.7 — правки по дизайн-разбору > F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла
AssertionError: expected [ …(3) ] to deeply equal [ …(4) ]
- Expected
+ Received
  [
    "@container (max-width: 359px)",
    "@container (max-width: 214px)",
-   "@media (max-width: 879px)",
    "@media (max-width: 759px)",
  ]
 ❯ tests/app_css87.test.ts:147:37
    145| 
    146|   it('F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), о…
    147|     expect(blocks.map((b) => b.at)).toEqual([
       |                                     ^
    148|       '@container (max-width: 359px)',
    149|       '@container (max-width: 214px)',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/34]⎯
 Test Files  7 failed | 253 passed (260)
      Tests  34 failed | 4335 passed (4369)
   Start at  10:13:23
   Duration  124.21s (transform 11.21s, setup 0ms, collect 44.57s, tests 330.32s, environment 86.00s, prepare 37.49s)
```

### RUN-8424 — step-8.7 step0 cargo test
- Время: 2026-11-25T09:15:28.458Z · длительность 5.3s
- HEAD: `9452a39` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8424.log` (sha256 65031431d7b806f5)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p3_two_pairs_in_a_row_are_not_stripped ... ok
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p4_timestamp_values_empty_arbitrary_and_trailing_cr ... ok
test p5_short_timestamp_responses_return_no_content_without_panic ... ok
test p7a_content_lines_with_timestamp_prefixes_preserved_without_response_timestamps ... ok
test p6_timestamps_before_non_full_or_error_responses_give_no_content ... ok
test p7b_content_lines_with_timestamp_prefixes_preserved_with_response_timestamps ... ok
test p8_view_file_plain_is_full_and_with_timestamps_is_rejected ... ok
test p9_read_with_timestamps_then_edit_file_and_intermediate_snapshot ... ok
test p1b_length_limit_applies_after_stripping_timestamps ... ok
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8425 — step-8.7 typecheck
- Время: 2026-11-25T09:17:43.643Z · длительность 6.8s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8425.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8426 — step-8.7 build
- Время: 2026-11-25T09:17:50.629Z · длительность 9.1s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8426.log` (sha256 a2a7b856dca44474)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 98 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-BUAkA2qL.css     48.12 kB │ gzip:   9.63 kB
dist/assets/index-CRw0LeC0.js     490.85 kB │ gzip: 153.03 kB
✓ built in 1.85s
```

### RUN-8427 — step-8.7 cargo fmt
- Время: 2026-11-25T09:17:59.852Z · длительность 0.7s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8427.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8428 — step-8.7 cargo clippy
- Время: 2026-11-25T09:18:00.659Z · длительность 0.7s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8428.log` (sha256 7ea9ff7442106040)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.57s
```

### RUN-8429 — step-8.7 cargo test
- Время: 2026-11-25T09:18:01.619Z · длительность 5.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8429.log` (sha256 8965e9f942f75d05)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p3_two_pairs_in_a_row_are_not_stripped ... ok
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p5_short_timestamp_responses_return_no_content_without_panic ... ok
test p7a_content_lines_with_timestamp_prefixes_preserved_without_response_timestamps ... ok
test p6_timestamps_before_non_full_or_error_responses_give_no_content ... ok
test p7b_content_lines_with_timestamp_prefixes_preserved_with_response_timestamps ... ok
test p4_timestamp_values_empty_arbitrary_and_trailing_cr ... ok
test p8_view_file_plain_is_full_and_with_timestamps_is_rejected ... ok
test p9_read_with_timestamps_then_edit_file_and_intermediate_snapshot ... ok
test p1b_length_limit_applies_after_stripping_timestamps ... ok
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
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

### RUN-8430 — step-8.7 npm test
- Время: 2026-11-25T09:18:07.176Z · длительность 124.8s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8430.log` (sha256 8cd3218fefb44fbf)

```text
 Test Files  260 passed (260)
      Tests  4369 passed (4369)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4165ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  660ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4642ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4696ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6661ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3520ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3421ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1222ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  938ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3821ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3851ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4042ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  636ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  756ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  723ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  727ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  767ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  746ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  543ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  628ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  362ms
 Test Files  260 passed (260)
      Tests  4369 passed (4369)
   Start at  10:18:08
   Duration  123.73s (transform 11.08s, setup 0ms, collect 44.05s, tests 331.75s, environment 84.71s, prepare 37.17s)
```

### MUT-001 — App.css: grid 1fr 1fr (начат)
### RUN-8431 — MUT-001 baseline
- Время: 2026-11-25T09:21:54.988Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8431.log` (sha256 a585ccfcadc55745)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 7ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:21:55
   Duration  340ms (transform 35ms, setup 0ms, collect 39ms, tests 7ms, environment 0ms, prepare 91ms)
```

### RUN-8432 — MUT-001 mutant
- Время: 2026-11-25T09:21:56.330Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8432.log` (sha256 7e5e99287c25bc6f)

```text
   × App.css 8.7 — правки по дизайн-разбору > F1 .sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr)), остальное как было; поле поиска на всю ширину 8ms
AssertionError: expected [ [ 'display', 'grid' ], …(2) ] to deeply equal [ [ 'display', 'grid' ], …(2) ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
@@ -3,11 +3,11 @@
      "display",
      "grid",
    ],
    [
      "grid-template-columns",
-     "repeat(auto-fit, minmax(122px, 1fr))",
+     "1fr 1fr",
    ],
    [
      "gap",
      "6px",
    ],
 ❯ tests/app_css87.test.ts:74:44
     72| describe('App.css 8.7 — правки по дизайн-разбору', () => {
     73|   it('F1 .sidebar-controls: сетка repeat(auto-fit, minmax(122px, 1fr))…
     74|     expect(one('.sidebar-controls').decls).toEqual([
       |                                            ^
     75|       ['display', 'grid'],
     76|       ['grid-template-columns', 'repeat(auto-fit, minmax(122px, 1fr))'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  10:21:57
   Duration  357ms (transform 33ms, setup 0ms, collect 36ms, tests 12ms, environment 0ms, prepare 84ms)
```

### RUN-8433 — MUT-001 restored
- Время: 2026-11-25T09:21:57.686Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8433.log` (sha256 7450e38ec022885f)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:21:58
   Duration  351ms (transform 35ms, setup 0ms, collect 36ms, tests 6ms, environment 0ms, prepare 94ms)
```

### MUT-001 — итог: App.css: grid 1fr 1fr
- HEAD: `45740f2`
- blob: `8eb190b4d2c7fe50b9811a0434c658f16ac097c9`
- Файл: `src/App.css` (sha256: cf2418c5c71c892e935dc571ff05bf6eb2bab789d76006349324838a9d1f8d4b · sha256 до/после: cf2418c5c71c / cf2418c5c71c)
- Мутация: `grid-template-columns: repeat(auto-fit, minmax(122px, 1fr));` → `grid-template-columns: 1fr 1fr;`
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Прогоны: baseline RUN-8431 (exit 0) · mutant RUN-8432 (exit 1) · restored RUN-8433 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-002 — App.css: remove treeitem leaf indent rule (начат)
### RUN-8434 — MUT-002 baseline
- Время: 2026-11-25T09:21:59.251Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8434.log` (sha256 71e6961eb3287b76)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 7ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:00
   Duration  346ms (transform 32ms, setup 0ms, collect 35ms, tests 7ms, environment 0ms, prepare 96ms)
```

### RUN-8435 — MUT-002 mutant
- Время: 2026-11-25T09:22:00.620Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8435.log` (sha256 b5f3e46100d1efd7)

```text
   × App.css 8.7 — правки по дизайн-разбору > F2 строка сессии без переключателя сдвинута на ширину переключателя + зазор (18 + 2 = 20 px), правило сразу перед .tree-row:hover 8ms
AssertionError: верх: .sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row: expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ App.css 8.7 — правки по дизайн-разбору > F3 заголовок карточки шага: своё правило сразу после .step-card — без фона и рамок шапки окна, только линия снизу 1ms
   ✓ App.css 8.7 — правки по дизайн-разбору > F4 «Файлы»: заголовок с путём — мелкий моноширинный приглушённый 0ms
   ✓ App.css 8.7 — правки по дизайн-разбору > F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row 1ms
   ✓ App.css 8.7 — правки по дизайн-разбору > F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа 0ms
   ✓ App.css 8.7 — правки по дизайн-разбору > F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css87.test.ts > App.css 8.7 — правки по дизайн-разбору > F2 строка сессии без переключателя сдвинута на ширину переключателя + зазор (18 + 2 = 20 px), правило сразу перед .tree-row:hover
AssertionError: верх: .sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row: expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ one tests/app_css87.test.ts:45:40
     43| const one = (sel: string, at: string | null = null): R => {
     44|   const m = rules.filter((r) => r.sel === sel && r.at === at);
     45|   expect(m, `${at ?? 'верх'}: ${sel}`).toHaveLength(1);
       |                                        ^
     46|   return m[0];
     47| };
 ❯ tests/app_css87.test.ts:83:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  10:22:01
   Duration  348ms (transform 33ms, setup 0ms, collect 36ms, tests 14ms, environment 0ms, prepare 83ms)
```

### RUN-8436 — MUT-002 restored
- Время: 2026-11-25T09:22:01.955Z · длительность 1.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8436.log` (sha256 e3626f5e0b29af01)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:02
   Duration  333ms (transform 32ms, setup 0ms, collect 34ms, tests 6ms, environment 0ms, prepare 98ms)
```

### MUT-002 — итог: App.css: remove treeitem leaf indent rule
- HEAD: `45740f2`
- blob: `8eb190b4d2c7fe50b9811a0434c658f16ac097c9`
- Файл: `src/App.css` (sha256: cf2418c5c71c892e935dc571ff05bf6eb2bab789d76006349324838a9d1f8d4b · sha256 до/после: cf2418c5c71c / cf2418c5c71c)
- Мутация: `.sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row {
  margin-left: 20px;
}` → `/* removed */`
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Прогоны: baseline RUN-8434 (exit 0) · mutant RUN-8435 (exit 1) · restored RUN-8436 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-003 — App.css: step-card header panel background (начат)
### RUN-8437 — MUT-003 baseline
- Время: 2026-11-25T09:22:03.435Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8437.log` (sha256 584093820ea76641)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:04
   Duration  328ms (transform 32ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 92ms)
```

### RUN-8438 — MUT-003 mutant
- Время: 2026-11-25T09:22:04.864Z · длительность 1.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8438.log` (sha256 7b9df91304117996)

```text
   × App.css 8.7 — правки по дизайн-разбору > F3 заголовок карточки шага: своё правило сразу после .step-card — без фона и рамок шапки окна, только линия снизу 8ms
AssertionError: expected [ [ 'margin-bottom', '6px' ], …(3) ] to deeply equal [ [ 'margin-bottom', '6px' ], …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
AssertionError: expected [ [ 'margin-bottom', '6px' ], …(3) ] to deeply equal [ [ 'margin-bottom', '6px' ], …(3) ]
- Expected
+ Received
@@ -11,8 +11,8 @@
      "border-bottom",
      "1px solid var(--aoi-border)",
    ],
    [
      "background",
-     "transparent",
+     "var(--aoi-bg-panel)",
    ],
  ]
 ❯ tests/app_css87.test.ts:93:34
     91| 
     92|   it('F3 заголовок карточки шага: своё правило сразу после .step-card …
     93|     expect(one(CARD_HEAD).decls).toEqual([
       |                                  ^
     94|       ['margin-bottom', '6px'],
     95|       ['padding', '0 0 6px'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  10:22:05
   Duration  350ms (transform 33ms, setup 0ms, collect 36ms, tests 15ms, environment 0ms, prepare 92ms)
```

### RUN-8439 — MUT-003 restored
- Время: 2026-11-25T09:22:06.180Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8439.log` (sha256 f1a2a504e14b59de)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:06
   Duration  356ms (transform 34ms, setup 0ms, collect 34ms, tests 6ms, environment 0ms, prepare 96ms)
```

### MUT-003 — итог: App.css: step-card header panel background
- HEAD: `45740f2`
- blob: `8eb190b4d2c7fe50b9811a0434c658f16ac097c9`
- Файл: `src/App.css` (sha256: cf2418c5c71c892e935dc571ff05bf6eb2bab789d76006349324838a9d1f8d4b · sha256 до/после: cf2418c5c71c / cf2418c5c71c)
- Мутация: `article.step-card > header {
  margin-bottom: 6px;
  padding: 0 0 6px;
  border-bottom: 1px solid var(--aoi-border);
  background: transparent;
}` → `article.step-card > header {
  margin-bottom: 6px;
  padding: 0 0 6px;
  border-bottom: 1px solid var(--aoi-border);
  background: var(--aoi-bg-panel);
}`
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Прогоны: baseline RUN-8437 (exit 0) · mutant RUN-8438 (exit 1) · restored RUN-8439 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-004 — App.css: remove audit-row:has(audit-mark) (начат)
### RUN-8440 — MUT-004 baseline
- Время: 2026-11-25T09:22:07.745Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8440.log` (sha256 feba52c27041253e)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:08
   Duration  329ms (transform 33ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 94ms)
```

### RUN-8441 — MUT-004 mutant
- Время: 2026-11-25T09:22:09.069Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8441.log` (sha256 71f1bdf7b796bbf5)

```text
   × App.css 8.7 — правки по дизайн-разбору > F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row 7ms
AssertionError: верх: .audit-row:has(> .audit-mark): expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ App.css 8.7 — правки по дизайн-разбору > F4 «Файлы»: заголовок с путём — мелкий моноширинный приглушённый 0ms
   × App.css 8.7 — правки по дизайн-разбору > F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row 7ms
     → верх: .audit-row:has(> .audit-mark): expected [] to have a length of 1 but got +0
   ✓ App.css 8.7 — правки по дизайн-разбору > F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа 1ms
   ✓ App.css 8.7 — правки по дизайн-разбору > F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css87.test.ts > App.css 8.7 — правки по дизайн-разбору > F5 отметки строк: строка с отметкой — position: relative, символ скрыт визуально, цвета значков по токенам; пять правил подряд сразу перед button.audit-row
AssertionError: верх: .audit-row:has(> .audit-mark): expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ one tests/app_css87.test.ts:45:40
     43| const one = (sel: string, at: string | null = null): R => {
     44|   const m = rules.filter((r) => r.sel === sel && r.at === at);
     45|   expect(m, `${at ?? 'верх'}: ${sel}`).toHaveLength(1);
       |                                        ^
     46|   return m[0];
     47| };
 ❯ tests/app_css87.test.ts:126:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  10:22:09
   Duration  355ms (transform 34ms, setup 0ms, collect 36ms, tests 12ms, environment 0ms, prepare 107ms)
```

### RUN-8442 — MUT-004 restored
- Время: 2026-11-25T09:22:10.416Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8442.log` (sha256 5db8f928187e3860)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 7ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:11
   Duration  365ms (transform 39ms, setup 0ms, collect 43ms, tests 7ms, environment 0ms, prepare 113ms)
```

### MUT-004 — итог: App.css: remove audit-row:has(audit-mark)
- HEAD: `45740f2`
- blob: `8eb190b4d2c7fe50b9811a0434c658f16ac097c9`
- Файл: `src/App.css` (sha256: cf2418c5c71c892e935dc571ff05bf6eb2bab789d76006349324838a9d1f8d4b · sha256 до/после: cf2418c5c71c / cf2418c5c71c)
- Мутация: `.audit-row:has(> .audit-mark) {
  position: relative;
}` → `/* removed */`
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Прогоны: baseline RUN-8440 (exit 0) · mutant RUN-8441 (exit 1) · restored RUN-8442 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-005 — App.css: 879px subtitle visible (начат)
### RUN-8443 — MUT-005 baseline
- Время: 2026-11-25T09:22:11.964Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8443.log` (sha256 77e890eb26111f17)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:12
   Duration  381ms (transform 33ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 106ms)
```

### RUN-8444 — MUT-005 mutant
- Время: 2026-11-25T09:22:13.379Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8444.log` (sha256 c94eff742fbc4cd7)

```text
   × App.css 8.7 — правки по дизайн-разбору > F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа 7ms
AssertionError: expected [ [ 'display', 'block' ] ] to deeply equal [ [ 'display', 'none' ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ App.css 8.7 — правки по дизайн-разбору > F7 @-блоки: (max-width: 879px) сразу перед (max-width: 759px), оба в конце файла 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css87.test.ts > App.css 8.7 — правки по дизайн-разбору > F6 @media (max-width: 879px): ровно три правила — без подзаголовка, подписи кнопок скрыты визуально, у значка нет отступа справа
AssertionError: expected [ [ 'display', 'block' ] ] to deeply equal [ [ 'display', 'none' ] ]
- Expected
+ Received
  [
    [
      "display",
-     "none",
+     "block",
    ],
  ]
 ❯ tests/app_css87.test.ts:139:29
    137|     const inside = rules.filter((r) => r.at === M879);
    138|     expect(inside.map((r) => r.sel)).toEqual([HEAD_P, LABEL, HEAD_ICON…
    139|     expect(inside[0].decls).toEqual([['display', 'none']]);
       |                             ^
    140|     expect(inside[1].decls).toEqual(HIDE);
    141|     expect(inside[2].decls).toEqual([['margin-right', '0']]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  10:22:14
   Duration  364ms (transform 33ms, setup 0ms, collect 36ms, tests 13ms, environment 0ms, prepare 85ms)
```

### RUN-8445 — MUT-005 restored
- Время: 2026-11-25T09:22:14.720Z · длительность 1.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8445.log` (sha256 6e2705083f6a5086)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css87.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css87.test.ts (7 tests) 16ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  10:22:15
   Duration  347ms (transform 33ms, setup 0ms, collect 38ms, tests 16ms, environment 0ms, prepare 99ms)
```

### MUT-005 — итог: App.css: 879px subtitle visible
- HEAD: `45740f2`
- blob: `8eb190b4d2c7fe50b9811a0434c658f16ac097c9`
- Файл: `src/App.css` (sha256: cf2418c5c71c892e935dc571ff05bf6eb2bab789d76006349324838a9d1f8d4b · sha256 до/после: cf2418c5c71c / cf2418c5c71c)
- Мутация: `.app-header > p {
    display: none;
  }` → `.app-header > p {
    display: block;
  }`
- Команда: `npm test -- --run tests/app_css87.test.ts`
- Прогоны: baseline RUN-8443 (exit 0) · mutant RUN-8444 (exit 1) · restored RUN-8445 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-006 — App.tsx: no title on left toggle button (начат)
### RUN-8446 — MUT-006 baseline
- Время: 2026-11-25T09:22:16.294Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8446.log` (sha256 0484609558a54964)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 900ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:17
   Duration  2.36s (transform 457ms, setup 0ms, collect 437ms, tests 900ms, environment 718ms, prepare 101ms)
```

### RUN-8447 — MUT-006 mutant
- Время: 2026-11-25T09:22:19.661Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8447.log` (sha256 28567d8bd7a847d2)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 14ms
AssertionError: expected null to be 'Свернуть панель сессий' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 14ms
     → expected null to be 'Свернуть панель сессий' // Object.is equality
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 109ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три
AssertionError: expected null to be 'Свернуть панель сессий' // Object.is equality
- Expected: 
"Свернуть панель сессий"
+ Received: 
null
 ❯ checkHeaderButton src/App.design87.test.tsx:218:39
    216|   function checkHeaderButton(name: string, icon: string): HTMLElement {
    217|     const btn = screen.getByRole('button', { name });
    218|     expect(btn.getAttribute('title')).toBe(name);
       |                                       ^
    219|     expect(btn.getAttribute('aria-label')).toBe(name);
    220|     expect(btn.innerHTML).toBe(
 ❯ src/App.design87.test.tsx:229:20
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:22:20
   Duration  2.33s (transform 431ms, setup 0ms, collect 431ms, tests 840ms, environment 720ms, prepare 109ms)
```

### RUN-8448 — MUT-006 restored
- Время: 2026-11-25T09:22:22.981Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8448.log` (sha256 ac6984ddb91c9986)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 855ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:23
   Duration  2.45s (transform 466ms, setup 0ms, collect 532ms, tests 855ms, environment 725ms, prepare 83ms)
```

### MUT-006 — итог: App.tsx: no title on left toggle button
- HEAD: `45740f2`
- blob: `0c19eb6db2a9f943a8e18cc8aadf840d75eaaa75`
- Файл: `src/App.tsx` (sha256: bb4b657a13c956a7c0f3333c9c6d6c160e7e1cbc711afe78da55845b1478a32e · sha256 до/после: bb4b657a13c9 / bb4b657a13c9)
- Мутация: `title={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}` → `title={undefined}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8446 (exit 0) · mutant RUN-8447 (exit 1) · restored RUN-8448 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-007 — App.tsx: left label without span.header-btn__label (начат)
### RUN-8449 — MUT-007 baseline
- Время: 2026-11-25T09:22:26.609Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8449.log` (sha256 29d3ac746a6945cc)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 871ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:27
   Duration  2.38s (transform 430ms, setup 0ms, collect 433ms, tests 871ms, environment 757ms, prepare 82ms)
```

### RUN-8450 — MUT-007 mutant
- Время: 2026-11-25T09:22:30.060Z · длительность 3.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8450.log` (sha256 63d56412473a379e)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 16ms
AssertionError: expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «[ошибка] шаг 3» (tone error) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «x ✔ a» (tone undefined) 2ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 16ms
     → expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 118ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три
AssertionError: expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
Expected: "<span class="codicon codicon-layout-sidebar-left aoi-icon" aria-hidden="true"></span><span class="header-btn__label">Свернуть панель сессий</span>"
Received: "<span class="codicon codicon-layout-sidebar-left aoi-icon" aria-hidden="true"></span>Свернуть панель сессий"
 ❯ checkHeaderButton src/App.design87.test.tsx:220:27
    218|     expect(btn.getAttribute('title')).toBe(name);
    219|     expect(btn.getAttribute('aria-label')).toBe(name);
    220|     expect(btn.innerHTML).toBe(
       |                           ^
    221|       `<span class="codicon codicon-${icon} aoi-icon" aria-hidden="tru…
    222|     );
 ❯ src/App.design87.test.tsx:229:20
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:22:30
   Duration  2.34s (transform 441ms, setup 0ms, collect 436ms, tests 819ms, environment 733ms, prepare 116ms)
```

### RUN-8451 — MUT-007 restored
- Время: 2026-11-25T09:22:33.377Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8451.log` (sha256 242192516639e09b)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 858ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:34
   Duration  2.39s (transform 433ms, setup 0ms, collect 437ms, tests 858ms, environment 721ms, prepare 92ms)
```

### MUT-007 — итог: App.tsx: left label without span.header-btn__label
- HEAD: `45740f2`
- blob: `0c19eb6db2a9f943a8e18cc8aadf840d75eaaa75`
- Файл: `src/App.tsx` (sha256: bb4b657a13c956a7c0f3333c9c6d6c160e7e1cbc711afe78da55845b1478a32e · sha256 до/после: bb4b657a13c9 / bb4b657a13c9)
- Мутация: `<span className="header-btn__label">
              {leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
            </span>` → `{leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8449 (exit 0) · mutant RUN-8450 (exit 1) · restored RUN-8451 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-008 — App.tsx: no title on right toggle button (начат)
### RUN-8452 — MUT-008 baseline
- Время: 2026-11-25T09:22:36.933Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8452.log` (sha256 486c9201746d9bd8)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 865ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:37
   Duration  2.35s (transform 441ms, setup 0ms, collect 439ms, tests 865ms, environment 730ms, prepare 88ms)
```

### RUN-8453 — MUT-008 mutant
- Время: 2026-11-25T09:22:40.361Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8453.log` (sha256 439f4b644f91d32e)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 23ms
AssertionError: expected null to be 'Свернуть инспектор' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 23ms
     → expected null to be 'Свернуть инспектор' // Object.is equality
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 135ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три
AssertionError: expected null to be 'Свернуть инспектор' // Object.is equality
- Expected: 
"Свернуть инспектор"
+ Received: 
null
 ❯ checkHeaderButton src/App.design87.test.tsx:218:39
    216|   function checkHeaderButton(name: string, icon: string): HTMLElement {
    217|     const btn = screen.getByRole('button', { name });
    218|     expect(btn.getAttribute('title')).toBe(name);
       |                                       ^
    219|     expect(btn.getAttribute('aria-label')).toBe(name);
    220|     expect(btn.innerHTML).toBe(
 ❯ src/App.design87.test.tsx:230:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:22:41
   Duration  2.35s (transform 453ms, setup 0ms, collect 460ms, tests 864ms, environment 716ms, prepare 97ms)
```

### RUN-8454 — MUT-008 restored
- Время: 2026-11-25T09:22:43.690Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8454.log` (sha256 295d5a15fd9631c1)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 935ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:44
   Duration  2.41s (transform 468ms, setup 0ms, collect 435ms, tests 935ms, environment 729ms, prepare 103ms)
```

### MUT-008 — итог: App.tsx: no title on right toggle button
- HEAD: `45740f2`
- blob: `0c19eb6db2a9f943a8e18cc8aadf840d75eaaa75`
- Файл: `src/App.tsx` (sha256: bb4b657a13c956a7c0f3333c9c6d6c160e7e1cbc711afe78da55845b1478a32e · sha256 до/после: bb4b657a13c9 / bb4b657a13c9)
- Мутация: `title={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}` → `title={undefined}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8452 (exit 0) · mutant RUN-8453 (exit 1) · restored RUN-8454 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-009 — App.tsx: right label without span.header-btn__label (начат)
### RUN-8455 — MUT-009 baseline
- Время: 2026-11-25T09:22:47.254Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8455.log` (sha256 4773e5c8b1840d4b)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 895ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:48
   Duration  2.39s (transform 454ms, setup 0ms, collect 473ms, tests 895ms, environment 712ms, prepare 93ms)
```

### RUN-8456 — MUT-009 mutant
- Время: 2026-11-25T09:22:50.684Z · длительность 3.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8456.log` (sha256 c4e3629bc9306566)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 18ms
AssertionError: expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «[ошибка] шаг 3» (tone error) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «x ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 18ms
     → expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 116ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три
AssertionError: expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
Expected: "<span class="codicon codicon-layout-sidebar-right aoi-icon" aria-hidden="true"></span><span class="header-btn__label">Свернуть инспектор</span>"
Received: "<span class="codicon codicon-layout-sidebar-right aoi-icon" aria-hidden="true"></span>Свернуть инспектор"
 ❯ checkHeaderButton src/App.design87.test.tsx:220:27
    218|     expect(btn.getAttribute('title')).toBe(name);
    219|     expect(btn.getAttribute('aria-label')).toBe(name);
    220|     expect(btn.innerHTML).toBe(
       |                           ^
    221|       `<span class="codicon codicon-${icon} aoi-icon" aria-hidden="tru…
    222|     );
 ❯ src/App.design87.test.tsx:230:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:22:51
   Duration  2.32s (transform 442ms, setup 0ms, collect 449ms, tests 813ms, environment 742ms, prepare 92ms)
```

### RUN-8457 — MUT-009 restored
- Время: 2026-11-25T09:22:53.999Z · длительность 3.5s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8457.log` (sha256 e14d1ad6f29690e3)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 922ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:54
   Duration  2.56s (transform 453ms, setup 0ms, collect 468ms, tests 922ms, environment 851ms, prepare 102ms)
```

### MUT-009 — итог: App.tsx: right label without span.header-btn__label
- HEAD: `45740f2`
- blob: `0c19eb6db2a9f943a8e18cc8aadf840d75eaaa75`
- Файл: `src/App.tsx` (sha256: bb4b657a13c956a7c0f3333c9c6d6c160e7e1cbc711afe78da55845b1478a32e · sha256 до/после: bb4b657a13c9 / bb4b657a13c9)
- Мутация: `<span className="header-btn__label">
              {rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            </span>` → `{rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8455 (exit 0) · mutant RUN-8456 (exit 1) · restored RUN-8457 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-010 — AuditPanel.tsx: button item.text instead of MarkedText (начат)
### RUN-8458 — MUT-010 baseline
- Время: 2026-11-25T09:22:57.720Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8458.log` (sha256 0564223786af6a8e)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 885ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:22:58
   Duration  2.43s (transform 456ms, setup 0ms, collect 477ms, tests 885ms, environment 713ms, prepare 108ms)
```

### RUN-8459 — MUT-010 mutant
- Время: 2026-11-25T09:23:01.193Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8459.log` (sha256 8be4255ba35d3f78)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 66ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 33ms
AssertionError: 75424907: три узла в «✔ Сверка хешей тестов верификатора до на»: expected '✔ Сверка хешей тестов верификатора до…' to have a length of 3 but got 1
AssertionError: процесс: три узла в «✘ [предупреждение] Сверка хешей тестов в»: expected '✘ [предупреждение] Сверка хешей тесто…' to have a length of 3 but got 1
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
--- tail ---
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
 ❯ countIcons src/App.design87.test.tsx:89:20
 ❯ src/App.design87.test.tsx:111:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса)
AssertionError: процесс: три узла в «✘ [предупреждение] Сверка хешей тестов в»: expected '✘ [предупреждение] Сверка хешей тесто…' to have a length of 3 but got 1
- Expected
+ Received
- 3
+ 1
 ❯ checkRow src/App.design87.test.tsx:62:66
     60|   const icon = expectedMarkIcon(mark, tone);
     61|   const nodes = row.childNodes;
     62|   expect(nodes, `${context}: три узла в «${text.slice(0, 40)}»`).toHav…
       |                                                                  ^
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
 ❯ src/App.design87.test.tsx:138:63
 ❯ src/App.design87.test.tsx:138:22
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
   Start at  10:23:02
   Duration  2.40s (transform 439ms, setup 0ms, collect 450ms, tests 871ms, environment 753ms, prepare 97ms)
```

### RUN-8460 — MUT-010 restored
- Время: 2026-11-25T09:23:04.643Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8460.log` (sha256 9d586760c0588432)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 937ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:05
   Duration  2.44s (transform 447ms, setup 0ms, collect 424ms, tests 937ms, environment 759ms, prepare 106ms)
```

### MUT-010 — итог: AuditPanel.tsx: button item.text instead of MarkedText
- HEAD: `45740f2`
- blob: `21ea61bf742ffdbc15a9a3978aea8086ecf634ca`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 9781dc7fe2604b077799c8b15d7e8a121a52e676a5284e33a47f480e1cabf4f8 · sha256 до/после: 9781dc7fe260 / 9781dc7fe260)
- Мутация: `<MarkedText text={item.text} tone={item.tone} />
                        </button>` → `{item.text}
                        </button>`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8458 (exit 0) · mutant RUN-8459 (exit 1) · restored RUN-8460 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-011 — AuditPanel.tsx: span item.text instead of MarkedText (начат)
### RUN-8461 — MUT-011 baseline
- Время: 2026-11-25T09:23:08.246Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8461.log` (sha256 02fc2e353aa8928d)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 913ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:09
   Duration  2.38s (transform 441ms, setup 0ms, collect 449ms, tests 913ms, environment 724ms, prepare 88ms)
```

### RUN-8462 — MUT-011 mutant
- Время: 2026-11-25T09:23:11.674Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8462.log` (sha256 31846108c4b5c8fa)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 169ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 59ms
AssertionError: 7363ff4a: три узла в «✔ «PROJECT_RULES.md» — Файл открыт инстр»: expected '✔ «PROJECT_RULES.md» — Файл открыт ин…' to have a length of 3 but got 1
AssertionError: 75424907: три узла в «✔ «PROJECT_RULES.md» — Файл открыт инстр»: expected '✔ «PROJECT_RULES.md» — Файл открыт ин…' to have a length of 3 but got 1
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
--- tail ---
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
 ❯ countIcons src/App.design87.test.tsx:89:20
 ❯ src/App.design87.test.tsx:101:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1
AssertionError: 75424907: три узла в «✔ «PROJECT_RULES.md» — Файл открыт инстр»: expected '✔ «PROJECT_RULES.md» — Файл открыт ин…' to have a length of 3 but got 1
- Expected
+ Received
- 3
+ 1
 ❯ checkRow src/App.design87.test.tsx:62:66
     60|   const icon = expectedMarkIcon(mark, tone);
     61|   const nodes = row.childNodes;
     62|   expect(nodes, `${context}: три узла в «${text.slice(0, 40)}»`).toHav…
       |                                                                  ^
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
 ❯ countIcons src/App.design87.test.tsx:89:20
 ❯ src/App.design87.test.tsx:111:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
   Start at  10:23:12
   Duration  2.39s (transform 460ms, setup 0ms, collect 487ms, tests 862ms, environment 719ms, prepare 96ms)
```

### RUN-8463 — MUT-011 restored
- Время: 2026-11-25T09:23:15.108Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8463.log` (sha256 c70a3cea7af22a5a)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 851ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:15
   Duration  2.42s (transform 439ms, setup 0ms, collect 456ms, tests 851ms, environment 801ms, prepare 90ms)
```

### MUT-011 — итог: AuditPanel.tsx: span item.text instead of MarkedText
- HEAD: `45740f2`
- blob: `21ea61bf742ffdbc15a9a3978aea8086ecf634ca`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 9781dc7fe2604b077799c8b15d7e8a121a52e676a5284e33a47f480e1cabf4f8 · sha256 до/после: 9781dc7fe260 / 9781dc7fe260)
- Мутация: `<MarkedText text={item.text} tone={item.tone} />
                        </span>` → `{item.text}
                        </span>`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8461 (exit 0) · mutant RUN-8462 (exit 1) · restored RUN-8463 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-012 — AuditPanel.tsx: button MarkedText without tone (начат)
### RUN-8464 — MUT-012 baseline
- Время: 2026-11-25T09:23:18.703Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8464.log` (sha256 e666ce5c8df8c5f0)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 861ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:19
   Duration  2.39s (transform 444ms, setup 0ms, collect 450ms, tests 861ms, environment 753ms, prepare 98ms)
```

### RUN-8465 — MUT-012 mutant
- Время: 2026-11-25T09:23:22.168Z · длительность 3.5s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8465.log` (sha256 d54d7e2afff16a74)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 49ms
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «[ошибка] шаг 3» (tone error) 2ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «x ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 87ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 135ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса)
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
Expected: "<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span>"
Received: "<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span>"
 ❯ checkRow src/App.design87.test.tsx:65:28
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
     65|   expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} …
       |                            ^
     66|   const markEl = nodes[1] as HTMLElement;
     67|   expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </sp…
 ❯ src/App.design87.test.tsx:138:63
 ❯ src/App.design87.test.tsx:138:22
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:23:23
   Duration  2.50s (transform 456ms, setup 0ms, collect 460ms, tests 955ms, environment 729ms, prepare 98ms)
```

### RUN-8466 — MUT-012 restored
- Время: 2026-11-25T09:23:25.730Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8466.log` (sha256 eb7bfc37d07900ec)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 888ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:26
   Duration  2.42s (transform 448ms, setup 0ms, collect 448ms, tests 888ms, environment 746ms, prepare 101ms)
```

### MUT-012 — итог: AuditPanel.tsx: button MarkedText without tone
- HEAD: `45740f2`
- blob: `21ea61bf742ffdbc15a9a3978aea8086ecf634ca`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 9781dc7fe2604b077799c8b15d7e8a121a52e676a5284e33a47f480e1cabf4f8 · sha256 до/после: 9781dc7fe260 / 9781dc7fe260)
- Мутация: `<MarkedText text={item.text} tone={item.tone} />
                        </button>` → `<MarkedText text={item.text} />
                        </button>`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8464 (exit 0) · mutant RUN-8465 (exit 1) · restored RUN-8466 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-013 — AuditPanel.tsx: span MarkedText without tone (начат)
### RUN-8467 — MUT-013 baseline
- Время: 2026-11-25T09:23:29.324Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8467.log` (sha256 6d4345ca3be32fc7)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 928ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:30
   Duration  2.42s (transform 452ms, setup 0ms, collect 426ms, tests 928ms, environment 755ms, prepare 90ms)
```

### RUN-8468 — MUT-013 mutant
- Время: 2026-11-25T09:23:32.779Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8468.log` (sha256 8721f838fcdef375)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 192ms
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «[ошибка] шаг 3» (tone error) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «x ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 80ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 117ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
Expected: "<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span>"
Received: "<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span>"
 ❯ checkRow src/App.design87.test.tsx:65:28
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
     65|   expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} …
       |                            ^
     66|   const markEl = nodes[1] as HTMLElement;
     67|   expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </sp…
 ❯ countIcons src/App.design87.test.tsx:89:20
 ❯ src/App.design87.test.tsx:101:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:23:33
   Duration  2.45s (transform 437ms, setup 0ms, collect 438ms, tests 905ms, environment 760ms, prepare 94ms)
```

### RUN-8469 — MUT-013 restored
- Время: 2026-11-25T09:23:36.281Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8469.log` (sha256 0daf47050d909137)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 932ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:37
   Duration  2.45s (transform 483ms, setup 0ms, collect 498ms, tests 932ms, environment 719ms, prepare 90ms)
```

### MUT-013 — итог: AuditPanel.tsx: span MarkedText without tone
- HEAD: `45740f2`
- blob: `21ea61bf742ffdbc15a9a3978aea8086ecf634ca`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 9781dc7fe2604b077799c8b15d7e8a121a52e676a5284e33a47f480e1cabf4f8 · sha256 до/после: 9781dc7fe260 / 9781dc7fe260)
- Мутация: `<MarkedText text={item.text} tone={item.tone} />
                        </span>` → `<MarkedText text={item.text} />
                        </span>`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8467 (exit 0) · mutant RUN-8468 (exit 1) · restored RUN-8469 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-014 — SubagentsPanel.tsx: claim instead of MarkedText (начат)
### RUN-8470 — MUT-014 baseline
- Время: 2026-11-25T09:23:39.934Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8470.log` (sha256 ae26b312394fd40e)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 863ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:40
   Duration  2.38s (transform 437ms, setup 0ms, collect 461ms, tests 863ms, environment 739ms, prepare 94ms)
```

### RUN-8471 — MUT-014 mutant
- Время: 2026-11-25T09:23:43.370Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8471.log` (sha256 46021726cee5e75c)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 111ms
AssertionError: заявление: три узла в «✔ src/calc.mjs (шаг саба 3) — Файл запис»: expected '✔ src/calc.mjs (шаг саба 3) — Файл за…' to have a length of 3 but got 1
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.2: MarkedText напрямую > E3 « ✔ a» (tone undefined) 1ms
   ✓ 8.7 §3.2: MarkedText напрямую > E3 «! a» (tone undefined) 1ms
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 70ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 111ms
     → заявление: три узла в «✔ src/calc.mjs (шаг саба 3) — Файл запис»: expected '✔ src/calc.mjs (шаг саба 3) — Файл за…' to have a length of 3 but got 1
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок
AssertionError: заявление: три узла в «✔ src/calc.mjs (шаг саба 3) — Файл запис»: expected '✔ src/calc.mjs (шаг саба 3) — Файл за…' to have a length of 3 but got 1
- Expected
+ Received
- 3
+ 1
 ❯ checkRow src/App.design87.test.tsx:62:66
     60|   const icon = expectedMarkIcon(mark, tone);
     61|   const nodes = row.childNodes;
     62|   expect(nodes, `${context}: три узла в «${text.slice(0, 40)}»`).toHav…
       |                                                                  ^
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
 ❯ src/App.design87.test.tsx:267:20
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:23:44
   Duration  2.46s (transform 454ms, setup 0ms, collect 445ms, tests 876ms, environment 771ms, prepare 131ms)
```

### RUN-8472 — MUT-014 restored
- Время: 2026-11-25T09:23:46.871Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8472.log` (sha256 fcc2d9efe0fdfe97)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 881ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:47
   Duration  2.37s (transform 436ms, setup 0ms, collect 440ms, tests 881ms, environment 736ms, prepare 100ms)
```

### MUT-014 — итог: SubagentsPanel.tsx: claim instead of MarkedText
- HEAD: `45740f2`
- blob: `401007811719af5dcb7a34bca1685e8dae372a97`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 5ab1876a3dac006753bb6ccc371e07fa2e6d1a6e2c49ed0dae1e3b8acfef06d4 · sha256 до/после: 5ab1876a3dac / 5ab1876a3dac)
- Мутация: `<span className="audit-row"><MarkedText text={claim} /></span>` → `<span className="audit-row">{claim}</span>`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8470 (exit 0) · mutant RUN-8471 (exit 1) · restored RUN-8472 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-015 — SubagentsPanel.tsx: skip rendering report claims (начат)
### RUN-8473 — MUT-015 baseline
- Время: 2026-11-25T09:23:50.497Z · длительность 3.5s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8473.log` (sha256 291b74167628c401)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 898ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:51
   Duration  2.44s (transform 459ms, setup 0ms, collect 470ms, tests 898ms, environment 737ms, prepare 102ms)
```

### RUN-8474 — MUT-015 mutant
- Время: 2026-11-25T09:23:54.028Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8474.log` (sha256 0827ae6df8e83194)

```text
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 115ms
     → expected {} to deeply equal { pass: 3, error: 3 }
AssertionError: expected {} to deeply equal { pass: 3, error: 3 }
    271|     expect(counts).toEqual({ pass: 3, error: 3 });
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ 8.7 §3.3: всё окно на демо-данных (demoMain) > E4 кнопки шапки: значок + span.header-btn__label с подписью, title = aria-label = подпись; при сворачивании меняются все три 75ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 115ms
     → expected {} to deeply equal { pass: 3, error: 3 }
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок
AssertionError: expected {} to deeply equal { pass: 3, error: 3 }
- Expected
+ Received
- {
-   "error": 3,
-   "pass": 3,
- }
+ {}
 ❯ src/App.design87.test.tsx:271:20
    269|       counts[key] = (counts[key] ?? 0) + 1;
    270|     }
    271|     expect(counts).toEqual({ pass: 3, error: 3 });
       |                    ^
    272|   });
    273| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:23:54
   Duration  2.47s (transform 459ms, setup 0ms, collect 451ms, tests 906ms, environment 765ms, prepare 104ms)
```

### RUN-8475 — MUT-015 restored
- Время: 2026-11-25T09:23:57.461Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8475.log` (sha256 136830f2c272cbb8)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 899ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:23:58
   Duration  2.41s (transform 460ms, setup 0ms, collect 462ms, tests 899ms, environment 750ms, prepare 96ms)
```

### MUT-015 — итог: SubagentsPanel.tsx: skip rendering report claims
- HEAD: `45740f2`
- blob: `401007811719af5dcb7a34bca1685e8dae372a97`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 5ab1876a3dac006753bb6ccc371e07fa2e6d1a6e2c49ed0dae1e3b8acfef06d4 · sha256 до/после: 5ab1876a3dac / 5ab1876a3dac)
- Мутация: `report.claims.length > 0` → `report.claims.length > 100`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8473 (exit 0) · mutant RUN-8474 (exit 1) · restored RUN-8475 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-016 — SubagentsPanel.tsx: card summary icon always pass (начат)
### RUN-8476 — MUT-016 baseline
- Время: 2026-11-25T09:24:01.040Z · длительность 3.9s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8476.log` (sha256 de78f8b3a3b09b25)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1343ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  10:24:01
   Duration  2.96s (transform 467ms, setup 0ms, collect 542ms, tests 1.34s, environment 751ms, prepare 103ms)
```

### RUN-8477 — MUT-016 mutant
- Время: 2026-11-25T09:24:05.052Z · длительность 3.8s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8477.log` (sha256 466a971d954d6a0f)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 106ms
AssertionError: карточка 1 значок: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-warning aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 23ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 56ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 59ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 29ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 75ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 106ms
     → карточка 1 значок: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-warning aoi-icon' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 1 значок: точный class значка: expected 'codicon codicon-pass aoi-icon' to be 'codicon codicon-warning aoi-icon' // Object.is equality
Expected: "codicon codicon-warning aoi-icon"
Received: "codicon codicon-pass aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:551:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  10:24:05
   Duration  2.89s (transform 450ms, setup 0ms, collect 534ms, tests 1.30s, environment 733ms, prepare 92ms)
```

### RUN-8478 — MUT-016 restored
- Время: 2026-11-25T09:24:08.964Z · длительность 3.9s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8478.log` (sha256 87721030e8e93f56)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1400ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  339ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  10:24:09
   Duration  3.00s (transform 447ms, setup 0ms, collect 504ms, tests 1.40s, environment 766ms, prepare 93ms)
```

### MUT-016 — итог: SubagentsPanel.tsx: card summary icon always pass
- HEAD: `45740f2`
- blob: `401007811719af5dcb7a34bca1685e8dae372a97`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 5ab1876a3dac006753bb6ccc371e07fa2e6d1a6e2c49ed0dae1e3b8acfef06d4 · sha256 до/после: 5ab1876a3dac / 5ab1876a3dac)
- Мутация: `<Icon name={card.attention ? 'warning' : 'pass'} />` → `<Icon name="pass" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8476 (exit 0) · mutant RUN-8477 (exit 1) · restored RUN-8478 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-017 — SubagentsPanel.tsx: data-attention always false (начат)
### RUN-8479 — MUT-017 baseline
- Время: 2026-11-25T09:24:13.169Z · длительность 4.0s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8479.log` (sha256 7479f9e971ff5f26)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1409ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  340ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  10:24:13
   Duration  3.03s (transform 464ms, setup 0ms, collect 535ms, tests 1.41s, environment 759ms, prepare 93ms)
```

### RUN-8480 — MUT-017 mutant
- Время: 2026-11-25T09:24:17.204Z · длительность 3.9s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8480.log` (sha256 bad07474aa721c2a)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 123ms
AssertionError: карточка 1 data-attention: expected 'false' to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  305ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 22ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 59ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 63ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 37ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 77ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 123ms
     → карточка 1 data-attention: expected 'false' to be 'true' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 1 data-attention: expected 'false' to be 'true' // Object.is equality
Expected: "true"
Received: "false"
 ❯ src/App.icons84.test.tsx:546:83
    544|       const card = cards[i];
    545|       const exp = expectedCards[i];
    546|       expect(card.getAttribute('data-attention'), `карточка ${i} data-…
       |                                                                                   ^
    547|         exp.attention,
    548|       );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  10:24:18
   Duration  2.99s (transform 448ms, setup 0ms, collect 503ms, tests 1.40s, environment 727ms, prepare 101ms)
```

### RUN-8481 — MUT-017 restored
- Время: 2026-11-25T09:24:21.219Z · длительность 3.9s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8481.log` (sha256 738dcbf6f8b83af0)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1397ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  331ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  341ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  10:24:22
   Duration  2.94s (transform 453ms, setup 0ms, collect 513ms, tests 1.40s, environment 719ms, prepare 102ms)
```

### MUT-017 — итог: SubagentsPanel.tsx: data-attention always false
- HEAD: `45740f2`
- blob: `401007811719af5dcb7a34bca1685e8dae372a97`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 5ab1876a3dac006753bb6ccc371e07fa2e6d1a6e2c49ed0dae1e3b8acfef06d4 · sha256 до/после: 5ab1876a3dac / 5ab1876a3dac)
- Мутация: `data-attention={card.attention ? 'true' : 'false'}` → `data-attention="false"`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8479 (exit 0) · mutant RUN-8480 (exit 1) · restored RUN-8481 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-018 — MarkedText.tsx: ? -> warning (начат)
### RUN-8482 — MUT-018 baseline
- Время: 2026-11-25T09:24:25.390Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8482.log` (sha256 a1f0c960e82f440f)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 879ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:26
   Duration  2.46s (transform 444ms, setup 0ms, collect 483ms, tests 879ms, environment 773ms, prepare 100ms)
```

### RUN-8483 — MUT-018 mutant
- Время: 2026-11-25T09:24:28.874Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8483.log` (sha256 26d6911e612c0a8b)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 64ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning) 2ms
AssertionError: expected '<span class="codicon codicon-warning …' to be '<span class="codicon codicon-question…' // Object.is equality
AssertionError: expected '<span class="codicon codicon-warning …' to be '<span class="codicon codicon-question…' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 19 passed (22)
--- tail ---
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
     65|   expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} …
       |                            ^
     66|   const markEl = nodes[1] as HTMLElement;
     67|   expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </sp…
 ❯ countIcons src/App.design87.test.tsx:89:20
 ❯ src/App.design87.test.tsx:111:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined)
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning)
AssertionError: expected '<span class="codicon codicon-warning …' to be '<span class="codicon codicon-question…' // Object.is equality
Expected: "<span class="codicon codicon-question aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span>не ясно"
Received: "<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span>не ясно"
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 19 passed (22)
   Start at  10:24:29
   Duration  2.41s (transform 453ms, setup 0ms, collect 449ms, tests 907ms, environment 740ms, prepare 104ms)
```

### RUN-8484 — MUT-018 restored
- Время: 2026-11-25T09:24:32.265Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8484.log` (sha256 d6488eabc75e8c63)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 902ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:33
   Duration  2.45s (transform 452ms, setup 0ms, collect 432ms, tests 902ms, environment 781ms, prepare 115ms)
```

### MUT-018 — итог: MarkedText.tsx: ? -> warning
- HEAD: `45740f2`
- blob: `98a4c33a566a0b32f15b8e27b51ca4c4b8ba63aa`
- Файл: `src/components/audit/MarkedText.tsx` (sha256: aa16eff867e6d905524b2478711b8759ccd09be47d3fb50ccdf3dd583451f7aa · sha256 до/после: aa16eff867e6 / aa16eff867e6)
- Мутация: `'?': 'question',` → `'?': 'warning',`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8482 (exit 0) · mutant RUN-8483 (exit 1) · restored RUN-8484 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 22 failed)**

### MUT-019 — MarkedText.tsx: X with warning tone -> error (начат)
### RUN-8485 — MUT-019 baseline
- Время: 2026-11-25T09:24:35.912Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8485.log` (sha256 35c7bada98e40d2f)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 886ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:36
   Duration  2.39s (transform 453ms, setup 0ms, collect 464ms, tests 886ms, environment 733ms, prepare 88ms)
```

### RUN-8486 — MUT-019 mutant
- Время: 2026-11-25T09:24:39.387Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8486.log` (sha256 6e2afc4b8dd26244)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 160ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 36ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone warning) 2ms
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 19 passed (22)
--- tail ---
     63|   const iconEl = nodes[0] as HTMLElement;
     64|   expect(iconEl.nodeType).toBe(Node.ELEMENT_NODE);
     65|   expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} …
       |                            ^
     66|   const markEl = nodes[1] as HTMLElement;
     67|   expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </sp…
 ❯ src/App.design87.test.tsx:138:63
 ❯ src/App.design87.test.tsx:138:22
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone warning)
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-warning …' // Object.is equality
Expected: "<span class="codicon codicon-warning aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет"
Received: "<span class="codicon codicon-error aoi-icon" aria-hidden="true"></span><span class="audit-mark">✘ </span>нет"
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 19 passed (22)
   Start at  10:24:40
   Duration  2.47s (transform 431ms, setup 0ms, collect 443ms, tests 902ms, environment 778ms, prepare 107ms)
```

### RUN-8487 — MUT-019 restored
- Время: 2026-11-25T09:24:42.900Z · длительность 3.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8487.log` (sha256 33a0ca1952f6e31f)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 909ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:43
   Duration  2.47s (transform 460ms, setup 0ms, collect 457ms, tests 909ms, environment 751ms, prepare 116ms)
```

### MUT-019 — итог: MarkedText.tsx: X with warning tone -> error
- HEAD: `45740f2`
- blob: `98a4c33a566a0b32f15b8e27b51ca4c4b8ba63aa`
- Файл: `src/components/audit/MarkedText.tsx` (sha256: aa16eff867e6d905524b2478711b8759ccd09be47d3fb50ccdf3dd583451f7aa · sha256 до/после: aa16eff867e6 / aa16eff867e6)
- Мутация: `<Icon name={mark === '✘' && tone === 'warning' ? 'warning' : icon} />` → `<Icon name={icon} />`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8485 (exit 0) · mutant RUN-8486 (exit 1) · restored RUN-8487 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 22 failed)**

### MUT-020 — MarkedText.tsx: no space check (начат)
### RUN-8488 — MUT-020 baseline
- Время: 2026-11-25T09:24:46.585Z · длительность 3.7s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8488.log` (sha256 d6d42a278df73e48)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 958ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:47
   Duration  2.62s (transform 459ms, setup 0ms, collect 460ms, tests 958ms, environment 857ms, prepare 105ms)
```

### RUN-8489 — MUT-020 mutant
- Время: 2026-11-25T09:24:50.345Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8489.log` (sha256 d021d07f6f5c7c1b)

```text
   × 8.7 §3.2: MarkedText напрямую > E3 «✔» (tone undefined) 6ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔x» (tone undefined) 2ms
AssertionError: expected '<span class="codicon codicon-pass aoi…' to be '✔' // Object.is equality
AssertionError: expected '<span class="codicon codicon-pass aoi…' to be '✔x' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
--- tail ---
Received: "<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span><span class="audit-mark">✔ </span>"
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «✔x» (tone undefined)
AssertionError: expected '<span class="codicon codicon-pass aoi…' to be '✔x' // Object.is equality
Expected: "✔x"
Received: "<span class="codicon codicon-pass aoi-icon" aria-hidden="true"></span><span class="audit-mark">✔ </span>"
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 20 passed (22)
   Start at  10:24:51
   Duration  2.36s (transform 431ms, setup 0ms, collect 428ms, tests 863ms, environment 765ms, prepare 89ms)
```

### RUN-8490 — MUT-020 restored
- Время: 2026-11-25T09:24:53.702Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8490.log` (sha256 01c63347f286ef35)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 853ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:54
   Duration  2.43s (transform 442ms, setup 0ms, collect 446ms, tests 853ms, environment 743ms, prepare 121ms)
```

### MUT-020 — итог: MarkedText.tsx: no space check
- HEAD: `45740f2`
- blob: `98a4c33a566a0b32f15b8e27b51ca4c4b8ba63aa`
- Файл: `src/components/audit/MarkedText.tsx` (sha256: aa16eff867e6d905524b2478711b8759ccd09be47d3fb50ccdf3dd583451f7aa · sha256 до/после: aa16eff867e6 / aa16eff867e6)
- Мутация: `const mark = text[1] === ' ' ? text[0] : '';` → `const mark = text[0] ?? '';`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8488 (exit 0) · mutant RUN-8489 (exit 1) · restored RUN-8490 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-021 — MarkedText.tsx: text.slice(1) (начат)
### RUN-8491 — MUT-021 baseline
- Время: 2026-11-25T09:24:57.279Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8491.log` (sha256 5dfdcb33dab2e519)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 855ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:24:58
   Duration  2.29s (transform 427ms, setup 0ms, collect 438ms, tests 855ms, environment 688ms, prepare 101ms)
```

### RUN-8492 — MUT-021 mutant
- Время: 2026-11-25T09:25:00.617Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8492.log` (sha256 9a35cca5dfa9dd06)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 41ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ готово» (tone undefined) 6ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone error) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone warning) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone null) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ » (tone ok) 1ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔  два» (tone undefined) 1ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected '<span class="codicon codicon-pass aoi…' to be '<span class="codicon codicon-pass aoi…' // Object.is equality
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-error ao…' // Object.is equality
AssertionError: expected '<span class="codicon codicon-warning …' to be '<span class="codicon codicon-warning …' // Object.is equality
AssertionError: expected '<span class="codicon codicon-question…' to be '<span class="codicon codicon-question…' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 12 passed (22)
--- tail ---
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined)
 FAIL  src/App.design87.test.tsx > 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning)
AssertionError: expected '<span class="codicon codicon-question…' to be '<span class="codicon codicon-question…' // Object.is equality
Expected: "<span class="codicon codicon-question aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span>не ясно"
Received: "<span class="codicon codicon-question aoi-icon" aria-hidden="true"></span><span class="audit-mark">? </span> не ясно"
 ❯ src/App.design87.test.tsx:186:29
    184|     it(`E3 «${text}» (tone ${String(tone)})`, async () => {
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 12 passed (22)
   Start at  10:25:01
   Duration  2.35s (transform 430ms, setup 0ms, collect 433ms, tests 876ms, environment 738ms, prepare 99ms)
```

### RUN-8493 — MUT-021 restored
- Время: 2026-11-25T09:25:03.983Z · длительность 3.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8493.log` (sha256 7946e17f94006a6e)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 875ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:25:04
   Duration  2.33s (transform 433ms, setup 0ms, collect 434ms, tests 875ms, environment 710ms, prepare 101ms)
```

### MUT-021 — итог: MarkedText.tsx: text.slice(1)
- HEAD: `45740f2`
- blob: `98a4c33a566a0b32f15b8e27b51ca4c4b8ba63aa`
- Файл: `src/components/audit/MarkedText.tsx` (sha256: aa16eff867e6d905524b2478711b8759ccd09be47d3fb50ccdf3dd583451f7aa · sha256 до/после: aa16eff867e6 / aa16eff867e6)
- Мутация: `{text.slice(2)}` → `{text.slice(1)}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8491 (exit 0) · mutant RUN-8492 (exit 1) · restored RUN-8493 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 22 failed)**

### MUT-022 — MarkedText.tsx: remove span.audit-mark (начат)
### RUN-8494 — MUT-022 baseline
- Время: 2026-11-25T09:25:07.432Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8494.log` (sha256 d40de9fb6e340194)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 858ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:25:08
   Duration  2.32s (transform 435ms, setup 0ms, collect 439ms, tests 858ms, environment 713ms, prepare 101ms)
```

### RUN-8495 — MUT-022 mutant
- Время: 2026-11-25T09:25:10.769Z · длительность 3.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8495.log` (sha256 ccd476e3a3818f19)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 204ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 58ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E6 строки-кнопки с «✘»: тон warning → значок warning, тон error → значок error (пакет 7363ff4a с подменёнными пунктами процесса) 33ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ готово» (tone undefined) 4ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone undefined) 3ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone error) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone warning) 4ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✘ нет» (tone null) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone undefined) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «? не ясно» (tone warning) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔ » (tone ok) 2ms
   × 8.7 §3.2: MarkedText напрямую > E3 «✔  два» (tone undefined) 2ms
   × 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок 100ms
AssertionError: expected undefined to be '<span class="audit-mark">✔ </span>' // Object.is equality
AssertionError: expected undefined to be '<span class="audit-mark">✔ </span>' // Object.is equality
AssertionError: expected undefined to be '<span class="audit-mark">✘ </span>' // Object.is equality
AssertionError: expected '<span class="codicon codicon-pass aoi…' to be '<span class="codicon codicon-pass aoi…' // Object.is equality
AssertionError: expected '<span class="codicon codicon-error ao…' to be '<span class="codicon codicon-error ao…' // Object.is equality
AssertionError: expected '<span class="codicon codicon-warning …' to be '<span class="codicon codicon-warning …' // Object.is equality
AssertionError: expected '<span class="codicon codicon-question…' to be '<span class="codicon codicon-question…' // Object.is equality
AssertionError: expected undefined to be '<span class="audit-mark">✔ </span>' // Object.is equality
 Test Files  1 failed (1)
      Tests  13 failed | 9 passed (22)
--- tail ---
    185|       const row = await renderMarked(text, tone);
    186|       expect(row.innerHTML).toBe(html);
       |                             ^
    187|       expect(row.textContent).toBe(text);
    188|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/13]⎯
 FAIL  src/App.design87.test.tsx > 8.7 §3.3: всё окно на демо-данных (demoMain) > E5 99115745 → «Сабы»: заявления в отчётах — значки ✔ pass ×3, ✘ error ×3; прочие строки карточек без значков отметок
AssertionError: expected undefined to be '<span class="audit-mark">✔ </span>' // Object.is equality
- Expected: 
"<span class=\"audit-mark\">✔ </span>"
+ Received: 
undefined
 ❯ checkRow src/App.design87.test.tsx:67:28
     65|   expect(iconEl.outerHTML).toBe(`<span class="codicon codicon-${icon} …
     66|   const markEl = nodes[1] as HTMLElement;
     67|   expect(markEl.outerHTML).toBe(`<span class="audit-mark">${mark} </sp…
       |                            ^
     68|   expect(nodes[2].nodeType).toBe(Node.TEXT_NODE);
     69|   expect(nodes[2].textContent).toBe(text.slice(2));
 ❯ src/App.design87.test.tsx:267:20
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/13]⎯
 Test Files  1 failed (1)
      Tests  13 failed | 9 passed (22)
   Start at  10:25:11
   Duration  2.34s (transform 439ms, setup 0ms, collect 452ms, tests 877ms, environment 693ms, prepare 96ms)
```

### RUN-8496 — MUT-022 restored
- Время: 2026-11-25T09:25:14.087Z · длительность 3.3s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8496.log` (sha256 270e30e47f8dedfa)

```text
 Test Files  1 passed (1)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.design87.test.tsx (22 tests) 864ms
 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  10:25:14
   Duration  2.38s (transform 489ms, setup 0ms, collect 491ms, tests 864ms, environment 704ms, prepare 82ms)
```

### MUT-022 — итог: MarkedText.tsx: remove span.audit-mark
- HEAD: `45740f2`
- blob: `98a4c33a566a0b32f15b8e27b51ca4c4b8ba63aa`
- Файл: `src/components/audit/MarkedText.tsx` (sha256: aa16eff867e6d905524b2478711b8759ccd09be47d3fb50ccdf3dd583451f7aa · sha256 до/после: aa16eff867e6 / aa16eff867e6)
- Мутация: `<span className="audit-mark">{'${mark} '}</span>` → `{'${mark} '}`
- Команда: `npm test -- --run src/App.design87.test.tsx`
- Прогоны: baseline RUN-8494 (exit 0) · mutant RUN-8495 (exit 1) · restored RUN-8496 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 13 из 22 failed)**

### RUN-8497 — step-8.7 demo chrome measure
- Время: 2026-11-25T09:25:37.506Z · длительность 36.2s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\5bebb7c9-46c9-4d30-96eb-593d691cdea0\scratch\demo_measure87.mjs`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8497.log` (sha256 0171ba14df224771)

```text
locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('[role="region"][aria-label="Выбранная сессия"]').getByRole('button', { name: 'Аудит' })
    at measureAudit1280 (C:\Users\Admin\.gemini\antigravity\brain\5bebb7c9-46c9-4d30-96eb-593d691cdea0\scratch\demo_measure87.mjs:122:53)
    at async main (C:\Users\Admin\.gemini\antigravity\brain\5bebb7c9-46c9-4d30-96eb-593d691cdea0\scratch\demo_measure87.mjs:202:25) {
  name: 'TimeoutError'
}
```

### RUN-8498 — step-8.7 demo chrome measure
- Время: 2026-11-25T09:26:56.645Z · длительность 10.8s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\5bebb7c9-46c9-4d30-96eb-593d691cdea0\scratch\demo_measure87.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8498.log` (sha256 38d180a6b81850e8)

```text
        "narrow": {
          "scrollWidth": 320,
          "clientWidth": 320,
          "scrollHeight": 700,
          "clientHeight": 700,
          "appHeaderHeight": 65,
          "subtitleDisplay": "none",
          "headerBtnLabels": [
            {
              "w": 1,
              "h": 1
            },
            {
              "w": 1,
              "h": 1
            }
          ]
        },
        "pageErrors": [],
        "consoleErrors": [],
        "failedResponses": []
      }
    }
  }
}
```

### RUN-8499 — capture UNIT_RESULTS.md
- Время: 2026-11-25T09:27:07.750Z · длительность 111.4s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8499.log` (sha256 fc2dcdb0e5525923)

```text
 Test Files  260 passed (260)
      Tests  4369 passed (4369)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8245ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1214ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9182ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5964ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5947ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3235ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3222ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1132ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  907ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3621ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3632ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3716ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  611ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  677ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  687ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  692ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  687ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  685ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  543ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  609ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  333ms
 Test Files  260 passed (260)
      Tests  4369 passed (4369)
   Start at  10:27:08
   Duration  110.47s (transform 10.20s, setup 0ms, collect 40.72s, tests 352.01s, environment 77.22s, prepare 36.14s)
```

### RUN-8500 — capture RUST_RESULTS.md
- Время: 2026-11-25T09:28:59.182Z · длительность 4.9s
- HEAD: `45740f2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8500.log` (sha256 fd07ff477c04b066)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.73s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p3_two_pairs_in_a_row_are_not_stripped ... ok
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p4_timestamp_values_empty_arbitrary_and_trailing_cr ... ok
test p5_short_timestamp_responses_return_no_content_without_panic ... ok
test p6_timestamps_before_non_full_or_error_responses_give_no_content ... ok
test p7a_content_lines_with_timestamp_prefixes_preserved_without_response_timestamps ... ok
test p7b_content_lines_with_timestamp_prefixes_preserved_with_response_timestamps ... ok
test p8_view_file_plain_is_full_and_with_timestamps_is_rejected ... ok
test p9_read_with_timestamps_then_edit_file_and_intermediate_snapshot ... ok
test p1b_length_limit_applies_after_stripping_timestamps ... ok
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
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

### RUN-8501 — step-8.7 verify_task
- Время: 2026-11-25T09:30:23.742Z · длительность 0.7s
- HEAD: `38ab801` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base fc434f8`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8501.log` (sha256 028885cfb114d165)

```text
Задача fc434f8..38ab801 · последний коммит с кодом 45740f2
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8423 на 9452a39: exit 1, 4335 passed, 34 failed
✔ Зелёный гейт [UNIT]: RUN-8430 на 45740f2: 4369 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8425 на 45740f2: exit 0
✔ Обязательная команда «npm run build»: RUN-8426 на 45740f2: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-8499 на 45740f2: 4369 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 (5/4 разных KILLED на текущей версии, на 45740f2: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005)
✔ Мутации [src/App.tsx]: MUT-006, MUT-007, MUT-008, MUT-009 (4/4 разных KILLED на текущей версии, на 45740f2: MUT-006, MUT-007, MUT-008, MUT-009)
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-010, MUT-011, MUT-012, MUT-013 (4/4 разных KILLED на текущей версии, на 45740f2: MUT-010, MUT-011, MUT-012, MUT-013)
✔ Мутации [src/components/audit/MarkedText.tsx]: MUT-018, MUT-019, MUT-020, MUT-021, MUT-022 (5/4 разных KILLED на текущей версии, на 45740f2: MUT-018, MUT-019, MUT-020, MUT-021, MUT-022)
✔ Мутации [src/components/subagents/SubagentsPanel.tsx]: MUT-014, MUT-015, MUT-016, MUT-017 (4/4 разных KILLED на текущей версии, на 45740f2: MUT-014, MUT-015, MUT-016, MUT-017)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 78
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

