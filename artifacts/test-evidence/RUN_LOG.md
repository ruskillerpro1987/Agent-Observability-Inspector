# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-21T23:28:34.399Z, HEAD `dbffca1`

### RUN-7307 — step 9.48 baseline typecheck
- Время: 2026-11-21T23:29:01.015Z · длительность 5.7s
- HEAD: `d585027` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7307.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7308 — step 9.48 baseline TS
- Время: 2026-11-21T23:29:12.143Z · длительность 129.6s
- HEAD: `d585027` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7308.log` (sha256 ecd97a01cc457839)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  317ms
 Test Files  229 passed (229)
      Tests  3593 passed (3593)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9721ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  714ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4939ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4999ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6820ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3597ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3677ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1252ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1087ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4004ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4026ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4168ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  679ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  765ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  784ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  747ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  792ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  758ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  608ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  656ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  358ms
 Test Files  229 passed (229)
      Tests  3593 passed (3593)
   Start at  00:29:13
   Duration  128.51s (transform 10.28s, setup 0ms, collect 37.63s, tests 402.90s, environment 77.48s, prepare 38.97s)
```

### RUN-7309 — step 9.48 baseline Rust
- Время: 2026-11-21T23:31:28.799Z · длительность 5.1s
- HEAD: `d585027` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7309.log` (sha256 3e4b1eca7d4073e3)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t5_model_identity_label_all_four_cases ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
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

### RUN-7310 — step 9.48 tester pre-commit typecheck
- Время: 2026-11-21T23:38:40.453Z · длительность 6.4s
- HEAD: `d585027` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7310.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7311 — step 9.48 tester file check
- Время: 2026-11-21T23:38:52.486Z · длительность 3.7s
- HEAD: `d585027` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts src/analysis/sessionRules947.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7311.log` (sha256 e8c3217d609a2689)

```text
   × шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки 24ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (38f605ac): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 89ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (f0026ef5): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 6ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 73ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 7ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional) 1ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 196ms
   × шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 12ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
 Test Files  2 failed (2)
      Tests  12 failed | 34 passed (46)
--- tail ---
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/12]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
Expected: "Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/btwRules948.test.ts:842:25
    840| 
    841|     expect(targetLine).toBeDefined();
    842|     expect(targetLine!).toContain(NEW_GUIDE_FRAGMENT);
       |                         ^
    843|     expect(content).not.toContain(OLD_GUIDE_FRAGMENT);
    844|     expect(targetLine!).toContain(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯
 FAIL  src/analysis/sessionRules947.test.ts > шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
Expected: "по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/sessionRules947.test.ts:975:25
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  2 failed (2)
      Tests  12 failed | 34 passed (46)
   Start at  00:38:53
   Duration  2.57s (transform 286ms, setup 0ms, collect 676ms, tests 3.29s, environment 0ms, prepare 225ms)
```

### RUN-7312 — step 9.48 red typecheck
- Время: 2026-11-21T23:39:27.680Z · длительность 6.6s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7312.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7313 — step 9.48 red TS
- Время: 2026-11-21T23:39:39.952Z · длительность 138.2s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7313.log` (sha256 522d842c4662b2bf)

```text
   × шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки 28ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (38f605ac): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 153ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (f0026ef5): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 11ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 134ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 11ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 3ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional) 1ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 437ms
   × шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 17ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  402ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
 Test Files  2 failed | 228 passed (230)
      Tests  12 failed | 3600 passed (3612)
--- tail ---
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/12]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
Expected: "Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/btwRules948.test.ts:842:25
    840| 
    841|     expect(targetLine).toBeDefined();
    842|     expect(targetLine!).toContain(NEW_GUIDE_FRAGMENT);
       |                         ^
    843|     expect(content).not.toContain(OLD_GUIDE_FRAGMENT);
    844|     expect(targetLine!).toContain(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯
 FAIL  src/analysis/sessionRules947.test.ts > шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
Expected: "по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/sessionRules947.test.ts:975:25
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  2 failed | 228 passed (230)
      Tests  12 failed | 3600 passed (3612)
   Start at  00:39:40
   Duration  137.14s (transform 11.86s, setup 0ms, collect 41.37s, tests 424.95s, environment 81.74s, prepare 40.18s)
```

### RUN-7314 — step 9.48 step 0 red TS
- Время: 2026-11-21T23:46:43.077Z · длительность 129.6s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7314.log` (sha256 c176aa2b26e59433)

```text
   × шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки 25ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (38f605ac): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 156ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (f0026ef5): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 9ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 120ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 8ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 3ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 5ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional) 2ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 361ms
   × шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 16ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  319ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
 Test Files  2 failed | 228 passed (230)
      Tests  12 failed | 3600 passed (3612)
--- tail ---
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/12]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'Если блока в базе нет или сессия — по…'
Expected: "Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/btwRules948.test.ts:842:25
    840| 
    841|     expect(targetLine).toBeDefined();
    842|     expect(targetLine!).toContain(NEW_GUIDE_FRAGMENT);
       |                         ^
    843|     expect(content).not.toContain(OLD_GUIDE_FRAGMENT);
    844|     expect(targetLine!).toContain(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯
 FAIL  src/analysis/sessionRules947.test.ts > шаг 9.47: документация docs/VERIFIER_GUIDE.md (п.3, п.5.11) > T11.1: строка --no-auto-rules содержит текст п.3 дословно и сохраняет остаток строки
AssertionError: expected '- `--no-auto-rules`: не учитывать фай…' to contain 'по умолчанию пункт «Загружено:» с так…'
Expected: "по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше."
Received: "- `--no-auto-rules`: не учитывать файлы правил, которые Antigravity подставляет агенту сам (`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше. Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`."
 ❯ src/analysis/sessionRules947.test.ts:975:25
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  2 failed | 228 passed (230)
      Tests  12 failed | 3600 passed (3612)
   Start at  00:46:44
   Duration  128.48s (transform 10.11s, setup 0ms, collect 38.58s, tests 399.16s, environment 76.13s, prepare 38.26s)
```

### RUN-7315 — step 9.48 step 0 Rust
- Время: 2026-11-21T23:49:00.059Z · длительность 5.0s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7315.log` (sha256 ee13c33935afec60)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7316 — step 9.48 pre-commit typecheck
- Время: 2026-11-21T23:51:48.263Z · длительность 6.1s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7316.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7317 — step 9.48 pre-commit targeted tests
- Время: 2026-11-21T23:51:54.533Z · длительность 3.7s
- HEAD: `0eea6d8` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts src/analysis/sessionRules947.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7317.log` (sha256 5100e6a23f0c47b6)

```text
 Test Files  2 passed (2)
      Tests  46 passed (46)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts src/analysis/sessionRules947.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/sessionRules947.test.ts (27 tests) 1436ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.1: объект { steps, workspace_uri, session_rules } для случаев п.4.1 даёт вердикт и loaded_file из expect  365ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2a: валидный session_rules (пустой и с excluded) в --steps-json используется вместо диска  406ms
   ✓ шаг 9.47: CLI scripts/aoi_audit.mjs --steps-json (п.2.6, п.5.10) > T10.2b: session_rules: 7, отсутствие ключа и массив в --steps-json берут правила с диска  591ms
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1946ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  403ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1236ms
 Test Files  2 passed (2)
      Tests  46 passed (46)
   Start at  00:51:55
   Duration  2.66s (transform 302ms, setup 0ms, collect 685ms, tests 3.38s, environment 0ms, prepare 233ms)
```

### RUN-7318 — step 9.48 gate typecheck
- Время: 2026-11-21T23:52:44.752Z · длительность 6.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7318.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7319 — step 9.48 gate build
- Время: 2026-11-21T23:52:51.204Z · длительность 8.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7319.log` (sha256 9f141989ecc9c5f2)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 88 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-fSyO3CGb.css    6.08 kB │ gzip:   1.59 kB
dist/assets/index-l-eIVQRK.js   440.78 kB │ gzip: 138.35 kB
✓ built in 1.80s
```

### MUT-001 — 9.48 auditCli ignore type 22 (начат)
### RUN-7320 — MUT-001 baseline
- Время: 2026-11-21T23:53:48.141Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7320.log` (sha256 9cf9652f3effd2e6)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1713ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  327ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1120ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:53:49
   Duration  2.45s (transform 256ms, setup 0ms, collect 345ms, tests 1.71s, environment 0ms, prepare 111ms)
```

### RUN-7321 — MUT-001 mutant
- Время: 2026-11-21T23:53:51.694Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7321.log` (sha256 0b1d91545fef8343)

```text
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (38f605ac): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 75ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (f0026ef5): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 5ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 73ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 7ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional) 1ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 171ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: expected 2 to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 9 passed (19)
--- tail ---
    614|       trajectoryType: 22,
    615|     });
    616|     expect(extractAuditSummary(resNullReader).loaded).toEqual(expected…
       |                                                       ^
    617| 
    618|     const resOmittedReader = runAuditCli({
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified
AssertionError: expected 2 to be +0 // Object.is equality
- Expected
+ Received
- 0
+ 2
 ❯ src/analysis/btwRules948.test.ts:762:29
    760|         trajectory: { trajectory_type: 22 },
    761|       });
    762|       expect(outEmpty.code).toBe(0);
       |                             ^
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 9 passed (19)
   Start at  00:53:52
   Duration  2.31s (transform 242ms, setup 0ms, collect 328ms, tests 1.59s, environment 0ms, prepare 105ms)
```

### RUN-7322 — MUT-001 restored
- Время: 2026-11-21T23:53:55.212Z · длительность 3.6s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7322.log` (sha256 d019faafbb7e65a0)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1801ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  320ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1199ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:53:56
   Duration  2.49s (transform 250ms, setup 0ms, collect 339ms, tests 1.80s, environment 0ms, prepare 101ms)
```

### MUT-001 — итог: 9.48 auditCli ignore type 22
- HEAD: `d088985`
- blob: `2c6b26535112b3f8ec02f1daa1043ddc5cab806d`
- Файл: `src/analysis/auditCli.ts` (sha256: f43d22fb422bfc6ab25aa3ce5439d3bb8329859a1347d0d9d8ec3b73667d2a7f · sha256 до/после: f43d22fb422b / f43d22fb422b)
- Мутация: `if (sessionRules !== null && trajectoryType !== BTW_TRAJECTORY_TYPE)` → `if (sessionRules !== null)`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7320 (exit 0) · mutant RUN-7321 (exit 1) · restored RUN-7322 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 19 failed)**

### MUT-002 — 9.48 auditCli any type ignores sessionRules (начат)
### RUN-7323 — MUT-002 baseline
- Время: 2026-11-21T23:53:59.066Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7323.log` (sha256 d0daa24dcefa4e2a)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1718ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  330ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1116ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:53:59
   Duration  2.45s (transform 252ms, setup 0ms, collect 340ms, tests 1.72s, environment 0ms, prepare 117ms)
```

### RUN-7324 — MUT-002 mutant
- Время: 2026-11-21T23:54:02.657Z · длительность 2.6s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7324.log` (sha256 85662ff445c77cad)

```text
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (38f605ac): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 54ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (f0026ef5): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 4ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (bc0d2f32): runAuditCli с trajectoryType: trajectory_type (4) даёт ровно expect 1ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (bc0d2f32): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 0ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 61ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 5ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил 1ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 216ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected +0 to be 2 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: trajectoryType=0: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  12 failed | 7 passed (19)
--- tail ---
    653|         ...(t !== undefined ? { trajectoryType: t } : {}),
    654|       });
    655|       expect(extractAuditSummary(res).loaded, `trajectoryType=${String…
       |                                                                              ^
    656|       expect(listDirCalls(calls), `listDir trajectoryType=${String(t)}…
    657|       expect(ruleReadCalls(calls), `readText trajectoryType=${String(t…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ src/analysis/btwRules948.test.ts:819:35
    817|       for (const tc of cases) {
    818|         const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? …
    819|         expect(out.code, tc.name).toBe(2);
       |                                   ^
    820|         expect(out.verdict, tc.name).toBe('violations');
    821|         expect(out.loaded, tc.name).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  1 failed (1)
      Tests  12 failed | 7 passed (19)
   Start at  00:54:03
   Duration  1.51s (transform 233ms, setup 0ms, collect 323ms, tests 823ms, environment 0ms, prepare 118ms)
```

### RUN-7325 — MUT-002 restored
- Время: 2026-11-21T23:54:05.313Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7325.log` (sha256 8bd87aba0fdabb55)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1664ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  312ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1101ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:54:06
   Duration  2.32s (transform 233ms, setup 0ms, collect 313ms, tests 1.66s, environment 0ms, prepare 95ms)
```

### MUT-002 — итог: 9.48 auditCli any type ignores sessionRules
- HEAD: `d088985`
- blob: `2c6b26535112b3f8ec02f1daa1043ddc5cab806d`
- Файл: `src/analysis/auditCli.ts` (sha256: f43d22fb422bfc6ab25aa3ce5439d3bb8329859a1347d0d9d8ec3b73667d2a7f · sha256 до/после: f43d22fb422b / f43d22fb422b)
- Мутация: `if (sessionRules !== null && trajectoryType !== BTW_TRAJECTORY_TYPE)` → `if (false)`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7323 (exit 0) · mutant RUN-7324 (exit 1) · restored RUN-7325 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 19 failed)**

### MUT-003 — 9.48 auditCli wrong trajectory type constant (начат)
### RUN-7326 — MUT-003 baseline
- Время: 2026-11-21T23:54:08.936Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7326.log` (sha256 afb8ca1655f8c265)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1643ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  344ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1043ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:54:09
   Duration  2.29s (transform 246ms, setup 0ms, collect 328ms, tests 1.64s, environment 0ms, prepare 95ms)
```

### RUN-7327 — MUT-003 mutant
- Время: 2026-11-21T23:54:12.317Z · длительность 2.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7327.log` (sha256 fc45f5f184eacdf4)

```text
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (38f605ac): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 98ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (38f605ac): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 54ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (f0026ef5): runAuditCli с trajectoryType: trajectory_type (22) даёт ровно expect 15ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (f0026ef5): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 18ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.1 (bc0d2f32): runAuditCli с trajectoryType: trajectory_type (4) даёт ровно expect 7ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B1.2 (bc0d2f32): runAuditCli с trajectoryType: 4, null и без ключа даёт ровно expect_type4 0ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.1 (38f605ac): AGENTS.md при 22 — unverified, при 4 — contradicted; разница только в counts.errors на 1 76ms
   × шаг 9.48: реальная фикстура tests/fixtures/rules948_real.json (п.4, п.5.1–5.2) > B2.2 (f0026ef5): invariants.md и coding-style.md при 22 — unverified, при 4 — contradicted (errors -2) 6ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.1: пустой sessionRules — при 22 AGENTS.md unverified и диск для правил читается; при 4 — contradicted и диск для правил не смотрится 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.2: AGENTS.md в excluded — при 22 unverified (не бюджет), при 4 contradicted про бюджет; отсутствует на диске при 22 → обычное отсутствие чтения 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.3: .agents/rules/arch.md в conditional, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — «Условное правило…» 2ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.4: f:/p/x.md в injected, на диске его нет — при 22 contradicted «В сессии нет чтения этого файла», при 4 — unverified 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.5: trajectoryType 22 без ruleReader (null и без ключа) игнорирует sessionRules целиком (injected, excluded, conditional) 1ms
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил 2ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 148ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 151ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected { kind: 'loaded_file', …(3) } to deeply equal { kind: 'loaded_file', …(3) }
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) } ] to deeply equal [ { kind: 'loaded_file', …(3) } ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(1) ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: trajectoryType=4: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: expected 2 to be +0 // Object.is equality
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  16 failed | 3 passed (19)
--- tail ---
    760|         trajectory: { trajectory_type: 22 },
    761|       });
    762|       expect(outEmpty.code).toBe(0);
       |                             ^
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/16]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ src/analysis/btwRules948.test.ts:819:35
    817|       for (const tc of cases) {
    818|         const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? …
    819|         expect(out.code, tc.name).toBe(2);
       |                                   ^
    820|         expect(out.verdict, tc.name).toBe('violations');
    821|         expect(out.loaded, tc.name).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/16]⎯
 Test Files  1 failed (1)
      Tests  16 failed | 3 passed (19)
   Start at  00:54:13
   Duration  1.30s (transform 242ms, setup 0ms, collect 332ms, tests 590ms, environment 0ms, prepare 131ms)
```

### RUN-7328 — MUT-003 restored
- Время: 2026-11-21T23:54:14.698Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7328.log` (sha256 0b59e1f2079fd624)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1657ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  313ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1077ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:54:15
   Duration  2.32s (transform 234ms, setup 0ms, collect 314ms, tests 1.66s, environment 0ms, prepare 93ms)
```

### MUT-003 — итог: 9.48 auditCli wrong trajectory type constant
- HEAD: `d088985`
- blob: `2c6b26535112b3f8ec02f1daa1043ddc5cab806d`
- Файл: `src/analysis/auditCli.ts` (sha256: f43d22fb422bfc6ab25aa3ce5439d3bb8329859a1347d0d9d8ec3b73667d2a7f · sha256 до/после: f43d22fb422b / f43d22fb422b)
- Мутация: `const BTW_TRAJECTORY_TYPE = 22;` → `const BTW_TRAJECTORY_TYPE = 4;`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7326 (exit 0) · mutant RUN-7327 (exit 1) · restored RUN-7328 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 16 из 19 failed)**

### MUT-004 — 9.48 auditCli ignore noAutoRules (начат)
### RUN-7329 — MUT-004 baseline
- Время: 2026-11-21T23:54:18.294Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7329.log` (sha256 31dca9e5e63a0420)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1685ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  308ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1059ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:54:19
   Duration  2.38s (transform 241ms, setup 0ms, collect 325ms, tests 1.69s, environment 0ms, prepare 102ms)
```

### RUN-7330 — MUT-004 mutant
- Время: 2026-11-21T23:54:21.777Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7330.log` (sha256 596cb3e50e494c3b)

```text
   × шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.7: --no-auto-rules при 22 и 4 даёт contradicted и не смотрит диск; sessionRules: null при 22 и 4 берёт правила с диска 10ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 1053ms
AssertionError: --no-auto-rules type=22: expected [ { kind: 'loaded_file', …(3) }, …(2) ] to deeply equal [ { kind: 'loaded_file', …(3) }, …(2) ]
AssertionError: cli_type22_no_auto.json: expected +0 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
--- tail ---
    688|         trajectoryType: t,
    689|       });
    690|       expect(extractAuditSummary(res).loaded, `--no-auto-rules type=${…
       |                                                                            ^
    691|         {
    692|           kind: 'loaded_file',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted
AssertionError: cli_type22_no_auto.json: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ src/analysis/btwRules948.test.ts:819:35
    817|       for (const tc of cases) {
    818|         const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? …
    819|         expect(out.code, tc.name).toBe(2);
       |                                   ^
    820|         expect(out.verdict, tc.name).toBe('violations');
    821|         expect(out.loaded, tc.name).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  00:54:22
   Duration  2.42s (transform 258ms, setup 0ms, collect 345ms, tests 1.66s, environment 0ms, prepare 129ms)
```

### RUN-7331 — MUT-004 restored
- Время: 2026-11-21T23:54:25.338Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7331.log` (sha256 0ff6f59a183be7e7)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1625ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  314ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1057ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:54:26
   Duration  2.30s (transform 239ms, setup 0ms, collect 321ms, tests 1.62s, environment 0ms, prepare 104ms)
```

### MUT-004 — итог: 9.48 auditCli ignore noAutoRules
- HEAD: `d088985`
- blob: `2c6b26535112b3f8ec02f1daa1043ddc5cab806d`
- Файл: `src/analysis/auditCli.ts` (sha256: f43d22fb422bfc6ab25aa3ce5439d3bb8329859a1347d0d9d8ec3b73667d2a7f · sha256 до/после: f43d22fb422b / f43d22fb422b)
- Мутация: `if (!args.noAutoRules)` → `if (true)`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7329 (exit 0) · mutant RUN-7330 (exit 1) · restored RUN-7331 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 19 failed)**

### MUT-005 — 9.48 aoi_audit omit trajectoryType (начат)
### RUN-7332 — MUT-005 baseline
- Время: 2026-11-21T23:55:14.946Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7332.log` (sha256 5838260da803ca16)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1719ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  324ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1135ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:15
   Duration  2.40s (transform 235ms, setup 0ms, collect 320ms, tests 1.72s, environment 0ms, prepare 115ms)
```

### RUN-7333 — MUT-005 mutant
- Время: 2026-11-21T23:55:18.464Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7333.log` (sha256 85f4d12cc731d737)

```text
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 160ms
AssertionError: expected 2 to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил 2ms
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.7: --no-auto-rules при 22 и 4 даёт contradicted и не смотрит диск; sessionRules: null при 22 и 4 берёт правила с диска 1ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 160ms
     → expected 2 to be +0 // Object.is equality
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1165ms
   ✓ шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified
AssertionError: expected 2 to be +0 // Object.is equality
- Expected
+ Received
- 0
+ 2
 ❯ src/analysis/btwRules948.test.ts:762:29
    760|         trajectory: { trajectory_type: 22 },
    761|       });
    762|       expect(outEmpty.code).toBe(0);
       |                             ^
    763|       expect(outEmpty.verdict).toBe('clean');
    764|       expect(outEmpty.loaded).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  00:55:19
   Duration  2.38s (transform 250ms, setup 0ms, collect 374ms, tests 1.58s, environment 0ms, prepare 111ms)
```

### RUN-7334 — MUT-005 restored
- Время: 2026-11-21T23:55:21.998Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7334.log` (sha256 6f76fbae7d2ae1d9)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1789ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  337ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1196ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:22
   Duration  2.46s (transform 233ms, setup 0ms, collect 314ms, tests 1.79s, environment 0ms, prepare 93ms)
```

### MUT-005 — итог: 9.48 aoi_audit omit trajectoryType
- HEAD: `d088985`
- blob: `efb3301beed2394a91d1cdf20a1355cc61739ae4`
- Файл: `scripts/aoi_audit.mjs` (sha256: 8312202ea39806d06128c581bf329e69de4b2c7d77c0e509fd3710aafa855e98 · sha256 до/после: 8312202ea398 / 8312202ea398)
- Мутация: `      trajectoryType,` → `      trajectoryType: null,`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7332 (exit 0) · mutant RUN-7333 (exit 1) · restored RUN-7334 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-006 — 9.48 aoi_audit remove typeof number check (начат)
### RUN-7335 — MUT-006 baseline
- Время: 2026-11-21T23:55:25.800Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7335.log` (sha256 49ab7fa84e53e1a3)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1666ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  308ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1103ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:26
   Duration  2.41s (transform 289ms, setup 0ms, collect 391ms, tests 1.67s, environment 0ms, prepare 112ms)
```

### RUN-7336 — MUT-006 mutant
- Время: 2026-11-21T23:55:29.356Z · длительность 2.7s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7336.log` (sha256 46f798abfc240306)

```text
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 313ms
AssertionError: cli_type_str22.json: expected +0 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил 2ms
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.7: --no-auto-rules при 22 и 4 даёт contradicted и не смотрит диск; sessionRules: null при 22 и 4 берёт правила с диска 1ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  304ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 313ms
     → cli_type_str22.json: expected +0 to be 2 // Object.is equality
   ✓ шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted
AssertionError: cli_type_str22.json: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ src/analysis/btwRules948.test.ts:819:35
    817|       for (const tc of cases) {
    818|         const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? …
    819|         expect(out.code, tc.name).toBe(2);
       |                                   ^
    820|         expect(out.verdict, tc.name).toBe('violations');
    821|         expect(out.loaded, tc.name).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  00:55:30
   Duration  1.63s (transform 235ms, setup 0ms, collect 321ms, tests 880ms, environment 0ms, prepare 120ms)
```

### RUN-7337 — MUT-006 restored
- Время: 2026-11-21T23:55:32.126Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7337.log` (sha256 be6df4115634e1fc)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1618ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  311ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1065ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:32
   Duration  2.30s (transform 234ms, setup 0ms, collect 309ms, tests 1.62s, environment 0ms, prepare 123ms)
```

### MUT-006 — итог: 9.48 aoi_audit remove typeof number check
- HEAD: `d088985`
- blob: `efb3301beed2394a91d1cdf20a1355cc61739ae4`
- Файл: `scripts/aoi_audit.mjs` (sha256: 8312202ea39806d06128c581bf329e69de4b2c7d77c0e509fd3710aafa855e98 · sha256 до/после: 8312202ea398 / 8312202ea398)
- Мутация: `typeof rawJson.trajectory.trajectory_type === 'number'
      ? rawJson.trajectory.trajectory_type` → `rawJson.trajectory.trajectory_type != null
      ? Number(rawJson.trajectory.trajectory_type)`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7335 (exit 0) · mutant RUN-7336 (exit 1) · restored RUN-7337 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-007 — 9.48 aoi_audit remove trajectory null check (начат)
### RUN-7338 — MUT-007 baseline
- Время: 2026-11-21T23:55:35.663Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7338.log` (sha256 ec782d8a3f49d76a)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1662ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  307ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1090ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:36
   Duration  2.32s (transform 241ms, setup 0ms, collect 323ms, tests 1.66s, environment 0ms, prepare 114ms)
```

### RUN-7339 — MUT-007 mutant
- Время: 2026-11-21T23:55:39.121Z · длительность 2.7s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7339.log` (sha256 fb0f36d6375f13f9)

```text
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 442ms
AssertionError: cli_traj_null.json: expected 'file:///F:/AI/Antigravity/scripts/aoi…' to be '' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
- Expected
+ Received
+ file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:167
+     typeof rawJson.trajectory.trajectory_type === 'number'
+                               ^
+ 
+ TypeError: Cannot read properties of null (reading 'trajectory_type')
+     at main (file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:167:31)
+     at file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:277:7
+ 
+ Node.js v24.21.0
+
 ❯ runStepsJson src/analysis/btwRules948.test.ts:742:34
    740|     const filePath = writeTmpFile(fileName, JSON.stringify(payload));
    741|     const res = runCli(['--steps-json', filePath, '--root', projDir, '…
    742|     expect(res.stderr, fileName).toBe('');
       |                                  ^
    743|     const parsed = JSON.parse(res.stdout) as {
    744|       verdict: string;
 ❯ src/analysis/btwRules948.test.ts:818:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  00:55:40
   Duration  1.69s (transform 219ms, setup 0ms, collect 300ms, tests 1.02s, environment 0ms, prepare 97ms)
```

### RUN-7340 — MUT-007 restored
- Время: 2026-11-21T23:55:41.924Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7340.log` (sha256 7814fe773e526028)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1618ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  336ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1029ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:42
   Duration  2.28s (transform 229ms, setup 0ms, collect 317ms, tests 1.62s, environment 0ms, prepare 108ms)
```

### MUT-007 — итог: 9.48 aoi_audit remove trajectory null check
- HEAD: `d088985`
- blob: `efb3301beed2394a91d1cdf20a1355cc61739ae4`
- Файл: `scripts/aoi_audit.mjs` (sha256: 8312202ea39806d06128c581bf329e69de4b2c7d77c0e509fd3710aafa855e98 · sha256 до/после: 8312202ea398 / 8312202ea398)
- Мутация: `rawJson.trajectory !== null &&` → `true &&`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7338 (exit 0) · mutant RUN-7339 (exit 1) · restored RUN-7340 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-008 — 9.48 aoi_audit remove trajectory object check (начат)
### RUN-7341 — MUT-008 baseline
- Время: 2026-11-21T23:55:45.535Z · длительность 3.5s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7341.log` (sha256 114d41235d1abd36)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1717ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  325ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1133ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:46
   Duration  2.40s (transform 230ms, setup 0ms, collect 315ms, tests 1.72s, environment 0ms, prepare 88ms)
```

### RUN-7342 — MUT-008 mutant
- Время: 2026-11-21T23:55:49.083Z · длительность 3.1s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7342.log` (sha256 25ec115b7edb45a9)

```text
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 698ms
AssertionError: cli_no_traj_key.json: expected 'file:///F:/AI/Antigravity/scripts/aoi…' to be '' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
- Expected
+ Received
+ file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:167
+     typeof rawJson.trajectory.trajectory_type === 'number'
+                               ^
+ 
+ TypeError: Cannot read properties of undefined (reading 'trajectory_type')
+     at main (file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:167:31)
+     at file:///F:/AI/Antigravity/scripts/aoi_audit.mjs:277:7
+ 
+ Node.js v24.21.0
+
 ❯ runStepsJson src/analysis/btwRules948.test.ts:742:34
    740|     const filePath = writeTmpFile(fileName, JSON.stringify(payload));
    741|     const res = runCli(['--steps-json', filePath, '--root', projDir, '…
    742|     expect(res.stderr, fileName).toBe('');
       |                                  ^
    743|     const parsed = JSON.parse(res.stdout) as {
    744|       verdict: string;
 ❯ src/analysis/btwRules948.test.ts:818:21
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  00:55:49
   Duration  2.05s (transform 233ms, setup 0ms, collect 318ms, tests 1.32s, environment 0ms, prepare 116ms)
```

### RUN-7343 — MUT-008 restored
- Время: 2026-11-21T23:55:52.288Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7343.log` (sha256 592872d233778d82)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1730ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  346ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1129ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:53
   Duration  2.40s (transform 227ms, setup 0ms, collect 309ms, tests 1.73s, environment 0ms, prepare 101ms)
```

### MUT-008 — итог: 9.48 aoi_audit remove trajectory object check
- HEAD: `d088985`
- blob: `efb3301beed2394a91d1cdf20a1355cc61739ae4`
- Файл: `scripts/aoi_audit.mjs` (sha256: 8312202ea39806d06128c581bf329e69de4b2c7d77c0e509fd3710aafa855e98 · sha256 до/после: 8312202ea398 / 8312202ea398)
- Мутация: `typeof rawJson.trajectory === 'object' &&` → `true &&`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7341 (exit 0) · mutant RUN-7342 (exit 1) · restored RUN-7343 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### MUT-009 — 9.48 aoi_audit force trajectoryType 22 (начат)
### RUN-7344 — MUT-009 baseline
- Время: 2026-11-21T23:55:55.989Z · длительность 3.4s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7344.log` (sha256 5dcbd725edb86167)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1707ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1096ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:55:56
   Duration  2.39s (transform 234ms, setup 0ms, collect 324ms, tests 1.71s, environment 0ms, prepare 95ms)
```

### RUN-7345 — MUT-009 mutant
- Время: 2026-11-21T23:55:59.470Z · длительность 2.6s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7345.log` (sha256 7564ba29b43787f7)

```text
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 155ms
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
--- tail ---
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.6: trajectoryType 0, 21, 23 (а также null и без ключа) работают как 4 — берут sessionRules и не смотрят диск для правил 2ms
   ✓ шаг 9.48: синтетика runAuditCli (п.1, п.5.3) > B3.7: --no-auto-rules при 22 и 4 даёт contradicted и не смотрит диск; sessionRules: null при 22 и 4 берёт правила с диска 1ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified 298ms
   × шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted 155ms
     → cli_type4.json: expected +0 to be 2 // Object.is equality
   ✓ шаг 9.48: документация docs/VERIFIER_GUIDE.md (п.3, п.5.5) > B5.1: строка --no-auto-rules содержит текст п.3 дословно, а старого фрагмента в файле нет 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/btwRules948.test.ts > шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted
AssertionError: cli_type4.json: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ src/analysis/btwRules948.test.ts:819:35
    817|       for (const tc of cases) {
    818|         const out = runStepsJson(tc.name, tc.payload, tc.extraArgs ?? …
    819|         expect(out.code, tc.name).toBe(2);
       |                                   ^
    820|         expect(out.verdict, tc.name).toBe('violations');
    821|         expect(out.loaded, tc.name).toEqual([
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 18 passed (19)
   Start at  00:56:00
   Duration  1.49s (transform 261ms, setup 0ms, collect 347ms, tests 707ms, environment 0ms, prepare 145ms)
```

### RUN-7346 — MUT-009 restored
- Время: 2026-11-21T23:56:02.097Z · длительность 3.3s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7346.log` (sha256 5e514b774061a279)

```text
 Test Files  1 passed (1)
      Tests  19 passed (19)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/btwRules948.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/btwRules948.test.ts (19 tests) 1645ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.1: trajectory.trajectory_type: 22 в --steps-json игнорирует session_rules (пустые и excluded) и берёт AGENTS.md с диска → unverified  316ms
   ✓ шаг 9.48: CLI scripts/aoi_audit.mjs --steps-json (п.2, п.5.4) > B4.2: trajectory_type 4, строка "22", trajectory: null, без ключа trajectory, без trajectory_type, не-объект и --no-auto-rules → contradicted  1060ms
 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  00:56:02
   Duration  2.30s (transform 239ms, setup 0ms, collect 323ms, tests 1.64s, environment 0ms, prepare 104ms)
```

### MUT-009 — итог: 9.48 aoi_audit force trajectoryType 22
- HEAD: `d088985`
- blob: `efb3301beed2394a91d1cdf20a1355cc61739ae4`
- Файл: `scripts/aoi_audit.mjs` (sha256: 8312202ea39806d06128c581bf329e69de4b2c7d77c0e509fd3710aafa855e98 · sha256 до/после: 8312202ea398 / 8312202ea398)
- Мутация: `? rawJson.trajectory.trajectory_type` → `? 22`
- Команда: `npm test -- --run src/analysis/btwRules948.test.ts`
- Прогоны: baseline RUN-7344 (exit 0) · mutant RUN-7345 (exit 1) · restored RUN-7346 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 19 failed)**

### RUN-7347 — capture UNIT_RESULTS.md
- Время: 2026-11-21T23:56:16.936Z · длительность 130.7s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7347.log` (sha256 6ff1179e2b4271ee)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  396ms
 Test Files  230 passed (230)
      Tests  3612 passed (3612)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8433ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  710ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5005ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5080ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7192ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3709ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3683ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1274ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1038ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4141ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4219ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4448ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  717ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  821ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  805ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  856ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  809ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  774ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  657ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  717ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  425ms
 Test Files  230 passed (230)
      Tests  3612 passed (3612)
   Start at  00:56:17
   Duration  129.60s (transform 11.00s, setup 0ms, collect 38.32s, tests 401.77s, environment 76.89s, prepare 37.46s)
```

### RUN-7348 — capture RUST_RESULTS.md
- Время: 2026-11-21T23:58:27.720Z · длительность 6.0s
- HEAD: `d088985` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7348.log` (sha256 1530f7425bdb2cf3)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.14s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.80s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.80s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7349 — step 9.48 verify_task
- Время: 2026-11-21T23:59:47.134Z · длительность 0.5s
- HEAD: `854bcc0` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base dbffca1`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7349.log` (sha256 1a00a31947e2fd64)

```text
Задача dbffca1..854bcc0 · последний коммит с кодом d088985
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-7313 на 0eea6d8: exit 1, 3600 passed, 12 failed
✔ Зелёный гейт [UNIT]: RUN-7347 на d088985: 3612 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-7318 на d088985: exit 0
✔ Обязательная команда «npm run build»: RUN-7319 на d088985: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-7347 на d088985: 3612 passed, 0 failed
✔ Мутации [scripts/aoi_audit.mjs]: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 (5/4 разных KILLED на текущей версии, на d088985: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009)
✔ Мутации [src/analysis/auditCli.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на d088985: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 42
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

