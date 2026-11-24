# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-24T12:35:55.750Z, HEAD `a35afcb`

### RUN-8218 — step 8.4 baseline npm test
- Время: 2026-11-24T12:36:25.779Z · длительность 123.1s
- HEAD: `a18b4be` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8218.log` (sha256 a882ffbbcc1e74eb)

```text
 Test Files  251 passed (251)
      Tests  4294 passed (4294)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11637ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1179ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4871ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4712ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6509ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3447ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3480ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1197ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  998ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3812ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3844ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3984ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  642ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  733ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  697ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  730ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  727ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  755ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  552ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  600ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  342ms
 Test Files  251 passed (251)
      Tests  4294 passed (4294)
   Start at  13:36:26
   Duration  122.09s (transform 11.31s, setup 0ms, collect 41.92s, tests 382.50s, environment 77.75s, prepare 37.15s)
```

### RUN-8219 — step 8.4 baseline cargo test
- Время: 2026-11-24T12:38:38.032Z · длительность 5.1s
- HEAD: `a18b4be` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8219.log` (sha256 c7ea105553db219e)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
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
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p10_fixture_r6_old_format ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8220 — step 8.4 tester typecheck
- Время: 2026-11-24T12:45:13.808Z · длительность 6.8s
- HEAD: `a18b4be` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8220.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8221 — step 8.4 red npm test
- Время: 2026-11-24T12:46:03.448Z · длительность 121.9s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8221.log` (sha256 58369f72f012309e)

```text
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > общее правило значка .codicon[class*='codicon-'].aoi-icon: ровно 3 свойства в точном порядке 13ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значок плашки .step-row__problem > .codicon[class*='codicon-'].aoi-icon: ровно 3 свойства в точном порядке 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значок пустого состояния .empty-state > .codicon[class*='codicon-'].aoi-icon: ровно 4 свойства в точном порядке 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значки карточек сабов: ровно color с токенами --aoi-ok и --aoi-cancelled 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > порядок правил блока значков и расположение перед @media (max-width: 759px) 1ms
   × App.css 8.4 — 5.8: боковая панель (п.3.2) > .sidebar-head h2: точный порядок свойств начиная с flex-basis: 100%, а .sidebar-head сохраняет flex-wrap: wrap 5ms
   × App.css 8.4 — 5.8: целостность файла > правил с aoi-icon ровно 5, правил с codicon без aoi-icon нет 1ms
   × 5.1: пакет @vscode/codicons > package.json: dependencies["@vscode/codicons"] === "0.0.46-24", в devDependencies отсутствует 10ms
   × 5.1: пакет @vscode/codicons > package-lock.json: точные значения в корне и записи node_modules/@vscode/codicons без поля dev 2ms
   × 5.1: пакет @vscode/codicons > node_modules/@vscode/codicons: версия 0.0.46-24, существует dist/codicon.ttf и font-family: "codicon" в dist/codicon.css 3ms
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 3ms
   × 5.3: список значков ICON_NAMES и авторство > для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/dist/codicon.css есть .codicon-<имя>:before { 1ms
   × 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него 1ms
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 27ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 3ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 53ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question 2ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2 2ms
     → StepRow.tsx должен экспортировать PROBLEM_ICONS: expected undefined to deeply equal { error: 'error', …(1) }
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 321ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 43ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 54ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 107ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 45ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 106ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 260ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла 318ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="warnings" → значок warning, текст «Вердикт: Предупреждения» и ровно 2 дочерних узла 75ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="violations" → значок error, текст «Вердикт: Нарушения» и ровно 2 дочерних узла 68ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: StepRow.tsx должен экспортировать stepTypeIcon: expected 'undefined' to be 'function' // Object.is equality
AssertionError: StepRow.tsx должен экспортировать PROBLEM_ICONS: expected undefined to deeply equal { error: 'error', …(1) }
    222|       error: 'error',
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Свернуть панель сессий: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Развернуть панель сессий: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: инспектор без выбранного шага: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: вкладка инспектора Обзор: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Аудит 7363ff4a verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: verdict=clean: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=warnings: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=violations: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".step-row__problem > .codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".empty-state > .codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".subagent-card > summary > .aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: expected [ { prop: 'margin', …(1) }, …(4) ] to deeply equal [ { prop: 'flex-basis', …(1) }, …(5) ]
AssertionError: expected [] to have a length of 5 but got +0
AssertionError: expected undefined to be '0.0.46-24' // Object.is equality
AssertionError: expected undefined to be '0.0.46-24' // Object.is equality
AssertionError: файл node_modules/@vscode/codicons/package.json не найден: expected false to be true // Object.is equality
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: файл dist/codicon.css не найден: expected false to be true // Object.is equality
AssertionError: файл docs/THIRD_PARTY_NOTICES.md не найден: expected false to be true // Object.is equality
 Test Files  4 failed | 251 passed (255)
      Tests  28 failed | 4297 passed (4325)
--- tail ---
    158| 
    159|   it('для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/…
    160|     expect(existsSync(CODICONS_CSS_PATH), 'файл dist/codicon.css не на…
       |                                                                              ^
    161|     const css = readFileSync(CODICONS_CSS_PATH, 'utf8');
    162| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/28]⎯
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него
AssertionError: файл docs/THIRD_PARTY_NOTICES.md не найден: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/codicons84.test.ts:175:83
    173|   it('docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об ав…
    174|     const noticesPath = resolve(ROOT, 'docs/THIRD_PARTY_NOTICES.md');
    175|     expect(existsSync(noticesPath), 'файл docs/THIRD_PARTY_NOTICES.md …
       |                                                                                   ^
    176|     const notices = readFileSync(noticesPath, 'utf8');
    177| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/28]⎯
 Test Files  4 failed | 251 passed (255)
      Tests  28 failed | 4297 passed (4325)
   Start at  13:46:04
   Duration  120.97s (transform 10.83s, setup 0ms, collect 42.56s, tests 376.17s, environment 78.29s, prepare 37.07s)
```

### RUN-8222 — step 8.4 step0 npm test
- Время: 2026-11-24T13:22:29.331Z · длительность 122.7s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8222.log` (sha256 5d55708d50d8a840)

```text
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла 354ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="warnings" → значок warning, текст «Вердикт: Предупреждения» и ровно 2 дочерних узла 104ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="violations" → значок error, текст «Вердикт: Нарушения» и ровно 2 дочерних узла 97ms
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 28ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 3ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 86ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question 3ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2 5ms
     → StepRow.tsx должен экспортировать PROBLEM_ICONS: expected undefined to deeply equal { error: 'error', …(1) }
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 364ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 38ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 58ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 110ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 65ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 139ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 237ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > общее правило значка .codicon[class*='codicon-'].aoi-icon: ровно 3 свойства в точном порядке 17ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значок плашки .step-row__problem > .codicon[class*='codicon-'].aoi-icon: ровно 3 свойства в точном порядке 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значок пустого состояния .empty-state > .codicon[class*='codicon-'].aoi-icon: ровно 4 свойства в точном порядке 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значки карточек сабов: ровно color с токенами --aoi-ok и --aoi-cancelled 1ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > порядок правил блока значков и расположение перед @media (max-width: 759px) 1ms
   × App.css 8.4 — 5.8: боковая панель (п.3.2) > .sidebar-head h2: точный порядок свойств начиная с flex-basis: 100%, а .sidebar-head сохраняет flex-wrap: wrap 8ms
   × App.css 8.4 — 5.8: целостность файла > правил с aoi-icon ровно 5, правил с codicon без aoi-icon нет 1ms
   × 5.1: пакет @vscode/codicons > package.json: dependencies["@vscode/codicons"] === "0.0.46-24", в devDependencies отсутствует 10ms
   × 5.1: пакет @vscode/codicons > package-lock.json: точные значения в корне и записи node_modules/@vscode/codicons без поля dev 2ms
   × 5.1: пакет @vscode/codicons > node_modules/@vscode/codicons: версия 0.0.46-24, существует dist/codicon.ttf и font-family: "codicon" в dist/codicon.css 3ms
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 3ms
   × 5.3: список значков ICON_NAMES и авторство > для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/dist/codicon.css есть .codicon-<имя>:before { 1ms
   × 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него 1ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: StepRow.tsx должен экспортировать stepTypeIcon: expected 'undefined' to be 'function' // Object.is equality
AssertionError: StepRow.tsx должен экспортировать PROBLEM_ICONS: expected undefined to deeply equal { error: 'error', …(1) }
    222|       error: 'error',
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Свернуть панель сессий: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Развернуть панель сессий: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: инспектор без выбранного шага: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: вкладка инспектора Обзор: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Аудит 7363ff4a verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: verdict=clean: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=warnings: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=violations: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".step-row__problem > .codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".empty-state > .codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".subagent-card > summary > .aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: expected [ { prop: 'margin', …(1) }, …(4) ] to deeply equal [ { prop: 'flex-basis', …(1) }, …(5) ]
AssertionError: expected [] to have a length of 5 but got +0
AssertionError: expected undefined to be '0.0.46-24' // Object.is equality
AssertionError: expected undefined to be '0.0.46-24' // Object.is equality
AssertionError: файл node_modules/@vscode/codicons/package.json не найден: expected false to be true // Object.is equality
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: файл dist/codicon.css не найден: expected false to be true // Object.is equality
AssertionError: файл docs/THIRD_PARTY_NOTICES.md не найден: expected false to be true // Object.is equality
 Test Files  4 failed | 251 passed (255)
      Tests  28 failed | 4297 passed (4325)
--- tail ---
    158| 
    159|   it('для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/…
    160|     expect(existsSync(CODICONS_CSS_PATH), 'файл dist/codicon.css не на…
       |                                                                              ^
    161|     const css = readFileSync(CODICONS_CSS_PATH, 'utf8');
    162| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/28]⎯
 FAIL  tests/codicons84.test.ts > 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него
AssertionError: файл docs/THIRD_PARTY_NOTICES.md не найден: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/codicons84.test.ts:175:83
    173|   it('docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об ав…
    174|     const noticesPath = resolve(ROOT, 'docs/THIRD_PARTY_NOTICES.md');
    175|     expect(existsSync(noticesPath), 'файл docs/THIRD_PARTY_NOTICES.md …
       |                                                                                   ^
    176|     const notices = readFileSync(noticesPath, 'utf8');
    177| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/28]⎯
 Test Files  4 failed | 251 passed (255)
      Tests  28 failed | 4297 passed (4325)
   Start at  14:22:30
   Duration  121.78s (transform 11.64s, setup 0ms, collect 44.49s, tests 329.50s, environment 85.26s, prepare 37.40s)
```

### RUN-8223 — step 8.4 step0 cargo test
- Время: 2026-11-24T13:24:42.541Z · длительность 4.9s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8223.log` (sha256 a5ab7185fdb023c8)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.19s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p3_two_pairs_in_a_row_are_not_stripped ... ok
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p5_short_timestamp_responses_return_no_content_without_panic ... ok
test p4_timestamp_values_empty_arbitrary_and_trailing_cr ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8224 — step 8.4 pre-commit new tests
- Время: 2026-11-24T13:26:13.465Z · длительность 4.2s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts tests/app_css84.test.ts src/App.icons84.test.tsx src/App.verdict84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8224.log` (sha256 43ee4ebec12c1252)

```text
 Test Files  4 passed (4)
      Tests  31 passed (31)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts tests/app_css84.test.ts src/App.icons84.test.tsx src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 9ms
 ✓ tests/codicons84.test.ts (8 tests) 12ms
 ✓ src/App.verdict84.test.tsx (3 tests) 384ms
 ✓ src/App.icons84.test.tsx (12 tests) 1409ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  396ms
 Test Files  4 passed (4)
      Tests  31 passed (31)
   Start at  14:26:14
   Duration  3.19s (transform 631ms, setup 0ms, collect 1.15s, tests 1.81s, environment 1.78s, prepare 447ms)
```

### RUN-8225 — step 8.4 pre-commit typecheck
- Время: 2026-11-24T13:26:17.791Z · длительность 6.6s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8225.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8226 — step 8.4 pre-commit build
- Время: 2026-11-24T13:26:24.588Z · длительность 8.8s
- HEAD: `33c4b32` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8226.log` (sha256 cc37daae81148c21)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 97 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-D7mcY17p.css     46.61 kB │ gzip:   9.36 kB
dist/assets/index-CNhVUAfs.js     490.09 kB │ gzip: 152.87 kB
✓ built in 1.79s
```

### RUN-8227 — step 8.4 typecheck
- Время: 2026-11-24T13:27:03.628Z · длительность 6.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8227.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8228 — step 8.4 build
- Время: 2026-11-24T13:27:10.363Z · длительность 8.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8228.log` (sha256 9d2b562c9348b054)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 97 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-D7mcY17p.css     46.61 kB │ gzip:   9.36 kB
dist/assets/index-CNhVUAfs.js     490.09 kB │ gzip: 152.87 kB
✓ built in 1.83s
```

### RUN-8229 — step 8.4 cargo fmt
- Время: 2026-11-24T13:27:19.301Z · длительность 0.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8229.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8230 — step 8.4 cargo clippy
- Время: 2026-11-24T13:27:19.908Z · длительность 0.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8230.log` (sha256 45d8f7d972875790)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.49s
```

### RUN-8231 — step 8.4 cargo test
- Время: 2026-11-24T13:27:20.708Z · длительность 5.1s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8231.log` (sha256 7c10017c1a9962dd)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8232 — step 8.4 npm test
- Время: 2026-11-24T13:27:25.981Z · длительность 119.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8232.log` (sha256 d1cae8083efea656)

```text
 Test Files  255 passed (255)
      Tests  4325 passed (4325)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9419ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1443ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8778ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4523ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6293ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3415ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3373ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1185ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1006ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3750ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3764ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4000ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  628ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  706ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  729ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  717ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  751ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  703ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  560ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  626ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  313ms
 Test Files  255 passed (255)
      Tests  4325 passed (4325)
   Start at  14:27:26
   Duration  118.77s (transform 11.32s, setup 0ms, collect 41.84s, tests 381.40s, environment 80.20s, prepare 37.45s)
```

### MUT-001 — App.css: общее правило значка — селектор .aoi-icon (начат)
### RUN-8233 — MUT-001 baseline
- Время: 2026-11-24T13:30:37.616Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8233.log` (sha256 03dc401fae714f27)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:38
   Duration  398ms (transform 39ms, setup 0ms, collect 45ms, tests 8ms, environment 0ms, prepare 88ms)
```

### RUN-8234 — MUT-001 mutant
- Время: 2026-11-24T13:30:39.052Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8234.log` (sha256 4aa00dbd66985e9d)

```text
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > общее правило значка .codicon[class*='codicon-'].aoi-icon: ровно 3 свойства в точном порядке 10ms
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > порядок правил блока значков и расположение перед @media (max-width: 759px) 1ms
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
    312|   ).toHaveLength(1);
       |     ^
    313|   return matches[0];
    314| }
 ❯ tests/app_css84.test.ts:324:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/app_css84.test.ts > App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > порядок правил блока значков и расположение перед @media (max-width: 759px)
AssertionError: Ожидалось ровно одно правило ".codicon[class*='codicon-'].aoi-icon" на верхнем уровне: expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ getTopRule tests/app_css84.test.ts:312:5
    310|     matches,
    311|     `Ожидалось ровно одно правило "${selectorKey}" на верхнем уровне`,
    312|   ).toHaveLength(1);
       |     ^
    313|   return matches[0];
    314| }
 ❯ tests/app_css84.test.ts:358:18
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  14:30:39
   Duration  378ms (transform 38ms, setup 0ms, collect 48ms, tests 15ms, environment 0ms, prepare 93ms)
```

### RUN-8235 — MUT-001 restored
- Время: 2026-11-24T13:30:40.469Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8235.log` (sha256 758ea6988641dcab)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 10ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:41
   Duration  391ms (transform 52ms, setup 0ms, collect 65ms, tests 10ms, environment 0ms, prepare 106ms)
```

### MUT-001 — итог: App.css: общее правило значка — селектор .aoi-icon
- HEAD: `cee6959`
- blob: `723aefa04d61b78880b58e20ba83e47df819029b`
- Файл: `src/App.css` (sha256: d0aa71dea19dfc602f1c23b2baeced7fa7800fccd5f3e1e1750502fcfc6b0fcd · sha256 до/после: d0aa71dea19d / d0aa71dea19d)
- Мутация: `/* Значки Codicons */
.codicon[class*='codicon-'].aoi-icon {` → `/* Значки Codicons */
.aoi-icon {`
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Прогоны: baseline RUN-8233 (exit 0) · mutant RUN-8234 (exit 1) · restored RUN-8235 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-002 — App.css: у значка пустого состояния display: inline-block (начат)
### RUN-8236 — MUT-002 baseline
- Время: 2026-11-24T13:30:42.076Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8236.log` (sha256 cc2c27f25b2da72d)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 6ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:42
   Duration  372ms (transform 38ms, setup 0ms, collect 44ms, tests 6ms, environment 0ms, prepare 87ms)
```

### RUN-8237 — MUT-002 mutant
- Время: 2026-11-24T13:30:43.496Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8237.log` (sha256 7130169ea4c08968)

```text
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значок пустого состояния .empty-state > .codicon[class*='codicon-'].aoi-icon: ровно 4 свойства в точном порядке 8ms
AssertionError: expected [ { prop: 'display', …(1) }, …(3) ] to deeply equal [ { prop: 'display', …(1) }, …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
- Expected
+ Received
@@ -1,9 +1,9 @@
  [
    {
      "prop": "display",
-     "value": "block",
+     "value": "inline-block",
    },
    {
      "prop": "margin",
      "value": "0 auto 10px",
    },
 ❯ tests/app_css84.test.ts:340:45
    338| 
    339|   it('значок пустого состояния .empty-state > .codicon[class*=\'codico…
    340|     expect(getTopRule(SEL_EMPTY).declsList).toEqual([
       |                                             ^
    341|       { prop: 'display', value: 'block' },
    342|       { prop: 'margin', value: '0 auto 10px' },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  14:30:44
   Duration  382ms (transform 41ms, setup 0ms, collect 56ms, tests 15ms, environment 0ms, prepare 93ms)
```

### RUN-8238 — MUT-002 restored
- Время: 2026-11-24T13:30:44.906Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8238.log` (sha256 fa8f0c14a4dd06b8)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 7ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:45
   Duration  366ms (transform 39ms, setup 0ms, collect 45ms, tests 7ms, environment 0ms, prepare 91ms)
```

### MUT-002 — итог: App.css: у значка пустого состояния display: inline-block
- HEAD: `cee6959`
- blob: `723aefa04d61b78880b58e20ba83e47df819029b`
- Файл: `src/App.css` (sha256: d0aa71dea19dfc602f1c23b2baeced7fa7800fccd5f3e1e1750502fcfc6b0fcd · sha256 до/после: d0aa71dea19d / d0aa71dea19d)
- Мутация: `.empty-state > .codicon[class*='codicon-'].aoi-icon {
  display: block;` → `.empty-state > .codicon[class*='codicon-'].aoi-icon {
  display: inline-block;`
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Прогоны: baseline RUN-8236 (exit 0) · mutant RUN-8237 (exit 1) · restored RUN-8238 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-003 — App.css: нет flex-basis у .sidebar-head h2 (начат)
### RUN-8239 — MUT-003 baseline
- Время: 2026-11-24T13:30:46.433Z · длительность 1.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8239.log` (sha256 9189299bc81c6417)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:47
   Duration  489ms (transform 40ms, setup 0ms, collect 56ms, tests 8ms, environment 0ms, prepare 99ms)
```

### RUN-8240 — MUT-003 mutant
- Время: 2026-11-24T13:30:47.959Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8240.log` (sha256 d2df873b265cb69f)

```text
   × App.css 8.4 — 5.8: боковая панель (п.3.2) > .sidebar-head h2: точный порядок свойств начиная с flex-basis: 100%, а .sidebar-head сохраняет flex-wrap: wrap 8ms
AssertionError: expected [ { prop: 'margin', …(1) }, …(4) ] to deeply equal [ { prop: 'flex-basis', …(1) }, …(5) ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
+ Received
@@ -1,11 +1,7 @@
  [
    {
-     "prop": "flex-basis",
-     "value": "100%",
-   },
-   {
      "prop": "margin",
      "value": "0 auto 0 0",
    },
    {
      "prop": "font-size",
 ❯ tests/app_css84.test.ts:378:54
    376| describe('App.css 8.4 — 5.8: боковая панель (п.3.2)', () => {
    377|   it('.sidebar-head h2: точный порядок свойств начиная с flex-basis: 1…
    378|     expect(getTopRule('.sidebar-head h2').declsList).toEqual([
       |                                                      ^
    379|       { prop: 'flex-basis', value: '100%' },
    380|       { prop: 'margin', value: '0 auto 0 0' },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  14:30:48
   Duration  364ms (transform 39ms, setup 0ms, collect 46ms, tests 15ms, environment 0ms, prepare 90ms)
```

### RUN-8241 — MUT-003 restored
- Время: 2026-11-24T13:30:49.282Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8241.log` (sha256 a18f147b59a216cf)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 6ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:50
   Duration  361ms (transform 45ms, setup 0ms, collect 49ms, tests 6ms, environment 0ms, prepare 104ms)
```

### MUT-003 — итог: App.css: нет flex-basis у .sidebar-head h2
- HEAD: `cee6959`
- blob: `723aefa04d61b78880b58e20ba83e47df819029b`
- Файл: `src/App.css` (sha256: d0aa71dea19dfc602f1c23b2baeced7fa7800fccd5f3e1e1750502fcfc6b0fcd · sha256 до/после: d0aa71dea19d / d0aa71dea19d)
- Мутация: `.sidebar-head h2 {
  flex-basis: 100%;
  margin: 0 auto 0 0;` → `.sidebar-head h2 {
  margin: 0 auto 0 0;`
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Прогоны: baseline RUN-8239 (exit 0) · mutant RUN-8240 (exit 1) · restored RUN-8241 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-004 — App.css: цвет attention-значка карточки саба заменён на --aoi-error (начат)
### RUN-8242 — MUT-004 baseline
- Время: 2026-11-24T13:30:50.817Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8242.log` (sha256 997e61e9dd757f5a)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 6ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:51
   Duration  393ms (transform 40ms, setup 0ms, collect 51ms, tests 6ms, environment 0ms, prepare 111ms)
```

### RUN-8243 — MUT-004 mutant
- Время: 2026-11-24T13:30:52.294Z · длительность 1.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8243.log` (sha256 aca3a2ddb8ccf566)

```text
   × App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значки карточек сабов: ровно color с токенами --aoi-ok и --aoi-cancelled 10ms
AssertionError: expected [ { prop: 'color', …(1) } ] to deeply equal [ { prop: 'color', …(1) } ]
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ App.css 8.4 — 5.8: целостность файла > ровно 4 вхождения color-mix( и нет двух правил с одинаковым списком селекторов на одном уровне 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css84.test.ts > App.css 8.4 — 5.8: блок значков Codicons (п.3.1) > значки карточек сабов: ровно color с токенами --aoi-ok и --aoi-cancelled
AssertionError: expected [ { prop: 'color', …(1) } ] to deeply equal [ { prop: 'color', …(1) } ]
- Expected
+ Received
  [
    {
      "prop": "color",
-     "value": "var(--aoi-cancelled)",
+     "value": "var(--aoi-error)",
    },
  ]
 ❯ tests/app_css84.test.ts:352:48
    350|       { prop: 'color', value: 'var(--aoi-ok)' },
    351|     ]);
    352|     expect(getTopRule(SEL_SUB_ATTN).declsList).toEqual([
       |                                                ^
    353|       { prop: 'color', value: 'var(--aoi-cancelled)' },
    354|     ]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  14:30:53
   Duration  393ms (transform 41ms, setup 0ms, collect 52ms, tests 16ms, environment 0ms, prepare 113ms)
```

### RUN-8244 — MUT-004 restored
- Время: 2026-11-24T13:30:53.707Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8244.log` (sha256 5f95c85f971f9316)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/app_css84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css84.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:30:54
   Duration  388ms (transform 46ms, setup 0ms, collect 54ms, tests 8ms, environment 0ms, prepare 94ms)
```

### MUT-004 — итог: App.css: цвет attention-значка карточки саба заменён на --aoi-error
- HEAD: `cee6959`
- blob: `723aefa04d61b78880b58e20ba83e47df819029b`
- Файл: `src/App.css` (sha256: d0aa71dea19dfc602f1c23b2baeced7fa7800fccd5f3e1e1750502fcfc6b0fcd · sha256 до/после: d0aa71dea19d / d0aa71dea19d)
- Мутация: `.subagent-card[data-attention="true"] > summary > .aoi-icon {
  color: var(--aoi-cancelled);` → `.subagent-card[data-attention="true"] > summary > .aoi-icon {
  color: var(--aoi-error);`
- Команда: `npm test -- --run tests/app_css84.test.ts`
- Прогоны: baseline RUN-8242 (exit 0) · mutant RUN-8243 (exit 1) · restored RUN-8244 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-005 — Icon.tsx: нет aria-hidden (начат)
### RUN-8245 — MUT-005 baseline
- Время: 2026-11-24T13:30:55.334Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8245.log` (sha256 3b1d0b72fc4ea22f)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1328ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  331ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:30:56
   Duration  3.02s (transform 463ms, setup 0ms, collect 541ms, tests 1.33s, environment 800ms, prepare 96ms)
```

### RUN-8246 — MUT-005 mutant
- Время: 2026-11-24T13:30:59.417Z · длительность 3.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8246.log` (sha256 5a6ffdf115f351a1)

```text
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 22ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 2ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 21ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 153ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 14ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 25ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 57ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 28ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 59ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 110ms
AssertionError: expected '<span class="codicon codicon-refresh …' to be '<span class="codicon codicon-refresh …' // Object.is equality
AssertionError: Icon name="layout-sidebar-left": expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: Свернуть панель сессий: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: Развернуть панель сессий: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: инспектор без выбранного шага: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: вкладка инспектора Обзор: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: aria-hidden="true": expected null to be 'true' // Object.is equality
AssertionError: карточка 0 значок: aria-hidden="true": expected null to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
--- tail ---
     76|   expect(span.getAttribute('aria-hidden'), `${prefix}aria-hidden="true…
       |                                                                           ^
     77|   expect(span.attributes, `${prefix}ровно 2 атрибута у значка`).toHave…
     78|   expect(span.childNodes, `${prefix}у значка не должно быть дочерних у…
 ❯ src/App.icons84.test.tsx:498:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: aria-hidden="true": expected null to be 'true' // Object.is equality
- Expected: 
"true"
+ Received: 
null
 ❯ expectElementIcon src/App.icons84.test.tsx:76:75
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
     76|   expect(span.getAttribute('aria-hidden'), `${prefix}aria-hidden="true…
       |                                                                           ^
     77|   expect(span.attributes, `${prefix}ровно 2 атрибута у значка`).toHave…
     78|   expect(span.childNodes, `${prefix}у значка не должно быть дочерних у…
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
   Start at  14:31:00
   Duration  2.47s (transform 463ms, setup 0ms, collect 535ms, tests 840ms, environment 761ms, prepare 100ms)
```

### RUN-8247 — MUT-005 restored
- Время: 2026-11-24T13:31:03.087Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8247.log` (sha256 d603e219d2f34143)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1419ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  339ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  339ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:03
   Duration  3.04s (transform 458ms, setup 0ms, collect 539ms, tests 1.42s, environment 733ms, prepare 101ms)
```

### MUT-005 — итог: Icon.tsx: нет aria-hidden
- HEAD: `cee6959`
- blob: `6d9d62df91d36b2975968de25055b559bd313cd5`
- Файл: `src/components/shell/Icon.tsx` (sha256: dd0f412186e636b0a39c0b3e2cd3de58ea01a63c86254164a9e7fcef7f6cf08d · sha256 до/после: dd0f412186e6 / dd0f412186e6)
- Мутация: `aria-hidden="true" />` → `/>`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8245 (exit 0) · mutant RUN-8246 (exit 1) · restored RUN-8247 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 12 failed)**

### MUT-006 — Icon.tsx: нет класса aoi-icon (начат)
### RUN-8248 — MUT-006 baseline
- Время: 2026-11-24T13:31:07.336Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8248.log` (sha256 22f74fe7fc1fa9ec)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1399ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  351ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:08
   Duration  3.05s (transform 448ms, setup 0ms, collect 524ms, tests 1.40s, environment 796ms, prepare 99ms)
```

### RUN-8249 — MUT-006 mutant
- Время: 2026-11-24T13:31:11.432Z · длительность 3.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8249.log` (sha256 88dfbe3957fd2308)

```text
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 23ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 2ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 20ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 150ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 14ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 25ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 56ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 31ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 58ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 117ms
AssertionError: expected '<span class="codicon codicon-refresh"…' to be '<span class="codicon codicon-refresh …' // Object.is equality
AssertionError: Icon name="layout-sidebar-left": expected '<span class="codicon codicon-layout-s…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: точный class значка: expected 'codicon codicon-account' to be 'codicon codicon-account aoi-icon' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: точный class значка: expected 'codicon codicon-error' to be 'codicon codicon-error aoi-icon' // Object.is equality
AssertionError: Свернуть панель сессий: точный class значка: expected 'codicon codicon-layout-sidebar-left' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
AssertionError: Развернуть панель сессий: точный class значка: expected 'codicon codicon-layout-sidebar-left' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
AssertionError: инспектор без выбранного шага: точный class значка: expected 'codicon codicon-info' to be 'codicon codicon-info aoi-icon' // Object.is equality
AssertionError: вкладка инспектора Обзор: точный class значка: expected 'codicon codicon-info' to be 'codicon codicon-info aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: точный class значка: expected 'codicon codicon-error' to be 'codicon codicon-error aoi-icon' // Object.is equality
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-pass' to be 'codicon codicon-pass aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:498:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-pass' to be 'codicon codicon-pass aoi-icon' // Object.is equality
Expected: "codicon codicon-pass aoi-icon"
Received: "codicon codicon-pass"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
   Start at  14:31:12
   Duration  2.50s (transform 467ms, setup 0ms, collect 565ms, tests 832ms, environment 762ms, prepare 95ms)
```

### RUN-8250 — MUT-006 restored
- Время: 2026-11-24T13:31:15.010Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8250.log` (sha256 2ff7932e8ba5e324)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1351ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  337ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:15
   Duration  2.97s (transform 448ms, setup 0ms, collect 514ms, tests 1.35s, environment 753ms, prepare 94ms)
```

### MUT-006 — итог: Icon.tsx: нет класса aoi-icon
- HEAD: `cee6959`
- blob: `6d9d62df91d36b2975968de25055b559bd313cd5`
- Файл: `src/components/shell/Icon.tsx` (sha256: dd0f412186e636b0a39c0b3e2cd3de58ea01a63c86254164a9e7fcef7f6cf08d · sha256 до/после: dd0f412186e6 / dd0f412186e6)
- Мутация: `codicon codicon-${name} aoi-icon` → `codicon codicon-${name}`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8248 (exit 0) · mutant RUN-8249 (exit 1) · restored RUN-8250 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 12 failed)**

### MUT-007 — Icon.tsx: нет базового класса codicon (начат)
### RUN-8251 — MUT-007 baseline
- Время: 2026-11-24T13:31:19.261Z · длительность 4.1s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8251.log` (sha256 e6df4fcc8b8cb289)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1371ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  348ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  307ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:20
   Duration  3.11s (transform 502ms, setup 0ms, collect 628ms, tests 1.37s, environment 782ms, prepare 94ms)
```

### RUN-8252 — MUT-007 mutant
- Время: 2026-11-24T13:31:23.444Z · длительность 3.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8252.log` (sha256 365bcace00a0d45c)

```text
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 22ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 2ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 20ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 151ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 17ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 25ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 56ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 27ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 60ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 98ms
AssertionError: expected '<span class="codicon-refresh aoi-icon…' to be '<span class="codicon codicon-refresh …' // Object.is equality
AssertionError: Icon name="layout-sidebar-left": expected '<span class="codicon-layout-sidebar-l…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: точный class значка: expected 'codicon-account aoi-icon' to be 'codicon codicon-account aoi-icon' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: точный class значка: expected 'codicon-error aoi-icon' to be 'codicon codicon-error aoi-icon' // Object.is equality
AssertionError: Свернуть панель сессий: точный class значка: expected 'codicon-layout-sidebar-left aoi-icon' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
AssertionError: Развернуть панель сессий: точный class значка: expected 'codicon-layout-sidebar-left aoi-icon' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
AssertionError: инспектор без выбранного шага: точный class значка: expected 'codicon-info aoi-icon' to be 'codicon codicon-info aoi-icon' // Object.is equality
AssertionError: вкладка инспектора Обзор: точный class значка: expected 'codicon-info aoi-icon' to be 'codicon codicon-info aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: точный class значка: expected 'codicon-error aoi-icon' to be 'codicon codicon-error aoi-icon' // Object.is equality
AssertionError: карточка 0 значок: точный class значка: expected 'codicon-pass aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:498:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: точный class значка: expected 'codicon-pass aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
Expected: "codicon codicon-pass aoi-icon"
Received: "codicon-pass aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
   Start at  14:31:24
   Duration  2.49s (transform 454ms, setup 0ms, collect 521ms, tests 820ms, environment 760ms, prepare 128ms)
```

### RUN-8253 — MUT-007 restored
- Время: 2026-11-24T13:31:27.001Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8253.log` (sha256 d3bcaf6a9a98edbb)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1412ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  374ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:27
   Duration  3.06s (transform 476ms, setup 0ms, collect 552ms, tests 1.41s, environment 760ms, prepare 109ms)
```

### MUT-007 — итог: Icon.tsx: нет базового класса codicon
- HEAD: `cee6959`
- blob: `6d9d62df91d36b2975968de25055b559bd313cd5`
- Файл: `src/components/shell/Icon.tsx` (sha256: dd0f412186e636b0a39c0b3e2cd3de58ea01a63c86254164a9e7fcef7f6cf08d · sha256 до/после: dd0f412186e6 / dd0f412186e6)
- Мутация: `codicon codicon-${name} aoi-icon` → `codicon-${name} aoi-icon`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8251 (exit 0) · mutant RUN-8252 (exit 1) · restored RUN-8253 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 12 failed)**

### MUT-008 — Icon.tsx: тег i вместо span (начат)
### RUN-8254 — MUT-008 baseline
- Время: 2026-11-24T13:31:31.311Z · длительность 4.1s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8254.log` (sha256 1c8b323665ff07f2)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1340ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  344ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:32
   Duration  3.05s (transform 475ms, setup 0ms, collect 558ms, tests 1.34s, environment 772ms, prepare 97ms)
```

### RUN-8255 — MUT-008 mutant
- Время: 2026-11-24T13:31:35.450Z · длительность 3.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8255.log` (sha256 efd73861986226f1)

```text
   × 5.4: компонент Icon > render(<Icon name="refresh" />) даёт точную разметку <span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span> 22ms
   × 5.4: компонент Icon > каждое имя из ICON_NAMES рендерится с точным классом, aria-hidden="true" и без детей 2ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 20ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 153ms
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 15ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 24ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 45ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 25ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 62ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 120ms
AssertionError: expected '<i class="codicon codicon-refresh aoi…' to be '<span class="codicon codicon-refresh …' // Object.is equality
AssertionError: Icon name="layout-sidebar-left": expected '<i class="codicon codicon-layout-side…' to be '<span class="codicon codicon-layout-s…' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 0 .step-row__type: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: Свернуть панель сессий: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: Развернуть панель сессий: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: инспектор без выбранного шага: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: вкладка инспектора Обзор: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: Аудит 7363ff4a verdict: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
AssertionError: карточка 0 значок: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
--- tail ---
     70| 
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
       |                                                              ^
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
     74|     `codicon codicon-${expectedName} aoi-icon`,
 ❯ src/App.icons84.test.tsx:498:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: значок должен быть <span>: expected 'I' to be 'SPAN' // Object.is equality
Expected: "SPAN"
Received: "I"
 ❯ expectElementIcon src/App.icons84.test.tsx:72:62
     70| 
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
       |                                                              ^
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
     74|     `codicon codicon-${expectedName} aoi-icon`,
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 2 passed (12)
   Start at  14:31:36
   Duration  2.49s (transform 453ms, setup 0ms, collect 525ms, tests 824ms, environment 794ms, prepare 98ms)
```

### RUN-8256 — MUT-008 restored
- Время: 2026-11-24T13:31:38.995Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8256.log` (sha256 2160cd4344bb3a20)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1372ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  325ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:39
   Duration  2.98s (transform 452ms, setup 0ms, collect 524ms, tests 1.37s, environment 750ms, prepare 89ms)
```

### MUT-008 — итог: Icon.tsx: тег i вместо span
- HEAD: `cee6959`
- blob: `6d9d62df91d36b2975968de25055b559bd313cd5`
- Файл: `src/components/shell/Icon.tsx` (sha256: dd0f412186e636b0a39c0b3e2cd3de58ea01a63c86254164a9e7fcef7f6cf08d · sha256 до/после: dd0f412186e6 / dd0f412186e6)
- Мутация: `return <span className=` → `return <i className=`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8254 (exit 0) · mutant RUN-8255 (exit 1) · restored RUN-8256 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 12 failed)**

### MUT-009 — App.tsx: стили пакета подключены после App.css (начат)
### RUN-8257 — MUT-009 baseline
- Время: 2026-11-24T13:31:43.213Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8257.log` (sha256 47d878fb82913d53)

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
   Start at  14:31:44
   Duration  399ms (transform 46ms, setup 0ms, collect 62ms, tests 8ms, environment 0ms, prepare 94ms)
```

### RUN-8258 — MUT-009 mutant
- Время: 2026-11-24T13:31:44.691Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8258.log` (sha256 f47badaa2f7355d4)

```text
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 8ms
AssertionError: expected 19 to be 17 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 8ms
     → expected 19 to be 17 // Object.is equality
   ✓ 5.2: подключение стилей пакета > src/main.tsx, src/demo/demoMain.ts, src/demo/index.html и index.html не содержат слова codicon 1ms
   ✓ 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку из заготовки (25 имён по порядку) 1ms
   ✓ 5.3: список значков ICON_NAMES и авторство > для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/dist/codicon.css есть .codicon-<имя>:before { 0ms
   ✓ 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/codicons84.test.ts > 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css';
AssertionError: expected 19 to be 17 // Object.is equality
- Expected
+ Received
- 17
+ 19
 ❯ tests/codicons84.test.ts:135:36
    133|     expect(codiconLineIdxs).toHaveLength(1);
    134|     expect(appCssLineIdxs).toHaveLength(1);
    135|     expect(codiconLineIdxs[0] + 1).toBe(appCssLineIdxs[0]);
       |                                    ^
    136|   });
    137| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  14:31:45
   Duration  412ms (transform 48ms, setup 0ms, collect 58ms, tests 17ms, environment 0ms, prepare 128ms)
```

### RUN-8259 — MUT-009 restored
- Время: 2026-11-24T13:31:46.129Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8259.log` (sha256 7848bab4046e026d)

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
   Start at  14:31:46
   Duration  393ms (transform 52ms, setup 0ms, collect 50ms, tests 9ms, environment 0ms, prepare 113ms)
```

### MUT-009 — итог: App.tsx: стили пакета подключены после App.css
- HEAD: `cee6959`
- blob: `0937824017f9544a8b58253a6bbd732c1f7938c7`
- Файл: `src/App.tsx` (sha256: 362e579b993800fdfc0cb58b8f808e732990e0434503a2d5b672bc651dc891b5 · sha256 до/после: 362e579b9938 / 362e579b9938)
- Мутация: `import '@vscode/codicons/dist/codicon.css';
import './App.css';` → `import './App.css';
import '@vscode/codicons/dist/codicon.css';`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8257 (exit 0) · mutant RUN-8258 (exit 1) · restored RUN-8259 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-010 — App.tsx: нет строки подключения стилей пакета (начат)
### RUN-8260 — MUT-010 baseline
- Время: 2026-11-24T13:31:47.731Z · длительность 1.5s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8260.log` (sha256 f56ce0f0b5182385)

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
   Start at  14:31:48
   Duration  412ms (transform 50ms, setup 0ms, collect 57ms, tests 8ms, environment 0ms, prepare 113ms)
```

### RUN-8261 — MUT-010 mutant
- Время: 2026-11-24T13:31:49.262Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8261.log` (sha256 850d3d6d7c19a743)

```text
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 7ms
AssertionError: expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   × 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css'; 7ms
     → expected [] to have a length of 1 but got +0
   ✓ 5.2: подключение стилей пакета > src/main.tsx, src/demo/demoMain.ts, src/demo/index.html и index.html не содержат слова codicon 1ms
   ✓ 5.3: список значков ICON_NAMES и авторство > ICON_NAMES равен списку из заготовки (25 имён по порядку) 1ms
   ✓ 5.3: список значков ICON_NAMES и авторство > для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/dist/codicon.css есть .codicon-<имя>:before { 0ms
   ✓ 5.3: список значков ICON_NAMES и авторство > docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/codicons84.test.ts > 5.2: подключение стилей пакета > src/App.tsx: строка import '@vscode/codicons/dist/codicon.css'; есть ровно один раз и стоит непосредственно перед import './App.css';
AssertionError: expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ tests/codicons84.test.ts:119:29
    117| 
    118|     const codiconMentions = src.match(/@vscode\/codicons/g) ?? [];
    119|     expect(codiconMentions).toHaveLength(1);
       |                             ^
    120| 
    121|     const codiconLineIdxs: number[] = [];
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  14:31:50
   Duration  424ms (transform 39ms, setup 0ms, collect 48ms, tests 15ms, environment 0ms, prepare 114ms)
```

### RUN-8262 — MUT-010 restored
- Время: 2026-11-24T13:31:50.713Z · длительность 1.4s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8262.log` (sha256 ffba213188a00885)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/codicons84.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/codicons84.test.ts (8 tests) 16ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  14:31:51
   Duration  418ms (transform 50ms, setup 0ms, collect 59ms, tests 16ms, environment 0ms, prepare 131ms)
```

### MUT-010 — итог: App.tsx: нет строки подключения стилей пакета
- HEAD: `cee6959`
- blob: `0937824017f9544a8b58253a6bbd732c1f7938c7`
- Файл: `src/App.tsx` (sha256: 362e579b993800fdfc0cb58b8f808e732990e0434503a2d5b672bc651dc891b5 · sha256 до/после: 362e579b9938 / 362e579b9938)
- Мутация: `import '@vscode/codicons/dist/codicon.css';
import './App.css';` → `import './App.css';`
- Команда: `npm test -- --run tests/codicons84.test.ts`
- Прогоны: baseline RUN-8260 (exit 0) · mutant RUN-8261 (exit 1) · restored RUN-8262 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-011 — App.tsx: неверный значок на кнопке левой панели (начат)
### RUN-8263 — MUT-011 baseline
- Время: 2026-11-24T13:31:52.389Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8263.log` (sha256 855fff401237ef7c)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1428ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  381ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  313ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:31:53
   Duration  3.06s (transform 457ms, setup 0ms, collect 529ms, tests 1.43s, environment 767ms, prepare 95ms)
```

### RUN-8264 — MUT-011 mutant
- Время: 2026-11-24T13:31:56.515Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8264.log` (sha256 de23242d9a6bb8a3)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 20ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 28ms
AssertionError: Свернуть панель сессий: точный class значка: expected 'codicon codicon-layout-sidebar-right …' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
AssertionError: Развернуть панель сессий: точный class значка: expected 'codicon codicon-layout-sidebar-right …' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:347:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же
AssertionError: Развернуть панель сессий: точный class значка: expected 'codicon codicon-layout-sidebar-right …' to be 'codicon codicon-layout-sidebar-left a…' // Object.is equality
Expected: "codicon codicon-layout-sidebar-left aoi-icon"
Received: "codicon codicon-layout-sidebar-right aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:387:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:31:57
   Duration  3.05s (transform 465ms, setup 0ms, collect 541ms, tests 1.37s, environment 790ms, prepare 88ms)
```

### RUN-8265 — MUT-011 restored
- Время: 2026-11-24T13:32:00.610Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8265.log` (sha256 4c3a3adcaf21a3d7)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1321ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:01
   Duration  2.89s (transform 433ms, setup 0ms, collect 496ms, tests 1.32s, environment 737ms, prepare 98ms)
```

### MUT-011 — итог: App.tsx: неверный значок на кнопке левой панели
- HEAD: `cee6959`
- blob: `0937824017f9544a8b58253a6bbd732c1f7938c7`
- Файл: `src/App.tsx` (sha256: 362e579b993800fdfc0cb58b8f808e732990e0434503a2d5b672bc651dc891b5 · sha256 до/после: 362e579b9938 / 362e579b9938)
- Мутация: `<Icon name="layout-sidebar-left" />` → `<Icon name="layout-sidebar-right" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8263 (exit 0) · mutant RUN-8264 (exit 1) · restored RUN-8265 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-012 — App.tsx: значок кнопки инспектора после текста (начат)
### RUN-8266 — MUT-012 baseline
- Время: 2026-11-24T13:32:04.727Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8266.log` (sha256 32448751eaeade92)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1371ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  375ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:05
   Duration  2.95s (transform 443ms, setup 0ms, collect 524ms, tests 1.37s, environment 734ms, prepare 110ms)
```

### RUN-8267 — MUT-012 mutant
- Время: 2026-11-24T13:32:08.689Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8267.log` (sha256 413358d4be094f49)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 16ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 24ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 43ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 29ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 63ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 88ms
AssertionError: Свернуть инспектор: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: левая панель свёрнута [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: 7363ff4a сведения скрыты [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: инспектор шаг 53 [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: Аудит 7363ff4a [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: 99115745 Сабы [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 6 passed (12)
--- tail ---
    105|       parent!.querySelectorAll('.aoi-icon'),
 ❯ src/App.icons84.test.tsx:510:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: 99115745 Сабы [icon #1]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
- Expected
+ Received
- <span
-   aria-hidden="true"
-   class="codicon codicon-layout-sidebar-right aoi-icon"
- />
+ Свернуть инспектор
 ❯ assertAllDocumentIconsValid src/App.icons84.test.tsx:103:73
    101|     const parent = icon.parentElement;
    102|     expect(parent, `${tag}: должен быть родитель`).not.toBeNull();
    103|     expect(parent!.firstChild, `${tag}: первый дочерний узел родителя`…
       |                                                                         ^
    104|     expect(
    105|       parent!.querySelectorAll('.aoi-icon'),
 ❯ src/App.icons84.test.tsx:553:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 6 passed (12)
   Start at  14:32:09
   Duration  2.82s (transform 431ms, setup 0ms, collect 500ms, tests 1.24s, environment 746ms, prepare 88ms)
```

### RUN-8268 — MUT-012 restored
- Время: 2026-11-24T13:32:12.530Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8268.log` (sha256 1220affe53229e25)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1315ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  342ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:13
   Duration  2.85s (transform 427ms, setup 0ms, collect 499ms, tests 1.32s, environment 702ms, prepare 103ms)
```

### MUT-012 — итог: App.tsx: значок кнопки инспектора после текста
- HEAD: `cee6959`
- blob: `0937824017f9544a8b58253a6bbd732c1f7938c7`
- Файл: `src/App.tsx` (sha256: 362e579b993800fdfc0cb58b8f808e732990e0434503a2d5b672bc651dc891b5 · sha256 до/после: 362e579b9938 / 362e579b9938)
- Мутация: `<Icon name="layout-sidebar-right" />
            {rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}` → `{rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            <Icon name="layout-sidebar-right" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8266 (exit 0) · mutant RUN-8267 (exit 1) · restored RUN-8268 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 12 failed)**

### MUT-013 — SessionSidebar.tsx: значок «Открыть .db…» после текста (начат)
### RUN-8269 — MUT-013 baseline
- Время: 2026-11-24T13:32:16.603Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8269.log` (sha256 578bd825b9821a2a)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1317ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  320ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  304ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:17
   Duration  2.91s (transform 444ms, setup 0ms, collect 521ms, tests 1.32s, environment 753ms, prepare 112ms)
```

### RUN-8270 — MUT-013 mutant
- Время: 2026-11-24T13:32:20.553Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8270.log` (sha256 6af01e39b0f4b015)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 25ms
   × 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 24ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 46ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 29ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 84ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 84ms
AssertionError: Открыть .db…: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: левая панель свёрнута [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: 7363ff4a сведения скрыты [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: инспектор шаг 53 [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: Аудит 7363ff4a [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
AssertionError: 99115745 Сабы [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 6 passed (12)
--- tail ---
    105|       parent!.querySelectorAll('.aoi-icon'),
 ❯ src/App.icons84.test.tsx:510:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: 99115745 Сабы [icon #3]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
- Expected
+ Received
- <span
-   aria-hidden="true"
-   class="codicon codicon-folder-opened aoi-icon"
- />
+ Открыть .db…
 ❯ assertAllDocumentIconsValid src/App.icons84.test.tsx:103:73
    101|     const parent = icon.parentElement;
    102|     expect(parent, `${tag}: должен быть родитель`).not.toBeNull();
    103|     expect(parent!.firstChild, `${tag}: первый дочерний узел родителя`…
       |                                                                         ^
    104|     expect(
    105|       parent!.querySelectorAll('.aoi-icon'),
 ❯ src/App.icons84.test.tsx:553:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 6 passed (12)
   Start at  14:32:21
   Duration  2.86s (transform 464ms, setup 0ms, collect 577ms, tests 1.25s, environment 720ms, prepare 89ms)
```

### RUN-8271 — MUT-013 restored
- Время: 2026-11-24T13:32:24.399Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8271.log` (sha256 3ae27b416a388ca4)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1260ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  305ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:25
   Duration  2.83s (transform 433ms, setup 0ms, collect 510ms, tests 1.26s, environment 777ms, prepare 94ms)
```

### MUT-013 — итог: SessionSidebar.tsx: значок «Открыть .db…» после текста
- HEAD: `cee6959`
- blob: `3bcb3c8f4df6621f9074248e0b8aa54838610c23`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: a54b85e58412190aa3b5886b5c3533adc239b3e4e9ba8bfb8be39d84e6261705 · sha256 до/после: a54b85e58412 / a54b85e58412)
- Мутация: `<Icon name="folder-opened" />
          Открыть .db…` → `Открыть .db…
          <Icon name="folder-opened" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8269 (exit 0) · mutant RUN-8270 (exit 1) · restored RUN-8271 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 12 failed)**

### MUT-014 — SessionSidebar.tsx: неверный значок у «Обновить список» (начат)
### RUN-8272 — MUT-014 baseline
- Время: 2026-11-24T13:32:28.402Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8272.log` (sha256 f75a7e996e5b8548)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1288ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:29
   Duration  2.87s (transform 448ms, setup 0ms, collect 501ms, tests 1.29s, environment 746ms, prepare 108ms)
```

### RUN-8273 — MUT-014 mutant
- Время: 2026-11-24T13:32:32.369Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8273.log` (sha256 51a3c86c5fb0af88)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 20ms
AssertionError: Обновить список: точный class значка: expected 'codicon codicon-folder-opened aoi-icon' to be 'codicon codicon-refresh aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 20ms
     → Обновить список: точный class значка: expected 'codicon codicon-folder-opened aoi-icon' to be 'codicon codicon-refresh aoi-icon' // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 58ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 59ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 42ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 67ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 99ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний
AssertionError: Обновить список: точный class значка: expected 'codicon codicon-folder-opened aoi-icon' to be 'codicon codicon-refresh aoi-icon' // Object.is equality
Expected: "codicon codicon-refresh aoi-icon"
Received: "codicon codicon-folder-opened aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:355:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:32:33
   Duration  2.88s (transform 453ms, setup 0ms, collect 530ms, tests 1.35s, environment 705ms, prepare 91ms)
```

### RUN-8274 — MUT-014 restored
- Время: 2026-11-24T13:32:36.245Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8274.log` (sha256 915bf9dcf80155c3)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1311ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:37
   Duration  2.88s (transform 442ms, setup 0ms, collect 501ms, tests 1.31s, environment 759ms, prepare 90ms)
```

### MUT-014 — итог: SessionSidebar.tsx: неверный значок у «Обновить список»
- HEAD: `cee6959`
- blob: `3bcb3c8f4df6621f9074248e0b8aa54838610c23`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: a54b85e58412190aa3b5886b5c3533adc239b3e4e9ba8bfb8be39d84e6261705 · sha256 до/после: a54b85e58412 / a54b85e58412)
- Мутация: `<Icon name="refresh" />` → `<Icon name="folder-opened" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8272 (exit 0) · mutant RUN-8273 (exit 1) · restored RUN-8274 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-015 — SessionSidebar.tsx: неверный значок у «Открыть .db…» (начат)
### RUN-8275 — MUT-015 baseline
- Время: 2026-11-24T13:32:40.284Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8275.log` (sha256 cbf67a3ac0f0e8ef)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1352ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  326ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:41
   Duration  2.92s (transform 444ms, setup 0ms, collect 505ms, tests 1.35s, environment 739ms, prepare 104ms)
```

### RUN-8276 — MUT-015 mutant
- Время: 2026-11-24T13:32:44.287Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8276.log` (sha256 8457ec5062ac640e)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 24ms
AssertionError: Открыть .db…: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-folder-opened aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 24ms
     → Открыть .db…: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-folder-opened aoi-icon' // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 64ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 57ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 34ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 75ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 108ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний
AssertionError: Открыть .db…: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-folder-opened aoi-icon' // Object.is equality
Expected: "codicon codicon-folder-opened aoi-icon"
Received: "codicon codicon-files aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:359:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:32:45
   Duration  2.96s (transform 442ms, setup 0ms, collect 508ms, tests 1.36s, environment 747ms, prepare 112ms)
```

### RUN-8277 — MUT-015 restored
- Время: 2026-11-24T13:32:48.194Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8277.log` (sha256 9047f4ef3db486f9)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1304ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:48
   Duration  2.89s (transform 435ms, setup 0ms, collect 484ms, tests 1.30s, environment 780ms, prepare 97ms)
```

### MUT-015 — итог: SessionSidebar.tsx: неверный значок у «Открыть .db…»
- HEAD: `cee6959`
- blob: `3bcb3c8f4df6621f9074248e0b8aa54838610c23`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: a54b85e58412190aa3b5886b5c3533adc239b3e4e9ba8bfb8be39d84e6261705 · sha256 до/после: a54b85e58412 / a54b85e58412)
- Мутация: `<Icon name="folder-opened" />` → `<Icon name="files" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8275 (exit 0) · mutant RUN-8276 (exit 1) · restored RUN-8277 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-016 — SessionSidebar.tsx: нет значка у «Обновить список» (начат)
### RUN-8278 — MUT-016 baseline
- Время: 2026-11-24T13:32:52.251Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8278.log` (sha256 5604bad9aa5cf1f2)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1319ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  331ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:32:53
   Duration  2.94s (transform 452ms, setup 0ms, collect 535ms, tests 1.32s, environment 759ms, prepare 103ms)
```

### RUN-8279 — MUT-016 mutant
- Время: 2026-11-24T13:32:56.273Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8279.log` (sha256 5ee78596a01c1467)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 21ms
AssertionError: Обновить список: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 61ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 60ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 36ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 67ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 117ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний
AssertionError: Обновить список: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:355:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:32:57
   Duration  2.95s (transform 435ms, setup 0ms, collect 501ms, tests 1.39s, environment 718ms, prepare 98ms)
```

### RUN-8280 — MUT-016 restored
- Время: 2026-11-24T13:33:00.201Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8280.log` (sha256 3191abd0a5f6bf17)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1298ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  327ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:01
   Duration  2.87s (transform 445ms, setup 0ms, collect 549ms, tests 1.30s, environment 710ms, prepare 89ms)
```

### MUT-016 — итог: SessionSidebar.tsx: нет значка у «Обновить список»
- HEAD: `cee6959`
- blob: `3bcb3c8f4df6621f9074248e0b8aa54838610c23`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: a54b85e58412190aa3b5886b5c3533adc239b3e4e9ba8bfb8be39d84e6261705 · sha256 до/после: a54b85e58412 / a54b85e58412)
- Мутация: `<Icon name="refresh" />
          Обновить список` → `Обновить список`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8278 (exit 0) · mutant RUN-8279 (exit 1) · restored RUN-8280 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-017 — SessionPane.tsx: у «Показать сведения» chevron-up (начат)
### RUN-8281 — MUT-017 baseline
- Время: 2026-11-24T13:33:04.250Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8281.log` (sha256 53d1d480f937ff68)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1272ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  312ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:05
   Duration  2.88s (transform 446ms, setup 0ms, collect 530ms, tests 1.27s, environment 739ms, prepare 117ms)
```

### RUN-8282 — MUT-017 mutant
- Время: 2026-11-24T13:33:08.174Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8282.log` (sha256 ab5b4efb01f6fb71)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 55ms
AssertionError: Показать сведения: точный class значка: expected 'codicon codicon-chevron-up aoi-icon' to be 'codicon codicon-chevron-down aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 23ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 63ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 55ms
     → Показать сведения: точный class значка: expected 'codicon codicon-chevron-up aoi-icon' to be 'codicon codicon-chevron-down aoi-icon' // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 34ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 64ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 101ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)
AssertionError: Показать сведения: точный class значка: expected 'codicon codicon-chevron-up aoi-icon' to be 'codicon codicon-chevron-down aoi-icon' // Object.is equality
Expected: "codicon codicon-chevron-down aoi-icon"
Received: "codicon codicon-chevron-up aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:429:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:33:08
   Duration  2.87s (transform 440ms, setup 0ms, collect 499ms, tests 1.34s, environment 718ms, prepare 98ms)
```

### RUN-8283 — MUT-017 restored
- Время: 2026-11-24T13:33:12.060Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8283.log` (sha256 bba82382f209935e)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1317ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  302ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:12
   Duration  2.87s (transform 445ms, setup 0ms, collect 530ms, tests 1.32s, environment 704ms, prepare 100ms)
```

### MUT-017 — итог: SessionPane.tsx: у «Показать сведения» chevron-up
- HEAD: `cee6959`
- blob: `1d99ae1cd65f292dc2e7bcdb948b80d106168ed1`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8bf9658a6abae3eef39a03667800bef590c94c66876f11c1010ad3727bd891cc · sha256 до/после: 8bf9658a6aba / 8bf9658a6aba)
- Мутация: `<Icon name={infoOpen ? 'chevron-up' : 'chevron-down'} />` → `<Icon name="chevron-up" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8281 (exit 0) · mutant RUN-8282 (exit 1) · restored RUN-8283 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-018 — SessionPane.tsx: нет значка у пустого состояния (начат)
### RUN-8284 — MUT-018 baseline
- Время: 2026-11-24T13:33:16.100Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8284.log` (sha256 a9fc7ca9fd1a5904)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1302ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  313ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:16
   Duration  2.92s (transform 435ms, setup 0ms, collect 492ms, tests 1.30s, environment 781ms, prepare 97ms)
```

### RUN-8285 — MUT-018 mutant
- Время: 2026-11-24T13:33:20.084Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8285.log` (sha256 8c6750e78770ad25)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 24ms
AssertionError: SessionPane empty-state: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 56ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 75ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 22ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 66ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 99ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний
AssertionError: SessionPane empty-state: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:364:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:33:20
   Duration  2.89s (transform 440ms, setup 0ms, collect 524ms, tests 1.30s, environment 753ms, prepare 92ms)
```

### RUN-8286 — MUT-018 restored
- Время: 2026-11-24T13:33:23.944Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8286.log` (sha256 920b84db62e04c88)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1323ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  334ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:24
   Duration  2.93s (transform 445ms, setup 0ms, collect 506ms, tests 1.32s, environment 747ms, prepare 91ms)
```

### MUT-018 — итог: SessionPane.tsx: нет значка у пустого состояния
- HEAD: `cee6959`
- blob: `1d99ae1cd65f292dc2e7bcdb948b80d106168ed1`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8bf9658a6abae3eef39a03667800bef590c94c66876f11c1010ad3727bd891cc · sha256 до/после: 8bf9658a6aba / 8bf9658a6aba)
- Мутация: `<Icon name="inbox" />
          Выберите сессию в списке слева или откройте файл .db` → `Выберите сессию в списке слева или откройте файл .db`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8284 (exit 0) · mutant RUN-8285 (exit 1) · restored RUN-8286 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-019 — SessionPane.tsx: неверный значок у вкладки «Аудит» (начат)
### RUN-8287 — MUT-019 baseline
- Время: 2026-11-24T13:33:28.025Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8287.log` (sha256 34c082b40f4bd1cc)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1314ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  313ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:28
   Duration  2.90s (transform 439ms, setup 0ms, collect 496ms, tests 1.31s, environment 757ms, prepare 113ms)
```

### RUN-8288 — MUT-019 mutant
- Время: 2026-11-24T13:33:31.942Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8288.log` (sha256 d0b5859de53cf087)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 60ms
AssertionError: вкладка вида «Аудит»: точный class значка: expected 'codicon codicon-list-flat aoi-icon' to be 'codicon codicon-checklist aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 22ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 62ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 60ms
     → вкладка вида «Аудит»: точный class значка: expected 'codicon codicon-list-flat aoi-icon' to be 'codicon codicon-checklist aoi-icon' // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 34ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 63ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 121ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)
AssertionError: вкладка вида «Аудит»: точный class значка: expected 'codicon codicon-list-flat aoi-icon' to be 'codicon codicon-checklist aoi-icon' // Object.is equality
Expected: "codicon codicon-checklist aoi-icon"
Received: "codicon codicon-list-flat aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:449:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:33:32
   Duration  2.91s (transform 445ms, setup 0ms, collect 509ms, tests 1.36s, environment 733ms, prepare 96ms)
```

### RUN-8289 — MUT-019 restored
- Время: 2026-11-24T13:33:35.887Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8289.log` (sha256 9267ebc307a77ad3)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1356ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  316ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  316ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:36
   Duration  2.92s (transform 439ms, setup 0ms, collect 508ms, tests 1.36s, environment 710ms, prepare 99ms)
```

### MUT-019 — итог: SessionPane.tsx: неверный значок у вкладки «Аудит»
- HEAD: `cee6959`
- blob: `1d99ae1cd65f292dc2e7bcdb948b80d106168ed1`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8bf9658a6abae3eef39a03667800bef590c94c66876f11c1010ad3727bd891cc · sha256 до/после: 8bf9658a6aba / 8bf9658a6aba)
- Мутация: `<Icon name="checklist" />` → `<Icon name="list-flat" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8287 (exit 0) · mutant RUN-8288 (exit 1) · restored RUN-8289 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-020 — SessionPane.tsx: неверный значок у вкладки «Сабы» (начат)
### RUN-8290 — MUT-020 baseline
- Время: 2026-11-24T13:33:39.983Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8290.log` (sha256 0f16e22ba0066059)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1295ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  339ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:40
   Duration  2.90s (transform 444ms, setup 0ms, collect 534ms, tests 1.30s, environment 745ms, prepare 94ms)
```

### RUN-8291 — MUT-020 mutant
- Время: 2026-11-24T13:33:43.898Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8291.log` (sha256 d78a01528418bdc4)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 54ms
AssertionError: вкладка вида «Сабы»: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-type-hierarchy-sub ao…' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 26ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 60ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 54ms
     → вкладка вида «Сабы»: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-type-hierarchy-sub ao…' // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 26ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 68ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 97ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)
AssertionError: вкладка вида «Сабы»: точный class значка: expected 'codicon codicon-files aoi-icon' to be 'codicon codicon-type-hierarchy-sub ao…' // Object.is equality
Expected: "codicon codicon-type-hierarchy-sub aoi-icon"
Received: "codicon codicon-files aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:449:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:33:44
   Duration  2.86s (transform 431ms, setup 0ms, collect 492ms, tests 1.27s, environment 734ms, prepare 125ms)
```

### RUN-8292 — MUT-020 restored
- Время: 2026-11-24T13:33:47.768Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8292.log` (sha256 2ec333ab5fa02052)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1345ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  349ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:48
   Duration  2.89s (transform 431ms, setup 0ms, collect 492ms, tests 1.34s, environment 718ms, prepare 96ms)
```

### MUT-020 — итог: SessionPane.tsx: неверный значок у вкладки «Сабы»
- HEAD: `cee6959`
- blob: `1d99ae1cd65f292dc2e7bcdb948b80d106168ed1`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8bf9658a6abae3eef39a03667800bef590c94c66876f11c1010ad3727bd891cc · sha256 до/после: 8bf9658a6aba / 8bf9658a6aba)
- Мутация: `<Icon name="type-hierarchy-sub" />` → `<Icon name="files" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8290 (exit 0) · mutant RUN-8291 (exit 1) · restored RUN-8292 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-021 — StepInspector.tsx: нет значка у пустого состояния, когда шаг не найден (начат)
### RUN-8293 — MUT-021 baseline
- Время: 2026-11-24T13:33:51.893Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8293.log` (sha256 c8c0878d3b28416e)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1267ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:33:52
   Duration  2.90s (transform 463ms, setup 0ms, collect 552ms, tests 1.27s, environment 764ms, prepare 96ms)
```

### RUN-8294 — MUT-021 mutant
- Время: 2026-11-24T13:33:55.846Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8294.log` (sha256 98fd19377d0adec6)

```text
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 35ms
AssertionError: инспектор шаг 99999 не найден: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 66ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 35ms
     → инспектор шаг 99999 не найден: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 63ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 88ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info
AssertionError: инспектор шаг 99999 не найден: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:483:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:33:56
   Duration  2.87s (transform 457ms, setup 0ms, collect 524ms, tests 1.29s, environment 762ms, prepare 83ms)
```

### RUN-8295 — MUT-021 restored
- Время: 2026-11-24T13:33:59.692Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8295.log` (sha256 85a9711367b51cd0)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1289ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  323ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:00
   Duration  2.89s (transform 437ms, setup 0ms, collect 519ms, tests 1.29s, environment 738ms, prepare 96ms)
```

### MUT-021 — итог: StepInspector.tsx: нет значка у пустого состояния, когда шаг не найден
- HEAD: `cee6959`
- blob: `9bd53a1fe8b32444634881fd957213744bdf2d82`
- Файл: `src/components/inspector/StepInspector.tsx` (sha256: 7852b40d1e987f3d0b4e7f3b9efea0f5fdd6dfbf1e2d3dbc29efa99342ff75a8 · sha256 до/после: 7852b40d1e98 / 7852b40d1e98)
- Мутация: `  if (!step) {
    return (
      <p className="empty-state">
        <Icon name="info" />
        Подробности шага появятся здесь
      </p>
    );
  }` → `  if (!step) {
    return (
      <p className="empty-state">
        Подробности шага появятся здесь
      </p>
    );
  }`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8293 (exit 0) · mutant RUN-8294 (exit 1) · restored RUN-8295 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-022 — StepInspector.tsx: нет значка у пустого состояния без выбранного шага (начат)
### RUN-8296 — MUT-022 baseline
- Время: 2026-11-24T13:34:03.803Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8296.log` (sha256 618cc94a17c7a7a4)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1368ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  336ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:04
   Duration  2.93s (transform 447ms, setup 0ms, collect 494ms, tests 1.37s, environment 748ms, prepare 99ms)
```

### RUN-8297 — MUT-022 mutant
- Время: 2026-11-24T13:34:07.764Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8297.log` (sha256 ab9da07d00c7c64b)

```text
   × 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 26ms
   × 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 46ms
AssertionError: StepInspector empty-state: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: инспектор без выбранного шага: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:369:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы)
AssertionError: инспектор без выбранного шага: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:420:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:34:08
   Duration  2.91s (transform 455ms, setup 0ms, collect 528ms, tests 1.32s, environment 747ms, prepare 108ms)
```

### RUN-8298 — MUT-022 restored
- Время: 2026-11-24T13:34:11.647Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8298.log` (sha256 cb495c2018ce89f0)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1300ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:12
   Duration  2.84s (transform 433ms, setup 0ms, collect 483ms, tests 1.30s, environment 736ms, prepare 96ms)
```

### MUT-022 — итог: StepInspector.tsx: нет значка у пустого состояния без выбранного шага
- HEAD: `cee6959`
- blob: `9bd53a1fe8b32444634881fd957213744bdf2d82`
- Файл: `src/components/inspector/StepInspector.tsx` (sha256: 7852b40d1e987f3d0b4e7f3b9efea0f5fdd6dfbf1e2d3dbc29efa99342ff75a8 · sha256 до/после: 7852b40d1e98 / 7852b40d1e98)
- Мутация: `  if (selectedStepIdx === null || !details) {
    return (
      <p className="empty-state">
        <Icon name="info" />
        Подробности шага появятся здесь
      </p>
    );
  }` → `  if (selectedStepIdx === null || !details) {
    return (
      <p className="empty-state">
        Подробности шага появятся здесь
      </p>
    );
  }`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8296 (exit 0) · mutant RUN-8297 (exit 1) · restored RUN-8298 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-023 — StepInspector.tsx: неверный значок вкладки thoughts в INSPECTOR_TAB_ICONS (начат)
### RUN-8299 — MUT-023 baseline
- Время: 2026-11-24T13:34:15.662Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8299.log` (sha256 95b10a354791ce4a)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1393ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  322ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  332ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:16
   Duration  2.95s (transform 449ms, setup 0ms, collect 511ms, tests 1.39s, environment 727ms, prepare 96ms)
```

### RUN-8300 — MUT-023 mutant
- Время: 2026-11-24T13:34:19.641Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8300.log` (sha256 0ddfd456f2175be7)

```text
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2 8ms
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 15ms
AssertionError: StepInspector.tsx должен экспортировать INSPECTOR_TAB_ICONS: expected { overview: 'info', …(3) } to deeply equal { overview: 'info', …(3) }
AssertionError: вкладка инспектора Размышления: точный class значка: expected 'codicon codicon-info aoi-icon' to be 'codicon codicon-lightbulb aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
 ❯ src/App.icons84.test.tsx:227:85
    225| 
    226|     const tabIcons = (StepInspectorMod as Record<string, unknown>).INS…
    227|     expect(tabIcons, 'StepInspector.tsx должен экспортировать INSPECTO…
       |                                                                                     ^
    228|       overview: 'info',
    229|       thoughts: 'lightbulb',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info
AssertionError: вкладка инспектора Размышления: точный class значка: expected 'codicon codicon-info aoi-icon' to be 'codicon codicon-lightbulb aoi-icon' // Object.is equality
Expected: "codicon codicon-lightbulb aoi-icon"
Received: "codicon codicon-info aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:471:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:34:20
   Duration  2.92s (transform 454ms, setup 0ms, collect 561ms, tests 1.30s, environment 713ms, prepare 94ms)
```

### RUN-8301 — MUT-023 restored
- Время: 2026-11-24T13:34:23.546Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8301.log` (sha256 3cecb62793714b24)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1326ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:24
   Duration  2.90s (transform 449ms, setup 0ms, collect 503ms, tests 1.33s, environment 717ms, prepare 134ms)
```

### MUT-023 — итог: StepInspector.tsx: неверный значок вкладки thoughts в INSPECTOR_TAB_ICONS
- HEAD: `cee6959`
- blob: `9bd53a1fe8b32444634881fd957213744bdf2d82`
- Файл: `src/components/inspector/StepInspector.tsx` (sha256: 7852b40d1e987f3d0b4e7f3b9efea0f5fdd6dfbf1e2d3dbc29efa99342ff75a8 · sha256 до/после: 7852b40d1e98 / 7852b40d1e98)
- Мутация: `  thoughts: 'lightbulb',` → `  thoughts: 'info',`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8299 (exit 0) · mutant RUN-8300 (exit 1) · restored RUN-8301 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-024 — StepInspector.tsx: значок вкладки инспектора после текста (начат)
### RUN-8302 — MUT-024 baseline
- Время: 2026-11-24T13:34:27.609Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8302.log` (sha256 4c4a7b96f9420c3b)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1277ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  328ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:28
   Duration  2.88s (transform 455ms, setup 0ms, collect 530ms, tests 1.28s, environment 763ms, prepare 91ms)
```

### RUN-8303 — MUT-024 mutant
- Время: 2026-11-24T13:34:31.578Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8303.log` (sha256 e97fd978cd844343)

```text
   × 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 32ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 65ms
AssertionError: вкладка инспектора Обзор: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Аудит 7363ff4a [icon #12]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:471:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования
AssertionError: Аудит 7363ff4a [icon #12]: первый дочерний узел родителя: expected Text{ …(1) } to be <span …(2)></span> // Object.is equality
- Expected
+ Received
- <span
-   aria-hidden="true"
-   class="codicon codicon-info aoi-icon"
- />
+ Обзор
 ❯ assertAllDocumentIconsValid src/App.icons84.test.tsx:103:73
    101|     const parent = icon.parentElement;
    102|     expect(parent, `${tag}: должен быть родитель`).not.toBeNull();
    103|     expect(parent!.firstChild, `${tag}: первый дочерний узел родителя`…
       |                                                                         ^
    104|     expect(
    105|       parent!.querySelectorAll('.aoi-icon'),
 ❯ src/App.icons84.test.tsx:510:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:34:32
   Duration  2.95s (transform 472ms, setup 0ms, collect 550ms, tests 1.34s, environment 720ms, prepare 97ms)
```

### RUN-8304 — MUT-024 restored
- Время: 2026-11-24T13:34:35.546Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8304.log` (sha256 f19f239f6a4809e0)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1256ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:36
   Duration  2.81s (transform 436ms, setup 0ms, collect 504ms, tests 1.26s, environment 765ms, prepare 84ms)
```

### MUT-024 — итог: StepInspector.tsx: значок вкладки инспектора после текста
- HEAD: `cee6959`
- blob: `9bd53a1fe8b32444634881fd957213744bdf2d82`
- Файл: `src/components/inspector/StepInspector.tsx` (sha256: 7852b40d1e987f3d0b4e7f3b9efea0f5fdd6dfbf1e2d3dbc29efa99342ff75a8 · sha256 до/после: 7852b40d1e98 / 7852b40d1e98)
- Мутация: `<Icon name={INSPECTOR_TAB_ICONS[t.id]} />
              {t.label}` → `{t.label}
              <Icon name={INSPECTOR_TAB_ICONS[t.id]} />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8302 (exit 0) · mutant RUN-8303 (exit 1) · restored RUN-8304 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-025 — StepRow.tsx: неизвестный тип → output (начат)
### RUN-8305 — MUT-025 baseline
- Время: 2026-11-24T13:34:39.510Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8305.log` (sha256 26f48ce9c7e15a97)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1321ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:40
   Duration  2.90s (transform 447ms, setup 0ms, collect 521ms, tests 1.32s, environment 737ms, prepare 93ms)
```

### RUN-8306 — MUT-025 mutant
- Время: 2026-11-24T13:34:43.461Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8306.log` (sha256 b485f188a77b37ef)

```text
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question 9ms
AssertionError: expected 'output' to be 'question' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2 0ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 296ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 26ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 58ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 61ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 36ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 62ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 89ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question
AssertionError: expected 'output' to be 'question' // Object.is equality
Expected: "question"
Received: "output"
 ❯ src/App.icons84.test.tsx:216:42
    214|     expect(stepTypeIcon('ToolResult')).toBe('output');
    215|     expect(stepTypeIcon('IncomingMessage')).toBe('mail');
    216|     expect(stepTypeIcon({ Unknown: 9 })).toBe('question');
       |                                          ^
    217|   });
    218| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:34:44
   Duration  3.09s (transform 468ms, setup 0ms, collect 535ms, tests 1.46s, environment 744ms, prepare 85ms)
```

### RUN-8307 — MUT-025 restored
- Время: 2026-11-24T13:34:47.561Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8307.log` (sha256 11c9e5c65f9fedc4)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1320ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:48
   Duration  2.88s (transform 432ms, setup 0ms, collect 499ms, tests 1.32s, environment 766ms, prepare 91ms)
```

### MUT-025 — итог: StepRow.tsx: неизвестный тип → output
- HEAD: `cee6959`
- blob: `22a24ce0e364275592e0023e323d2bdbd4998ec3`
- Файл: `src/components/stream/StepRow.tsx` (sha256: 29238fc753554de5d6c9cff3b8a41e1c5badc510fb78d328c779216899706b95 · sha256 до/после: 29238fc75355 / 29238fc75355)
- Мутация: `  return 'question';` → `  return 'output';`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8305 (exit 0) · mutant RUN-8306 (exit 1) · restored RUN-8307 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-026 — StepRow.tsx: у отменённого значок error (начат)
### RUN-8308 — MUT-026 baseline
- Время: 2026-11-24T13:34:51.603Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8308.log` (sha256 c627748eb6394afb)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1363ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  314ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:34:52
   Duration  2.89s (transform 445ms, setup 0ms, collect 495ms, tests 1.36s, environment 714ms, prepare 91ms)
```

### RUN-8309 — MUT-026 mutant
- Время: 2026-11-24T13:34:55.548Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8309.log` (sha256 701c6eea65adcc82)

```text
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 117ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2 3ms
     → StepRow.tsx должен экспортировать PROBLEM_ICONS: expected { error: 'error', cancelled: 'error' } to deeply equal { error: 'error', …(1) }
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 51 .step-row__problem: точный class значка: expected 'codicon codicon-error aoi-icon' to be 'codicon codicon-circle-slash aoi-icon' // Object.is equality
AssertionError: StepRow.tsx должен экспортировать PROBLEM_ICONS: expected { error: 'error', cancelled: 'error' } to deeply equal { error: 'error', …(1) }
    222|       error: 'error',
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:181:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2
AssertionError: StepRow.tsx должен экспортировать PROBLEM_ICONS: expected { error: 'error', cancelled: 'error' } to deeply equal { error: 'error', …(1) }
- Expected
+ Received
  {
-   "cancelled": "circle-slash",
+   "cancelled": "error",
    "error": "error",
  }
 ❯ src/App.icons84.test.tsx:221:77
    219|   it('PROBLEM_ICONS и INSPECTOR_TAB_ICONS точно соответствуют п.2.2', …
    220|     const problemIcons = (StepRowMod as Record<string, unknown>).PROBL…
    221|     expect(problemIcons, 'StepRow.tsx должен экспортировать PROBLEM_IC…
       |                                                                             ^
    222|       error: 'error',
    223|       cancelled: 'circle-slash',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:34:56
   Duration  2.76s (transform 444ms, setup 0ms, collect 530ms, tests 1.15s, environment 755ms, prepare 97ms)
```

### RUN-8310 — MUT-026 restored
- Время: 2026-11-24T13:34:59.279Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8310.log` (sha256 59a1df945497dce8)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1295ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:00
   Duration  2.91s (transform 447ms, setup 0ms, collect 546ms, tests 1.30s, environment 741ms, prepare 98ms)
```

### MUT-026 — итог: StepRow.tsx: у отменённого значок error
- HEAD: `cee6959`
- blob: `22a24ce0e364275592e0023e323d2bdbd4998ec3`
- Файл: `src/components/stream/StepRow.tsx` (sha256: 29238fc753554de5d6c9cff3b8a41e1c5badc510fb78d328c779216899706b95 · sha256 до/после: 29238fc75355 / 29238fc75355)
- Мутация: `  cancelled: 'circle-slash',` → `  cancelled: 'error',`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8308 (exit 0) · mutant RUN-8309 (exit 1) · restored RUN-8310 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-027 — StepRow.tsx: ModelTurn возвращает account вместо sparkle (начат)
### RUN-8311 — MUT-027 baseline
- Время: 2026-11-24T13:35:03.342Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8311.log` (sha256 3d237ea9750f48c8)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1276ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  315ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:04
   Duration  2.86s (transform 432ms, setup 0ms, collect 488ms, tests 1.28s, environment 724ms, prepare 126ms)
```

### RUN-8312 — MUT-027 mutant
- Время: 2026-11-24T13:35:07.237Z · длительность 3.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8312.log` (sha256 3beba4a766b4ff43)

```text
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 30ms
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question 1ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 1 .step-row__type: точный class значка: expected 'codicon codicon-account aoi-icon' to be 'codicon codicon-sparkle aoi-icon' // Object.is equality
AssertionError: expected 'account' to be 'sparkle' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:167:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > stepTypeIcon: UserPrompt, ModelTurn, ToolResult, IncomingMessage и { Unknown: 9 } → question
AssertionError: expected 'account' to be 'sparkle' // Object.is equality
Expected: "sparkle"
Received: "account"
 ❯ src/App.icons84.test.tsx:213:39
    211| 
    212|     expect(stepTypeIcon('UserPrompt')).toBe('account');
    213|     expect(stepTypeIcon('ModelTurn')).toBe('sparkle');
       |                                       ^
    214|     expect(stepTypeIcon('ToolResult')).toBe('output');
    215|     expect(stepTypeIcon('IncomingMessage')).toBe('mail');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:35:08
   Duration  2.66s (transform 443ms, setup 0ms, collect 523ms, tests 1.06s, environment 753ms, prepare 103ms)
```

### RUN-8313 — MUT-027 restored
- Время: 2026-11-24T13:35:10.950Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8313.log` (sha256 323520450ac67604)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1400ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  380ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:11
   Duration  2.97s (transform 443ms, setup 0ms, collect 516ms, tests 1.40s, environment 700ms, prepare 110ms)
```

### MUT-027 — итог: StepRow.tsx: ModelTurn возвращает account вместо sparkle
- HEAD: `cee6959`
- blob: `22a24ce0e364275592e0023e323d2bdbd4998ec3`
- Файл: `src/components/stream/StepRow.tsx` (sha256: 29238fc753554de5d6c9cff3b8a41e1c5badc510fb78d328c779216899706b95 · sha256 до/после: 29238fc75355 / 29238fc75355)
- Мутация: `  if (t === 'ModelTurn') return 'sparkle';` → `  if (t === 'ModelTurn') return 'account';`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8311 (exit 0) · mutant RUN-8312 (exit 1) · restored RUN-8313 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-028 — StepRow.tsx: нет значка у пометки проблемы (начат)
### RUN-8314 — MUT-028 baseline
- Время: 2026-11-24T13:35:15.113Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8314.log` (sha256 7996f76ac13ad91e)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1328ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  324ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:15
   Duration  2.90s (transform 441ms, setup 0ms, collect 511ms, tests 1.33s, environment 754ms, prepare 84ms)
```

### RUN-8315 — MUT-028 mutant
- Время: 2026-11-24T13:35:19.025Z · длительность 3.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8315.log` (sha256 7337ce9c0b1cb3e5)

```text
   × 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки 71ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 23 .step-row__problem: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 63ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 60ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 38ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 75ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 88ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 шаг 23 .step-row__problem: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:181:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:35:19
   Duration  2.67s (transform 438ms, setup 0ms, collect 518ms, tests 1.07s, environment 747ms, prepare 90ms)
```

### RUN-8316 — MUT-028 restored
- Время: 2026-11-24T13:35:22.713Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8316.log` (sha256 702ec09194677672)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1348ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:23
   Duration  2.87s (transform 450ms, setup 0ms, collect 485ms, tests 1.35s, environment 720ms, prepare 76ms)
```

### MUT-028 — итог: StepRow.tsx: нет значка у пометки проблемы
- HEAD: `cee6959`
- blob: `22a24ce0e364275592e0023e323d2bdbd4998ec3`
- Файл: `src/components/stream/StepRow.tsx` (sha256: 29238fc753554de5d6c9cff3b8a41e1c5badc510fb78d328c779216899706b95 · sha256 до/после: 29238fc75355 / 29238fc75355)
- Мутация: `<Icon name={PROBLEM_ICONS[problem.kind]} />
          {problem.text}` → `{problem.text}`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8314 (exit 0) · mutant RUN-8315 (exit 1) · restored RUN-8316 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-029 — AuditPanel.tsx: у clean значок warning (начат)
### RUN-8317 — MUT-029 baseline
- Время: 2026-11-24T13:35:26.772Z · длительность 2.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.verdict84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8317.log` (sha256 b17bd6e3a7c9d576)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.verdict84.test.tsx (3 tests) 304ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  14:35:27
   Duration  1.89s (transform 237ms, setup 0ms, collect 493ms, tests 304ms, environment 771ms, prepare 88ms)
```

### RUN-8318 — MUT-029 mutant
- Время: 2026-11-24T13:35:29.685Z · длительность 2.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.verdict84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8318.log` (sha256 1c203e6e740aa0e7)

```text
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла 157ms
AssertionError: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
> node scripts/require_evidence.mjs && vitest --run src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ src/App.verdict84.test.tsx (3 tests | 1 failed) 270ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла 157ms
     → expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="warnings" → значок warning, текст «Вердикт: Предупреждения» и ровно 2 дочерних узла 61ms
   ✓ 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="violations" → значок error, текст «Вердикт: Нарушения» и ровно 2 дочерних узла 51ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.verdict84.test.tsx > 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла
AssertionError: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
Expected: "codicon codicon-pass aoi-icon"
Received: "codicon codicon-warning aoi-icon"
 ❯ expectElementIcon src/App.verdict84.test.tsx:50:38
     48|   const span = first as HTMLElement;
     49|   expect(span.tagName).toBe('SPAN');
     50|   expect(span.getAttribute('class')).toBe(`codicon codicon-${expectedN…
       |                                      ^
     51|   expect(span.getAttribute('aria-hidden')).toBe('true');
     52|   expect(span.attributes).toHaveLength(2);
 ❯ src/App.verdict84.test.tsx:105:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  14:35:30
   Duration  1.80s (transform 247ms, setup 0ms, collect 458ms, tests 270ms, environment 739ms, prepare 103ms)
```

### RUN-8319 — MUT-029 restored
- Время: 2026-11-24T13:35:32.447Z · длительность 2.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.verdict84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8319.log` (sha256 93cc5f0bd8514dad)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.verdict84.test.tsx (3 tests) 394ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  14:35:33
   Duration  1.90s (transform 241ms, setup 0ms, collect 454ms, tests 394ms, environment 737ms, prepare 96ms)
```

### MUT-029 — итог: AuditPanel.tsx: у clean значок warning
- HEAD: `cee6959`
- blob: `a312ec65ada6852932edd62a21e9b8f328fcd2f5`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 1be35ceb001a6d6ee282dd17069a59af7ccce4bc5ba0d8c897da8e794e2f1222 · sha256 до/после: 1be35ceb001a / 1be35ceb001a)
- Мутация: `  clean: 'pass',` → `  clean: 'warning',`
- Команда: `npm test -- --run src/App.verdict84.test.tsx`
- Прогоны: baseline RUN-8317 (exit 0) · mutant RUN-8318 (exit 1) · restored RUN-8319 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-030 — AuditPanel.tsx: нет значка у вердикта (начат)
### RUN-8320 — MUT-030 baseline
- Время: 2026-11-24T13:35:35.510Z · длительность 4.0s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx src/App.verdict84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8320.log` (sha256 c04b6083569fc20d)

```text
 Test Files  2 passed (2)
      Tests  15 passed (15)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.verdict84.test.tsx (3 tests) 368ms
 ✓ src/App.icons84.test.tsx (12 tests) 1372ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  357ms
 Test Files  2 passed (2)
      Tests  15 passed (15)
   Start at  14:35:36
   Duration  3.04s (transform 520ms, setup 0ms, collect 1.04s, tests 1.74s, environment 1.56s, prepare 205ms)
```

### RUN-8321 — MUT-030 mutant
- Время: 2026-11-24T13:35:39.566Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx src/App.verdict84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8321.log` (sha256 8f347934dc3c48cd)

```text
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="clean" → значок pass, текст «Вердикт: Чисто» и ровно 2 дочерних узла 186ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="warnings" → значок warning, текст «Вердикт: Предупреждения» и ровно 2 дочерних узла 45ms
   × 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="violations" → значок error, текст «Вердикт: Нарушения» и ровно 2 дочерних узла 44ms
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 160ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 53ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: Аудит 7363ff4a verdict: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
AssertionError: verdict=clean: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=warnings: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
AssertionError: verdict=violations: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
 Test Files  2 failed (2)
      Tests  5 failed | 10 passed (15)
--- tail ---
     44|   expect(first!.nodeType, `${prefix}первый дочерний узел должен быть э…
       |                                                                                         ^
     45|     Node.ELEMENT_NODE,
     46|   );
 ❯ src/App.verdict84.test.tsx:105:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/App.verdict84.test.tsx > 5.6б: значок вердикта AuditPanel на синтетическом пакете (7363ff4a с подменённым verdict) > verdict="violations" → значок error, текст «Вердикт: Нарушения» и ровно 2 дочерних узла
AssertionError: verdict=violations: первый дочерний узел должен быть элементом <span>: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.verdict84.test.tsx:44:89
     42|   const first = el.firstChild;
     43|   expect(first, `${prefix}первый дочерний узел отсутствует`).not.toBeN…
     44|   expect(first!.nodeType, `${prefix}первый дочерний узел должен быть э…
       |                                                                                         ^
     45|     Node.ELEMENT_NODE,
     46|   );
 ❯ src/App.verdict84.test.tsx:105:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  2 failed (2)
      Tests  5 failed | 10 passed (15)
   Start at  14:35:40
   Duration  2.85s (transform 527ms, setup 0ms, collect 949ms, tests 1.49s, environment 1.54s, prepare 196ms)
```

### RUN-8322 — MUT-030 restored
- Время: 2026-11-24T13:35:43.416Z · длительность 4.1s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx src/App.verdict84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8322.log` (sha256 b62677deff92f5ba)

```text
 Test Files  2 passed (2)
      Tests  15 passed (15)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx src/App.verdict84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.verdict84.test.tsx (3 tests) 371ms
 ✓ src/App.icons84.test.tsx (12 tests) 1388ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  387ms
 Test Files  2 passed (2)
      Tests  15 passed (15)
   Start at  14:35:44
   Duration  3.07s (transform 505ms, setup 0ms, collect 980ms, tests 1.76s, environment 1.61s, prepare 201ms)
```

### MUT-030 — итог: AuditPanel.tsx: нет значка у вердикта
- HEAD: `cee6959`
- blob: `a312ec65ada6852932edd62a21e9b8f328fcd2f5`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 1be35ceb001a6d6ee282dd17069a59af7ccce4bc5ba0d8c897da8e794e2f1222 · sha256 до/после: 1be35ceb001a / 1be35ceb001a)
- Мутация: `<p role="status" data-verdict={packet.verdict} className="audit-verdict">
          <Icon name={VERDICT_ICONS[packet.verdict]} />
` → `<p role="status" data-verdict={packet.verdict} className="audit-verdict">
`
- Команда: `npm test -- --run src/App.icons84.test.tsx src/App.verdict84.test.tsx`
- Прогоны: baseline RUN-8320 (exit 0) · mutant RUN-8321 (exit 1) · restored RUN-8322 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 15 failed)**

### MUT-031 — AuditPanel.tsx: неверный значок у «Скопировать отчёт» (начат)
### RUN-8323 — MUT-031 baseline
- Время: 2026-11-24T13:35:47.774Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8323.log` (sha256 20fa3c4c9b569998)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1304ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  323ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:48
   Duration  2.84s (transform 454ms, setup 0ms, collect 526ms, tests 1.30s, environment 720ms, prepare 87ms)
```

### RUN-8324 — MUT-031 mutant
- Время: 2026-11-24T13:35:51.670Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8324.log` (sha256 7880c4dda35d6d22)

```text
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 164ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 66ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 Скопировать отчёт: точный class значка: expected 'codicon codicon-json aoi-icon' to be 'codicon codicon-copy aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a Скопировать отчёт: точный class значка: expected 'codicon codicon-json aoi-icon' to be 'codicon codicon-copy aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:270:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования
AssertionError: Аудит 7363ff4a Скопировать отчёт: точный class значка: expected 'codicon codicon-json aoi-icon' to be 'codicon codicon-copy aoi-icon' // Object.is equality
Expected: "codicon codicon-copy aoi-icon"
Received: "codicon codicon-json aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:502:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:35:52
   Duration  2.76s (transform 437ms, setup 0ms, collect 510ms, tests 1.16s, environment 772ms, prepare 94ms)
```

### RUN-8325 — MUT-031 restored
- Время: 2026-11-24T13:35:55.410Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8325.log` (sha256 e370358526f9e514)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1267ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:35:56
   Duration  2.88s (transform 442ms, setup 0ms, collect 511ms, tests 1.27s, environment 760ms, prepare 118ms)
```

### MUT-031 — итог: AuditPanel.tsx: неверный значок у «Скопировать отчёт»
- HEAD: `cee6959`
- blob: `a312ec65ada6852932edd62a21e9b8f328fcd2f5`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 1be35ceb001a6d6ee282dd17069a59af7ccce4bc5ba0d8c897da8e794e2f1222 · sha256 до/после: 1be35ceb001a / 1be35ceb001a)
- Мутация: `<Icon name="copy" />` → `<Icon name="json" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8323 (exit 0) · mutant RUN-8324 (exit 1) · restored RUN-8325 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-032 — AuditPanel.tsx: неверный значок у «Скопировать JSON» (начат)
### RUN-8326 — MUT-032 baseline
- Время: 2026-11-24T13:35:59.500Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8326.log` (sha256 be9885b3ff63ed6a)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1294ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  300ms
   ✓ 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня  301ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:00
   Duration  2.86s (transform 447ms, setup 0ms, collect 524ms, tests 1.29s, environment 714ms, prepare 93ms)
```

### RUN-8327 — MUT-032 mutant
- Время: 2026-11-24T13:36:03.376Z · длительность 3.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8327.log` (sha256 e311e0864cd9c712)

```text
   × 5.6: AuditPanel на настоящих данных всех 12 демо-сессий > все 12 демо-сессий: при вердикте значок по data-verdict, «Вердикт: …», значки копирования и ровно 3 значка; без корня — 0 значков; в демо только violations и без корня 186ms
   × 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 75ms
AssertionError: 7363ff4a-5f34-40b5-85c8-0b899c254816 Скопировать JSON: точный class значка: expected 'codicon codicon-copy aoi-icon' to be 'codicon codicon-json aoi-icon' // Object.is equality
AssertionError: Аудит 7363ff4a Скопировать JSON: точный class значка: expected 'codicon codicon-copy aoi-icon' to be 'codicon codicon-json aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
--- tail ---
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:274:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования
AssertionError: Аудит 7363ff4a Скопировать JSON: точный class значка: expected 'codicon codicon-copy aoi-icon' to be 'codicon codicon-json aoi-icon' // Object.is equality
Expected: "codicon codicon-json aoi-icon"
Received: "codicon codicon-copy aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:506:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 10 passed (12)
   Start at  14:36:04
   Duration  2.73s (transform 453ms, setup 0ms, collect 510ms, tests 1.20s, environment 717ms, prepare 99ms)
```

### RUN-8328 — MUT-032 restored
- Время: 2026-11-24T13:36:07.070Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8328.log` (sha256 fbcb8ed3df987fe0)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1264ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:07
   Duration  2.84s (transform 436ms, setup 0ms, collect 506ms, tests 1.26s, environment 740ms, prepare 95ms)
```

### MUT-032 — итог: AuditPanel.tsx: неверный значок у «Скопировать JSON»
- HEAD: `cee6959`
- blob: `a312ec65ada6852932edd62a21e9b8f328fcd2f5`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 1be35ceb001a6d6ee282dd17069a59af7ccce4bc5ba0d8c897da8e794e2f1222 · sha256 до/после: 1be35ceb001a / 1be35ceb001a)
- Мутация: `<Icon name="json" />` → `<Icon name="copy" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8326 (exit 0) · mutant RUN-8327 (exit 1) · restored RUN-8328 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 12 failed)**

### MUT-033 — SubagentsPanel.tsx: значки attention перепутаны (начат)
### RUN-8329 — MUT-033 baseline
- Время: 2026-11-24T13:36:11.076Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8329.log` (sha256 8cd2498124c917dc)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1327ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  319ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:11
   Duration  2.84s (transform 434ms, setup 0ms, collect 488ms, tests 1.33s, environment 718ms, prepare 96ms)
```

### RUN-8330 — MUT-033 mutant
- Время: 2026-11-24T13:36:14.936Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8330.log` (sha256 e981bb449c26d391)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 115ms
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 22ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 60ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 67ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 35ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 70ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 115ms
     → карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
Expected: "codicon codicon-pass aoi-icon"
Received: "codicon codicon-warning aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:36:15
   Duration  2.85s (transform 432ms, setup 0ms, collect 494ms, tests 1.30s, environment 737ms, prepare 92ms)
```

### RUN-8331 — MUT-033 restored
- Время: 2026-11-24T13:36:18.746Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8331.log` (sha256 cdf4b9a754770762)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1323ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  330ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:19
   Duration  2.94s (transform 460ms, setup 0ms, collect 546ms, tests 1.32s, environment 739ms, prepare 101ms)
```

### MUT-033 — итог: SubagentsPanel.tsx: значки attention перепутаны
- HEAD: `cee6959`
- blob: `582aaad2f0670b99c47d150b3f2378ebb308c147`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 61b9721b38b5d2a9e598acded1aa8704c3bbd6fba3d4febdeb5a2de725fc9050 · sha256 до/после: 61b9721b38b5 / 61b9721b38b5)
- Мутация: `<Icon name={card.attention ? 'warning' : 'pass'} />` → `<Icon name={card.attention ? 'pass' : 'warning'} />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8329 (exit 0) · mutant RUN-8330 (exit 1) · restored RUN-8331 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-034 — SubagentsPanel.tsx: значок после заголовка (начат)
### RUN-8332 — MUT-034 baseline
- Время: 2026-11-24T13:36:22.831Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8332.log` (sha256 e9372e1d55514656)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1328ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  310ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:23
   Duration  2.87s (transform 426ms, setup 0ms, collect 480ms, tests 1.33s, environment 713ms, prepare 91ms)
```

### RUN-8333 — MUT-034 mutant
- Время: 2026-11-24T13:36:26.745Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8333.log` (sha256 80725482df331ebe)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 123ms
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 62ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 28ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 62ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 123ms
     → карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:36:27
   Duration  2.83s (transform 453ms, setup 0ms, collect 498ms, tests 1.32s, environment 698ms, prepare 97ms)
```

### RUN-8334 — MUT-034 restored
- Время: 2026-11-24T13:36:30.602Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8334.log` (sha256 cbdedc9bac12fb47)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1317ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  326ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:31
   Duration  2.93s (transform 452ms, setup 0ms, collect 527ms, tests 1.32s, environment 764ms, prepare 101ms)
```

### MUT-034 — итог: SubagentsPanel.tsx: значок после заголовка
- HEAD: `cee6959`
- blob: `582aaad2f0670b99c47d150b3f2378ebb308c147`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 61b9721b38b5d2a9e598acded1aa8704c3bbd6fba3d4febdeb5a2de725fc9050 · sha256 до/после: 61b9721b38b5 / 61b9721b38b5)
- Мутация: `<Icon name={card.attention ? 'warning' : 'pass'} />
        {card.title}` → `{card.title}
        <Icon name={card.attention ? 'warning' : 'pass'} />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8332 (exit 0) · mutant RUN-8333 (exit 1) · restored RUN-8334 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-035 — SubagentsPanel.tsx: всегда warning вместо pass при !attention (начат)
### RUN-8335 — MUT-035 baseline
- Время: 2026-11-24T13:36:34.660Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8335.log` (sha256 019432751ad4885c)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1329ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  320ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:35
   Duration  2.90s (transform 453ms, setup 0ms, collect 512ms, tests 1.33s, environment 755ms, prepare 103ms)
```

### RUN-8336 — MUT-035 mutant
- Время: 2026-11-24T13:36:38.573Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8336.log` (sha256 c15f310b0eb455b6)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 108ms
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > пустой экран: ровно 6 значков в порядке документа и прежний текст кнопок и пустых состояний 21ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > кнопки шапки: щелчок «Свернуть…» → «Развернуть…» с тем же значком и текстом; обратно — то же 67ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 60ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 30ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 62ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 108ms
     → карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: точный class значка: expected 'codicon codicon-warning aoi-icon' to be 'codicon codicon-pass aoi-icon' // Object.is equality
Expected: "codicon codicon-pass aoi-icon"
Received: "codicon codicon-warning aoi-icon"
 ❯ expectElementIcon src/App.icons84.test.tsx:73:70
     71|   const span = first as HTMLElement;
     72|   expect(span.tagName, `${prefix}значок должен быть <span>`).toBe('SPA…
     73|   expect(span.getAttribute('class'), `${prefix}точный class значка`).t…
       |                                                                      ^
     74|     `codicon codicon-${expectedName} aoi-icon`,
     75|   );
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:36:39
   Duration  2.82s (transform 427ms, setup 0ms, collect 490ms, tests 1.31s, environment 701ms, prepare 89ms)
```

### RUN-8337 — MUT-035 restored
- Время: 2026-11-24T13:36:42.434Z · длительность 3.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8337.log` (sha256 046d37d57b565f89)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1374ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  372ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:43
   Duration  2.95s (transform 445ms, setup 0ms, collect 516ms, tests 1.37s, environment 730ms, prepare 95ms)
```

### MUT-035 — итог: SubagentsPanel.tsx: всегда warning вместо pass при !attention
- HEAD: `cee6959`
- blob: `582aaad2f0670b99c47d150b3f2378ebb308c147`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 61b9721b38b5d2a9e598acded1aa8704c3bbd6fba3d4febdeb5a2de725fc9050 · sha256 до/после: 61b9721b38b5 / 61b9721b38b5)
- Мутация: `<Icon name={card.attention ? 'warning' : 'pass'} />` → `<Icon name="warning" />`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8335 (exit 0) · mutant RUN-8336 (exit 1) · restored RUN-8337 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### MUT-036 — SubagentsPanel.tsx: нет значка в заголовке карточки саба (начат)
### RUN-8338 — MUT-036 baseline
- Время: 2026-11-24T13:36:46.551Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8338.log` (sha256 bd7ccfb22e0e660a)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1295ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:47
   Duration  2.82s (transform 431ms, setup 0ms, collect 501ms, tests 1.30s, environment 728ms, prepare 83ms)
```

### RUN-8339 — MUT-036 mutant
- Время: 2026-11-24T13:36:50.369Z · длительность 3.7s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8339.log` (sha256 5a96b4fa8faaeb1a)

```text
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 102ms
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
--- tail ---
   ✓ 5.7: всё окно на демо-данных (demoMain) > 7363ff4a: «Скрыть/Показать сведения» (chevron-up / chevron-down) и вкладки вида (Лента, Аудит, Файлы, Сабы) 64ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > инспектор 7363ff4a: selectStep(53) → вкладки со значками info/lightbulb/tools/output и getByRole("tab", { name: "Результат" }); selectedStepIdx: 99999 → пустое состояние со значком info 21ms
   ✓ 5.7: всё окно на демо-данных (demoMain) > «Аудит» 7363ff4a: значок вердикта по data-verdict и значки кнопок копирования 63ms
   × 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки 102ms
     → карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.icons84.test.tsx > 5.7: всё окно на демо-данных (demoMain) > 99115745 → «Сабы»: 4 карточки, пары data-attention/значок (false/pass, true/warning ×3) и прежние заголовки
AssertionError: карточка 0 значок: первый дочерний узел должен быть элементом <span>, а не текстовым узлом: expected 3 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 3
 ❯ expectElementIcon src/App.icons84.test.tsx:69:5
     67|     first!.nodeType,
     68|     `${prefix}первый дочерний узел должен быть элементом <span>, а не …
     69|   ).toBe(Node.ELEMENT_NODE);
       |     ^
     70| 
     71|   const span = first as HTMLElement;
 ❯ src/App.icons84.test.tsx:545:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  14:36:51
   Duration  2.74s (transform 426ms, setup 0ms, collect 490ms, tests 1.22s, environment 726ms, prepare 102ms)
```

### RUN-8340 — MUT-036 restored
- Время: 2026-11-24T13:36:54.129Z · длительность 3.8s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8340.log` (sha256 6eb205632f0d33be)

```text
 Test Files  1 passed (1)
      Tests  12 passed (12)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/App.icons84.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.icons84.test.tsx (12 tests) 1326ms
   ✓ 5.5: лента StepRow, stepTypeIcon, PROBLEM_ICONS и INSPECTOR_TAB_ICONS > StepRow на каждом шаге 7363ff4a и 75424907: значок типа, значок и текст пометки, ровно 1 или 2 значка, встретились все 4 типа и оба вида пометки  309ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  14:36:54
   Duration  2.86s (transform 457ms, setup 0ms, collect 494ms, tests 1.33s, environment 703ms, prepare 87ms)
```

### MUT-036 — итог: SubagentsPanel.tsx: нет значка в заголовке карточки саба
- HEAD: `cee6959`
- blob: `582aaad2f0670b99c47d150b3f2378ebb308c147`
- Файл: `src/components/subagents/SubagentsPanel.tsx` (sha256: 61b9721b38b5d2a9e598acded1aa8704c3bbd6fba3d4febdeb5a2de725fc9050 · sha256 до/после: 61b9721b38b5 / 61b9721b38b5)
- Мутация: `<Icon name={card.attention ? 'warning' : 'pass'} />
        {card.title}` → `{card.title}`
- Команда: `npm test -- --run src/App.icons84.test.tsx`
- Прогоны: baseline RUN-8338 (exit 0) · mutant RUN-8339 (exit 1) · restored RUN-8340 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 12 failed)**

### RUN-8341 — step 8.4 demo ui measure
- Время: 2026-11-24T13:37:13.136Z · длительность 7.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\d17de9fd-0362-41f8-a71a-e7c089bf33ae\scratch\measure_84.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8341.log` (sha256 bf8e098f74419edd)

```text
          "text": "Сессии",
          "top": 129.78,
          "left": 8,
          "flexBasis": "100%"
        },
        "buttons": [
          {
            "text": "Обновить список",
            "top": 151.72,
            "left": 8,
            "width": 132.53,
            "height": 23.39
          },
          {
            "text": "Открыть .db…",
            "top": 151.72,
            "left": 146.53,
            "width": 112.28,
            "height": 23.39
          }
        ]
      }
    }
  }
}
```

### RUN-8342 — step 8.4 demo ui measure (with response urls)
- Время: 2026-11-24T13:37:53.686Z · длительность 7.3s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\d17de9fd-0362-41f8-a71a-e7c089bf33ae\scratch\measure_84.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8342.log` (sha256 997f05a4fd3da714)

```text
          "text": "Сессии",
          "top": 129.78,
          "left": 8,
          "flexBasis": "100%"
        },
        "buttons": [
          {
            "text": "Обновить список",
            "top": 151.72,
            "left": 8,
            "width": 132.53,
            "height": 23.39
          },
          {
            "text": "Открыть .db…",
            "top": 151.72,
            "left": 146.53,
            "width": 112.28,
            "height": 23.39
          }
        ]
      }
    }
  }
}
```

### RUN-8343 — capture UNIT_RESULTS.md
- Время: 2026-11-24T13:38:23.864Z · длительность 108.6s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8343.log` (sha256 35339896d5c84c2b)

```text
 Test Files  255 passed (255)
      Tests  4325 passed (4325)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8338ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1301ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9236ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5184ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5902ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3310ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3264ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1133ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  928ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3553ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3595ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3689ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  618ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  699ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  692ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  669ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  710ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  660ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  535ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  598ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  313ms
 Test Files  255 passed (255)
      Tests  4325 passed (4325)
   Start at  14:38:24
   Duration  107.62s (transform 8.52s, setup 0ms, collect 37.66s, tests 348.12s, environment 73.61s, prepare 33.75s)
```

### RUN-8344 — capture RUST_RESULTS.md
- Время: 2026-11-24T13:40:12.489Z · длительность 4.9s
- HEAD: `cee6959` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8344.log` (sha256 1ef56305343da572)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.78s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8345 — step 8.4 verify_task
- Время: 2026-11-24T13:41:29.738Z · длительность 0.8s
- HEAD: `bd7e396` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base a35afcb`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8345.log` (sha256 ce7b9c1ac80f2c26)

```text
Задача a35afcb..bd7e396 · последний коммит с кодом cee6959
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8221 на 33c4b32: exit 1, 4297 passed, 28 failed
✔ Зелёный гейт [UNIT]: RUN-8232 на cee6959: 4325 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8227 на cee6959: exit 0
✔ Обязательная команда «npm run build»: RUN-8228 на cee6959: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-8343 на cee6959: 4325 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на cee6959: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/App.tsx]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на cee6959: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-029, MUT-030, MUT-031, MUT-032 (4/4 разных KILLED на текущей версии, на cee6959: MUT-029, MUT-030, MUT-031, MUT-032)
✔ Мутации [src/components/inspector/StepInspector.tsx]: MUT-021, MUT-022, MUT-023, MUT-024 (4/4 разных KILLED на текущей версии, на cee6959: MUT-021, MUT-022, MUT-023, MUT-024)
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-017, MUT-018, MUT-019, MUT-020 (4/4 разных KILLED на текущей версии, на cee6959: MUT-017, MUT-018, MUT-019, MUT-020)
✔ Мутации [src/components/shell/Icon.tsx]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на cee6959: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/components/sidebar/SessionSidebar.tsx]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на cee6959: MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/components/stream/StepRow.tsx]: MUT-025, MUT-026, MUT-027, MUT-028 (4/4 разных KILLED на текущей версии, на cee6959: MUT-025, MUT-026, MUT-027, MUT-028)
✔ Мутации [src/components/subagents/SubagentsPanel.tsx]: MUT-033, MUT-034, MUT-035, MUT-036 (4/4 разных KILLED на текущей версии, на cee6959: MUT-033, MUT-034, MUT-035, MUT-036)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 127
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

