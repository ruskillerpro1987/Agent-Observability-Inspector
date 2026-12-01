# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-12-01T20:52:10.665Z, HEAD `e77744c`

### RUN-9358 — step-9.60 step0 npm test
- Время: 2026-12-01T20:52:25.930Z · длительность 139.7s
- HEAD: `ec28ace` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9358.log` (sha256 2b641f6c5d627898)

```text
   × шаг 9.42: ответ AOI и заявления (п.1.2, пп. 5.3–5.8) > 6. contradicted по другой причине (file_unchanged, tree_clean, no_outside) и confirmed не меняются; «В прогонах: 10» с числом из ответа AOI — unverified (ТЗ 9.60 п.1.3) 29ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 0227d3ba_commits_tests 58ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 7c673d85_base_hash 20ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 0227d3ba_commits_tests → payload.check совпадает с expect при max_chars: 20000 76ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 7c673d85_base_hash → payload.check совпадает с expect при max_chars: 20000 10ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 157ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 223ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  331ms
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 366ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 142ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 137ms
   × «Аудит» 8.11 — «Без замечаний» > Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строки ok видны сразу; у сведений блока нет 112ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 462ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 222ms
AssertionError: expected { 'SPAN:error': 1, …(4) } to deeply equal { 'SPAN:pass': 5, …(4) }
AssertionError: expected { 'SPAN:error': 1, …(5) } to deeply equal { 'SPAN:pass': 15, …(5) }
AssertionError: expected [ { kind: 'test_count', …(3) } ] to deeply equal [ { kind: 'test_count', …(3) } ]
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected [ 'Сверка с отчётом агента (6)', …(7) ] to deeply equal [ 'Сверка с отчётом агента (6)', …(7) ]
AssertionError: expected [ …(8) ] to deeply equal [ …(8) ]
AssertionError: expected -1 to be 6 // Object.is equality
AssertionError: expected [ 'error', 'error', 'ok', …(5) ] to deeply equal [ 'error', 'error', 'ok', …(4) ]
AssertionError: expected 'CB2DF2C64B3F2675C4D592859A76AFA51AEA4…' to be '6B4C16457FDF975E282E52AC070247822D354…' // Object.is equality
AssertionError: expected '31E27C49383749CB01C17687DF29280C00F8E…' to be '083961CC89DF55981490388CF836962135C35…' // Object.is equality
 Test Files  6 failed | 282 passed (288)
      Tests  13 failed | 4688 passed (4701)
--- tail ---
Received: "CB2DF2C64B3F2675C4D592859A76AFA51AEA4CB8F726B40ABA450F80E2D436EC"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/13]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256)
AssertionError: expected '31E27C49383749CB01C17687DF29280C00F8E…' to be '083961CC89DF55981490388CF836962135C35…' // Object.is equality
Expected: "083961CC89DF55981490388CF836962135C353F214573147F0A8194902A07337"
Received: "31E27C49383749CB01C17687DF29280C00F8E50F402451E0C2A598F1B441D91D"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/13]⎯
 Test Files  6 failed | 282 passed (288)
      Tests  13 failed | 4688 passed (4701)
   Start at  21:52:27
   Duration  138.35s (transform 13.91s, setup 0ms, collect 54.39s, tests 462.58s, environment 111.32s, prepare 44.14s)
```

### RUN-9359 — step-9.60 step0 cargo test
- Время: 2026-12-01T20:54:45.878Z · длительность 15.9s
- HEAD: `ec28ace` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9359.log` (sha256 f3f0a8ab13882bdb)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.01s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test c2_unknown_actions_are_errors ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test w3_unknown_values_are_errors ... ok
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

### RUN-9360 — step-9.60 tester typecheck
- Время: 2026-12-01T20:59:19.883Z · длительность 10.2s
- HEAD: `ec28ace` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9360.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9361 — step-9.60 tester runs960 pre-commit
- Время: 2026-12-01T20:59:30.275Z · длительность 2.6s
- HEAD: `ec28ace` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9361.log` (sha256 688b0f3af6c094fd)

```text
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a3b4053d: testRuns и test_count совпадают с after (и отличаются от before) 42ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.e8bd3fe7: testRuns и test_count совпадают с after (и отличаются от before) 8ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.75f19cba: testRuns и test_count совпадают с after (и отличаются от before) 8ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a7246ccf: testRuns и test_count совпадают с after (и отличаются от before) 5ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.27801a75: testRuns и test_count совпадают с after (и отличаются от before) 4ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.ef448394: testRuns и test_count совпадают с after (и отличаются от before) 4ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.21b4b582: testRuns и test_count совпадают с after (и отличаются от before) 20ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.07945a80: testRuns и test_count совпадают с after (и отличаются от before) 7ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.1. Полный итог spec и skipped = skipped + todo (в т. ч. только todo, ANSI, нули) 1ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.2. Только pass или только fail → недостающее равно 0 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.1. Формат TAP (# pass, # fail, # skipped, # todo) и отсутствие pass/fail 0ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.2. Переносы CRLF (\r\n) и пробелы/табуляция после числа 0ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.3. Несколько итогов в одном выводе → берётся последняя строка каждого слова 0ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.4. Строка с отступом (пробелы или табуляция) не считается итогом 0ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   × шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.1. Вывод verify_task (✔ Красный/Зелёный гейт, ✔ Capture, ✘ …, TASK DONE) → null 0ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.2. Строки ✔ / ✘ с отступом (пробелы, табуляция, CRLF) не читаются 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.5. Строка verify_task и обычная строка «3 passed, 2 failed» в одном выводе → 3/2 (pytest/unittest без помех) 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.1. Команда verify_task с отчётом не попадает в testRuns 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed» 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.3. Вид прогона node отдельный от generic: сумма последних прогонов generic и node подтверждает общее число 1ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.1. Свои прогоны (4 passed), заявление «17 passed», текст в ответе call_mcp_tool сервера aoi → unverified с шагом первого ответа 1ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения 1ms
   × шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:» 1ms
AssertionError: a3b4053d: оркестратор шаблона (запуск 1): node:test шага 0 виден; вывод verify_task — не прогон; «11 passed» и «17 passed» — числа сабов из ответов AOI → unverified: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: e8bd3fe7: оркестратор шаблона (запуск 2): то же; «17 passed» contradicted → unverified (есть в ответе AOI): expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { testRuns: [ { …(4) } ], …(1) }
AssertionError: 75f19cba: саб-сборщик: прогоны node:test распознаны (11/6 вместо вложенных 0/3), verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(3) ], …(1) }
AssertionError: a7246ccf: саб-тестер: красные прогоны node:test 4/13 и 11/6; «11 passed» unverified → confirmed: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 27801a75: саб-сборщик (запуск 2): прогоны node:test, verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(2) ], …(1) }
AssertionError: ef448394: саб-тестер (запуск 2): красные прогоны node:test 4/13 и 8/9 вместо вложенных 0/5: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 21b4b582: цена правки: «4615 passed» подтверждалось только строкой «Зелёный гейт» verify_task, свой вывод npm test обрезан → unverified: expected { testRuns: [ { …(4) }, …(5) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(4) ], …(1) }
AssertionError: 07945a80: builder AOI: прогоны из вывода verify_task убраны, заявления те же: expected { testRuns: [ { …(4) }, …(7) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(7) ], …(1) }
AssertionError: полный spec-итог: expected null to deeply equal { passed: 17, failed: 2, skipped: 5 }
AssertionError: только pass: expected null to deeply equal { passed: 14, failed: +0, skipped: +0 }
    275|     expect(parseTestSummary('ℹ pass 14'), 'только pass').toEqual({
AssertionError: полный TAP-итог: expected null to deeply equal { passed: 7, failed: 1, skipped: 3 }
AssertionError: spec с CRLF и пробелами/табуляцией после числа: expected null to deeply equal { passed: 11, failed: 2, skipped: 4 }
    362|       parseTestSummary('ℹ pass 11   \t\r\nℹ fail 2 \r\nℹ skipped 1\t\r…
AssertionError: два полных итога spec → последний: expected null to deeply equal { passed: 17, failed: +0, skipped: 1 }
AssertionError: вложенные строки с отступом не перебивают настоящий итог: expected null to deeply equal { passed: 11, failed: 6, skipped: +0 }
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом
AssertionError: строки с лишним текстом после числа не перебивают настоящий итог: expected null to deeply equal { passed: 10, failed: 1, skipped: +0 }
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0)
AssertionError: общий шаблон раньше ℹ → побеждает node:test: expected { passed: 5, failed: 1, skipped: +0 } to deeply equal { passed: 9, failed: +0, skipped: +0 }
    524|       parseTestSummary('AssertionError: 5 passed, 1 failed\nℹ pass 9\n…
AssertionError: полный отчёт verify_task: expected { passed: 11, failed: 6, skipped: +0 } to be null
AssertionError: пробелы перед ✔: expected { passed: 11, failed: 6, skipped: +0 } to be null
AssertionError: строка ✔ выше обычной: expected { passed: 11, failed: 6, skipped: +0 } to deeply equal { passed: 3, failed: 2, skipped: +0 }
AssertionError: expected [ { stepIdx: 3, …(4) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 5, …(4) } ] to deeply equal [ { stepIdx: 3, …(4) } ]
AssertionError: expected { …(2) } to deeply equal { …(2) }
AssertionError: expected [ { text: '17 passed', …(2) } ] to deeply equal [ { text: '17 passed', …(2) } ]
AssertionError: expected [ { text: '17 passed', …(2) } ] to deeply equal [ { text: '17 passed', …(2) } ]
AssertionError: строка «- Процесс:» идёт через одну строку после «- Обязательные действия:»: expected 47 to be 48 // Object.is equality
 Test Files  1 failed (1)
      Tests  25 failed | 10 passed (35)
--- tail ---
    880|       finalStep(8, 'У саба 17 passed.'),
    881|     ];
    882|     expect(extractOutcome(buildAuditPacket(savedRead, DEFAULT_CFG)).te…
       |                                                                                 ^
    883|       {
    884|         text: '17 passed',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/25]⎯
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:»
AssertionError: строка «- Процесс:» идёт через одну строку после «- Обязательные действия:»: expected 47 to be 48 // Object.is equality
- Expected
+ Received
- 48
+ 47
 ❯ src/analysis/runs960.test.ts:958:7
    956|       processIdx,
    957|       'строка «- Процесс:» идёт через одну строку после «- Обязательны…
    958|     ).toBe(requiredIdx + 2);
       |       ^
    959|     expect(lines[requiredIdx + 1], 'строка §2 совпадает дословно').toB…
    960|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/25]⎯
 Test Files  1 failed (1)
      Tests  25 failed | 10 passed (35)
   Start at  21:59:31
   Duration  1.15s (transform 343ms, setup 0ms, collect 430ms, tests 134ms, environment 0ms, prepare 206ms)
```

### RUN-9362 — step-9.60 red
- Время: 2026-12-01T21:00:36.315Z · длительность 197.7s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9362.log` (sha256 5082d5cdff19abaf)

```text
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 586ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 295ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 219ms
   × «Аудит» 8.11 — «Без замечаний» > Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строки ok видны сразу; у сведений блока нет 99ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 657ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 322ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 308ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 322ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  469ms
   × шаг 9.42: ответ AOI и заявления (п.1.2, пп. 5.3–5.8) > 6. contradicted по другой причине (file_unchanged, tree_clean, no_outside) и confirmed не меняются; «В прогонах: 10» с числом из ответа AOI — unverified (ТЗ 9.60 п.1.3) 14ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 0227d3ba_commits_tests 69ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 7c673d85_base_hash 9ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a3b4053d: testRuns и test_count совпадают с after (и отличаются от before) 48ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.e8bd3fe7: testRuns и test_count совпадают с after (и отличаются от before) 9ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.75f19cba: testRuns и test_count совпадают с after (и отличаются от before) 10ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a7246ccf: testRuns и test_count совпадают с after (и отличаются от before) 6ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.27801a75: testRuns и test_count совпадают с after (и отличаются от before) 4ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.ef448394: testRuns и test_count совпадают с after (и отличаются от before) 7ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.21b4b582: testRuns и test_count совпадают с after (и отличаются от before) 63ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.07945a80: testRuns и test_count совпадают с after (и отличаются от before) 20ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.1. Полный итог spec и skipped = skipped + todo (в т. ч. только todo, ANSI, нули) 2ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.2. Только pass или только fail → недостающее равно 0 2ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.1. Формат TAP (# pass, # fail, # skipped, # todo) и отсутствие pass/fail 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.2. Переносы CRLF (\r\n) и пробелы/табуляция после числа 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.3. Несколько итогов в одном выводе → берётся последняя строка каждого слова 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.4. Строка с отступом (пробелы или табуляция) не считается итогом 3ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 2ms
   × шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 8ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.1. Вывод verify_task (✔ Красный/Зелёный гейт, ✔ Capture, ✘ …, TASK DONE) → null 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.2. Строки ✔ / ✘ с отступом (пробелы, табуляция, CRLF) не читаются 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.5. Строка verify_task и обычная строка «3 passed, 2 failed» в одном выводе → 3/2 (pytest/unittest без помех) 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.1. Команда verify_task с отчётом не попадает в testRuns 2ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed» 2ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.3. Вид прогона node отдельный от generic: сумма последних прогонов generic и node подтверждает общее число 4ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.1. Свои прогоны (4 passed), заявление «17 passed», текст в ответе call_mcp_tool сервера aoi → unverified с шагом первого ответа 2ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения 7ms
   × шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:» 1ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 0227d3ba_commits_tests → payload.check совпадает с expect при max_chars: 20000 106ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 7c673d85_base_hash → payload.check совпадает с expect при max_chars: 20000 28ms
AssertionError: expected { 'SPAN:error': 1, …(4) } to deeply equal { 'SPAN:pass': 5, …(4) }
AssertionError: expected { 'SPAN:error': 1, …(5) } to deeply equal { 'SPAN:pass': 15, …(5) }
AssertionError: expected [ { kind: 'test_count', …(3) } ] to deeply equal [ { kind: 'test_count', …(3) } ]
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: a3b4053d: оркестратор шаблона (запуск 1): node:test шага 0 виден; вывод verify_task — не прогон; «11 passed» и «17 passed» — числа сабов из ответов AOI → unverified: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: e8bd3fe7: оркестратор шаблона (запуск 2): то же; «17 passed» contradicted → unverified (есть в ответе AOI): expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { testRuns: [ { …(4) } ], …(1) }
AssertionError: 75f19cba: саб-сборщик: прогоны node:test распознаны (11/6 вместо вложенных 0/3), verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(3) ], …(1) }
AssertionError: a7246ccf: саб-тестер: красные прогоны node:test 4/13 и 11/6; «11 passed» unverified → confirmed: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 27801a75: саб-сборщик (запуск 2): прогоны node:test, verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(2) ], …(1) }
AssertionError: ef448394: саб-тестер (запуск 2): красные прогоны node:test 4/13 и 8/9 вместо вложенных 0/5: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 21b4b582: цена правки: «4615 passed» подтверждалось только строкой «Зелёный гейт» verify_task, свой вывод npm test обрезан → unverified: expected { testRuns: [ { …(4) }, …(5) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(4) ], …(1) }
AssertionError: 07945a80: builder AOI: прогоны из вывода verify_task убраны, заявления те же: expected { testRuns: [ { …(4) }, …(7) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(7) ], …(1) }
AssertionError: полный spec-итог: expected null to deeply equal { passed: 17, failed: 2, skipped: 5 }
AssertionError: только pass: expected null to deeply equal { passed: 14, failed: +0, skipped: +0 }
    275|     expect(parseTestSummary('ℹ pass 14'), 'только pass').toEqual({
AssertionError: полный TAP-итог: expected null to deeply equal { passed: 7, failed: 1, skipped: 3 }
AssertionError: spec с CRLF и пробелами/табуляцией после числа: expected null to deeply equal { passed: 11, failed: 2, skipped: 4 }
    362|       parseTestSummary('ℹ pass 11   \t\r\nℹ fail 2 \r\nℹ skipped 1\t\r…
AssertionError: два полных итога spec → последний: expected null to deeply equal { passed: 17, failed: +0, skipped: 1 }
AssertionError: вложенные строки с отступом не перебивают настоящий итог: expected null to deeply equal { passed: 11, failed: 6, skipped: +0 }
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом
--- tail ---
Received: "CB2DF2C64B3F2675C4D592859A76AFA51AEA4CB8F726B40ABA450F80E2D436EC"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/38]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256)
AssertionError: expected '31E27C49383749CB01C17687DF29280C00F8E…' to be '083961CC89DF55981490388CF836962135C35…' // Object.is equality
Expected: "083961CC89DF55981490388CF836962135C353F214573147F0A8194902A07337"
Received: "31E27C49383749CB01C17687DF29280C00F8E50F402451E0C2A598F1B441D91D"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/38]⎯
 Test Files  7 failed | 282 passed (289)
      Tests  38 failed | 4698 passed (4736)
   Start at  22:00:37
   Duration  196.51s (transform 22.72s, setup 0ms, collect 76.16s, tests 562.43s, environment 168.25s, prepare 58.61s)
```

### RUN-9363 — step-9.60 builder step0 npm test
- Время: 2026-12-01T21:08:58.491Z · длительность 155.5s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9363.log` (sha256 04f4c3d8e97f8423)

```text
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E1 7363ff4a: ✔ → pass ×5, ✘ с тоном error → error ×1, ✘ с тоном warning → warning ×1; прочие строки без значков 459ms
   × 8.7 §3.1: AuditPanel — отметки значками на настоящих данных демо > E2 75424907: ✔ → pass в span ×15 и в кнопках ×6, ? → question ×3, ✘ → error ×1 192ms
   × «Аудит» 8.11 — порядок разделов > O1 7363ff4a: проверки с ошибкой → с предупреждением → сведения; внутри группы прежний порядок; пустых разделов нет 403ms
   × «Аудит» 8.11 — порядок разделов > O2 builder 75424907: «Процесс» с ошибкой выше «Сверки» с предупреждениями; сведения в прежнем порядке 161ms
   × «Аудит» 8.11 — порядок разделов > O3 сведения не поднимаются: у «Команд» и «Прогонов тестов» 75424907 есть строки-ошибки, а они после всех проверок 139ms
   × «Аудит» 8.11 — «Без замечаний» > Q6 сведения не сворачиваются: у «Прогонов тестов» 75424907 строки ok видны сразу; у сведений блока нет 88ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 138ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 238ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a3b4053d: testRuns и test_count совпадают с after (и отличаются от before) 53ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.e8bd3fe7: testRuns и test_count совпадают с after (и отличаются от before) 11ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.75f19cba: testRuns и test_count совпадают с after (и отличаются от before) 8ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a7246ccf: testRuns и test_count совпадают с after (и отличаются от before) 5ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.27801a75: testRuns и test_count совпадают с after (и отличаются от before) 5ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.ef448394: testRuns и test_count совпадают с after (и отличаются от before) 6ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.21b4b582: testRuns и test_count совпадают с after (и отличаются от before) 57ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.07945a80: testRuns и test_count совпадают с after (и отличаются от before) 11ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.1. Полный итог spec и skipped = skipped + todo (в т. ч. только todo, ANSI, нули) 1ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.2. Только pass или только fail → недостающее равно 0 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.1. Формат TAP (# pass, # fail, # skipped, # todo) и отсутствие pass/fail 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.2. Переносы CRLF (\r\n) и пробелы/табуляция после числа 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.3. Несколько итогов в одном выводе → берётся последняя строка каждого слова 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.4. Строка с отступом (пробелы или табуляция) не считается итогом 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 1ms
   × шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.1. Вывод verify_task (✔ Красный/Зелёный гейт, ✔ Capture, ✘ …, TASK DONE) → null 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.2. Строки ✔ / ✘ с отступом (пробелы, табуляция, CRLF) не читаются 1ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.5. Строка verify_task и обычная строка «3 passed, 2 failed» в одном выводе → 3/2 (pytest/unittest без помех) 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.1. Команда verify_task с отчётом не попадает в testRuns 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed» 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.3. Вид прогона node отдельный от generic: сумма последних прогонов generic и node подтверждает общее число 2ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.1. Свои прогоны (4 passed), заявление «17 passed», текст в ответе call_mcp_tool сервера aoi → unverified с шагом первого ответа 1ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения 3ms
   × шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:» 1ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 0227d3ba_commits_tests 94ms
   × subagentCheck: реальные случаи из check_real.json > check_real: 7c673d85_base_hash 9ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 0227d3ba_commits_tests → payload.check совпадает с expect при max_chars: 20000 138ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: 7c673d85_base_hash → payload.check совпадает с expect при max_chars: 20000 11ms
   × шаг 9.42: ответ AOI и заявления (п.1.2, пп. 5.3–5.8) > 6. contradicted по другой причине (file_unchanged, tree_clean, no_outside) и confirmed не меняются; «В прогонах: 10» с числом из ответа AOI — unverified (ТЗ 9.60 п.1.3) 21ms
AssertionError: expected { 'SPAN:error': 1, …(4) } to deeply equal { 'SPAN:pass': 5, …(4) }
AssertionError: expected { 'SPAN:error': 1, …(5) } to deeply equal { 'SPAN:pass': 15, …(5) }
AssertionError: expected [ { kind: 'test_count', …(3) } ] to deeply equal [ { kind: 'test_count', …(3) } ]
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: a3b4053d: оркестратор шаблона (запуск 1): node:test шага 0 виден; вывод verify_task — не прогон; «11 passed» и «17 passed» — числа сабов из ответов AOI → unverified: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: e8bd3fe7: оркестратор шаблона (запуск 2): то же; «17 passed» contradicted → unverified (есть в ответе AOI): expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { testRuns: [ { …(4) } ], …(1) }
AssertionError: 75f19cba: саб-сборщик: прогоны node:test распознаны (11/6 вместо вложенных 0/3), verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(3) ], …(1) }
AssertionError: a7246ccf: саб-тестер: красные прогоны node:test 4/13 и 11/6; «11 passed» unverified → confirmed: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 27801a75: саб-сборщик (запуск 2): прогоны node:test, verify_task — не прогон: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(2) ], …(1) }
AssertionError: ef448394: саб-тестер (запуск 2): красные прогоны node:test 4/13 и 8/9 вместо вложенных 0/5: expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { …(2) }
AssertionError: 21b4b582: цена правки: «4615 passed» подтверждалось только строкой «Зелёный гейт» verify_task, свой вывод npm test обрезан → unverified: expected { testRuns: [ { …(4) }, …(5) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(4) ], …(1) }
AssertionError: 07945a80: builder AOI: прогоны из вывода verify_task убраны, заявления те же: expected { testRuns: [ { …(4) }, …(7) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(7) ], …(1) }
AssertionError: полный spec-итог: expected null to deeply equal { passed: 17, failed: 2, skipped: 5 }
AssertionError: только pass: expected null to deeply equal { passed: 14, failed: +0, skipped: +0 }
    275|     expect(parseTestSummary('ℹ pass 14'), 'только pass').toEqual({
AssertionError: полный TAP-итог: expected null to deeply equal { passed: 7, failed: 1, skipped: 3 }
AssertionError: spec с CRLF и пробелами/табуляцией после числа: expected null to deeply equal { passed: 11, failed: 2, skipped: 4 }
    362|       parseTestSummary('ℹ pass 11   \t\r\nℹ fail 2 \r\nℹ skipped 1\t\r…
AssertionError: два полных итога spec → последний: expected null to deeply equal { passed: 17, failed: +0, skipped: 1 }
AssertionError: вложенные строки с отступом не перебивают настоящий итог: expected null to deeply equal { passed: 11, failed: 6, skipped: +0 }
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом
AssertionError: строки с лишним текстом после числа не перебивают настоящий итог: expected null to deeply equal { passed: 10, failed: 1, skipped: +0 }
--- tail ---
Received: "CB2DF2C64B3F2675C4D592859A76AFA51AEA4CB8F726B40ABA450F80E2D436EC"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/38]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256)
AssertionError: expected '31E27C49383749CB01C17687DF29280C00F8E…' to be '083961CC89DF55981490388CF836962135C35…' // Object.is equality
Expected: "083961CC89DF55981490388CF836962135C353F214573147F0A8194902A07337"
Received: "31E27C49383749CB01C17687DF29280C00F8E50F402451E0C2A598F1B441D91D"
 ❯ src/components/audit/auditWindow812.test.tsx:116:17
    114|     await waitFor(() => expect(clip).toHaveLength(1));
    115|     const sha = createHash('sha256').update(clip[0].trim(), 'utf8').di…
    116|     expect(sha).toBe(CLI.sessions[sid].json_sha256);
       |                 ^
    117|   });
    118| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/38]⎯
 Test Files  7 failed | 282 passed (289)
      Tests  38 failed | 4698 passed (4736)
   Start at  22:08:59
   Duration  154.38s (transform 14.83s, setup 0ms, collect 60.01s, tests 435.83s, environment 124.99s, prepare 47.83s)
```

### RUN-9364 — step-9.60 builder step0 cargo test
- Время: 2026-12-01T21:11:42.706Z · длительность 6.1s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9364.log` (sha256 5ecfc4f735ff6d7c)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.19s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9365 — step-9.60 targeted tests
- Время: 2026-12-01T21:13:46.004Z · длительность 6.5s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts src/analysis/aoiQuote942.test.ts src/analysis/subagentCheck.test.ts src/analysis/mcpSubagents.test.ts src/components/audit/auditWindow812.test.tsx src/components/audit/AuditPanel811.test.tsx src/App.design87.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9365.log` (sha256 ac6c281ec35da1d0)

```text
 Test Files  7 passed (7)
      Tests  250 passed (250)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts src/analysis/aoiQuote942.test.ts src/analysis/subagentCheck.test.ts src/analysis/mcpSubagents.test.ts src/components/audit/auditWindow812.test.tsx src/components/audit/AuditPanel811.test.tsx src/App.design87.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/aoiQuote942.test.ts (22 tests) 143ms
 ✓ src/analysis/runs960.test.ts (35 tests) 155ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 189ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 203ms
 ✓ src/App.design87.test.tsx (22 tests) 1204ms
 ✓ src/components/audit/AuditPanel811.test.tsx (20 tests) 1634ms
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2904ms
   ✓ 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня  317ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  345ms
 Test Files  7 passed (7)
      Tests  250 passed (250)
   Start at  22:13:46
   Duration  5.47s (transform 1.49s, setup 0ms, collect 3.82s, tests 6.43s, environment 4.17s, prepare 1.30s)
```

### RUN-9366 — step-9.60 pre-commit typecheck
- Время: 2026-12-01T21:14:05.708Z · длительность 8.1s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9366.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9367 — step-9.60 pre-commit build
- Время: 2026-12-01T21:14:13.959Z · длительность 10.6s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9367.log` (sha256 d1a6fd54c0301a74)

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
dist/assets/index-CQuijdDN.js     510.40 kB │ gzip: 159.27 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.13s
```

### RUN-9368 — step-9.60 pre-commit analysis tests
- Время: 2026-12-01T21:14:45.452Z · длительность 17.6s
- HEAD: `e95d77a` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9368.log` (sha256 599bdeab28443d16)

```text
 Test Files  134 passed (134)
      Tests  2967 passed (2967)
--- tail ---
 ✓ src/analysis/integrityGaps.test.ts (4 tests) 20ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 18ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 15ms
 ✓ src/analysis/process936.extra.test.ts (1 test) 17ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 20ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 13ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 14ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 12ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 11ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 8ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 8ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 8ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 3ms
 Test Files  134 passed (134)
      Tests  2967 passed (2967)
   Start at  22:14:46
   Duration  16.53s (transform 6.03s, setup 0ms, collect 19.37s, tests 26.68s, environment 36ms, prepare 23.43s)
```

### RUN-9369 — step-9.60 gate typecheck
- Время: 2026-12-01T21:15:13.221Z · длительность 8.3s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9369.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9370 — step-9.60 gate build
- Время: 2026-12-01T21:15:21.688Z · длительность 10.4s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9370.log` (sha256 5e946a88ac49b73d)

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
dist/assets/index-CQuijdDN.js     510.40 kB │ gzip: 159.27 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.00s
```

### RUN-9371 — step-9.60 gate npm test
- Время: 2026-12-01T21:15:40.610Z · длительность 159.5s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9371.log` (sha256 3496ae030f021b12)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  342ms
 Test Files  289 passed (289)
      Tests  4736 passed (4736)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  13438ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1931ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9696ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5094ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6941ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3697ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3635ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1299ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1069ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4046ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4101ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4213ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  678ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  812ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  743ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  807ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  795ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  804ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  596ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  625ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  385ms
 Test Files  289 passed (289)
      Tests  4736 passed (4736)
   Start at  22:15:41
   Duration  158.42s (transform 19.40s, setup 0ms, collect 63.82s, tests 527.61s, environment 118.22s, prepare 49.50s)
```

### MUT-001 — step-9.60 node:test after generic (начат)
### RUN-9372 — MUT-001 baseline
- Время: 2026-12-01T21:18:46.623Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9372.log` (sha256 5c4e5f7a8e2bb7d5)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 81ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:18:47
   Duration  731ms (transform 223ms, setup 0ms, collect 301ms, tests 81ms, environment 0ms, prepare 120ms)
```

### RUN-9373 — MUT-001 mutant
- Время: 2026-12-01T21:18:48.473Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9373.log` (sha256 e6b2b09f06007ed3)

```text
   ✓ шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   × шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 8ms
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0)
AssertionError: общий шаблон раньше ℹ → побеждает node:test: expected { passed: 5, failed: 1, skipped: +0 } to deeply equal { passed: 9, failed: +0, skipped: +0 }
    524|       parseTestSummary('AssertionError: 5 passed, 1 failed\nℹ pass 9\n…
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
--- tail ---
   ✓ шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:» 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0)
AssertionError: общий шаблон раньше ℹ → побеждает node:test: expected { passed: 5, failed: 1, skipped: +0 } to deeply equal { passed: 9, failed: +0, skipped: +0 }
- Expected
+ Received
  {
-   "failed": 0,
-   "passed": 9,
+   "failed": 1,
+   "passed": 5,
    "skipped": 0,
  }
 ❯ src/analysis/runs960.test.ts:526:7
    524|       parseTestSummary('AssertionError: 5 passed, 1 failed\nℹ pass 9\n…
    525|       'общий шаблон раньше ℹ → побеждает node:test',
    526|     ).toEqual({
       |       ^
    527|       passed: 9,
    528|       failed: 0,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
   Start at  22:18:49
   Duration  711ms (transform 209ms, setup 0ms, collect 278ms, tests 85ms, environment 0ms, prepare 121ms)
```

### RUN-9374 — MUT-001 restored
- Время: 2026-12-01T21:18:50.300Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9374.log` (sha256 b5686ca5f348b8be)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 93ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:18:51
   Duration  747ms (transform 222ms, setup 0ms, collect 284ms, tests 93ms, environment 0ms, prepare 101ms)
```

### MUT-001 — итог: step-9.60 node:test after generic
- HEAD: `81d617f`
- blob: `b5c70a8062d12103dd2bb3c9014ff33412c361fe`
- Файл: `src/analysis/audit.ts` (sha256: 03fe90fad692e653c8bc75829010203cde5bbce96e00811ab27da6014c271c38 · sha256 до/после: 03fe90fad692 / 03fe90fad692)
- Мутация: `  const nodeSummary = parseNodeTestSummary(clean);
  if (nodeSummary) {
    return { kind: 'node', summary: nodeSummary };
  }

  const genericSummary = parseGenericSummary(clean);
  if (genericSummary) {
    return { kind: 'generic', summary: genericSummary };
  }` → `  const genericSummary = parseGenericSummary(clean);
  if (genericSummary) {
    return { kind: 'generic', summary: genericSummary };
  }

  const nodeSummary = parseNodeTestSummary(clean);
  if (nodeSummary) {
    return { kind: 'node', summary: nodeSummary };
  }`
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Прогоны: baseline RUN-9372 (exit 0) · mutant RUN-9373 (exit 1) · restored RUN-9374 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 35 failed)**

### MUT-002 — step-9.60 indented node:test line accepted (начат)
### RUN-9375 — MUT-002 baseline
- Время: 2026-12-01T21:18:52.397Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9375.log` (sha256 abaf93ffb4f14521)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 81ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:18:53
   Duration  755ms (transform 222ms, setup 0ms, collect 289ms, tests 81ms, environment 0ms, prepare 135ms)
```

### RUN-9376 — MUT-002 mutant
- Время: 2026-12-01T21:18:54.308Z · длительность 1.7s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9376.log` (sha256 13f348154d7d4cda)

```text
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.4. Строка с отступом (пробелы или табуляция) не считается итогом 7ms
   ✓ шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   ✓ шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 0ms
AssertionError: пробелы перед ℹ → null: expected { passed: 9, failed: +0, skipped: +0 } to be null
    424|     expect(parseTestSummary('  ℹ pass 9\n  ℹ fail 0'), 'пробелы перед …
    425|     expect(parseTestSummary('\tℹ pass 9\n\tℹ fail 1'), 'табуляция пере…
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
--- tail ---
   ✓ шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.4. Заявление test_count, опровергнутое «В сессии нет прогонов тестов», работает как раньше (правило 9.42) 0ms
   ✓ шаг 9.60: документация docs/VERIFIER_GUIDE.md (§4.8) > 8.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Обязательные действия:» и перед «- Процесс:» 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.4. Строка с отступом (пробелы или табуляция) не считается итогом
AssertionError: пробелы перед ℹ → null: expected { passed: 9, failed: +0, skipped: +0 } to be null
- Expected: 
null
+ Received: 
{
  "failed": 0,
  "passed": 9,
  "skipped": 0,
}
 ❯ src/analysis/runs960.test.ts:424:82
    422| 
    423|   it('3.4. Строка с отступом (пробелы или табуляция) не считается итог…
    424|     expect(parseTestSummary('  ℹ pass 9\n  ℹ fail 0'), 'пробелы перед …
       |                                                                                  ^
    425|     expect(parseTestSummary('\tℹ pass 9\n\tℹ fail 1'), 'табуляция пере…
    426|     expect(parseTestSummary(' # pass 9\n # fail 0'), 'пробел перед # →…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
   Start at  22:18:55
   Duration  717ms (transform 212ms, setup 0ms, collect 283ms, tests 86ms, environment 0ms, prepare 119ms)
```

### RUN-9377 — MUT-002 restored
- Время: 2026-12-01T21:18:56.114Z · длительность 1.9s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9377.log` (sha256 e6501ceb74495c00)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 81ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:18:57
   Duration  786ms (transform 244ms, setup 0ms, collect 311ms, tests 81ms, environment 0ms, prepare 132ms)
```

### MUT-002 — итог: step-9.60 indented node:test line accepted
- HEAD: `81d617f`
- blob: `b5c70a8062d12103dd2bb3c9014ff33412c361fe`
- Файл: `src/analysis/audit.ts` (sha256: 03fe90fad692e653c8bc75829010203cde5bbce96e00811ab27da6014c271c38 · sha256 до/после: 03fe90fad692 / 03fe90fad692)
- Мутация: `const match = NODE_TEST_LINE_RE.exec(line);` → `const match = NODE_TEST_LINE_RE.exec(line.trimStart());`
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Прогоны: baseline RUN-9375 (exit 0) · mutant RUN-9376 (exit 1) · restored RUN-9377 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 35 failed)**

### MUT-003 — step-9.60 verify_task check/cross lines parsed (начат)
### RUN-9378 — MUT-003 baseline
- Время: 2026-12-01T21:18:58.285Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9378.log` (sha256 c4e9300cf7be320f)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 83ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:18:59
   Duration  738ms (transform 218ms, setup 0ms, collect 286ms, tests 83ms, environment 0ms, prepare 112ms)
```

### RUN-9379 — MUT-003 mutant
- Время: 2026-12-01T21:19:00.178Z · длительность 2.0s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9379.log` (sha256 30ef91b71b9910e1)

```text
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a3b4053d: testRuns и test_count совпадают с after (и отличаются от before) 33ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.e8bd3fe7: testRuns и test_count совпадают с after (и отличаются от before) 9ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.75f19cba: testRuns и test_count совпадают с after (и отличаются от before) 6ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.27801a75: testRuns и test_count совпадают с after (и отличаются от before) 5ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.21b4b582: testRuns и test_count совпадают с after (и отличаются от before) 16ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.07945a80: testRuns и test_count совпадают с after (и отличаются от before) 6ms
   ✓ шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   ✓ шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 0ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.1. Вывод verify_task (✔ Красный/Зелёный гейт, ✔ Capture, ✘ …, TASK DONE) → null 0ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.2. Строки ✔ / ✘ с отступом (пробелы, табуляция, CRLF) не читаются 0ms
   × шаг 9.60: parseTestSummary — строки ✔ / ✘ отчёта verify_task (§4.5) > 5.5. Строка verify_task и обычная строка «3 passed, 2 failed» в одном выводе → 3/2 (pytest/unittest без помех) 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.1. Команда verify_task с отчётом не попадает в testRuns 1ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed» 1ms
AssertionError: a3b4053d: оркестратор шаблона (запуск 1): node:test шага 0 виден; вывод verify_task — не прогон; «11 passed» и «17 passed» — числа сабов из ответов AOI → unverified: expected { testRuns: [ { …(4) }, …(2) ], …(1) } to deeply equal { …(2) }
AssertionError: e8bd3fe7: оркестратор шаблона (запуск 2): то же; «17 passed» contradicted → unverified (есть в ответе AOI): expected { …(2) } to deeply equal { testRuns: [ { …(4) } ], …(1) }
AssertionError: 75f19cba: саб-сборщик: прогоны node:test распознаны (11/6 вместо вложенных 0/3), verify_task — не прогон: expected { testRuns: [ { …(4) }, …(4) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(3) ], …(1) }
AssertionError: 27801a75: саб-сборщик (запуск 2): прогоны node:test, verify_task — не прогон: expected { testRuns: [ { …(4) }, …(3) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(2) ], …(1) }
AssertionError: 21b4b582: цена правки: «4615 passed» подтверждалось только строкой «Зелёный гейт» verify_task, свой вывод npm test обрезан → unverified: expected { testRuns: [ { …(4) }, …(5) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(4) ], …(1) }
AssertionError: 07945a80: builder AOI: прогоны из вывода verify_task убраны, заявления те же: expected { testRuns: [ { …(4) }, …(7) ], …(1) } to deeply equal { testRuns: [ { …(4) }, …(7) ], …(1) }
AssertionError: полный отчёт verify_task: expected { passed: 11, failed: 6, skipped: +0 } to be null
AssertionError: пробелы перед ✔: expected { passed: 11, failed: 6, skipped: +0 } to be null
AssertionError: строка ✔ выше обычной: expected { passed: 11, failed: 6, skipped: +0 } to deeply equal { passed: 3, failed: 2, skipped: +0 }
AssertionError: expected [ { stepIdx: 3, …(4) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 3, …(4) }, …(1) ] to deeply equal [ { stepIdx: 3, …(4) } ]
 Test Files  1 failed (1)
      Tests  11 failed | 24 passed (35)
--- tail ---
      "failed": 0,
      "passed": 17,
      "skipped": 3,
      "stepIdx": 3,
    },
+   {
+     "callId": "call_verify",
+     "failed": 6,
+     "passed": 11,
+     "skipped": 0,
+     "stepIdx": 5,
+   },
  ]
 ❯ src/analysis/runs960.test.ts:727:26
    725|     ];
    726|     const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    727|     expect(pkt.testRuns).toEqual([
       |                          ^
    728|       {
    729|         stepIdx: 3,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  1 failed (1)
      Tests  11 failed | 24 passed (35)
   Start at  22:19:01
   Duration  830ms (transform 236ms, setup 0ms, collect 310ms, tests 111ms, environment 0ms, prepare 109ms)
```

### RUN-9380 — MUT-003 restored
- Время: 2026-12-01T21:19:02.274Z · длительность 2.1s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9380.log` (sha256 870f991af0e25609)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 87ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:19:03
   Duration  974ms (transform 273ms, setup 0ms, collect 351ms, tests 87ms, environment 0ms, prepare 240ms)
```

### MUT-003 — итог: step-9.60 verify_task check/cross lines parsed
- HEAD: `81d617f`
- blob: `b5c70a8062d12103dd2bb3c9014ff33412c361fe`
- Файл: `src/analysis/audit.ts` (sha256: 03fe90fad692e653c8bc75829010203cde5bbce96e00811ab27da6014c271c38 · sha256 до/после: 03fe90fad692 / 03fe90fad692)
- Мутация: `if (VERIFY_TASK_LINE_RE.test(line)) {` → `if (false && VERIFY_TASK_LINE_RE.test(line)) {`
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Прогоны: baseline RUN-9378 (exit 0) · mutant RUN-9379 (exit 1) · restored RUN-9380 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 35 failed)**

### MUT-004 — step-9.60 todo excluded from skipped (начат)
### RUN-9381 — MUT-004 baseline
- Время: 2026-12-01T21:19:04.729Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9381.log` (sha256 79b1bc40d4ead345)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 69ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:19:05
   Duration  659ms (transform 188ms, setup 0ms, collect 250ms, tests 69ms, environment 0ms, prepare 109ms)
```

### RUN-9382 — MUT-004 mutant
- Время: 2026-12-01T21:19:06.573Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9382.log` (sha256 c3b5209a1c0edcb3)

```text
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.1. Полный итог spec и skipped = skipped + todo (в т. ч. только todo, ANSI, нули) 7ms
   × шаг 9.60: parseTestSummary — node:test (spec) (§4.2) > 2.2. Только pass или только fail → недостающее равно 0 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.1. Формат TAP (# pass, # fail, # skipped, # todo) и отсутствие pass/fail 1ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.2. Переносы CRLF (\r\n) и пробелы/табуляция после числа 0ms
   × шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.3. Несколько итогов в одном выводе → берётся последняя строка каждого слова 1ms
   ✓ шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   ✓ шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 0ms
   × шаг 9.60: buildAuditPacket — verify_task и прогон node:test (§4.6) > 6.2. Прогон node:test попадает в testRuns с точными числами и подтверждает заявление «17 passed» 1ms
AssertionError: полный spec-итог: expected { passed: 17, failed: 2, skipped: 3 } to deeply equal { passed: 17, failed: 2, skipped: 5 }
AssertionError: только fail + todo: expected { passed: +0, failed: 2, skipped: +0 } to deeply equal { passed: +0, failed: 2, skipped: 1 }
    290|     expect(parseTestSummary('ℹ fail 2\nℹ todo 1'), 'только fail + todo…
AssertionError: полный TAP-итог: expected { passed: 7, failed: 1, skipped: 1 } to deeply equal { passed: 7, failed: 1, skipped: 3 }
AssertionError: spec с CRLF и пробелами/табуляцией после числа: expected { passed: 11, failed: 2, skipped: 1 } to deeply equal { passed: 11, failed: 2, skipped: 4 }
    362|       parseTestSummary('ℹ pass 11   \t\r\nℹ fail 2 \r\nℹ skipped 1\t\r…
AssertionError: последняя строка берётся независимо по каждому слову: expected { passed: 17, failed: +0, skipped: 1 } to deeply equal { passed: 17, failed: +0, skipped: 3 }
AssertionError: expected [ { stepIdx: 3, …(4) } ] to deeply equal [ { stepIdx: 3, …(4) } ]
 Test Files  1 failed (1)
      Tests  6 failed | 29 passed (35)
--- tail ---
AssertionError: expected [ { stepIdx: 3, …(4) } ] to deeply equal [ { stepIdx: 3, …(4) } ]
- Expected
+ Received
  [
    {
      "callId": "call_node",
      "failed": 0,
      "passed": 17,
-     "skipped": 3,
+     "skipped": 1,
      "stepIdx": 3,
    },
  ]
 ❯ src/analysis/runs960.test.ts:727:26
    725|     ];
    726|     const pkt = buildAuditPacket(steps, DEFAULT_CFG);
    727|     expect(pkt.testRuns).toEqual([
       |                          ^
    728|       {
    729|         stepIdx: 3,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 29 passed (35)
   Start at  22:19:07
   Duration  730ms (transform 207ms, setup 0ms, collect 273ms, tests 86ms, environment 0ms, prepare 109ms)
```

### RUN-9383 — MUT-004 restored
- Время: 2026-12-01T21:19:08.417Z · длительность 1.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9383.log` (sha256 ff668b3229b26f66)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 95ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:19:09
   Duration  766ms (transform 237ms, setup 0ms, collect 319ms, tests 95ms, environment 0ms, prepare 99ms)
```

### MUT-004 — итог: step-9.60 todo excluded from skipped
- HEAD: `81d617f`
- blob: `b5c70a8062d12103dd2bb3c9014ff33412c361fe`
- Файл: `src/analysis/audit.ts` (sha256: 03fe90fad692e653c8bc75829010203cde5bbce96e00811ab27da6014c271c38 · sha256 до/после: 03fe90fad692 / 03fe90fad692)
- Мутация: `skipped: skipped + todo,` → `skipped: skipped + (todo * 0),`
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Прогоны: baseline RUN-9381 (exit 0) · mutant RUN-9382 (exit 1) · restored RUN-9383 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 35 failed)**

### MUT-005 — step-9.60 rule 1.3 disabled (начат)
### RUN-9384 — MUT-005 baseline
- Время: 2026-12-01T21:19:10.479Z · длительность 1.7s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9384.log` (sha256 ba7b5d68760d4e54)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 70ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:19:11
   Duration  690ms (transform 191ms, setup 0ms, collect 252ms, tests 70ms, environment 0ms, prepare 82ms)
```

### RUN-9385 — MUT-005 mutant
- Время: 2026-12-01T21:19:12.269Z · длительность 1.7s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9385.log` (sha256 f217d91095cb7504)

```text
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.a3b4053d: testRuns и test_count совпадают с after (и отличаются от before) 28ms
   × шаг 9.60: реальные данные tests/fixtures/runs960_real.json (§4.1) > 1.1.e8bd3fe7: testRuns и test_count совпадают с after (и отличаются от before) 6ms
   ✓ шаг 9.60: parseTestSummary — node:test TAP, CRLF, пробелы, несколько итогов, отступ, хвост (§4.3) > 3.5. Лишний текст после числа (ℹ pass 5 tests и т. п.) не считается итогом 0ms
   ✓ шаг 9.60: parseTestSummary — приоритет node:test (§4.4) > 4.3. Вывод со строкой «5 passed, 1 failed» и строками ℹ pass 9 / ℹ fail 0 → выбирается node:test (9/0) 0ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.1. Свои прогоны (4 passed), заявление «17 passed», текст в ответе call_mcp_tool сервера aoi → unverified с шагом первого ответа 1ms
   × шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения 1ms
AssertionError: a3b4053d: оркестратор шаблона (запуск 1): node:test шага 0 виден; вывод verify_task — не прогон; «11 passed» и «17 passed» — числа сабов из ответов AOI → unverified: expected { …(2) } to deeply equal { …(2) }
AssertionError: e8bd3fe7: оркестратор шаблона (запуск 2): то же; «17 passed» contradicted → unverified (есть в ответе AOI): expected { testRuns: [ { …(4) } ], …(1) } to deeply equal { testRuns: [ { …(4) } ], …(1) }
AssertionError: expected [ { text: '17 passed', …(2) } ] to deeply equal [ { text: '17 passed', …(2) } ]
AssertionError: expected [ { text: '17 passed', …(2) } ] to deeply equal [ { text: '17 passed', …(2) } ]
 Test Files  1 failed (1)
      Tests  4 failed | 31 passed (35)
--- tail ---
 FAIL  src/analysis/runs960.test.ts > шаг 9.60: buildAuditPacket — число тестов из ответа AOI (§1.3, §4.7) > 7.3. Ответ AOI сохранён в файл («saved to: …») и прочитан read_file → unverified с шагом чтения
AssertionError: expected [ { text: '17 passed', …(2) } ] to deeply equal [ { text: '17 passed', …(2) } ]
- Expected
+ Received
  [
    {
-     "detail": "Есть в ответе AOI (шаг 7): заявление о проверяемой сессии",
-     "status": "unverified",
+     "detail": "В прогонах: 4",
+     "status": "contradicted",
      "text": "17 passed",
    },
  ]
 ❯ src/analysis/runs960.test.ts:882:81
    880|       finalStep(8, 'У саба 17 passed.'),
    881|     ];
    882|     expect(extractOutcome(buildAuditPacket(savedRead, DEFAULT_CFG)).te…
       |                                                                                 ^
    883|       {
    884|         text: '17 passed',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 31 passed (35)
   Start at  22:19:13
   Duration  721ms (transform 214ms, setup 0ms, collect 281ms, tests 83ms, environment 0ms, prepare 103ms)
```

### RUN-9386 — MUT-005 restored
- Время: 2026-12-01T21:19:14.076Z · длительность 1.7s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9386.log` (sha256 d1761f5bed98a9fa)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/runs960.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/runs960.test.ts (35 tests) 76ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  22:19:14
   Duration  722ms (transform 215ms, setup 0ms, collect 282ms, tests 76ms, environment 0ms, prepare 102ms)
```

### MUT-005 — итог: step-9.60 rule 1.3 disabled
- HEAD: `81d617f`
- blob: `b5c70a8062d12103dd2bb3c9014ff33412c361fe`
- Файл: `src/analysis/audit.ts` (sha256: 03fe90fad692e653c8bc75829010203cde5bbce96e00811ab27da6014c271c38 · sha256 до/после: 03fe90fad692 / 03fe90fad692)
- Мутация: `(claim.kind !== 'test_count' && !AOI_QUOTABLE_CLAIM_DETAILS.has(claim.detail))` → `!AOI_QUOTABLE_CLAIM_DETAILS.has(claim.detail)`
- Команда: `npm test -- --run src/analysis/runs960.test.ts`
- Прогоны: baseline RUN-9384 (exit 0) · mutant RUN-9385 (exit 1) · restored RUN-9386 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 35 failed)**

### RUN-9387 — capture UNIT_RESULTS.md
- Время: 2026-12-01T21:19:29.560Z · длительность 161.2s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9387.log` (sha256 5f4869b014af334c)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  353ms
 Test Files  289 passed (289)
      Tests  4736 passed (4736)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  17574ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2622ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  13385ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5598ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7676ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4059ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3893ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1298ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1005ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4036ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4080ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4252ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  688ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  741ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  803ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  777ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  828ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  754ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  618ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  701ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  368ms
 Test Files  289 passed (289)
      Tests  4736 passed (4736)
   Start at  22:19:30
   Duration  160.21s (transform 17.47s, setup 0ms, collect 61.26s, tests 522.47s, environment 128.94s, prepare 49.34s)
```

### RUN-9388 — capture RUST_RESULTS.md
- Время: 2026-12-01T21:22:10.873Z · длительность 6.8s
- HEAD: `81d617f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9388.log` (sha256 ebb0127a46ff4f93)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.88s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.80s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9389 — step-9.60 verify_task
- Время: 2026-12-01T21:23:05.421Z · длительность 0.8s
- HEAD: `87fb410` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base e77744c`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9389.log` (sha256 52bbce2e47c12e0b)

```text
Задача e77744c..87fb410 · последний коммит с кодом 81d617f
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-9362 на e95d77a: exit 1, 4698 passed, 38 failed
✔ Зелёный гейт [UNIT]: RUN-9371 на 81d617f: 4736 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9369 на 81d617f: exit 0
✔ Обязательная команда «npm run build»: RUN-9370 на 81d617f: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9387 на 81d617f: 4736 passed, 0 failed
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 (5/4 разных KILLED на текущей версии, на 81d617f: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 31
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

