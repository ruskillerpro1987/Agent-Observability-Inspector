# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-26T04:15:51.844Z, HEAD `a9d8da6`

### RUN-899 — typecheck
- Время: 2026-10-26T04:18:08.980Z · длительность 2.0s
- HEAD: `a9d8da6` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 2
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-899.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-900 — vitest
- Время: 2026-10-26T04:18:14.261Z · длительность 3.2s
- HEAD: `a9d8da6` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-900.log` (sha256 d700facdfae2599b)

```text
 Test Files  8 passed (8)
      Tests  103 passed (103)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (10 tests) 347ms
 Test Files  8 passed (8)
      Tests  103 passed (103)
   Start at  05:18:15
   Duration  2.25s (transform 501ms, setup 0ms, collect 1.13s, tests 403ms, environment 839ms, prepare 1.25s)
```

### RUN-901 — build
- Время: 2026-10-26T04:18:23.584Z · длительность 2.7s
- HEAD: `a9d8da6` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 2
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-901.log` (sha256 9b85b7f494832dd2)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 31 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/index-DeMoYlQf.js  225.53 kB │ gzip: 70.34 kB
✓ built in 784ms
```

### RUN-902 — cargo test
- Время: 2026-10-26T04:18:29.537Z · длительность 14.8s
- HEAD: `a9d8da6` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-902.log` (sha256 daff6d548a901ce1)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-de663f95552b024d.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — reset listEpoch reset to 0 (начат)
### RUN-903 — MUT-001 baseline
- Время: 2026-10-26T04:20:16.378Z · длительность 1.9s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-903.log` (sha256 d4c1532a581da9ef)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:17
   Duration  655ms (transform 114ms, setup 0ms, collect 135ms, tests 15ms, environment 0ms, prepare 223ms)
```

### RUN-904 — MUT-001 mutant
- Время: 2026-10-26T04:20:18.438Z · длительность 1.9s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-904.log` (sha256 6cbed3fb66fcbf58)

```text
   × useSessionStore: детали сессии и Epoch Guard > D12: reset не обнуляет эпохи (иначе старые промисы могли бы «совпасть»), а увеличивает их 7ms
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ useSessionStore: детали сессии и Epoch Guard > D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D15: перезагрузка списка не отменяет загрузку деталей, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D16: выбор сессии не отменяет загрузку списка, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D17: после ошибки новый выбор очищает ошибку 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D18: актуальная ошибка B не затирается запоздавшим успехом A 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D12: reset не обнуляет эпохи (иначе старые промисы могли бы «совпасть»), а увеличивает их
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ src/store/useSessionStore.test.ts:440:28
    438|     const r0 = st().requestEpoch;
    439|     st().reset();
    440|     expect(st().listEpoch).toBe(l0 + 1);
       |                            ^
    441|     expect(st().requestEpoch).toBe(r0 + 1);
    442|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:20:19
   Duration  607ms (transform 95ms, setup 0ms, collect 118ms, tests 19ms, environment 0ms, prepare 115ms)
```

### RUN-905 — MUT-001 restored
- Время: 2026-10-26T04:20:20.476Z · длительность 1.8s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-905.log` (sha256 85d0640acdfcf26b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 12ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:21
   Duration  526ms (transform 93ms, setup 0ms, collect 114ms, tests 12ms, environment 0ms, prepare 155ms)
```

### MUT-001 — итог: reset listEpoch reset to 0
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `listEpoch: get().listEpoch + 1,` → `listEpoch: 0,`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-903 (exit 0) · mutant RUN-904 (exit 1) · restored RUN-905 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-002 — loadSessions remove epoch guard on success (начат)
### RUN-906 — MUT-002 baseline
- Время: 2026-10-26T04:20:38.971Z · длительность 1.4s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-906.log` (sha256 6f2df4891a780b16)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 9ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:39
   Duration  418ms (transform 73ms, setup 0ms, collect 94ms, tests 9ms, environment 0ms, prepare 103ms)
```

### RUN-907 — MUT-002 mutant
- Время: 2026-10-26T04:20:40.482Z · длительность 1.4s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-907.log` (sha256 3b4c87b62e90ef4e)

```text
   × useSessionStore: список сессий > L8: два запроса списка, второй завершился раньше первого: побеждает последний ЗАПРОШЕННЫЙ 8ms
   × useSessionStore: список сессий > L9: устаревший успех не завершает загрузку и не подменяет данные, пока нет ответа на последний запрос 1ms
   × useSessionStore: список сессий > L12: актуальная ошибка не затирается запоздавшим успехом более старого запроса 1ms
   × useSessionStore: детали сессии и Epoch Guard > D11: reset отбрасывает ответы и списка, и деталей, которые были в пути 1ms
AssertionError: expected { sessions: [ { …(10) } ], …(2) } to be { sessions: [ { …(10) } ], …(2) } // Object.is equality
AssertionError: expected 'success' to be 'loading' // Object.is equality
AssertionError: expected 'success' to be 'error' // Object.is equality
AssertionError: expected { sessions: [ { …(10) } ], …(2) } to be null
 Test Files  1 failed (1)
      Tests  4 failed | 30 passed (34)
--- tail ---
      "cascade_id": "a",
      "child_ids": [],
      "db_modified_unix_ms": 1,
      "db_size_bytes": 1,
      "has_brain_dir": false,
      "has_database": true,
      "parent_cascade_id": null,
      "parent_missing": false,
      "subagent": null,
      "trajectory_id": null,
    },
  ],
}
 ❯ src/store/useSessionStore.test.ts:429:23
    427|     dd.resolve(makeDetails('A'));
    428|     await Promise.all([pl, pd]);
    429|     expect(st().list).toBeNull();
       |                       ^
    430|     expect(st().listStatus).toBe('idle');
    431|     expect(st().details).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 30 passed (34)
   Start at  05:20:41
   Duration  452ms (transform 78ms, setup 0ms, collect 96ms, tests 19ms, environment 0ms, prepare 131ms)
```

### RUN-908 — MUT-002 restored
- Время: 2026-10-26T04:20:42.037Z · длительность 1.5s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-908.log` (sha256 2cede5e854a7c7a9)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 10ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:42
   Duration  502ms (transform 92ms, setup 0ms, collect 114ms, tests 10ms, environment 0ms, prepare 128ms)
```

### MUT-002 — итог: loadSessions remove epoch guard on success
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `      const list = await listAntigravitySessions(roots);
      if (get().listEpoch !== epoch) {
        return;
      }
      set({
        list,` → `      const list = await listAntigravitySessions(roots);
      set({
        list,`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-906 (exit 0) · mutant RUN-907 (exit 1) · restored RUN-908 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 34 failed)**

### MUT-003 — loadSessions remove epoch guard on error (начат)
### RUN-909 — MUT-003 baseline
- Время: 2026-10-26T04:20:55.123Z · длительность 1.5s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-909.log` (sha256 f8ea1d4465087d16)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 9ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:55
   Duration  470ms (transform 87ms, setup 0ms, collect 108ms, tests 9ms, environment 0ms, prepare 114ms)
```

### RUN-910 — MUT-003 mutant
- Время: 2026-10-26T04:20:56.705Z · длительность 1.5s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-910.log` (sha256 a52cf2ffb1e7f872)

```text
   × useSessionStore: список сессий > L10: устаревшая ошибка не портит успешный результат и не показывается 8ms
   × useSessionStore: список сессий > L11: устаревшая ошибка не меняет статус loading, пока последний запрос в пути 1ms
AssertionError: expected 'error' to be 'success' // Object.is equality
AssertionError: expected 'error' to be 'loading' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "error"
 ❯ src/store/useSessionStore.test.ts:226:29
    224|     d1.reject(new Error('stale failure'));
    225|     await p1;
    226|     expect(st().listStatus).toBe('success');
       |                             ^
    227|     expect(st().listError).toBeNull();
    228|     expect(st().list).toBe(fresh);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: список сессий > L11: устаревшая ошибка не меняет статус loading, пока последний запрос в пути
AssertionError: expected 'error' to be 'loading' // Object.is equality
Expected: "loading"
Received: "error"
 ❯ src/store/useSessionStore.test.ts:239:29
    237|     d1.reject(new Error('stale failure'));
    238|     await p1;
    239|     expect(st().listStatus).toBe('loading');
       |                             ^
    240|     expect(st().listError).toBeNull();
    241|     d2.resolve(makeList('ok'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:20:57
   Duration  501ms (transform 88ms, setup 0ms, collect 106ms, tests 19ms, environment 0ms, prepare 137ms)
```

### RUN-911 — MUT-003 restored
- Время: 2026-10-26T04:20:58.353Z · длительность 1.5s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-911.log` (sha256 20c79ced6f1cd1ca)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 12ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:20:59
   Duration  489ms (transform 84ms, setup 0ms, collect 107ms, tests 12ms, environment 0ms, prepare 119ms)
```

### MUT-003 — итог: loadSessions remove epoch guard on error
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `    } catch (err: unknown) {
      if (get().listEpoch !== epoch) {
        return;
      }
      set({
        listStatus: 'error',` → `    } catch (err: unknown) {
      set({
        listStatus: 'error',`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-909 (exit 0) · mutant RUN-910 (exit 1) · restored RUN-911 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-004 — selectSession remove epoch guard on success (начат)
### RUN-912 — MUT-004 baseline
- Время: 2026-10-26T04:21:23.115Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-912.log` (sha256 bc77b157e6f8ac72)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:21:24
   Duration  618ms (transform 149ms, setup 0ms, collect 183ms, tests 19ms, environment 0ms, prepare 144ms)
```

### RUN-913 — MUT-004 mutant
- Время: 2026-10-26T04:21:25.400Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-913.log` (sha256 9fe78266559a46d9)

```text
   × useSessionStore: детали сессии и Epoch Guard > D2: быстрое переключение A -> B, ответ B пришёл раньше A: остаются данные B 8ms
   × useSessionStore: детали сессии и Epoch Guard > D3: запоздавший успех A до ответа B не показывается и не завершает загрузку 1ms
   × useSessionStore: детали сессии и Epoch Guard > D8: повторный выбор того же id: побеждает последний запрос, а не последний ответ 1ms
   × useSessionStore: детали сессии и Epoch Guard > D9: clearSelection отбрасывает ответ, который был в пути 0ms
   × useSessionStore: детали сессии и Epoch Guard > D11: reset отбрасывает ответы и списка, и деталей, которые были в пути 0ms
   × useSessionStore: детали сессии и Epoch Guard > D18: актуальная ошибка B не затирается запоздавшим успехом A 1ms
   × useSessionStore: детали сессии и Epoch Guard > D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C 0ms
AssertionError: expected { cascade_id: 'A', …(5) } to be { cascade_id: 'B', …(5) } // Object.is equality
AssertionError: expected { cascade_id: 'A', …(5) } to be null
AssertionError: expected { cascade_id: 'A', …(5) } to be { cascade_id: 'A', …(5) } // Object.is equality
AssertionError: expected { cascade_id: 'A', …(5) } to be null
AssertionError: expected { cascade_id: 'A', …(5) } to be null
AssertionError: expected 'success' to be 'error' // Object.is equality
AssertionError: expected 'B' to be 'C' // Object.is equality
 Test Files  1 failed (1)
      Tests  7 failed | 27 passed (34)
--- tail ---
Received: "success"
 ❯ src/store/useSessionStore.test.ts:517:32
    515|     dA.resolve(makeDetails('A'));
    516|     await pA;
    517|     expect(st().detailsStatus).toBe('error');
       |                                ^
    518|     expect(st().details).toBeNull();
    519|     expect(st().detailsError).toEqual({ message: 'B failed', code: 'db…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C
AssertionError: expected 'B' to be 'C' // Object.is equality
Expected: "C"
Received: "B"
 ❯ src/store/useSessionStore.test.ts:541:38
    539|     await Promise.all([pA, pB, pC]);
    540|     expect(st().selectedId).toBe('C');
    541|     expect(st().details?.cascade_id).toBe('C');
       |                                      ^
    542|     expect(st().detailsStatus).toBe('success');
    543|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 27 passed (34)
   Start at  05:21:26
   Duration  550ms (transform 85ms, setup 0ms, collect 104ms, tests 21ms, environment 0ms, prepare 125ms)
```

### RUN-914 — MUT-004 restored
- Время: 2026-10-26T04:21:27.209Z · длительность 2.0s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-914.log` (sha256 619ab4a9317d3fc9)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 9ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:21:28
   Duration  708ms (transform 91ms, setup 0ms, collect 113ms, tests 9ms, environment 0ms, prepare 159ms)
```

### MUT-004 — итог: selectSession remove epoch guard on success
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `    try {
      const details = await loadSessionDetails(id, roots);
      if (get().requestEpoch !== epoch) {
        return;
      }
      if (details.cascade_id !== id) {` → `    try {
      const details = await loadSessionDetails(id, roots);
      if (details.cascade_id !== id) {`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-912 (exit 0) · mutant RUN-913 (exit 1) · restored RUN-914 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 34 failed)**

### MUT-005 — selectSession remove epoch guard on error (начат)
### RUN-915 — MUT-005 baseline
- Время: 2026-10-26T04:21:40.834Z · длительность 1.5s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-915.log` (sha256 17e458e5ad042c8f)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 10ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:21:41
   Duration  470ms (transform 82ms, setup 0ms, collect 102ms, tests 10ms, environment 0ms, prepare 120ms)
```

### RUN-916 — MUT-005 mutant
- Время: 2026-10-26T04:21:42.436Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-916.log` (sha256 ddb3c220394567e0)

```text
   × useSessionStore: детали сессии и Epoch Guard > D4: запоздавшая ошибка A после успеха B игнорируется 8ms
   × useSessionStore: детали сессии и Epoch Guard > D5: запоздавшая ошибка A, пока B ещё грузится, не переводит стор в error 1ms
   × useSessionStore: детали сессии и Epoch Guard > D10: clearSelection отбрасывает и ошибку, которая была в пути 0ms
AssertionError: expected 'error' to be 'success' // Object.is equality
AssertionError: expected 'error' to be 'loading' // Object.is equality
AssertionError: expected 'error' to be 'idle' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
--- tail ---
Received: "error"
 ❯ src/store/useSessionStore.test.ts:339:32
    337|     dA.reject(new Error('A failed'));
    338|     await pA;
    339|     expect(st().detailsStatus).toBe('loading');
       |                                ^
    340|     expect(st().detailsError).toBeNull();
    341|     dB.resolve(makeDetails('B'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D10: clearSelection отбрасывает и ошибку, которая была в пути
AssertionError: expected 'error' to be 'idle' // Object.is equality
Expected: "idle"
Received: "error"
 ❯ src/store/useSessionStore.test.ts:405:32
    403|     d.reject(new Error('late'));
    404|     await p;
    405|     expect(st().detailsStatus).toBe('idle');
       |                                ^
    406|     expect(st().detailsError).toBeNull();
    407|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
   Start at  05:21:43
   Duration  598ms (transform 126ms, setup 0ms, collect 159ms, tests 22ms, environment 0ms, prepare 133ms)
```

### RUN-917 — MUT-005 restored
- Время: 2026-10-26T04:21:44.295Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-917.log` (sha256 c6c24454da9898e6)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 10ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:21:45
   Duration  726ms (transform 122ms, setup 0ms, collect 145ms, tests 10ms, environment 0ms, prepare 204ms)
```

### MUT-005 — итог: selectSession remove epoch guard on error
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `    } catch (err: unknown) {
      if (get().requestEpoch !== epoch) {
        return;
      }
      set({
        details: null,
        detailsStatus: 'error',` → `    } catch (err: unknown) {
      set({
        details: null,
        detailsStatus: 'error',`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-915 (exit 0) · mutant RUN-916 (exit 1) · restored RUN-917 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 34 failed)**

### MUT-006 — clearSelection remove requestEpoch bump (начат)
### RUN-918 — MUT-006 baseline
- Время: 2026-10-26T04:21:56.850Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-918.log` (sha256 448b2dc7eadc98cd)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 13ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:21:58
   Duration  749ms (transform 123ms, setup 0ms, collect 153ms, tests 13ms, environment 0ms, prepare 206ms)
```

### RUN-919 — MUT-006 mutant
- Время: 2026-10-26T04:21:59.170Z · длительность 3.0s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-919.log` (sha256 0eb41b610ecd6b27)

```text
   × useSessionStore: детали сессии и Epoch Guard > D9: clearSelection отбрасывает ответ, который был в пути 9ms
   × useSessionStore: детали сессии и Epoch Guard > D10: clearSelection отбрасывает и ошибку, которая была в пути 3ms
   × useSessionStore: детали сессии и Epoch Guard > D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch 2ms
AssertionError: expected { cascade_id: 'A', …(5) } to be null
AssertionError: expected 'error' to be 'idle' // Object.is equality
AssertionError: expected 51 to be 52 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
--- tail ---
    403|     d.reject(new Error('late'));
    404|     await p;
    405|     expect(st().detailsStatus).toBe('idle');
       |                                ^
    406|     expect(st().detailsError).toBeNull();
    407|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch
AssertionError: expected 51 to be 52 // Object.is equality
- Expected
+ Received
- 52
+ 51
 ❯ src/store/useSessionStore.test.ts:462:31
    460|     expect(st().requestEpoch).toBe(r0 + 1);
    461|     st().clearSelection();
    462|     expect(st().requestEpoch).toBe(r0 + 2);
       |                               ^
    463|     expect(st().listEpoch).toBe(l0);
    464|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
   Start at  05:22:01
   Duration  809ms (transform 126ms, setup 0ms, collect 154ms, tests 29ms, environment 0ms, prepare 195ms)
```

### RUN-920 — MUT-006 restored
- Время: 2026-10-26T04:22:02.342Z · длительность 2.4s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-920.log` (sha256 3973a43ec6eeb5ba)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:22:03
   Duration  724ms (transform 123ms, setup 0ms, collect 159ms, tests 15ms, environment 0ms, prepare 141ms)
```

### MUT-006 — итог: clearSelection remove requestEpoch bump
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `  clearSelection: () => {
    set({
      requestEpoch: get().requestEpoch + 1,
      selectedId: null,` → `  clearSelection: () => {
    set({
      selectedId: null,`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-918 (exit 0) · mutant RUN-919 (exit 1) · restored RUN-920 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 34 failed)**

### MUT-007 — reset zero epochs instead of increment (начат)
### RUN-921 — MUT-007 baseline
- Время: 2026-10-26T04:22:30.742Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-921.log` (sha256 911e26ff84b3d599)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 10ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:22:31
   Duration  556ms (transform 89ms, setup 0ms, collect 111ms, tests 10ms, environment 0ms, prepare 156ms)
```

### RUN-922 — MUT-007 mutant
- Время: 2026-10-26T04:22:32.506Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-922.log` (sha256 ddad4d0697832f74)

```text
   × useSessionStore: детали сессии и Epoch Guard > D12: reset не обнуляет эпохи (иначе старые промисы могли бы «совпасть»), а увеличивает их 9ms
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ useSessionStore: детали сессии и Epoch Guard > D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D15: перезагрузка списка не отменяет загрузку деталей, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D16: выбор сессии не отменяет загрузку списка, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D17: после ошибки новый выбор очищает ошибку 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D18: актуальная ошибка B не затирается запоздавшим успехом A 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D12: reset не обнуляет эпохи (иначе старые промисы могли бы «совпасть»), а увеличивает их
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ src/store/useSessionStore.test.ts:440:28
    438|     const r0 = st().requestEpoch;
    439|     st().reset();
    440|     expect(st().listEpoch).toBe(l0 + 1);
       |                            ^
    441|     expect(st().requestEpoch).toBe(r0 + 1);
    442|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:22:33
   Duration  769ms (transform 126ms, setup 0ms, collect 159ms, tests 25ms, environment 0ms, prepare 176ms)
```

### RUN-923 — MUT-007 restored
- Время: 2026-10-26T04:22:34.842Z · длительность 2.1s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-923.log` (sha256 b26fdedafe9d562c)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 11ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:22:36
   Duration  667ms (transform 91ms, setup 0ms, collect 112ms, tests 11ms, environment 0ms, prepare 106ms)
```

### MUT-007 — итог: reset zero epochs instead of increment
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `  reset: () => {
    set({
      list: null,
      listStatus: 'idle',
      listError: null,
      listEpoch: get().listEpoch + 1,
      selectedId: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
      requestEpoch: get().requestEpoch + 1,
    });
  },` → `  reset: () => {
    set({
      list: null,
      listStatus: 'idle',
      listError: null,
      listEpoch: 0,
      selectedId: null,
      details: null,
      detailsStatus: 'idle',
      detailsError: null,
      requestEpoch: 0,
    });
  },`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-921 (exit 0) · mutant RUN-922 (exit 1) · restored RUN-923 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-008 — selectSession remove response_mismatch check (начат)
### RUN-924 — MUT-008 baseline
- Время: 2026-10-26T04:23:01.589Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-924.log` (sha256 49a9a3370242742c)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 11ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:23:02
   Duration  579ms (transform 99ms, setup 0ms, collect 129ms, tests 11ms, environment 0ms, prepare 139ms)
```

### RUN-925 — MUT-008 mutant
- Время: 2026-10-26T04:23:03.386Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-925.log` (sha256 34777253296dc93c)

```text
   × useSessionStore: детали сессии и Epoch Guard > D13: ответ сервера с чужим cascade_id (актуальный запрос) = ошибка response_mismatch 8ms
AssertionError: expected 'success' to be 'error' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   × useSessionStore: детали сессии и Epoch Guard > D13: ответ сервера с чужим cascade_id (актуальный запрос) = ошибка response_mismatch 8ms
     → expected 'success' to be 'error' // Object.is equality
   ✓ useSessionStore: детали сессии и Epoch Guard > D14: requestEpoch растёт ровно на 1 за selectSession и за clearSelection и не трогает listEpoch 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D15: перезагрузка списка не отменяет загрузку деталей, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D16: выбор сессии не отменяет загрузку списка, которая в пути 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D17: после ошибки новый выбор очищает ошибку 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D18: актуальная ошибка B не затирается запоздавшим успехом A 0ms
   ✓ useSessionStore: детали сессии и Epoch Guard > D19: тройное переключение A -> B -> C, ответы в порядке C, A, B: остаётся C 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/store/useSessionStore.test.ts > useSessionStore: детали сессии и Epoch Guard > D13: ответ сервера с чужим cascade_id (актуальный запрос) = ошибка response_mismatch
AssertionError: expected 'success' to be 'error' // Object.is equality
Expected: "error"
Received: "success"
 ❯ src/store/useSessionStore.test.ts:447:32
    445|     detailsMock.mockResolvedValueOnce(makeDetails('B'));
    446|     await st().selectSession('A');
    447|     expect(st().detailsStatus).toBe('error');
       |                                ^
    448|     expect(st().details).toBeNull();
    449|     expect(st().detailsError).toEqual({
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:23:04
   Duration  586ms (transform 114ms, setup 0ms, collect 139ms, tests 20ms, environment 0ms, prepare 156ms)
```

### RUN-926 — MUT-008 restored
- Время: 2026-10-26T04:23:05.186Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-926.log` (sha256 ccade01d7e09b75d)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 10ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:23:06
   Duration  570ms (transform 96ms, setup 0ms, collect 123ms, tests 10ms, environment 0ms, prepare 125ms)
```

### MUT-008 — итог: selectSession remove response_mismatch check
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `      if (details.cascade_id !== id) {
        set({
          details: null,
          detailsStatus: 'error',
          detailsError: {
            message: 'session response mismatch: requested ${id}, got ${details.cascade_id}',
            code: 'response_mismatch',
          },
        });
        return;
      }` → `      if (false as boolean) {
        set({
          details: null,
          detailsStatus: 'error',
          detailsError: {
            message: 'session response mismatch: requested ${id}, got ${details.cascade_id}',
            code: 'response_mismatch',
          },
        });
        return;
      }`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-924 (exit 0) · mutant RUN-925 (exit 1) · restored RUN-926 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-009 — selectSession do not clear details on start (начат)
### RUN-927 — MUT-009 baseline
- Время: 2026-10-26T04:23:18.855Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-927.log` (sha256 c67c455c8eb50eda)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 14ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:23:19
   Duration  564ms (transform 95ms, setup 0ms, collect 122ms, tests 14ms, environment 0ms, prepare 115ms)
```

### RUN-928 — MUT-009 mutant
- Время: 2026-10-26T04:23:20.644Z · длительность 1.8s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-928.log` (sha256 935966042df65e4c)

```text
   × useSessionStore: детали сессии и Epoch Guard > D7: выбор другой сессии сразу очищает данные прошлой (нет чужих данных под новым id) 7ms
AssertionError: expected { cascade_id: 'A', …(5) } to be null
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
{
  "cascade_id": "A",
  "parent_cascade_id": null,
  "parent_missing": false,
  "step_count": 5,
  "steps": [],
  "trajectory": {
    "cascade_id": "A",
    "source": 1,
    "trajectory_id": "traj-A",
    "trajectory_type": 4,
  },
}
 ❯ src/store/useSessionStore.test.ts:363:26
    361|     const pB = st().selectSession('B');
    362|     expect(st().selectedId).toBe('B');
    363|     expect(st().details).toBeNull();
       |                          ^
    364|     expect(st().detailsStatus).toBe('loading');
    365|     dB.resolve(makeDetails('B'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:23:21
   Duration  590ms (transform 87ms, setup 0ms, collect 109ms, tests 17ms, environment 0ms, prepare 152ms)
```

### RUN-929 — MUT-009 restored
- Время: 2026-10-26T04:23:22.511Z · длительность 1.8s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-929.log` (sha256 ecc4c93bfcefcfb8)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/store/useSessionStore.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:23:23
   Duration  579ms (transform 111ms, setup 0ms, collect 135ms, tests 15ms, environment 0ms, prepare 134ms)
```

### MUT-009 — итог: selectSession do not clear details on start
- HEAD: `7b85f46`
- blob: `5bf147cebdf372a299aeedab6f349183bc70a1cd`
- Файл: `src/store/useSessionStore.ts` (sha256: 0cb3957955cedaaf940d547b02d2064ae43de22c6c5fdb6d129455e35292e906 · sha256 до/после: 0cb3957955ce / 0cb3957955ce)
- Мутация: `  selectSession: async (id: string, roots?: string[]) => {
    const epoch = get().requestEpoch + 1;
    set({
      requestEpoch: epoch,
      selectedId: id,
      details: null,
      detailsStatus: 'loading',
      detailsError: null,
    });` → `  selectSession: async (id: string, roots?: string[]) => {
    const epoch = get().requestEpoch + 1;
    set({
      requestEpoch: epoch,
      selectedId: id,
      detailsStatus: 'loading',
      detailsError: null,
    });`
- Команда: `npm test -- --run src/store/useSessionStore.test.ts`
- Прогоны: baseline RUN-927 (exit 0) · mutant RUN-928 (exit 1) · restored RUN-929 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-010 — normalizeIpcError lose error code (начат)
### RUN-930 — MUT-010 baseline
- Время: 2026-10-26T04:23:35.160Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-930.log` (sha256 8b27d1f7ee920849)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 11ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:23:36
   Duration  708ms (transform 78ms, setup 0ms, collect 90ms, tests 11ms, environment 0ms, prepare 187ms)
```

### RUN-931 — MUT-010 mutant
- Время: 2026-10-26T04:23:37.477Z · длительность 2.3s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-931.log` (sha256 af987b558549347b)

```text
   × нормализация ошибок команд > E: list: объект {message, code} 7ms
   × нормализация ошибок команд > E: details: объект {message, code} 1ms
AssertionError: expected null to be 'session_not_found' // Object.is equality
AssertionError: expected null to be 'session_not_found' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 33 passed (35)
--- tail ---
    105|       expect(e).toBeInstanceOf(Error);
    106|       expect((e as IpcCommandError).message).toBe(message);
    107|       expect((e as IpcCommandError).code).toBe(code);
       |                                           ^
    108|     });
    109| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/services/ipcClient.sessions.test.ts > нормализация ошибок команд > E: details: объект {message, code}
AssertionError: expected null to be 'session_not_found' // Object.is equality
- Expected: 
"session_not_found"
+ Received: 
null
 ❯ src/services/ipcClient.sessions.test.ts:115:43
    113|       expect(e).toBeInstanceOf(IpcCommandError);
    114|       expect((e as IpcCommandError).message).toBe(message);
    115|       expect((e as IpcCommandError).code).toBe(code);
       |                                           ^
    116|     });
    117|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 33 passed (35)
   Start at  05:23:38
   Duration  695ms (transform 72ms, setup 0ms, collect 84ms, tests 20ms, environment 0ms, prepare 219ms)
```

### RUN-932 — MUT-010 restored
- Время: 2026-10-26T04:23:39.901Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-932.log` (sha256 1419231f3891a310)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 9ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:23:40
   Duration  508ms (transform 56ms, setup 0ms, collect 69ms, tests 9ms, environment 0ms, prepare 107ms)
```

### MUT-010 — итог: normalizeIpcError lose error code
- HEAD: `7b85f46`
- blob: `3f05f6ffd4417b713872f6df829447939f829258`
- Файл: `src/services/ipcClient.ts` (sha256: 814003db223062e1d0445048c761dbe3e81a4c057fd91669adbc41e5e01148a9 · sha256 до/после: 814003db2230 / 814003db2230)
- Мутация: `      const code =
        'code' in err && typeof (err as { code: unknown }).code === 'string'
          ? (err as { code: string }).code
          : null;
      return new IpcCommandError((err as { message: string }).message, code);` → `      return new IpcCommandError((err as { message: string }).message, null);`
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Прогоны: baseline RUN-930 (exit 0) · mutant RUN-931 (exit 1) · restored RUN-932 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 35 failed)**

### MUT-011 — loadSessionDetails snake_case session_id (начат)
### RUN-933 — MUT-011 baseline
- Время: 2026-10-26T04:23:52.668Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-933.log` (sha256 35f4759d9685c65c)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 12ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:23:53
   Duration  544ms (transform 70ms, setup 0ms, collect 79ms, tests 12ms, environment 0ms, prepare 157ms)
```

### RUN-934 — MUT-011 mutant
- Время: 2026-10-26T04:23:54.510Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-934.log` (sha256 e3ba75c4e3a51271)

```text
   × loadSessionDetails > I5: аргументы Tauri: sessionId (camelCase!) и roots: null 9ms
   × loadSessionDetails > I6: roots передаются как есть 1ms
   × loadSessionDetails > I7: id не модифицируется (без trim/lowercase/кодирования) 1ms
AssertionError: expected [ 'load_session_details', …(1) ] to deeply equal [ 'load_session_details', …(1) ]
AssertionError: expected { session_id: 'abc', roots: [ 'R1' ] } to deeply equal { sessionId: 'abc', roots: [ 'R1' ] }
AssertionError: expected undefined to be ' ../Weird ID ' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 32 passed (35)
--- tail ---
     67|     invokeMock.mockResolvedValueOnce({});
     68|     await loadSessionDetails('abc', ['R1']);
     69|     expect(invokeMock.mock.calls[0][1]).toEqual({ sessionId: 'abc', ro…
       |                                         ^
     70|   });
     71| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/services/ipcClient.sessions.test.ts > loadSessionDetails > I7: id не модифицируется (без trim/lowercase/кодирования)
AssertionError: expected undefined to be ' ../Weird ID ' // Object.is equality
- Expected: 
" ../Weird ID "
+ Received: 
undefined
 ❯ src/services/ipcClient.sessions.test.ts:75:78
     73|     invokeMock.mockResolvedValueOnce({});
     74|     await loadSessionDetails(' ../Weird ID ');
     75|     expect((invokeMock.mock.calls[0][1] as { sessionId: string }).sess…
       |                                                                              ^
     76|   });
     77| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 32 passed (35)
   Start at  05:23:55
   Duration  507ms (transform 65ms, setup 0ms, collect 76ms, tests 20ms, environment 0ms, prepare 133ms)
```

### RUN-935 — MUT-011 restored
- Время: 2026-10-26T04:23:56.359Z · длительность 2.2s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-935.log` (sha256 731f51f58620b11d)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:23:57
   Duration  759ms (transform 80ms, setup 0ms, collect 92ms, tests 13ms, environment 0ms, prepare 169ms)
```

### MUT-011 — итог: loadSessionDetails snake_case session_id
- HEAD: `7b85f46`
- blob: `3f05f6ffd4417b713872f6df829447939f829258`
- Файл: `src/services/ipcClient.ts` (sha256: 814003db223062e1d0445048c761dbe3e81a4c057fd91669adbc41e5e01148a9 · sha256 до/после: 814003db2230 / 814003db2230)
- Мутация: `    return await invoke<SessionDetails>('load_session_details', {
      sessionId,
      roots: roots ?? null,
    });` → `    return await invoke<SessionDetails>('load_session_details', {
      session_id: sessionId,
      roots: roots ?? null,
    } as unknown as { sessionId: string; roots: string[] | null });`
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Прогоны: baseline RUN-933 (exit 0) · mutant RUN-934 (exit 1) · restored RUN-935 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 35 failed)**

### MUT-012 — listAntigravitySessions undefined instead of null for roots (начат)
### RUN-936 — MUT-012 baseline
- Время: 2026-10-26T04:24:13.820Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-936.log` (sha256 91b9d68a633c6acc)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 9ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:24:14
   Duration  485ms (transform 59ms, setup 0ms, collect 66ms, tests 9ms, environment 0ms, prepare 143ms)
```

### RUN-937 — MUT-012 mutant
- Время: 2026-10-26T04:24:15.568Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-937.log` (sha256 e4ebdaf1353a59c5)

```text
   × listAntigravitySessions > I1: без аргументов: команда list_antigravity_sessions, roots: null (ровно один ключ) 12ms
AssertionError: expected [ 'list_antigravity_sessions', …(1) ] to deeply equal [ 'list_antigravity_sessions', …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
--- tail ---
   ✓ getSystemStatus не изменился > G3: ошибка-объект с message превращается в Error с этим message 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.sessions.test.ts > listAntigravitySessions > I1: без аргументов: команда list_antigravity_sessions, roots: null (ровно один ключ)
AssertionError: expected [ 'list_antigravity_sessions', …(1) ] to deeply equal [ 'list_antigravity_sessions', …(1) ]
- Expected
+ Received
  [
    "list_antigravity_sessions",
    {
-     "roots": null,
+     "roots": undefined,
    },
  ]
 ❯ src/services/ipcClient.sessions.test.ts:35:38
     33|     await listAntigravitySessions();
     34|     expect(invokeMock).toHaveBeenCalledTimes(1);
     35|     expect(invokeMock.mock.calls[0]).toEqual(['list_antigravity_sessio…
       |                                      ^
     36|     expect(Object.keys(invokeMock.mock.calls[0][1] as object)).toEqual…
     37|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
   Start at  05:24:16
   Duration  508ms (transform 77ms, setup 0ms, collect 83ms, tests 21ms, environment 0ms, prepare 160ms)
```

### RUN-938 — MUT-012 restored
- Время: 2026-10-26T04:24:17.369Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-938.log` (sha256 bcbae32a520ad627)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 10ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:24:18
   Duration  533ms (transform 60ms, setup 0ms, collect 68ms, tests 10ms, environment 0ms, prepare 127ms)
```

### MUT-012 — итог: listAntigravitySessions undefined instead of null for roots
- HEAD: `7b85f46`
- blob: `3f05f6ffd4417b713872f6df829447939f829258`
- Файл: `src/services/ipcClient.ts` (sha256: 814003db223062e1d0445048c761dbe3e81a4c057fd91669adbc41e5e01148a9 · sha256 до/после: 814003db2230 / 814003db2230)
- Мутация: `export async function listAntigravitySessions(roots?: string[]): Promise<SessionList> {
  try {
    return await invoke<SessionList>('list_antigravity_sessions', { roots: roots ?? null });` → `export async function listAntigravitySessions(roots?: string[]): Promise<SessionList> {
  try {
    return await invoke<SessionList>('list_antigravity_sessions', { roots });`
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Прогоны: baseline RUN-936 (exit 0) · mutant RUN-937 (exit 1) · restored RUN-938 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 35 failed)**

### MUT-013 — normalizeIpcError remove passthrough for IpcCommandError (начат)
### RUN-939 — MUT-013 baseline
- Время: 2026-10-26T04:24:30.022Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-939.log` (sha256 5fb4e920f8129742)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 10ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:24:30
   Duration  483ms (transform 55ms, setup 0ms, collect 64ms, tests 10ms, environment 0ms, prepare 125ms)
```

### RUN-940 — MUT-013 mutant
- Время: 2026-10-26T04:24:31.763Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-940.log` (sha256 b7c446b17a5291a7)

```text
   × нормализация ошибок команд > E2: IpcCommandError проходит насквозь той же ссылкой 6ms
AssertionError: expected IpcCommandError: same { code: 'db' } to be IpcCommandError: same { code: 'db' } // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
--- tail ---
Expected: IpcCommandError: same { code: 'db' }
Received: serializes to the same string
   ✓ нормализация ошибок команд > E3: IpcCommandError: name и code доступны 0ms
   ✓ getSystemStatus не изменился > G1: успех: команда get_system_status без аргументов 0ms
   ✓ getSystemStatus не изменился > G2: ошибка-строка превращается в обычную Error (НЕ IpcCommandError) 0ms
   ✓ getSystemStatus не изменился > G3: ошибка-объект с message превращается в Error с этим message 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.sessions.test.ts > нормализация ошибок команд > E2: IpcCommandError проходит насквозь той же ссылкой
AssertionError: expected IpcCommandError: same { code: 'db' } to be IpcCommandError: same { code: 'db' } // Object.is equality
If it should pass with deep equality, replace "toBe" with "toStrictEqual"
Expected: IpcCommandError: same { code: 'db' }
Received: serializes to the same string
Compared values have no visual difference.
 ❯ src/services/ipcClient.sessions.test.ts:122:53
    120|     const original = new IpcCommandError('same', 'db');
    121|     invokeMock.mockRejectedValueOnce(original);
    122|     expect(await caught(listAntigravitySessions())).toBe(original);
       |                                                     ^
    123|   });
    124| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
   Start at  05:24:32
   Duration  514ms (transform 58ms, setup 0ms, collect 70ms, tests 15ms, environment 0ms, prepare 158ms)
```

### RUN-941 — MUT-013 restored
- Время: 2026-10-26T04:24:33.512Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-941.log` (sha256 5d87bea1d28487af)

```text
 Test Files  1 passed (1)
      Tests  35 passed (35)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.sessions.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 9ms
 Test Files  1 passed (1)
      Tests  35 passed (35)
   Start at  05:24:34
   Duration  559ms (transform 66ms, setup 0ms, collect 74ms, tests 9ms, environment 0ms, prepare 173ms)
```

### MUT-013 — итог: normalizeIpcError remove passthrough for IpcCommandError
- HEAD: `7b85f46`
- blob: `3f05f6ffd4417b713872f6df829447939f829258`
- Файл: `src/services/ipcClient.ts` (sha256: 814003db223062e1d0445048c761dbe3e81a4c057fd91669adbc41e5e01148a9 · sha256 до/после: 814003db2230 / 814003db2230)
- Мутация: `function normalizeIpcError(err: unknown): IpcCommandError {
  if (err instanceof IpcCommandError) {
    return err;
  }` → `function normalizeIpcError(err: unknown): IpcCommandError {
  if (err instanceof IpcCommandError) {
    return new IpcCommandError(err.message, err.code);
  }`
- Команда: `npm test -- --run src/services/ipcClient.sessions.test.ts`
- Прогоны: baseline RUN-939 (exit 0) · mutant RUN-940 (exit 1) · restored RUN-941 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 35 failed)**

### RUN-942 — capture UNIT_RESULTS.md
- Время: 2026-10-26T04:24:59.220Z · длительность 5.0s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-942.log` (sha256 c92ba5623524fd27)

```text
 Test Files  8 passed (8)
      Tests  103 passed (103)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (10 tests) 413ms
 Test Files  8 passed (8)
      Tests  103 passed (103)
   Start at  05:25:00
   Duration  3.60s (transform 1.53s, setup 0ms, collect 2.30s, tests 475ms, environment 2.07s, prepare 1.99s)
```

### RUN-943 — step-2.1-B verify
- Время: 2026-10-26T04:25:49.830Z · длительность 0.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base a9d8da6 --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-943.log` (sha256 efb4ec127cce5965)

```text
Задача a9d8da6..7b85f46 · последний коммит с кодом 7b85f46 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-942 на 7b85f46: 103 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-942 на 7b85f46: 103 passed, 0 failed
✔ Мутации [src/services/ipcClient.ts]: MUT-010, MUT-011, MUT-012, MUT-013 KILLED на 7b85f46
✔ Мутации [src/store/useSessionStore.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 KILLED на 7b85f46
✘ Мутации [src/types/sessions.ts]: нет KILLED на 7b85f46
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 44
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (1)
```

### MUT-014 — SUBAGENT_STATE_VARIANTS active instead of alive (начат)
### RUN-944 — MUT-014 baseline
- Время: 2026-10-26T04:25:57.578Z · длительность 2.4s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-944.log` (sha256 a21d9d0afdf49884)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/sessions_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:25:58
   Duration  815ms (transform 65ms, setup 0ms, collect 72ms, tests 7ms, environment 0ms, prepare 192ms)
```

### RUN-945 — MUT-014 mutant
- Время: 2026-10-26T04:26:00.175Z · длительность 2.0s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-945.log` (sha256 0d275653681abd7f)

```text
   × sessions contract > C4: у каждого subagent ровно те ключи, что в SubagentInfo, а state входит в SUBAGENT_STATE_VARIANTS 9ms
   × sessions contract > C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown] 4ms
AssertionError: expected [ 'active', 'killed', 'unknown' ] to include 'alive'
AssertionError: expected [ 'active', 'killed', 'unknown' ] to deeply equal [ 'alive', 'killed', 'unknown' ]
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
     74|     }
     75|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/sessions_contract.test.ts > sessions contract > C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown]
AssertionError: expected [ 'active', 'killed', 'unknown' ] to deeply equal [ 'alive', 'killed', 'unknown' ]
- Expected
+ Received
  [
-   "alive",
+   "active",
    "killed",
    "unknown",
  ]
 ❯ tests/sessions_contract.test.ts:78:42
     76| 
     77|   it('C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown]'…
     78|     expect([...SUBAGENT_STATE_VARIANTS]).toEqual(['alive', 'killed', '…
       |                                          ^
     79|   });
     80| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  05:26:01
   Duration  681ms (transform 56ms, setup 0ms, collect 58ms, tests 17ms, environment 0ms, prepare 211ms)
```

### RUN-946 — MUT-014 restored
- Время: 2026-10-26T04:26:02.250Z · длительность 1.9s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-946.log` (sha256 4f62c53c71515e9c)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/sessions_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:26:03
   Duration  619ms (transform 47ms, setup 0ms, collect 55ms, tests 8ms, environment 0ms, prepare 204ms)
```

### MUT-014 — итог: SUBAGENT_STATE_VARIANTS active instead of alive
- HEAD: `7b85f46`
- blob: `70e2c155b29dfb7a78acfaa090f34d415b8e2dc6`
- Файл: `src/types/sessions.ts` (sha256: 40ba60254aeed0ef39c3e9c039472ac01bbc16c8b3a3ba7ab2ef1a13c0cebd74 · sha256 до/после: 40ba60254aee / 40ba60254aee)
- Мутация: `SUBAGENT_STATE_VARIANTS = ['alive', 'killed', 'unknown'] as const;` → `SUBAGENT_STATE_VARIANTS = ['active', 'killed', 'unknown'] as const;`
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Прогоны: baseline RUN-944 (exit 0) · mutant RUN-945 (exit 1) · restored RUN-946 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### RUN-947 — step-2.1-B verify
- Время: 2026-10-26T04:26:19.307Z · длительность 0.9s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base a9d8da6 --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-947.log` (sha256 4dec3a4f21681209)

```text
Задача a9d8da6..7b85f46 · последний коммит с кодом 7b85f46 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-942 на 7b85f46: 103 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-942 на 7b85f46: 103 passed, 0 failed
✔ Мутации [src/services/ipcClient.ts]: MUT-010, MUT-011, MUT-012, MUT-013 KILLED на 7b85f46
✔ Мутации [src/store/useSessionStore.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 KILLED на 7b85f46
✘ Мутации [src/types/sessions.ts]: нет KILLED на 7b85f46 (есть мутации на других коммитах — код менялся после них)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 48
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (1)
```

### MUT-015 — SUBAGENT_STATE_VARIANTS active instead of alive (начат)
### RUN-948 — MUT-015 baseline
- Время: 2026-10-26T04:26:53.769Z · длительность 1.7s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-948.log` (sha256 411edb581f962ffa)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/sessions_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (8 tests) 6ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:26:54
   Duration  449ms (transform 37ms, setup 0ms, collect 44ms, tests 6ms, environment 0ms, prepare 153ms)
```

### RUN-949 — MUT-015 mutant
- Время: 2026-10-26T04:26:55.554Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-949.log` (sha256 de58180555b3d75e)

```text
   × sessions contract > C4: у каждого subagent ровно те ключи, что в SubagentInfo, а state входит в SUBAGENT_STATE_VARIANTS 7ms
   × sessions contract > C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown] 3ms
AssertionError: expected [ 'active', 'killed', 'unknown' ] to include 'alive'
AssertionError: expected [ 'active', 'killed', 'unknown' ] to deeply equal [ 'alive', 'killed', 'unknown' ]
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
     74|     }
     75|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/sessions_contract.test.ts > sessions contract > C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown]
AssertionError: expected [ 'active', 'killed', 'unknown' ] to deeply equal [ 'alive', 'killed', 'unknown' ]
- Expected
+ Received
  [
-   "alive",
+   "active",
    "killed",
    "unknown",
  ]
 ❯ tests/sessions_contract.test.ts:78:42
     76| 
     77|   it('C5: SUBAGENT_STATE_VARIANTS в точности [alive, killed, unknown]'…
     78|     expect([...SUBAGENT_STATE_VARIANTS]).toEqual(['alive', 'killed', '…
       |                                          ^
     79|   });
     80| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  05:26:56
   Duration  454ms (transform 40ms, setup 0ms, collect 45ms, tests 14ms, environment 0ms, prepare 148ms)
```

### RUN-950 — MUT-015 restored
- Время: 2026-10-26T04:26:57.275Z · длительность 1.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-950.log` (sha256 b3e9f6a0155ff036)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/sessions_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (8 tests) 6ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  05:26:58
   Duration  481ms (transform 45ms, setup 0ms, collect 48ms, tests 6ms, environment 0ms, prepare 141ms)
```

### MUT-015 — итог: SUBAGENT_STATE_VARIANTS active instead of alive
- HEAD: `7b85f46`
- blob: `70e2c155b29dfb7a78acfaa090f34d415b8e2dc6`
- Файл: `src/types/sessions.ts` (sha256: 40ba60254aeed0ef39c3e9c039472ac01bbc16c8b3a3ba7ab2ef1a13c0cebd74 · sha256 до/после: 40ba60254aee / 40ba60254aee)
- Мутация: `SUBAGENT_STATE_VARIANTS = ['alive', 'killed', 'unknown'] as const;` → `SUBAGENT_STATE_VARIANTS = ['active', 'killed', 'unknown'] as const;`
- Команда: `npm test -- --run tests/sessions_contract.test.ts`
- Прогоны: baseline RUN-948 (exit 0) · mutant RUN-949 (exit 1) · restored RUN-950 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### RUN-951 — capture UNIT_RESULTS.md
- Время: 2026-10-26T04:27:02.909Z · длительность 3.4s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-951.log` (sha256 924715ca316697a2)

```text
 Test Files  8 passed (8)
      Tests  103 passed (103)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (10 tests) 338ms
 Test Files  8 passed (8)
      Tests  103 passed (103)
   Start at  05:27:03
   Duration  2.33s (transform 586ms, setup 0ms, collect 1.29s, tests 400ms, environment 1.31s, prepare 1.67s)
```

### RUN-952 — step-2.1-B verify
- Время: 2026-10-26T04:27:13.478Z · длительность 0.6s
- HEAD: `7b85f46` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base a9d8da6 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-952.log` (sha256 da696ddb3efec18e)

```text
Задача a9d8da6..7b85f46 · последний коммит с кодом 7b85f46 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-942 на 7b85f46: 103 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-951 на 7b85f46: 103 passed, 0 failed
✔ Мутации [src/services/ipcClient.ts]: MUT-010, MUT-011, MUT-012, MUT-013 KILLED на 7b85f46
✔ Мутации [src/store/useSessionStore.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 KILLED на 7b85f46
✔ Мутации [src/types/sessions.ts]: MUT-015 KILLED на 7b85f46
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 53
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

