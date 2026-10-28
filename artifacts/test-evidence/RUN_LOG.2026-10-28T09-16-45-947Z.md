# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-28T03:51:22.409Z, HEAD `58cc7e5`

### RUN-1155 — typecheck
- Время: 2026-10-28T03:51:40.367Z · длительность 2.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1155.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1156 — vitest
- Время: 2026-10-28T03:51:42.895Z · длительность 4.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1156.log` (sha256 0bb8b098f2d3900e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 359ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 655ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  341ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 661ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 784ms
 ✓ src/App.test.tsx (17 tests) 944ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:51:43
   Duration  3.90s (transform 798ms, setup 0ms, collect 3.54s, tests 3.51s, environment 10.22s, prepare 2.62s)
```

### RUN-1157 — build
- Время: 2026-10-28T03:51:51.250Z · длительность 3.1s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1157.log` (sha256 4e94c83ebebe6e51)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 42 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-_gYoa35y.css    0.16 kB │ gzip:  0.14 kB
dist/assets/index-BqvYn_ws.js   234.60 kB │ gzip: 73.30 kB
✓ built in 801ms
```

### RUN-1158 — cargo test
- Время: 2026-10-28T03:52:00.609Z · длительность 3.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1158.log` (sha256 53c536cdd864740d)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-60ae87b8c8a3c59e.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1159 — clippy
- Время: 2026-10-28T03:52:08.115Z · длительность 0.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1159.log` (sha256 d45006197a58d359)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.67s
```

### RUN-1160 — fmt
- Время: 2026-10-28T03:52:09.234Z · длительность 0.4s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1160.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-001 — 2.2-C M01 idle text (начат)
### RUN-1161 — MUT-001 baseline
- Время: 2026-10-28T03:52:39.647Z · длительность 5.1s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1161.log` (sha256 9614506923c3c093)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 314ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 779ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 849ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1035ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1626ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:52:40
   Duration  3.98s (transform 1.37s, setup 0ms, collect 4.40s, tests 4.71s, environment 7.29s, prepare 2.58s)
```

### RUN-1162 — MUT-001 mutant
- Время: 2026-10-28T03:52:44.846Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1162.log` (sha256 e5ad7e1f971f6cb1)

```text
   × SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка 207ms
   × App: каркас и запуск > A4: пока список грузится: «Загрузка сессий…» в сайдбаре и подсказка в панели, alert нет 26ms
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "Выберите сессию в списке справа или откройте файл .db"
 ❯ src/App.test.tsx:116:32
    114|     render(<App />);
    115|     expect(screen.getByText('Загрузка сессий…')).toBeTruthy();
    116|     expect(pane().textContent).toBe('Выберите сессию в списке слева ил…
       |                                ^
    117|     expect(screen.queryByRole('alert')).toBeNull();
    118|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
Expected: "Выберите сессию в списке слева или откройте файл .db"
Received: "Выберите сессию в списке справа или откройте файл .db"
 ❯ src/components/session/SessionPane.test.tsx:49:32
     47|   it('C1: пока ничего не выбрано (idle): подсказка, без status/alert/с…
     48|     render(<SessionPane />);
     49|     expect(pane().textContent).toBe('Выберите сессию в списке слева ил…
       |                                ^
     50|     expect(screen.queryByRole('status')).toBeNull();
     51|     expect(screen.queryByRole('alert')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  04:52:45
   Duration  3.50s (transform 933ms, setup 0ms, collect 3.33s, tests 4.31s, environment 6.84s, prepare 2.79s)
```

### RUN-1163 — MUT-001 restored
- Время: 2026-10-28T03:52:49.401Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1163.log` (sha256 8ff8f9d5017f6c58)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 345ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 685ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 692ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  318ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 889ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1260ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:52:50
   Duration  3.49s (transform 887ms, setup 0ms, collect 3.45s, tests 3.99s, environment 7.00s, prepare 2.79s)
```

### MUT-001 — итог: 2.2-C M01 idle text
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Выберите сессию в списке слева` → `Выберите сессию в списке справа`
- Команда: `npm test`
- Прогоны: baseline RUN-1161 (exit 0) · mutant RUN-1162 (exit 1) · restored RUN-1163 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-002 — 2.2-C M02 role=status removed (начат)
### RUN-1164 — MUT-002 baseline
- Время: 2026-10-28T03:53:04.532Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1164.log` (sha256 ed89116123129f94)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 308ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 648ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 645ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 787ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1101ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:05
   Duration  3.40s (transform 746ms, setup 0ms, collect 3.20s, tests 3.60s, environment 7.37s, prepare 2.68s)
```

### RUN-1165 — MUT-002 mutant
- Время: 2026-10-28T03:53:09.080Z · длительность 4.1s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1165.log` (sha256 ec604f91bb06045a)

```text
   × SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет 51ms
   × SessionPane: состояния > C7: панель реагирует на смену состояния стора без перемонтирования 17ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 73ms
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    <section
      aria-label="Выбранная сессия"
    >
      <p>
        Загрузка сессии…
      </p>
    </section>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/session/SessionPane.test.tsx:102:19
    100|     expect(pane().textContent).toContain('Выберите сессию');
    101|     act(() => seed({ detailsStatus: 'loading', details: null }));
    102|     expect(screen.getByRole('status')).toBeTruthy();
       |                   ^
    103|     act(() => seed({ detailsStatus: 'success', details: details() }));
    104|     expect(value('Шагов')).toBe('380');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  04:53:09
   Duration  3.17s (transform 908ms, setup 0ms, collect 3.24s, tests 3.51s, environment 6.82s, prepare 2.40s)
```

### RUN-1166 — MUT-002 restored
- Время: 2026-10-28T03:53:13.254Z · длительность 4.2s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1166.log` (sha256 f3f4f79758bcfbfd)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 630ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 641ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 891ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1132ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:14
   Duration  3.31s (transform 934ms, setup 0ms, collect 3.71s, tests 3.74s, environment 6.94s, prepare 2.49s)
```

### MUT-002 — итог: 2.2-C M02 role=status removed
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<p role="status">Загрузка сессии…</p>` → `<p>Загрузка сессии…</p>`
- Команда: `npm test`
- Прогоны: baseline RUN-1164 (exit 0) · mutant RUN-1165 (exit 1) · restored RUN-1166 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-003 — 2.2-C M03 loading text (начат)
### RUN-1167 — MUT-003 baseline
- Время: 2026-10-28T03:53:17.732Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1167.log` (sha256 0982124b2953b7eb)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 326ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 630ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 640ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 753ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1031ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:18
   Duration  3.15s (transform 839ms, setup 0ms, collect 3.28s, tests 3.49s, environment 6.82s, prepare 2.34s)
```

### RUN-1168 — MUT-003 mutant
- Время: 2026-10-28T03:53:21.862Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1168.log` (sha256 4313314362b4f868)

```text
   × SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет 19ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 73ms
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "Загрузка…"
 ❯ src/App.test.tsx:156:60
    154|     expect(calls('load_session_details')).toHaveLength(1);
    155|     expect(calls('load_session_details')[0]).toEqual(['load_session_de…
    156|     expect(within(pane()).getByRole('status').textContent).toBe('Загру…
       |                                                            ^
    157|     await act(async () => {
    158|       d.resolve(details(TOP, 380));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
Expected: "Загрузка сессии…"
Received: "Загрузка…"
 ❯ src/components/session/SessionPane.test.tsx:58:52
     56|     seed({ detailsStatus: 'loading', details: null, selectedId: ID });
     57|     render(<SessionPane />);
     58|     expect(screen.getByRole('status').textContent).toBe('Загрузка сесс…
       |                                                    ^
     59|     expect(pane().textContent).toBe('Загрузка сессии…');
     60|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  04:53:22
   Duration  3.07s (transform 737ms, setup 0ms, collect 2.87s, tests 3.47s, environment 6.75s, prepare 2.49s)
```

### RUN-1169 — MUT-003 restored
- Время: 2026-10-28T03:53:25.912Z · длительность 3.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1169.log` (sha256 e47a9ded2e667d1e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 319ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 632ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 655ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  308ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 835ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1006ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:26
   Duration  3.03s (transform 772ms, setup 0ms, collect 3.16s, tests 3.56s, environment 6.40s, prepare 2.28s)
```

### MUT-003 — итог: 2.2-C M03 loading text
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Загрузка сессии…` → `Загрузка…`
- Команда: `npm test`
- Прогоны: baseline RUN-1167 (exit 0) · mutant RUN-1168 (exit 1) · restored RUN-1169 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-004 — 2.2-C M04 error text (начат)
### RUN-1170 — MUT-004 baseline
- Время: 2026-10-28T03:53:30.058Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1170.log` (sha256 76dd3e415c634307)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 626ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 640ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 791ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 999ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:30
   Duration  3.07s (transform 853ms, setup 0ms, collect 3.14s, tests 3.49s, environment 6.61s, prepare 2.35s)
```

### RUN-1171 — MUT-004 mutant
- Время: 2026-10-28T03:53:34.101Z · длительность 3.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1171.log` (sha256 97a9352a67d121ff)

```text
   × SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар) 18ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 71ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 39ms
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
Received: "Сессия не загружена!"
 ❯ src/App.test.tsx:290:32
    288|     const alert = await screen.findByRole('alert');
    289|     expect(alert.textContent).toBe('database file not found: C:\\x.db …
    290|     expect(pane().textContent).toBe('Сессия не загружена.');
       |                                ^
    291|     expect(screen.queryByRole('region', { name: 'Открытый файл' })).to…
    292|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар)
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
Expected: "Сессия не загружена."
Received: "Сессия не загружена!"
 ❯ src/components/session/SessionPane.test.tsx:65:32
     63|     seed({ detailsStatus: 'error', details: null, detailsError: { mess…
     64|     render(<SessionPane />);
     65|     expect(pane().textContent).toBe('Сессия не загружена.');
       |                                ^
     66|     expect(screen.queryByRole('alert')).toBeNull();
     67|     expect(pane().textContent).not.toContain('boom');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  04:53:34
   Duration  3.02s (transform 679ms, setup 0ms, collect 2.94s, tests 3.49s, environment 6.37s, prepare 2.32s)
```

### RUN-1172 — MUT-004 restored
- Время: 2026-10-28T03:53:38.087Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1172.log` (sha256 9ab2acc3524cf509)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 334ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 638ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 662ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 837ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1024ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:38
   Duration  3.04s (transform 824ms, setup 0ms, collect 3.14s, tests 3.60s, environment 6.47s, prepare 2.35s)
```

### MUT-004 — итог: 2.2-C M04 error text
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Сессия не загружена.` → `Сессия не загружена!`
- Команда: `npm test`
- Прогоны: baseline RUN-1170 (exit 0) · mutant RUN-1171 (exit 1) · restored RUN-1172 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-005 — 2.2-C M05 error gets role=alert (начат)
### RUN-1173 — MUT-005 baseline
- Время: 2026-10-28T03:53:42.293Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1173.log` (sha256 94b29c053243b206)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 342ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 601ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 616ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 829ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 960ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:43
   Duration  3.06s (transform 799ms, setup 0ms, collect 2.96s, tests 3.45s, environment 6.76s, prepare 2.37s)
```

### RUN-1174 — MUT-005 mutant
- Время: 2026-10-28T03:53:46.335Z · длительность 5.8s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1174.log` (sha256 fb0eeff555f976ed)

```text
   × SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар) 28ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 1033ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 1021ms
AssertionError: expected <p role="alert"></p> to be null
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    289|     expect(alert.textContent).toBe('database file not found: C:\\x.db …
    290|     expect(pane().textContent).toBe('Сессия не загружена.');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар)
AssertionError: expected <p role="alert"></p> to be null
- Expected: 
null
+ Received: 
<p
  role="alert"
>
  Сессия не загружена.
</p>
 ❯ src/components/session/SessionPane.test.tsx:66:41
     64|     render(<SessionPane />);
     65|     expect(pane().textContent).toBe('Сессия не загружена.');
     66|     expect(screen.queryByRole('alert')).toBeNull();
       |                                         ^
     67|     expect(pane().textContent).not.toContain('boom');
     68|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  04:53:47
   Duration  4.91s (transform 805ms, setup 0ms, collect 3.10s, tests 5.32s, environment 6.51s, prepare 2.39s)
```

### RUN-1175 — MUT-005 restored
- Время: 2026-10-28T03:53:52.234Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1175.log` (sha256 814a5db2d040c1a1)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 350ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 628ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 678ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  304ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 846ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1097ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:53
   Duration  3.31s (transform 991ms, setup 0ms, collect 3.42s, tests 3.71s, environment 7.14s, prepare 2.55s)
```

### MUT-005 — итог: 2.2-C M05 error gets role=alert
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<p>Сессия не загружена.</p>` → `<p role="alert">Сессия не загружена.</p>`
- Команда: `npm test`
- Прогоны: baseline RUN-1173 (exit 0) · mutant RUN-1174 (exit 1) · restored RUN-1175 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-006 — 2.2-C M06 id slice 8->7 (начат)
### RUN-1176 — MUT-006 baseline
- Время: 2026-10-28T03:53:56.763Z · длительность 4.1s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1176.log` (sha256 f61877dd2cb872f6)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 345ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 618ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 645ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 833ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1043ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  306ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:53:57
   Duration  3.12s (transform 852ms, setup 0ms, collect 3.01s, tests 3.60s, environment 6.68s, prepare 2.41s)
```

### RUN-1177 — MUT-006 mutant
- Время: 2026-10-28T03:54:00.909Z · длительность 9.8s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1177.log` (sha256 994eb883e2c34c59)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 23ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 1065ms
   × App: выбор сессии из списка > A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз 1019ms
   × App: выбор сессии из списка > A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI) 1038ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 1042ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 1031ms
   × App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии 1034ms
AssertionError: expected 'Сессия 6c8c9cd' to be 'Сессия 6c8c9cd8' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  7 failed | 241 passed (248)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/App.test.tsx:326:26
    324|     await screen.findByRole('region', { name: 'Открытый файл' });
    325|     fireEvent.click(mainButton(TOP));
    326|     await within(pane()).findByText('Сессия ' + TOP.slice(0, 8));
       |                          ^
    327|     expect(screen.queryByRole('region', { name: 'Открытый файл' })).to…
    328|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected 'Сессия 6c8c9cd' to be 'Сессия 6c8c9cd8' // Object.is equality
Expected: "Сессия 6c8c9cd8"
Received: "Сессия 6c8c9cd"
 ❯ src/components/session/SessionPane.test.tsx:73:75
     71|     seed({ detailsStatus: 'success', details: details(), selectedId: I…
     72|     render(<SessionPane />);
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
       |                                                                           ^
     74|     expect(value('Идентификатор сессии')).toBe(ID);
     75|     expect(value('Траектория')).toBe('traj-xyz');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  7 failed | 241 passed (248)
   Start at  04:54:01
   Duration  8.87s (transform 723ms, setup 0ms, collect 3.14s, tests 9.11s, environment 6.67s, prepare 2.26s)
```

### RUN-1178 — MUT-006 restored
- Время: 2026-10-28T03:54:10.761Z · длительность 4.0s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1178.log` (sha256 56ae64da80e10ec0)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 335ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 617ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 644ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 787ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1040ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:11
   Duration  3.08s (transform 656ms, setup 0ms, collect 2.79s, tests 3.53s, environment 6.72s, prepare 2.43s)
```

### MUT-006 — итог: 2.2-C M06 id slice 8->7
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `details.cascade_id.slice(0, 8)` → `details.cascade_id.slice(0, 7)`
- Команда: `npm test`
- Прогоны: baseline RUN-1176 (exit 0) · mutant RUN-1177 (exit 1) · restored RUN-1178 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 248 failed)**

### MUT-007 — 2.2-C M07 full id dd -> short (начат)
### RUN-1179 — MUT-007 baseline
- Время: 2026-10-28T03:54:14.999Z · длительность 3.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1179.log` (sha256 936dd01497b25059)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 292ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 654ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 657ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 844ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 998ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:15
   Duration  3.00s (transform 775ms, setup 0ms, collect 2.93s, tests 3.55s, environment 6.53s, prepare 2.34s)
```

### RUN-1180 — MUT-007 mutant
- Время: 2026-10-28T03:54:19.001Z · длительность 3.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1180.log` (sha256 a8fda370f3056376)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 37ms
AssertionError: expected '6c8c9cd8' to be '6c8c9cd8-f549-4add-938c-9611919cb1f7' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 595ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 608ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 779ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 951ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '6c8c9cd8' to be '6c8c9cd8-f549-4add-938c-9611919cb1f7' // Object.is equality
Expected: "6c8c9cd8-f549-4add-938c-9611919cb1f7"
Received: "6c8c9cd8"
 ❯ src/components/session/SessionPane.test.tsx:74:43
     72|     render(<SessionPane />);
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
     74|     expect(value('Идентификатор сессии')).toBe(ID);
       |                                           ^
     75|     expect(value('Траектория')).toBe('traj-xyz');
     76|     expect(value('Шагов')).toBe('380');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:54:19
   Duration  3.03s (transform 818ms, setup 0ms, collect 3.21s, tests 3.34s, environment 6.62s, prepare 2.32s)
```

### RUN-1181 — MUT-007 restored
- Время: 2026-10-28T03:54:23.019Z · длительность 5.2s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1181.log` (sha256 f3ae30a5978cb83c)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 20ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 18ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 399ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 740ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 768ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1028ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  313ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1308ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  316ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:23
   Duration  4.27s (transform 1.71s, setup 0ms, collect 4.56s, tests 4.36s, environment 10.25s, prepare 3.13s)
```

### MUT-007 — итог: 2.2-C M07 full id dd -> short
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dd>{details.cascade_id}</dd>` → `<dd>{details.cascade_id.slice(0, 8)}</dd>`
- Команда: `npm test`
- Прогоны: baseline RUN-1179 (exit 0) · mutant RUN-1180 (exit 1) · restored RUN-1181 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-008 — 2.2-C M08 dt label Траектория (начат)
### RUN-1182 — MUT-008 baseline
- Время: 2026-10-28T03:54:28.513Z · длительность 4.4s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1182.log` (sha256 c590d5f3359bf56f)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 337ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 687ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 693ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  312ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 867ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1201ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:29
   Duration  3.49s (transform 868ms, setup 0ms, collect 3.29s, tests 3.89s, environment 7.57s, prepare 2.60s)
```

### RUN-1183 — MUT-008 mutant
- Время: 2026-10-28T03:54:33.067Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1183.log` (sha256 8fb929e117b46815)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 38ms
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:75:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:54:33
   Duration  3.35s (transform 813ms, setup 0ms, collect 3.28s, tests 4.16s, environment 7.16s, prepare 2.54s)
```

### RUN-1184 — MUT-008 restored
- Время: 2026-10-28T03:54:37.469Z · длительность 4.2s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1184.log` (sha256 f967048f394120ff)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 366ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 695ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 711ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 932ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1071ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:38
   Duration  3.24s (transform 774ms, setup 0ms, collect 3.23s, tests 3.89s, environment 7.00s, prepare 2.53s)
```

### MUT-008 — итог: 2.2-C M08 dt label Траектория
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Траектория</dt>` → `<dt>Траектории</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1182 (exit 0) · mutant RUN-1183 (exit 1) · restored RUN-1184 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-009 — 2.2-C M09 trajectory value (начат)
### RUN-1185 — MUT-009 baseline
- Время: 2026-10-28T03:54:41.918Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1185.log` (sha256 c828f1968491b178)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 351ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 676ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 697ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 890ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1095ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:42
   Duration  3.33s (transform 860ms, setup 0ms, collect 3.19s, tests 3.82s, environment 7.24s, prepare 2.64s)
```

### RUN-1186 — MUT-009 mutant
- Время: 2026-10-28T03:54:46.283Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1186.log` (sha256 d2addaa6140757d7)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 35ms
AssertionError: expected '6c8c9cd8-f549-4add-938c-9611919cb1f7' to be 'traj-xyz' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 634ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 643ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 860ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1133ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '6c8c9cd8-f549-4add-938c-9611919cb1f7' to be 'traj-xyz' // Object.is equality
Expected: "traj-xyz"
Received: "6c8c9cd8-f549-4add-938c-9611919cb1f7"
 ❯ src/components/session/SessionPane.test.tsx:75:33
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
     74|     expect(value('Идентификатор сессии')).toBe(ID);
     75|     expect(value('Траектория')).toBe('traj-xyz');
       |                                 ^
     76|     expect(value('Шагов')).toBe('380');
     77|     expect(value('Родительская сессия')).toBe('нет');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:54:47
   Duration  3.38s (transform 925ms, setup 0ms, collect 3.38s, tests 3.70s, environment 7.29s, prepare 2.46s)
```

### RUN-1187 — MUT-009 restored
- Время: 2026-10-28T03:54:50.700Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1187.log` (sha256 6c7cf732bab463bb)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 312ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 672ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 673ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 872ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1094ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:51
   Duration  3.40s (transform 1.00s, setup 0ms, collect 3.45s, tests 3.73s, environment 7.61s, prepare 2.56s)
```

### MUT-009 — итог: 2.2-C M09 trajectory value
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `details.trajectory.trajectory_id` → `details.trajectory.cascade_id`
- Команда: `npm test`
- Прогоны: baseline RUN-1185 (exit 0) · mutant RUN-1186 (exit 1) · restored RUN-1187 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-010 — 2.2-C M10 dt label Шагов (начат)
### RUN-1188 — MUT-010 baseline
- Время: 2026-10-28T03:54:55.286Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1188.log` (sha256 b1efa98d02dc5554)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 352ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 720ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 748ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1024ms
 ✓ src/App.test.tsx (17 tests) 1107ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:54:56
   Duration  3.31s (transform 918ms, setup 0ms, collect 3.44s, tests 4.06s, environment 6.90s, prepare 2.41s)
```

### RUN-1189 — MUT-010 mutant
- Время: 2026-10-28T03:54:59.642Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1189.log` (sha256 bec861af081b39ae)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 32ms
   × SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает 12ms
   × SessionPane: состояния > C7: панель реагирует на смену состояния стора без перемонтирования 24ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 89ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 51ms
 Test Files  2 failed | 16 passed (18)
      Tests  5 failed | 243 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:104:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  5 failed | 243 passed (248)
   Start at  04:55:00
   Duration  3.33s (transform 847ms, setup 0ms, collect 3.33s, tests 3.77s, environment 7.25s, prepare 2.62s)
```

### RUN-1190 — MUT-010 restored
- Время: 2026-10-28T03:55:03.997Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1190.log` (sha256 e85f52371fd03544)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 302ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 780ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  310ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 834ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 940ms
 ✓ src/App.test.tsx (17 tests) 1098ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:04
   Duration  3.34s (transform 877ms, setup 0ms, collect 3.34s, tests 4.06s, environment 7.13s, prepare 2.62s)
```

### MUT-010 — итог: 2.2-C M10 dt label Шагов
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Шагов</dt>` → `<dt>Шаги</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1188 (exit 0) · mutant RUN-1189 (exit 1) · restored RUN-1190 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 248 failed)**

### MUT-011 — 2.2-C M11 step_count 0 hidden (начат)
### RUN-1191 — MUT-011 baseline
- Время: 2026-10-28T03:55:08.562Z · длительность 4.2s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1191.log` (sha256 09b45033b1d6267d)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 356ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 646ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 694ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 869ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1060ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:09
   Duration  3.29s (transform 943ms, setup 0ms, collect 3.38s, tests 3.74s, environment 7.18s, prepare 2.57s)
```

### RUN-1192 — MUT-011 mutant
- Время: 2026-10-28T03:55:12.882Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1192.log` (sha256 e5135268128a62e2)

```text
   × SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает 23ms
AssertionError: expected '' to be '0' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 691ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 705ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 921ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1195ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает
AssertionError: expected '' to be '0' // Object.is equality
- Expected
+ Received
- 0
 ❯ src/components/session/SessionPane.test.tsx:85:28
     83|     seed({ detailsStatus: 'success', details: details({ step_count: 0 …
     84|     render(<SessionPane />);
     85|     expect(value('Шагов')).toBe('0');
       |                            ^
     86|   });
     87| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:55:13
   Duration  3.56s (transform 872ms, setup 0ms, collect 3.24s, tests 3.98s, environment 7.34s, prepare 2.86s)
```

### RUN-1193 — MUT-011 restored
- Время: 2026-10-28T03:55:17.481Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1193.log` (sha256 c7e21147356f9004)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 353ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 673ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 681ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 865ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1074ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:18
   Duration  3.37s (transform 918ms, setup 0ms, collect 3.61s, tests 3.76s, environment 7.36s, prepare 2.50s)
```

### MUT-011 — итог: 2.2-C M11 step_count 0 hidden
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dd>{details.step_count}</dd>` → `<dd>{details.step_count || ''}</dd>`
- Команда: `npm test`
- Прогоны: baseline RUN-1191 (exit 0) · mutant RUN-1192 (exit 1) · restored RUN-1193 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-012 — 2.2-C M12 parent null -> dash (начат)
### RUN-1194 — MUT-012 baseline
- Время: 2026-10-28T03:55:22.039Z · длительность 4.4s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1194.log` (sha256 e902ba5807bbeb4c)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 351ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 677ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 680ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  300ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 919ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1129ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:22
   Duration  3.42s (transform 930ms, setup 0ms, collect 3.54s, tests 3.86s, environment 7.15s, prepare 2.62s)
```

### RUN-1195 — MUT-012 mutant
- Время: 2026-10-28T03:55:26.567Z · длительность 4.8s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1195.log` (sha256 df986b21b6838a41)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 33ms
AssertionError: expected '—' to be 'нет' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  377ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1083ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1386ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  387ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '—' to be 'нет' // Object.is equality
Expected: "нет"
Received: "—"
 ❯ src/components/session/SessionPane.test.tsx:77:42
     75|     expect(value('Траектория')).toBe('traj-xyz');
     76|     expect(value('Шагов')).toBe('380');
     77|     expect(value('Родительская сессия')).toBe('нет');
       |                                          ^
     78|     expect(within(pane()).getAllByRole('term')).toHaveLength(4);
     79|     expect(pane().textContent).not.toContain('Выберите сессию');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:55:27
   Duration  3.86s (transform 1.42s, setup 0ms, collect 4.08s, tests 4.85s, environment 8.16s, prepare 2.85s)
```

### RUN-1196 — MUT-012 restored
- Время: 2026-10-28T03:55:31.447Z · длительность 4.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1196.log` (sha256 918232527c20fa8f)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 349ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 677ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 771ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1121ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  314ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1339ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  337ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:32
   Duration  3.85s (transform 1.21s, setup 0ms, collect 4.02s, tests 4.37s, environment 7.86s, prepare 2.86s)
```

### MUT-012 — итог: 2.2-C M12 parent null -> dash
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `return 'нет';` → `return '—';`
- Команда: `npm test`
- Прогоны: baseline RUN-1194 (exit 0) · mutant RUN-1195 (exit 1) · restored RUN-1196 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-013 — 2.2-C M13 parent_missing inverted (начат)
### RUN-1197 — MUT-013 baseline
- Время: 2026-10-28T03:55:36.561Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1197.log` (sha256 8a33df38bf3baf73)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 325ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 665ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 729ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  317ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 894ms
 ✓ src/App.test.tsx (17 tests) 1050ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:37
   Duration  3.32s (transform 849ms, setup 0ms, collect 3.30s, tests 3.77s, environment 7.24s, prepare 2.58s)
```

### RUN-1198 — MUT-013 mutant
- Время: 2026-10-28T03:55:40.902Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1198.log` (sha256 095a71fd2655962e)

```text
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 22ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 83ms
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
 ❯ src/App.test.tsx:229:113
    227|     fireEvent.click(mainButton(MID));
    228|     await within(pane()).findByText('Сессия ' + MID.slice(0, 8));
    229|     expect(within(pane()).getByText('Родительская сессия', { selector:…
       |                                                                                                                 ^
    230|     expect(LEAF_A).toBeTruthy();
    231|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
Expected: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2"
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
 ❯ src/components/session/SessionPane.test.tsx:91:42
     89|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
     90|     const { unmount } = render(<SessionPane />);
     91|     expect(value('Родительская сессия')).toBe(PARENT);
       |                                          ^
     92|     unmount();
     93|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  04:55:41
   Duration  3.55s (transform 1.03s, setup 0ms, collect 3.53s, tests 4.08s, environment 7.61s, prepare 2.88s)
```

### RUN-1199 — MUT-013 restored
- Время: 2026-10-28T03:55:45.489Z · длительность 4.3s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1199.log` (sha256 760002968279da0a)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 351ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 682ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 718ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 844ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1087ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:46
   Duration  3.33s (transform 819ms, setup 0ms, collect 3.34s, tests 3.79s, environment 7.26s, prepare 2.54s)
```

### MUT-013 — итог: 2.2-C M13 parent_missing inverted
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `if (details.parent_missing) {` → `if (!details.parent_missing) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1197 (exit 0) · mutant RUN-1198 (exit 1) · restored RUN-1199 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-014 — 2.2-C M14 missing suffix (начат)
### RUN-1200 — MUT-014 baseline
- Время: 2026-10-28T03:55:50.034Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1200.log` (sha256 1800614059ffa7e8)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 495ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 785ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  327ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 785ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1061ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  330ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1267ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  443ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:55:50
   Duration  3.57s (transform 773ms, setup 0ms, collect 3.56s, tests 4.51s, environment 7.08s, prepare 2.85s)
```

### RUN-1201 — MUT-014 mutant
- Время: 2026-10-28T03:55:54.644Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1201.log` (sha256 1fa4dd4fce793577)

```text
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 25ms
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 714ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 714ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 959ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1221ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' // Object.is equality
Expected: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (missing)"
 ❯ src/components/session/SessionPane.test.tsx:95:42
     93|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
     94|     render(<SessionPane />);
     95|     expect(value('Родительская сессия')).toBe(`${PARENT} (не найдена)`…
       |                                          ^
     96|   });
     97| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:55:55
   Duration  3.63s (transform 906ms, setup 0ms, collect 3.40s, tests 4.08s, environment 7.97s, prepare 2.58s)
```

### RUN-1202 — MUT-014 restored
- Время: 2026-10-28T03:55:59.302Z · длительность 4.5s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1202.log` (sha256 6cff04dc01fd5330)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 346ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 628ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 707ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 925ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1122ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:00
   Duration  3.60s (transform 898ms, setup 0ms, collect 3.46s, tests 3.84s, environment 8.16s, prepare 2.62s)
```

### MUT-014 — итог: 2.2-C M14 missing suffix
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `(не найдена)` → `(missing)`
- Команда: `npm test`
- Прогоны: baseline RUN-1200 (exit 0) · mutant RUN-1201 (exit 1) · restored RUN-1202 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-015 — 2.2-C M15 dt Родительская сессия (начат)
### RUN-1203 — MUT-015 baseline
- Время: 2026-10-28T03:56:04.085Z · длительность 4.8s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1203.log` (sha256 1ef8b19b39dbc81b)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 550ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  409ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 830ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  340ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 876ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  464ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1059ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  407ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1225ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  418ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:04
   Duration  3.87s (transform 1.50s, setup 0ms, collect 4.86s, tests 4.65s, environment 8.24s, prepare 2.64s)
```

### RUN-1204 — MUT-015 mutant
- Время: 2026-10-28T03:56:08.995Z · длительность 4.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1204.log` (sha256 97e859f6b4b8f4dd)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 46ms
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 10ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 79ms
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    <dt>
      Родитель
    </dt>
    <dd>
      4dddb7de-e5f3-4ae6-8f09-385d50447ff2
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:91:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  04:56:09
   Duration  3.77s (transform 1.00s, setup 0ms, collect 3.53s, tests 4.61s, environment 7.98s, prepare 2.82s)
```

### RUN-1205 — MUT-015 restored
- Время: 2026-10-28T03:56:13.994Z · длительность 5.1s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1205.log` (sha256 1e15d3e939fb1ec9)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 353ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 703ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  338ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 849ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1077ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1320ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  302ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:14
   Duration  4.05s (transform 1.27s, setup 0ms, collect 4.09s, tests 4.42s, environment 9.16s, prepare 3.01s)
```

### MUT-015 — итог: 2.2-C M15 dt Родительская сессия
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Родительская сессия</dt>` → `<dt>Родитель</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1203 (exit 0) · mutant RUN-1204 (exit 1) · restored RUN-1205 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-016 — 2.2-C M16 dt Идентификатор сессии (начат)
### RUN-1206 — MUT-016 baseline
- Время: 2026-10-28T03:56:19.370Z · длительность 4.7s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1206.log` (sha256 4c57aa0410f5395c)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 374ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 752ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  317ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 828ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 980ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1207ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  327ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:20
   Duration  3.74s (transform 912ms, setup 0ms, collect 3.94s, tests 4.26s, environment 8.13s, prepare 2.78s)
```

### RUN-1207 — MUT-016 mutant
- Время: 2026-10-28T03:56:24.218Z · длительность 4.7s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1207.log` (sha256 bffd546f9ce5f5d4)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 58ms
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:74:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:56:25
   Duration  3.62s (transform 830ms, setup 0ms, collect 3.43s, tests 4.20s, environment 7.84s, prepare 2.74s)
```

### RUN-1208 — MUT-016 restored
- Время: 2026-10-28T03:56:28.962Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1208.log` (sha256 8ee663566db45017)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 360ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 711ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 717ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 989ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  318ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1155ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  334ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:29
   Duration  3.64s (transform 1.03s, setup 0ms, collect 3.89s, tests 4.05s, environment 8.01s, prepare 2.74s)
```

### MUT-016 — итог: 2.2-C M16 dt Идентификатор сессии
- HEAD: `58cc7e5`
- blob: `HEAD:src/components/session/SessionPane.tsx`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Идентификатор сессии</dt>` → `<dt>ID</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1206 (exit 0) · mutant RUN-1207 (exit 1) · restored RUN-1208 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-017 — 2.2-C M23 display flex -> block (начат)
### RUN-1209 — MUT-017 baseline
- Время: 2026-10-28T03:56:34.562Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1209.log` (sha256 c1273bfa9c537abe)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 401ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 749ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  321ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 777ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1050ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  319ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1210ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  354ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:35
   Duration  3.62s (transform 863ms, setup 0ms, collect 3.52s, tests 4.30s, environment 7.81s, prepare 2.72s)
```

### RUN-1210 — MUT-017 mutant
- Время: 2026-10-28T03:56:39.255Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1210.log` (sha256 89bf79bc539efd95)

```text
   × раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля 8ms
AssertionError: expected '.layout { display: block; gap: 16px; …' to match /\.layout\s*\{[^}]*display\s*:\s*flex/
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 929ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1115ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_layout.test.ts > раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля
AssertionError: expected '.layout { display: block; gap: 16px; …' to match /\.layout\s*\{[^}]*display\s*:\s*flex/
- Expected: 
/\.layout\s*\{[^}]*display\s*:\s*flex/
+ Received: 
".layout { display: block; gap: 16px; align-items: flex-start; }
.layout > aside { flex: 0 0 360px; max-height: 80vh; overflow: auto; }
.layout > section { flex: 1 1 auto; min-width: 0; }
"
 ❯ tests/app_layout.test.ts:19:17
     17|   it('L2: в App.css есть .layout с display: flex, а боковая панель не …
     18|     const css = read('src/App.css');
     19|     expect(css).toMatch(/\.layout\s*\{[^}]*display\s*:\s*flex/);
       |                 ^
     20|     expect(css).toMatch(/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/);
     21|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:56:40
   Duration  3.56s (transform 901ms, setup 0ms, collect 3.59s, tests 4.02s, environment 7.81s, prepare 2.84s)
```

### RUN-1211 — MUT-017 restored
- Время: 2026-10-28T03:56:43.914Z · длительность 4.9s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1211.log` (sha256 076240d53dbdd516)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 280ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 533ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 527ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 707ms
 ✓ src/App.test.tsx (17 tests) 929ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:44
   Duration  3.90s (transform 796ms, setup 0ms, collect 3.36s, tests 3.08s, environment 6.30s, prepare 2.82s)
```

### MUT-017 — итог: 2.2-C M23 display flex -> block
- HEAD: `58cc7e5`
- blob: `HEAD:src/App.css`
- Файл: `src/App.css` (sha256: ce2099f8612bf1bef2cf0973641b9e364ce9a8183bee44db166cc7b5f3efaf50 · sha256 до/после: ce2099f8612b / ce2099f8612b)
- Мутация: `display: flex` → `display: block`
- Команда: `npm test`
- Прогоны: baseline RUN-1209 (exit 0) · mutant RUN-1210 (exit 1) · restored RUN-1211 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-018 — 2.2-C M24 aside flex 0 0 -> 1 1 (начат)
### RUN-1212 — MUT-018 baseline
- Время: 2026-10-28T03:56:49.095Z · длительность 4.7s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1212.log` (sha256 9c0c1890a1d27131)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 332ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 747ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  306ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 771ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1011ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1231ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  378ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:49
   Duration  3.67s (transform 753ms, setup 0ms, collect 3.31s, tests 4.21s, environment 8.01s, prepare 2.80s)
```

### RUN-1213 — MUT-018 mutant
- Время: 2026-10-28T03:56:53.845Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1213.log` (sha256 845822302e558047)

```text
   × раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля 8ms
AssertionError: expected '.layout { display: flex; gap: 16px; a…' to match /aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\…/
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1146ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  315ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_layout.test.ts > раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля
AssertionError: expected '.layout { display: flex; gap: 16px; a…' to match /aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\…/
- Expected: 
/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/
+ Received: 
".layout { display: flex; gap: 16px; align-items: flex-start; }
.layout > aside { flex: 1 1 360px; max-height: 80vh; overflow: auto; }
.layout > section { flex: 1 1 auto; min-width: 0; }
"
 ❯ tests/app_layout.test.ts:20:17
     18|     const css = read('src/App.css');
     19|     expect(css).toMatch(/\.layout\s*\{[^}]*display\s*:\s*flex/);
     20|     expect(css).toMatch(/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/);
       |                 ^
     21|   });
     22| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:56:54
   Duration  3.56s (transform 801ms, setup 0ms, collect 3.56s, tests 4.20s, environment 7.88s, prepare 2.72s)
```

### RUN-1214 — MUT-018 restored
- Время: 2026-10-28T03:56:58.488Z · длительность 4.8s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1214.log` (sha256 1fa89d27365b8881)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 8ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 279ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 547ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 565ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 750ms
 ✓ src/App.test.tsx (17 tests) 922ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:56:59
   Duration  3.78s (transform 745ms, setup 0ms, collect 3.27s, tests 3.17s, environment 6.17s, prepare 2.75s)
```

### MUT-018 — итог: 2.2-C M24 aside flex 0 0 -> 1 1
- HEAD: `58cc7e5`
- blob: `HEAD:src/App.css`
- Файл: `src/App.css` (sha256: ce2099f8612bf1bef2cf0973641b9e364ce9a8183bee44db166cc7b5f3efaf50 · sha256 до/после: ce2099f8612b / ce2099f8612b)
- Мутация: `flex: 0 0 360px` → `flex: 1 1 360px`
- Команда: `npm test`
- Прогоны: baseline RUN-1212 (exit 0) · mutant RUN-1213 (exit 1) · restored RUN-1214 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### RUN-1215 — vitest post-mutation
- Время: 2026-10-28T03:57:18.355Z · длительность 4.6s
- HEAD: `58cc7e5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1215.log` (sha256 2dfef1ce6077bb71)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 325ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 728ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 804ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 952ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1156ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:57:19
   Duration  3.57s (transform 850ms, setup 0ms, collect 3.38s, tests 4.08s, environment 7.85s, prepare 2.72s)
```

### MUT-019 — 2.2-C M17 SessionPane removed (начат)
### RUN-1216 — MUT-019 baseline
- Время: 2026-10-28T03:57:31.970Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1216.log` (sha256 ed0dcdafb5f15b76)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 422ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 740ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  323ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 778ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1053ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1252ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:57:32
   Duration  3.73s (transform 865ms, setup 0ms, collect 3.52s, tests 4.37s, environment 8.47s, prepare 3.15s)
```

### RUN-1217 — MUT-019 mutant
- Время: 2026-10-28T03:57:36.801Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1217.log` (sha256 f2e5701b70bcda85)

```text
   × раскладка приложения > L3: App.tsx оборачивает сайдбар и панель в элемент с классом layout 8ms
   × App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте 379ms
   × App: каркас и запуск > A4: пока список грузится: «Загрузка сессий…» в сайдбаре и подсказка в панели, alert нет 51ms
   × App: каркас и запуск > A5: ошибка списка: alert с текстом и кодом, панель по-прежнему с подсказкой 48ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 137ms
   × App: выбор сессии из списка > A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз 73ms
   × App: выбор сессии из списка > A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI) 116ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 68ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 74ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 53ms
   × App: открытие произвольного .db > A14: отмена диалога ничего не запускает и ничего не показывает 39ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 34ms
   × App: открытие произвольного .db > A16: «Закрыть файл» возвращает панель к подсказке и убирает секцию 58ms
   × App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии 40ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /className="la…/>[\s\S]*<SessionPane\s*\
 Test Files  2 failed | 16 passed (18)
      Tests  14 failed | 234 passed (248)
--- tail ---
export function App(): React.JSX.Element {
  return (
    <main className=\"container\">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      <div className=\"layout\">
        <SessionSidebar />
      </div>
    </main>
  );
}
export default App;
"
 ❯ tests/app_layout.test.ts:24:33
     22| 
     23|   it('L3: App.tsx оборачивает сайдбар и панель в элемент с классом lay…
     24|     expect(read('src/App.tsx')).toMatch(/className="layout"[\s\S]*<Ses…
       |                                 ^
     25|   });
     26| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/14]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  14 failed | 234 passed (248)
   Start at  04:57:37
   Duration  3.83s (transform 1.03s, setup 0ms, collect 3.69s, tests 4.29s, environment 8.18s, prepare 2.98s)
```

### RUN-1218 — MUT-019 restored
- Время: 2026-10-28T03:57:41.711Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1218.log` (sha256 6d2c0726d1a2314e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 360ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 744ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 723ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1063ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1211ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:57:42
   Duration  3.63s (transform 881ms, setup 0ms, collect 3.37s, tests 4.22s, environment 8.08s, prepare 2.85s)
```

### MUT-019 — итог: 2.2-C M17 SessionPane removed
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `        <SessionPane />
` → ``
- Команда: `npm test`
- Прогоны: baseline RUN-1216 (exit 0) · mutant RUN-1217 (exit 1) · restored RUN-1218 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 14 из 248 failed)**

### MUT-020 — 2.2-C M18 SessionSidebar removed (начат)
### RUN-1219 — MUT-020 baseline
- Время: 2026-10-28T03:57:46.683Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1219.log` (sha256 3ffa8f3308baaddc)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 421ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 698ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 778ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 947ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1199ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  314ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:57:47
   Duration  3.78s (transform 1.01s, setup 0ms, collect 3.66s, tests 4.16s, environment 8.35s, prepare 2.82s)
```

### RUN-1220 — MUT-020 mutant
- Время: 2026-10-28T03:57:51.616Z · длительность 18.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1220.log` (sha256 5425a7256fdc0cfa)

```text
   × раскладка приложения > L3: App.tsx оборачивает сайдбар и панель в элемент с классом layout 8ms
   × App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте 307ms
   × App: каркас и запуск > A2: при запуске список сессий запрашивается ровно один раз; get_system_status не вызывается никогда 1015ms
   × App: каркас и запуск > A3: устаревших текстов шага 0.3 нет ни в одном состоянии 1014ms
   × App: каркас и запуск > A4: пока список грузится: «Загрузка сессий…» в сайдбаре и подсказка в панели, alert нет 3ms
   × App: каркас и запуск > A5: ошибка списка: alert с текстом и кодом, панель по-прежнему с подсказкой 1011ms
   × App: каркас и запуск > A6: пустой список: «Сессий не найдено» 1011ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 1015ms
   × App: выбор сессии из списка > A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз 1011ms
   × App: выбор сессии из списка > A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI) 1011ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 1013ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 1013ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 1011ms
   × App: открытие произвольного .db > A14: отмена диалога ничего не запускает и ничего не показывает 1012ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 1012ms
   × App: открытие произвольного .db > A16: «Закрыть файл» возвращает панель к подсказке и убирает секцию 1014ms
   × App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии 1013ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /className="la…/>[\s\S]*<SessionPane\s*\
 Test Files  2 failed | 16 passed (18)
      Tests  17 failed | 231 passed (248)
--- tail ---
export function App(): React.JSX.Element {
  return (
    <main className=\"container\">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      <div className=\"layout\">
        <SessionPane />
      </div>
    </main>
  );
}
export default App;
"
 ❯ tests/app_layout.test.ts:24:33
     22| 
     23|   it('L3: App.tsx оборачивает сайдбар и панель в элемент с классом lay…
     24|     expect(read('src/App.tsx')).toMatch(/className="layout"[\s\S]*<Ses…
       |                                 ^
     25|   });
     26| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  17 failed | 231 passed (248)
   Start at  04:57:52
   Duration  16.98s (transform 996ms, setup 0ms, collect 3.51s, tests 17.48s, environment 8.25s, prepare 2.78s)
```

### RUN-1221 — MUT-020 restored
- Время: 2026-10-28T03:58:09.693Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1221.log` (sha256 ed1f955db99da79a)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 410ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 715ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  331ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 812ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 991ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1205ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  319ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:10
   Duration  3.70s (transform 977ms, setup 0ms, collect 3.69s, tests 4.25s, environment 7.83s, prepare 2.82s)
```

### MUT-020 — итог: 2.2-C M18 SessionSidebar removed
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `        <SessionSidebar />
` → ``
- Команда: `npm test`
- Прогоны: baseline RUN-1219 (exit 0) · mutant RUN-1220 (exit 1) · restored RUN-1221 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 17 из 248 failed)**

### MUT-021 — 2.2-C M19 h1 text (начат)
### RUN-1222 — MUT-021 baseline
- Время: 2026-10-28T03:58:14.742Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1222.log` (sha256 53f49d5dda996781)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 424ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 772ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 831ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  338ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 956ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1230ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  364ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:15
   Duration  3.78s (transform 887ms, setup 0ms, collect 3.84s, tests 4.33s, environment 8.04s, prepare 2.92s)
```

### RUN-1223 — MUT-021 mutant
- Время: 2026-10-28T03:58:19.623Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1223.log` (sha256 c041f905bd32cfc0)

```text
   × App: реально отрисованная разметка > содержит заголовок и подзаголовок приложения 13ms
   × App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте 275ms
AssertionError: expected 'Agent Inspector' to be 'Agent Observability Inspector' // Object.is equality
AssertionError: expected '<main class="container"><h1>Agent Ins…' to contain '<h1>Agent Observability Inspector</h1>'
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "Agent Inspector"
 ❯ src/App.test.tsx:82:67
     80|     const { container } = render(<App />);
     81|     expect(container.querySelector('main.container')).not.toBeNull();
     82|     expect(screen.getByRole('heading', { level: 1 }).textContent).toBe…
       |                                                                   ^
     83|     expect(screen.getByText('Pure Antigravity Edition')).toBeTruthy();
     84|     expect(screen.getByRole('complementary', { name: 'Боковая панель с…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/smoke.test.ts > App: реально отрисованная разметка > содержит заголовок и подзаголовок приложения
AssertionError: expected '<main class="container"><h1>Agent Ins…' to contain '<h1>Agent Observability Inspector</h1>'
Expected: "<h1>Agent Observability Inspector</h1>"
Received: "<main class="container"><h1>Agent Inspector</h1><p>Pure Antigravity Edition</p><div class="layout"><aside aria-label="Боковая панель сессий"><div><h2>Сессии</h2><button type="button" aria-label="Обновить список">Обновить список</button><button type="button" aria-label="Открыть файл .db">Открыть .db…</button></div><p role="status">Загрузка сессий…</p></aside><section aria-label="Выбранная сессия"><p>Выберите сессию в списке слева или откройте файл .db</p></section></div></main>"
 ❯ tests/smoke.test.ts:45:18
     43| 
     44|   it('содержит заголовок и подзаголовок приложения', () => {
     45|     expect(html).toContain('<h1>Agent Observability Inspector</h1>');
       |                  ^
     46|     expect(html).toContain('<p>Pure Antigravity Edition</p>');
     47|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  04:58:20
   Duration  3.78s (transform 1.00s, setup 0ms, collect 3.78s, tests 4.11s, environment 8.65s, prepare 2.84s)
```

### RUN-1224 — MUT-021 restored
- Время: 2026-10-28T03:58:24.495Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1224.log` (sha256 560110a402cfbe1c)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 412ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 777ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  346ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 790ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1080ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  354ms
 ✓ src/App.test.tsx (17 tests) 1151ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:25
   Duration  3.67s (transform 854ms, setup 0ms, collect 3.62s, tests 4.33s, environment 7.98s, prepare 2.95s)
```

### MUT-021 — итог: 2.2-C M19 h1 text
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `<h1>Agent Observability Inspector</h1>` → `<h1>Agent Inspector</h1>`
- Команда: `npm test`
- Прогоны: baseline RUN-1222 (exit 0) · mutant RUN-1223 (exit 1) · restored RUN-1224 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-022 — 2.2-C M20 subtitle (начат)
### RUN-1225 — MUT-022 baseline
- Время: 2026-10-28T03:58:29.478Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1225.log` (sha256 67c1b024b34c482b)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 383ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 799ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  338ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 734ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1045ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1260ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  379ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:30
   Duration  3.67s (transform 743ms, setup 0ms, collect 3.35s, tests 4.34s, environment 8.24s, prepare 2.78s)
```

### RUN-1226 — MUT-022 mutant
- Время: 2026-10-28T03:58:34.293Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1226.log` (sha256 f34750774852f9dc)

```text
   × App: реально отрисованная разметка > содержит заголовок и подзаголовок приложения 13ms
   × App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте 381ms
AssertionError: expected '<main class="container"><h1>Agent Obs…' to contain '<p>Pure Antigravity Edition</p>'
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/App.test.tsx:83:19
     81|     expect(container.querySelector('main.container')).not.toBeNull();
     82|     expect(screen.getByRole('heading', { level: 1 }).textContent).toBe…
     83|     expect(screen.getByText('Pure Antigravity Edition')).toBeTruthy();
       |                   ^
     84|     expect(screen.getByRole('complementary', { name: 'Боковая панель с…
     85|     expect(pane()).toBeTruthy();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/smoke.test.ts > App: реально отрисованная разметка > содержит заголовок и подзаголовок приложения
AssertionError: expected '<main class="container"><h1>Agent Obs…' to contain '<p>Pure Antigravity Edition</p>'
Expected: "<p>Pure Antigravity Edition</p>"
Received: "<main class="container"><h1>Agent Observability Inspector</h1><p>Antigravity Edition</p><div class="layout"><aside aria-label="Боковая панель сессий"><div><h2>Сессии</h2><button type="button" aria-label="Обновить список">Обновить список</button><button type="button" aria-label="Открыть файл .db">Открыть .db…</button></div><p role="status">Загрузка сессий…</p></aside><section aria-label="Выбранная сессия"><p>Выберите сессию в списке слева или откройте файл .db</p></section></div></main>"
 ❯ tests/smoke.test.ts:46:18
     44|   it('содержит заголовок и подзаголовок приложения', () => {
     45|     expect(html).toContain('<h1>Agent Observability Inspector</h1>');
     46|     expect(html).toContain('<p>Pure Antigravity Edition</p>');
       |                  ^
     47|   });
     48| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  04:58:35
   Duration  3.68s (transform 925ms, setup 0ms, collect 3.70s, tests 4.46s, environment 7.87s, prepare 2.78s)
```

### RUN-1227 — MUT-022 restored
- Время: 2026-10-28T03:58:39.044Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1227.log` (sha256 15f8f5034d660068)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 413ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 738ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 762ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  309ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1089ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ src/App.test.tsx (17 tests) 1251ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  342ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:39
   Duration  3.72s (transform 954ms, setup 0ms, collect 3.67s, tests 4.37s, environment 8.24s, prepare 2.79s)
```

### MUT-022 — итог: 2.2-C M20 subtitle
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `<p>Pure Antigravity Edition</p>` → `<p>Antigravity Edition</p>`
- Команда: `npm test`
- Прогоны: baseline RUN-1225 (exit 0) · mutant RUN-1226 (exit 1) · restored RUN-1227 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-023 — 2.2-C M21 css import removed (начат)
### RUN-1228 — MUT-023 baseline
- Время: 2026-10-28T03:58:44.108Z · длительность 4.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1228.log` (sha256 ae27689a0b12e214)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 375ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 696ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 764ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  330ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 978ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1208ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  316ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:44
   Duration  3.67s (transform 982ms, setup 0ms, collect 3.64s, tests 4.14s, environment 8.01s, prepare 2.98s)
```

### RUN-1229 — MUT-023 mutant
- Время: 2026-10-28T03:58:48.864Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1229.log` (sha256 d498365ccf5b8f72)

```text
   × раскладка приложения > L1: App.tsx подключает ./App.css, а файл существует 9ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /import\s+['"]\.\/App\.css…/App\.css['"]
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
  return (
    <main className=\"container\">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      <div className=\"layout\">
        <SessionSidebar />
        <SessionPane />
      </div>
    </main>
  );
}
export default App;
"
 ❯ tests/app_layout.test.ts:13:33
     11| describe('раскладка приложения', () => {
     12|   it('L1: App.tsx подключает ./App.css, а файл существует', () => {
     13|     expect(read('src/App.tsx')).toMatch(/import\s+['"]\.\/App\.css['"]…
       |                                 ^
     14|     expect(existsSync(join(root, 'src', 'App.css'))).toBe(true);
     15|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:58:49
   Duration  3.78s (transform 830ms, setup 0ms, collect 3.43s, tests 4.45s, environment 8.22s, prepare 3.01s)
```

### RUN-1230 — MUT-023 restored
- Время: 2026-10-28T03:58:53.714Z · длительность 4.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1230.log` (sha256 26dd2435998bafd0)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 304ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 607ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 630ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 788ms
 ✓ src/App.test.tsx (17 tests) 985ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:54
   Duration  3.87s (transform 819ms, setup 0ms, collect 3.10s, tests 3.42s, environment 6.33s, prepare 2.97s)
```

### MUT-023 — итог: 2.2-C M21 css import removed
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `import './App.css';
` → ``
- Команда: `npm test`
- Прогоны: baseline RUN-1228 (exit 0) · mutant RUN-1229 (exit 1) · restored RUN-1230 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-024 — 2.2-C M22 layout class (начат)
### RUN-1231 — MUT-024 baseline
- Время: 2026-10-28T03:58:58.880Z · длительность 4.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1231.log` (sha256 bd7687019c58a931)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 441ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 686ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 751ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1042ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  328ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1140ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  313ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:58:59
   Duration  3.68s (transform 919ms, setup 0ms, collect 3.84s, tests 4.18s, environment 7.94s, prepare 2.85s)
```

### RUN-1232 — MUT-024 mutant
- Время: 2026-10-28T03:59:03.745Z · длительность 5.4s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1232.log` (sha256 0d3830fea0e3d8bd)

```text
   × раскладка приложения > L3: App.tsx оборачивает сайдбар и панель в элемент с классом layout 8ms
AssertionError: expected 'import React from \'react\';\nimport …' to match /className="la…/>[\s\S]*<SessionPane\s*\
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
  return (
    <main className=\"container\">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      <div className=\"row\">
        <SessionSidebar />
        <SessionPane />
      </div>
    </main>
  );
}
export default App;
"
 ❯ tests/app_layout.test.ts:24:33
     22| 
     23|   it('L3: App.tsx оборачивает сайдбар и панель в элемент с классом lay…
     24|     expect(read('src/App.tsx')).toMatch(/className="layout"[\s\S]*<Ses…
       |                                 ^
     25|   });
     26| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  04:59:04
   Duration  4.37s (transform 1.20s, setup 0ms, collect 4.54s, tests 5.63s, environment 9.22s, prepare 3.20s)
```

### RUN-1233 — MUT-024 restored
- Время: 2026-10-28T03:59:09.299Z · длительность 6.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1233.log` (sha256 7793cb5f0e16bdff)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 323ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 810ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 807ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1078ms
 ✓ src/App.test.tsx (17 tests) 1236ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  312ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:59:10
   Duration  5.31s (transform 2.92s, setup 0ms, collect 5.69s, tests 4.37s, environment 7.67s, prepare 3.69s)
```

### MUT-024 — итог: 2.2-C M22 layout class
- HEAD: `560e07e`
- blob: `8e1951a2677665d3eaf6f7a87e41d1b7d02775c6`
- Файл: `src/App.tsx` (sha256: 9929b891ba0dcba53c07860659c7b25b8babf7df2ef11ba6b81eaa3759e30641 · sha256 до/после: 9929b891ba0d / 9929b891ba0d)
- Мутация: `className="layout"` → `className="row"`
- Команда: `npm test`
- Прогоны: baseline RUN-1231 (exit 0) · mutant RUN-1232 (exit 1) · restored RUN-1233 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### RUN-1234 — capture UNIT_RESULTS.md
- Время: 2026-10-28T03:59:22.530Z · длительность 7.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1234.log` (sha256 72040c7c6b728f4e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 819ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  359ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 539ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  320ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 944ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1320ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  321ms
 ✓ tests/sessions_contract.test.ts (8 tests) 13ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/App.test.tsx (17 tests) 1765ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  359ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:59:24
   Duration  6.10s (transform 1.92s, setup 0ms, collect 5.65s, tests 5.53s, environment 13.67s, prepare 4.62s)
```

### RUN-1235 — typecheck@H
- Время: 2026-10-28T03:59:38.388Z · длительность 3.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1235.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1236 — build@H
- Время: 2026-10-28T03:59:41.689Z · длительность 4.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1236.log` (sha256 2f258be984f4d7ed)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 42 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-_gYoa35y.css    0.16 kB │ gzip:  0.14 kB
dist/assets/index-BqvYn_ws.js   234.60 kB │ gzip: 73.30 kB
✓ built in 1.11s
```

### RUN-1237 — cargo test@H
- Время: 2026-10-28T03:59:45.966Z · длительность 2.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1237.log` (sha256 3d655a19caf9fb1e)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-60ae87b8c8a3c59e.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1238 — clippy@H
- Время: 2026-10-28T03:59:48.847Z · длительность 0.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1238.log` (sha256 d9533554809e0846)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.73s
```

### RUN-1239 — fmt@H
- Время: 2026-10-28T03:59:49.990Z · длительность 0.4s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1239.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1240 — 2.2-C verify
- Время: 2026-10-28T03:59:50.662Z · длительность 0.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 58cc7e5 --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1240.log` (sha256 23389f75417aa4a7)

```text
Задача 58cc7e5..560e07e · последний коммит с кодом 560e07e · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1216 на 560e07e: 248 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1234 на 560e07e: 248 passed, 0 failed
✘ Мутации [src/App.css]: нет KILLED на 560e07e (есть мутации на других коммитах — код менялся после них)
✔ Мутации [src/App.tsx]: MUT-019, MUT-020, MUT-021, MUT-022, MUT-023, MUT-024 KILLED на 560e07e
✘ Мутации [src/components/session/SessionPane.tsx]: нет KILLED на 560e07e (есть мутации на других коммитах — код менялся после них)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 85
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (2)
```

### MUT-025 — 2.2-C M01 idle text (начат)
### RUN-1241 — MUT-025 baseline
- Время: 2026-10-28T03:59:56.726Z · длительность 7.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1241.log` (sha256 84c7ef5f4003f812)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 23ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 580ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  363ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 989ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  439ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1065ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  317ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1271ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  307ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1732ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  487ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  04:59:57
   Duration  5.62s (transform 1.90s, setup 0ms, collect 5.82s, tests 5.77s, environment 12.30s, prepare 4.08s)
```

### RUN-1242 — MUT-025 mutant
- Время: 2026-10-28T04:00:03.898Z · длительность 6.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1242.log` (sha256 6c2f7bc5348462d9)

```text
   × SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка 323ms
   × App: каркас и запуск > A4: пока список грузится: «Загрузка сессий…» в сайдбаре и подсказка в панели, alert нет 30ms
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "Выберите сессию в списке справа или откройте файл .db"
 ❯ src/App.test.tsx:116:32
    114|     render(<App />);
    115|     expect(screen.getByText('Загрузка сессий…')).toBeTruthy();
    116|     expect(pane().textContent).toBe('Выберите сессию в списке слева ил…
       |                                ^
    117|     expect(screen.queryByRole('alert')).toBeNull();
    118|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка
AssertionError: expected 'Выберите сессию в списке справа или о…' to be 'Выберите сессию в списке слева или от…' // Object.is equality
Expected: "Выберите сессию в списке слева или откройте файл .db"
Received: "Выберите сессию в списке справа или откройте файл .db"
 ❯ src/components/session/SessionPane.test.tsx:49:32
     47|   it('C1: пока ничего не выбрано (idle): подсказка, без status/alert/с…
     48|     render(<SessionPane />);
     49|     expect(pane().textContent).toBe('Выберите сессию в списке слева ил…
       |                                ^
     50|     expect(screen.queryByRole('status')).toBeNull();
     51|     expect(screen.queryByRole('alert')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  05:00:05
   Duration  5.29s (transform 1.55s, setup 0ms, collect 5.24s, tests 5.75s, environment 11.32s, prepare 4.09s)
```

### RUN-1243 — MUT-025 restored
- Время: 2026-10-28T04:00:10.829Z · длительность 6.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1243.log` (sha256 4fe5d3c7f7be40d5)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 12ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 488ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 916ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  360ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 970ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1267ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  336ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1493ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  380ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:00:12
   Duration  5.19s (transform 1.73s, setup 0ms, collect 5.11s, tests 5.27s, environment 11.91s, prepare 4.26s)
```

### MUT-025 — итог: 2.2-C M01 idle text
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Выберите сессию в списке слева` → `Выберите сессию в списке справа`
- Команда: `npm test`
- Прогоны: baseline RUN-1241 (exit 0) · mutant RUN-1242 (exit 1) · restored RUN-1243 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-026 — 2.2-C M02 role=status removed (начат)
### RUN-1244 — MUT-026 baseline
- Время: 2026-10-28T04:00:17.994Z · длительность 6.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1244.log` (sha256 40b8784d999013ad)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 20ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 510ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  304ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 858ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  343ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 855ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1267ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  314ms
 ✓ src/App.test.tsx (17 tests) 1499ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  393ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:00:19
   Duration  5.07s (transform 1.68s, setup 0ms, collect 5.56s, tests 5.12s, environment 11.50s, prepare 3.95s)
```

### RUN-1245 — MUT-026 mutant
- Время: 2026-10-28T04:00:24.760Z · длительность 6.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1245.log` (sha256 51fff07070b20c32)

```text
   × SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет 78ms
   × SessionPane: состояния > C7: панель реагирует на смену состояния стора без перемонтирования 16ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 137ms
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    <section
      aria-label="Выбранная сессия"
    >
      <p>
        Загрузка сессии…
      </p>
    </section>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/session/SessionPane.test.tsx:102:19
    100|     expect(pane().textContent).toContain('Выберите сессию');
    101|     act(() => seed({ detailsStatus: 'loading', details: null }));
    102|     expect(screen.getByRole('status')).toBeTruthy();
       |                   ^
    103|     act(() => seed({ detailsStatus: 'success', details: details() }));
    104|     expect(value('Шагов')).toBe('380');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  05:00:25
   Duration  5.17s (transform 2.07s, setup 0ms, collect 5.44s, tests 5.57s, environment 11.09s, prepare 4.14s)
```

### RUN-1246 — MUT-026 restored
- Время: 2026-10-28T04:00:31.466Z · длительность 6.4s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1246.log` (sha256 3289df7e7349edb3)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 22ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 411ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 911ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  305ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 960ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  407ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1216ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  349ms
 ✓ src/App.test.tsx (17 tests) 1408ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  355ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:00:32
   Duration  4.74s (transform 1.33s, setup 0ms, collect 4.28s, tests 5.03s, environment 10.34s, prepare 3.84s)
```

### MUT-026 — итог: 2.2-C M02 role=status removed
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<p role="status">Загрузка сессии…</p>` → `<p>Загрузка сессии…</p>`
- Команда: `npm test`
- Прогоны: baseline RUN-1244 (exit 0) · mutant RUN-1245 (exit 1) · restored RUN-1246 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-027 — 2.2-C M03 loading text (начат)
### RUN-1247 — MUT-027 baseline
- Время: 2026-10-28T04:00:38.220Z · длительность 7.1s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1247.log` (sha256 7b640db55bbba743)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 588ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  376ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 995ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  337ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1000ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  414ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1187ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  301ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ src/App.test.tsx (17 tests) 1823ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:00:39
   Duration  5.68s (transform 1.80s, setup 0ms, collect 5.25s, tests 5.73s, environment 12.74s, prepare 4.25s)
```

### RUN-1248 — MUT-027 mutant
- Время: 2026-10-28T04:00:45.434Z · длительность 6.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1248.log` (sha256 1787c9a124619345)

```text
   × SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет 52ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 96ms
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "Загрузка…"
 ❯ src/App.test.tsx:156:60
    154|     expect(calls('load_session_details')).toHaveLength(1);
    155|     expect(calls('load_session_details')[0]).toEqual(['load_session_de…
    156|     expect(within(pane()).getByRole('status').textContent).toBe('Загру…
       |                                                            ^
    157|     await act(async () => {
    158|       d.resolve(details(TOP, 380));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C2: загрузка: role="status" «Загрузка сессии…», подсказки и данных нет
AssertionError: expected 'Загрузка…' to be 'Загрузка сессии…' // Object.is equality
Expected: "Загрузка сессии…"
Received: "Загрузка…"
 ❯ src/components/session/SessionPane.test.tsx:58:52
     56|     seed({ detailsStatus: 'loading', details: null, selectedId: ID });
     57|     render(<SessionPane />);
     58|     expect(screen.getByRole('status').textContent).toBe('Загрузка сесс…
       |                                                    ^
     59|     expect(pane().textContent).toBe('Загрузка сессии…');
     60|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  05:00:46
   Duration  4.73s (transform 1.20s, setup 0ms, collect 4.49s, tests 5.07s, environment 10.13s, prepare 3.52s)
```

### RUN-1249 — MUT-027 restored
- Время: 2026-10-28T04:00:52.201Z · длительность 6.5s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1249.log` (sha256 160ba8c713ab7bf9)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 12ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 452ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 944ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  314ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1011ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  423ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1153ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  325ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1572ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  448ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:00:53
   Duration  5.02s (transform 1.89s, setup 0ms, collect 6.00s, tests 5.27s, environment 10.76s, prepare 3.68s)
```

### MUT-027 — итог: 2.2-C M03 loading text
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Загрузка сессии…` → `Загрузка…`
- Команда: `npm test`
- Прогоны: baseline RUN-1247 (exit 0) · mutant RUN-1248 (exit 1) · restored RUN-1249 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-028 — 2.2-C M04 error text (начат)
### RUN-1250 — MUT-028 baseline
- Время: 2026-10-28T04:00:59.175Z · длительность 6.1s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1250.log` (sha256 84205385060c080d)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 388ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 893ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 906ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  458ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1076ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1689ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  406ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:01:00
   Duration  4.76s (transform 1.20s, setup 0ms, collect 4.48s, tests 5.08s, environment 9.78s, prepare 3.75s)
```

### RUN-1251 — MUT-028 mutant
- Время: 2026-10-28T04:01:05.415Z · длительность 6.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1251.log` (sha256 c74262c035ea7cbc)

```text
   × SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар) 30ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 61ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 83ms
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
Received: "Сессия не загружена!"
 ❯ src/App.test.tsx:290:32
    288|     const alert = await screen.findByRole('alert');
    289|     expect(alert.textContent).toBe('database file not found: C:\\x.db …
    290|     expect(pane().textContent).toBe('Сессия не загружена.');
       |                                ^
    291|     expect(screen.queryByRole('region', { name: 'Открытый файл' })).to…
    292|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар)
AssertionError: expected 'Сессия не загружена!' to be 'Сессия не загружена.' // Object.is equality
Expected: "Сессия не загружена."
Received: "Сессия не загружена!"
 ❯ src/components/session/SessionPane.test.tsx:65:32
     63|     seed({ detailsStatus: 'error', details: null, detailsError: { mess…
     64|     render(<SessionPane />);
     65|     expect(pane().textContent).toBe('Сессия не загружена.');
       |                                ^
     66|     expect(screen.queryByRole('alert')).toBeNull();
     67|     expect(pane().textContent).not.toContain('boom');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  05:01:06
   Duration  4.85s (transform 1.36s, setup 0ms, collect 5.12s, tests 4.81s, environment 11.01s, prepare 3.76s)
```

### RUN-1252 — MUT-028 restored
- Время: 2026-10-28T04:01:12.340Z · длительность 6.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1252.log` (sha256 d46823f89839d4ab)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 444ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 883ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1097ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 865ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  414ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/App.test.tsx (17 tests) 1501ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  341ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:01:13
   Duration  5.27s (transform 1.47s, setup 0ms, collect 5.15s, tests 4.91s, environment 11.12s, prepare 4.17s)
```

### MUT-028 — итог: 2.2-C M04 error text
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `Сессия не загружена.` → `Сессия не загружена!`
- Команда: `npm test`
- Прогоны: baseline RUN-1250 (exit 0) · mutant RUN-1251 (exit 1) · restored RUN-1252 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-029 — 2.2-C M05 error gets role=alert (начат)
### RUN-1253 — MUT-029 baseline
- Время: 2026-10-28T04:01:19.551Z · длительность 6.1s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1253.log` (sha256 6d1f905ad786064e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 420ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 870ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  415ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 972ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  320ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1172ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  366ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/App.test.tsx (17 tests) 1492ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  369ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:01:20
   Duration  4.80s (transform 1.54s, setup 0ms, collect 5.07s, tests 5.05s, environment 10.56s, prepare 3.64s)
```

### RUN-1254 — MUT-029 mutant
- Время: 2026-10-28T04:01:25.835Z · длительность 8.2s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1254.log` (sha256 ea6913ee2fe704cf)

```text
   × SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар) 26ms
   × App: выбор сессии из списка > A11: ошибка загрузки сессии: alert с текстом и кодом в сайдбаре, в панели «Сессия не загружена.» 1061ms
   × App: открытие произвольного .db > A15: ошибка открытия: alert с кодом, панель «Сессия не загружена.», секции файла нет 1047ms
AssertionError: expected <p role="alert"></p> to be null
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    289|     expect(alert.textContent).toBe('database file not found: C:\\x.db …
    290|     expect(pane().textContent).toBe('Сессия не загружена.');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C3: ошибка: нейтральный текст «Сессия не загружена.» без role="alert" (причину показывает сайдбар)
AssertionError: expected <p role="alert"></p> to be null
- Expected: 
null
+ Received: 
<p
  role="alert"
>
  Сессия не загружена.
</p>
 ❯ src/components/session/SessionPane.test.tsx:66:41
     64|     render(<SessionPane />);
     65|     expect(pane().textContent).toBe('Сессия не загружена.');
     66|     expect(screen.queryByRole('alert')).toBeNull();
       |                                         ^
     67|     expect(pane().textContent).not.toContain('boom');
     68|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  05:01:26
   Duration  6.76s (transform 1.34s, setup 0ms, collect 5.21s, tests 6.99s, environment 10.87s, prepare 3.87s)
```

### RUN-1255 — MUT-029 restored
- Время: 2026-10-28T04:01:34.160Z · длительность 6.2s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1255.log` (sha256 6fde3d51fdb9d3ea)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 20ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 19ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 446ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 829ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 903ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  374ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 11ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1205ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  387ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1499ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  477ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:01:35
   Duration  4.68s (transform 1.32s, setup 0ms, collect 5.28s, tests 5.02s, environment 9.95s, prepare 3.59s)
```

### MUT-029 — итог: 2.2-C M05 error gets role=alert
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<p>Сессия не загружена.</p>` → `<p role="alert">Сессия не загружена.</p>`
- Команда: `npm test`
- Прогоны: baseline RUN-1253 (exit 0) · mutant RUN-1254 (exit 1) · restored RUN-1255 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-030 — 2.2-C M06 id slice 8->7 (начат)
### RUN-1256 — MUT-030 baseline
- Время: 2026-10-28T04:01:40.728Z · длительность 6.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1256.log` (sha256 77bc17a6bf2a9ef4)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 20ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 444ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1077ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  343ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 916ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  415ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1364ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  453ms
 ✓ tests/domain_contract.test.ts (3 tests) 10ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1765ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  411ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:01:41
   Duration  4.91s (transform 1.34s, setup 0ms, collect 4.74s, tests 5.71s, environment 10.52s, prepare 3.70s)
```

### RUN-1257 — MUT-030 mutant
- Время: 2026-10-28T04:01:47.748Z · длительность 12.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1257.log` (sha256 3719c87ba40fe4a0)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 29ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 1175ms
   × App: выбор сессии из списка > A9: повторный клик по уже выбранной сессии не вызывает загрузку второй раз 1037ms
   × App: выбор сессии из списка > A10: быстрое переключение A -> B: поздний ответ A не затирает панель (Epoch Guard сквозь весь UI) 1043ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 1043ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 1039ms
   × App: открытие произвольного .db > A17: после открытия файла выбор сессии из списка заменяет его: секции файла нет, данные выбранной сессии 1042ms
AssertionError: expected 'Сессия 6c8c9cd' to be 'Сессия 6c8c9cd8' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  7 failed | 241 passed (248)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/App.test.tsx:326:26
    324|     await screen.findByRole('region', { name: 'Открытый файл' });
    325|     fireEvent.click(mainButton(TOP));
    326|     await within(pane()).findByText('Сессия ' + TOP.slice(0, 8));
       |                          ^
    327|     expect(screen.queryByRole('region', { name: 'Открытый файл' })).to…
    328|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected 'Сессия 6c8c9cd' to be 'Сессия 6c8c9cd8' // Object.is equality
Expected: "Сессия 6c8c9cd8"
Received: "Сессия 6c8c9cd"
 ❯ src/components/session/SessionPane.test.tsx:73:75
     71|     seed({ detailsStatus: 'success', details: details(), selectedId: I…
     72|     render(<SessionPane />);
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
       |                                                                           ^
     74|     expect(value('Идентификатор сессии')).toBe(ID);
     75|     expect(value('Траектория')).toBe('traj-xyz');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  7 failed | 241 passed (248)
   Start at  05:01:48
   Duration  10.61s (transform 1.24s, setup 0ms, collect 4.75s, tests 11.01s, environment 11.48s, prepare 4.16s)
```

### RUN-1258 — MUT-030 restored
- Время: 2026-10-28T04:01:59.908Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1258.log` (sha256 ca6f4b046a4adea1)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 469ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 938ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 963ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  405ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1233ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  320ms
 ✓ src/App.test.tsx (17 tests) 1468ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  335ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:00
   Duration  4.51s (transform 1.04s, setup 0ms, collect 4.10s, tests 5.20s, environment 10.19s, prepare 3.58s)
```

### MUT-030 — итог: 2.2-C M06 id slice 8->7
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `details.cascade_id.slice(0, 8)` → `details.cascade_id.slice(0, 7)`
- Команда: `npm test`
- Прогоны: baseline RUN-1256 (exit 0) · mutant RUN-1257 (exit 1) · restored RUN-1258 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 248 failed)**

### MUT-031 — 2.2-C M07 full id dd -> short (начат)
### RUN-1259 — MUT-031 baseline
- Время: 2026-10-28T04:02:05.969Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1259.log` (sha256 a2a72cf99a66d016)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 20ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 388ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 949ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  365ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 956ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  391ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1183ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  330ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1426ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  375ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:07
   Duration  4.45s (transform 1.19s, setup 0ms, collect 4.46s, tests 5.04s, environment 9.63s, prepare 3.51s)
```

### RUN-1260 — MUT-031 mutant
- Время: 2026-10-28T04:02:11.914Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1260.log` (sha256 7c91b22c804ba40b)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 37ms
AssertionError: expected '6c8c9cd8' to be '6c8c9cd8-f549-4add-938c-9611919cb1f7' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  443ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1260ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  347ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1497ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  513ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '6c8c9cd8' to be '6c8c9cd8-f549-4add-938c-9611919cb1f7' // Object.is equality
Expected: "6c8c9cd8-f549-4add-938c-9611919cb1f7"
Received: "6c8c9cd8"
 ❯ src/components/session/SessionPane.test.tsx:74:43
     72|     render(<SessionPane />);
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
     74|     expect(value('Идентификатор сессии')).toBe(ID);
       |                                           ^
     75|     expect(value('Траектория')).toBe('traj-xyz');
     76|     expect(value('Шагов')).toBe('380');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:02:12
   Duration  4.55s (transform 1.08s, setup 0ms, collect 4.27s, tests 5.35s, environment 10.14s, prepare 3.48s)
```

### RUN-1261 — MUT-031 restored
- Время: 2026-10-28T04:02:17.767Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1261.log` (sha256 a3196683a330523e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 491ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  304ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 962ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  347ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 947ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  386ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1183ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  304ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1555ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  377ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:18
   Duration  4.63s (transform 990ms, setup 0ms, collect 4.32s, tests 5.28s, environment 10.26s, prepare 3.92s)
```

### MUT-031 — итог: 2.2-C M07 full id dd -> short
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dd>{details.cascade_id}</dd>` → `<dd>{details.cascade_id.slice(0, 8)}</dd>`
- Команда: `npm test`
- Прогоны: baseline RUN-1259 (exit 0) · mutant RUN-1260 (exit 1) · restored RUN-1261 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-032 — 2.2-C M08 dt label Траектория (начат)
### RUN-1262 — MUT-032 baseline
- Время: 2026-10-28T04:02:23.979Z · длительность 6.3s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1262.log` (sha256 6fc1a5ffa82551b2)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 543ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  344ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 819ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 914ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  353ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1151ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 7ms
 ✓ src/App.test.tsx (17 tests) 1636ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  396ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:24
   Duration  5.02s (transform 1.73s, setup 0ms, collect 5.69s, tests 5.20s, environment 10.63s, prepare 3.85s)
```

### RUN-1263 — MUT-032 mutant
- Время: 2026-10-28T04:02:30.380Z · длительность 6.2s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1263.log` (sha256 a365eebfe010a9a2)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 64ms
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:75:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:02:31
   Duration  4.91s (transform 1.18s, setup 0ms, collect 4.51s, tests 5.30s, environment 10.70s, prepare 3.91s)
```

### RUN-1264 — MUT-032 restored
- Время: 2026-10-28T04:02:36.662Z · длительность 6.2s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1264.log` (sha256 6fef3c788e072660)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 534ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  312ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1059ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1093ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  461ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1532ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  406ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/App.test.tsx (17 tests) 1657ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  383ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:37
   Duration  4.91s (transform 1.50s, setup 0ms, collect 4.83s, tests 6.01s, environment 10.56s, prepare 3.76s)
```

### MUT-032 — итог: 2.2-C M08 dt label Траектория
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Траектория</dt>` → `<dt>Траектории</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1262 (exit 0) · mutant RUN-1263 (exit 1) · restored RUN-1264 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-033 — 2.2-C M09 trajectory value (начат)
### RUN-1265 — MUT-033 baseline
- Время: 2026-10-28T04:02:43.259Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1265.log` (sha256 b027b92f4d94f9d6)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 507ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  312ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 939ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 951ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  387ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1294ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  306ms
 ✓ src/App.test.tsx (17 tests) 1457ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  402ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:44
   Duration  4.66s (transform 1.21s, setup 0ms, collect 4.65s, tests 5.29s, environment 10.20s, prepare 3.63s)
```

### RUN-1266 — MUT-033 mutant
- Время: 2026-10-28T04:02:49.205Z · длительность 5.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1266.log` (sha256 8759e36688f09105)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 95ms
AssertionError: expected '6c8c9cd8-f549-4add-938c-9611919cb1f7' to be 'traj-xyz' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  453ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1247ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  300ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1454ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  366ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '6c8c9cd8-f549-4add-938c-9611919cb1f7' to be 'traj-xyz' // Object.is equality
Expected: "traj-xyz"
Received: "6c8c9cd8-f549-4add-938c-9611919cb1f7"
 ❯ src/components/session/SessionPane.test.tsx:75:33
     73|     expect(within(pane()).getByRole('heading', { level: 2 }).textConte…
     74|     expect(value('Идентификатор сессии')).toBe(ID);
     75|     expect(value('Траектория')).toBe('traj-xyz');
       |                                 ^
     76|     expect(value('Шагов')).toBe('380');
     77|     expect(value('Родительская сессия')).toBe('нет');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:02:50
   Duration  4.43s (transform 1.12s, setup 0ms, collect 4.36s, tests 5.15s, environment 10.07s, prepare 3.45s)
```

### RUN-1267 — MUT-033 restored
- Время: 2026-10-28T04:02:54.945Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1267.log` (sha256 e83ec97c85ba5e9a)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 453ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 899ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  389ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1013ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1353ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  321ms
 ✓ src/App.test.tsx (17 tests) 1538ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  326ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:02:55
   Duration  4.67s (transform 1.21s, setup 0ms, collect 4.50s, tests 5.39s, environment 10.30s, prepare 3.60s)
```

### MUT-033 — итог: 2.2-C M09 trajectory value
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `details.trajectory.trajectory_id` → `details.trajectory.cascade_id`
- Команда: `npm test`
- Прогоны: baseline RUN-1265 (exit 0) · mutant RUN-1266 (exit 1) · restored RUN-1267 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-034 — 2.2-C M10 dt label Шагов (начат)
### RUN-1268 — MUT-034 baseline
- Время: 2026-10-28T04:03:01.098Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1268.log` (sha256 6a987f8057f8f95d)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 18ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 501ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  321ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 991ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  375ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1054ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1342ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  315ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1549ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  431ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:02
   Duration  4.65s (transform 1.18s, setup 0ms, collect 4.39s, tests 5.57s, environment 9.94s, prepare 3.49s)
```

### RUN-1269 — MUT-034 mutant
- Время: 2026-10-28T04:03:07.078Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1269.log` (sha256 b881675e908de353)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 41ms
   × SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает 14ms
   × SessionPane: состояния > C7: панель реагирует на смену состояния стора без перемонтирования 34ms
   × App: выбор сессии из списка > A8: клик по корню: load_session_details с {sessionId, roots: null}, загрузка, затем данные в панели и «шагов:» в дереве 119ms
   × App: открытие произвольного .db > A13: кнопка → диалог → open_session_db {path} → панель с данными и секция «Открытый файл» 72ms
 Test Files  2 failed | 16 passed (18)
      Tests  5 failed | 243 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:104:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  5 failed | 243 passed (248)
   Start at  05:03:08
   Duration  4.71s (transform 1.21s, setup 0ms, collect 4.80s, tests 5.42s, environment 10.50s, prepare 3.42s)
```

### RUN-1270 — MUT-034 restored
- Время: 2026-10-28T04:03:13.108Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1270.log` (sha256 60b77dde3a105bc4)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 24ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 518ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  353ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 932ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  374ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 956ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1188ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  317ms
 ✓ tests/sum.test.mjs (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1558ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  352ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:14
   Duration  4.71s (transform 1.15s, setup 0ms, collect 4.60s, tests 5.28s, environment 10.49s, prepare 3.73s)
```

### MUT-034 — итог: 2.2-C M10 dt label Шагов
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Шагов</dt>` → `<dt>Шаги</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1268 (exit 0) · mutant RUN-1269 (exit 1) · restored RUN-1270 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 248 failed)**

### MUT-035 — 2.2-C M11 step_count 0 hidden (начат)
### RUN-1271 — MUT-035 baseline
- Время: 2026-10-28T04:03:19.393Z · длительность 6.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1271.log` (sha256 113176b59e730714)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 413ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 900ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 982ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  393ms
 ✓ tests/domain_contract.test.ts (3 tests) 8ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1240ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  322ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1562ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  373ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:20
   Duration  4.80s (transform 1.27s, setup 0ms, collect 4.63s, tests 5.23s, environment 10.35s, prepare 3.67s)
```

### RUN-1272 — MUT-035 mutant
- Время: 2026-10-28T04:03:25.472Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1272.log` (sha256 700b870a0467cb4f)

```text
   × SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает 23ms
AssertionError: expected '' to be '0' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 925ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1110ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1454ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  348ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C5: ноль шагов показывается как 0, а не пропадает
AssertionError: expected '' to be '0' // Object.is equality
- Expected
+ Received
- 0
 ❯ src/components/session/SessionPane.test.tsx:85:28
     83|     seed({ detailsStatus: 'success', details: details({ step_count: 0 …
     84|     render(<SessionPane />);
     85|     expect(value('Шагов')).toBe('0');
       |                            ^
     86|   });
     87| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:03:26
   Duration  4.56s (transform 1.09s, setup 0ms, collect 4.37s, tests 4.93s, environment 9.95s, prepare 3.63s)
```

### RUN-1273 — MUT-035 restored
- Время: 2026-10-28T04:03:31.381Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1273.log` (sha256 401028d4bc09bad3)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 500ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  324ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 972ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 879ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  413ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1187ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  330ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1550ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  480ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:32
   Duration  4.59s (transform 1.18s, setup 0ms, collect 4.26s, tests 5.22s, environment 10.17s, prepare 3.68s)
```

### MUT-035 — итог: 2.2-C M11 step_count 0 hidden
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dd>{details.step_count}</dd>` → `<dd>{details.step_count || ''}</dd>`
- Команда: `npm test`
- Прогоны: baseline RUN-1271 (exit 0) · mutant RUN-1272 (exit 1) · restored RUN-1273 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-036 — 2.2-C M12 parent null -> dash (начат)
### RUN-1274 — MUT-036 baseline
- Время: 2026-10-28T04:03:37.455Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1274.log` (sha256 7c74ac466fff63a4)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 619ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  339ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1066ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  348ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 950ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  451ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1281ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  393ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1504ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  517ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:38
   Duration  4.76s (transform 1.29s, setup 0ms, collect 4.76s, tests 5.55s, environment 10.64s, prepare 3.48s)
```

### RUN-1275 — MUT-036 mutant
- Время: 2026-10-28T04:03:43.481Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1275.log` (sha256 c0ee4041a379abdd)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 40ms
AssertionError: expected '—' to be 'нет' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1005ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  334ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1112ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1458ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  370ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями
AssertionError: expected '—' to be 'нет' // Object.is equality
Expected: "нет"
Received: "—"
 ❯ src/components/session/SessionPane.test.tsx:77:42
     75|     expect(value('Траектория')).toBe('traj-xyz');
     76|     expect(value('Шагов')).toBe('380');
     77|     expect(value('Родительская сессия')).toBe('нет');
       |                                          ^
     78|     expect(within(pane()).getAllByRole('term')).toHaveLength(4);
     79|     expect(pane().textContent).not.toContain('Выберите сессию');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:03:44
   Duration  4.50s (transform 1.08s, setup 0ms, collect 4.55s, tests 4.98s, environment 10.37s, prepare 3.39s)
```

### RUN-1276 — MUT-036 restored
- Время: 2026-10-28T04:03:49.282Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1276.log` (sha256 aa0673524eb44660)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 553ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  309ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 870ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  391ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 974ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1147ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  301ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1510ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  482ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:50
   Duration  4.64s (transform 1.22s, setup 0ms, collect 4.77s, tests 5.19s, environment 10.06s, prepare 3.55s)
```

### MUT-036 — итог: 2.2-C M12 parent null -> dash
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `return 'нет';` → `return '—';`
- Команда: `npm test`
- Прогоны: baseline RUN-1274 (exit 0) · mutant RUN-1275 (exit 1) · restored RUN-1276 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-037 — 2.2-C M13 parent_missing inverted (начат)
### RUN-1277 — MUT-037 baseline
- Время: 2026-10-28T04:03:55.501Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1277.log` (sha256 01ac83746a3ab7e3)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 513ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  308ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 954ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  403ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1036ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1310ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  306ms
 ✓ src/App.test.tsx (17 tests) 1435ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  363ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:03:56
   Duration  4.64s (transform 1.17s, setup 0ms, collect 4.82s, tests 5.38s, environment 10.12s, prepare 3.52s)
```

### RUN-1278 — MUT-037 mutant
- Время: 2026-10-28T04:04:01.446Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1278.log` (sha256 4c2be9dde032f45f)

```text
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 23ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 108ms
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
--- tail ---
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
 ❯ src/App.test.tsx:229:113
    227|     fireEvent.click(mainButton(MID));
    228|     await within(pane()).findByText('Сессия ' + MID.slice(0, 8));
    229|     expect(within(pane()).getByText('Родительская сессия', { selector:…
       |                                                                                                                 ^
    230|     expect(LEAF_A).toBeTruthy();
    231|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2' // Object.is equality
Expected: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2"
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
 ❯ src/components/session/SessionPane.test.tsx:91:42
     89|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
     90|     const { unmount } = render(<SessionPane />);
     91|     expect(value('Родительская сессия')).toBe(PARENT);
       |                                          ^
     92|     unmount();
     93|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  2 failed | 246 passed (248)
   Start at  05:04:02
   Duration  4.62s (transform 1.08s, setup 0ms, collect 4.40s, tests 5.07s, environment 10.49s, prepare 3.71s)
```

### RUN-1279 — MUT-037 restored
- Время: 2026-10-28T04:04:07.301Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1279.log` (sha256 467528c4123b466d)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 20ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 22ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 447ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 838ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  334ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 978ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1366ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  355ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1540ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  522ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:08
   Duration  4.74s (transform 1.00s, setup 0ms, collect 3.93s, tests 5.31s, environment 10.87s, prepare 3.56s)
```

### MUT-037 — итог: 2.2-C M13 parent_missing inverted
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `if (details.parent_missing) {` → `if (!details.parent_missing) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1277 (exit 0) · mutant RUN-1278 (exit 1) · restored RUN-1279 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 248 failed)**

### MUT-038 — 2.2-C M14 missing suffix (начат)
### RUN-1280 — MUT-038 baseline
- Время: 2026-10-28T04:04:13.513Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1280.log` (sha256 24e202d269f6b264)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 409ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 963ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  425ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1134ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  347ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1295ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  340ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1588ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  370ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:14
   Duration  4.65s (transform 1.09s, setup 0ms, collect 4.56s, tests 5.52s, environment 10.33s, prepare 3.54s)
```

### RUN-1281 — MUT-038 mutant
- Время: 2026-10-28T04:04:19.498Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1281.log` (sha256 a20f57e19426d1ba)

```text
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 36ms
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' // Object.is equality
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  484ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1224ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  325ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1431ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  371ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/session/SessionPane.test.tsx > SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой
AssertionError: expected '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' to be '4dddb7de-e5f3-4ae6-8f09-385d50447ff2 …' // Object.is equality
Expected: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (не найдена)"
Received: "4dddb7de-e5f3-4ae6-8f09-385d50447ff2 (missing)"
 ❯ src/components/session/SessionPane.test.tsx:95:42
     93|     seed({ detailsStatus: 'success', details: details({ parent_cascade…
     94|     render(<SessionPane />);
     95|     expect(value('Родительская сессия')).toBe(`${PARENT} (не найдена)`…
       |                                          ^
     96|   });
     97| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:04:20
   Duration  4.54s (transform 1.09s, setup 0ms, collect 4.46s, tests 5.25s, environment 10.19s, prepare 3.58s)
```

### RUN-1282 — MUT-038 restored
- Время: 2026-10-28T04:04:25.383Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1282.log` (sha256 c8c75636b09d8623)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 16ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 525ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  336ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 870ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 943ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  387ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1294ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  329ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1492ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  443ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:26
   Duration  4.61s (transform 1.00s, setup 0ms, collect 4.45s, tests 5.26s, environment 10.07s, prepare 3.65s)
```

### MUT-038 — итог: 2.2-C M14 missing suffix
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `(не найдена)` → `(missing)`
- Команда: `npm test`
- Прогоны: baseline RUN-1280 (exit 0) · mutant RUN-1281 (exit 1) · restored RUN-1282 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-039 — 2.2-C M15 dt Родительская сессия (начат)
### RUN-1283 — MUT-039 baseline
- Время: 2026-10-28T04:04:31.515Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1283.log` (sha256 843f2d86b666847c)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 22ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 403ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 890ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  370ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 986ms
 ✓ src/App.test.tsx (17 tests) 1309ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  359ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1327ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  346ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:32
   Duration  4.56s (transform 974ms, setup 0ms, collect 4.61s, tests 5.06s, environment 10.16s, prepare 3.74s)
```

### RUN-1284 — MUT-039 mutant
- Время: 2026-10-28T04:04:37.371Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1284.log` (sha256 d8eedba3c59c6e9b)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 148ms
   × SessionPane: состояния > C6: родитель известен: показывается его полный id; родитель не найден — id с пометкой 13ms
   × App: выбор сессии из списка > A12: вложенный субагент выбирается после раскрытия предка, панель показывает родителя 123ms
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
--- tail ---
    <dt>
      Родитель
    </dt>
    <dd>
      4dddb7de-e5f3-4ae6-8f09-385d50447ff2
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:91:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 16 passed (18)
      Tests  3 failed | 245 passed (248)
   Start at  05:04:38
   Duration  4.79s (transform 1.09s, setup 0ms, collect 4.49s, tests 5.38s, environment 10.61s, prepare 3.76s)
```

### RUN-1285 — MUT-039 restored
- Время: 2026-10-28T04:04:43.380Z · длительность 6.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1285.log` (sha256 47f0ee4ef90b2fea)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ tests/dialog_setup.test.ts (7 tests) 20ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 523ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  310ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1023ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  346ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1084ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  477ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1441ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1582ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  427ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:44
   Duration  4.81s (transform 1.12s, setup 0ms, collect 4.10s, tests 5.80s, environment 10.82s, prepare 3.87s)
```

### MUT-039 — итог: 2.2-C M15 dt Родительская сессия
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Родительская сессия</dt>` → `<dt>Родитель</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1283 (exit 0) · mutant RUN-1284 (exit 1) · restored RUN-1285 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 248 failed)**

### MUT-040 — 2.2-C M16 dt Идентификатор сессии (начат)
### RUN-1286 — MUT-040 baseline
- Время: 2026-10-28T04:04:49.746Z · длительность 6.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1286.log` (sha256 312018651826614b)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 23ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 611ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  394ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1011ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  333ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1019ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  420ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1285ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  339ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1551ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  445ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:04:50
   Duration  4.76s (transform 1.27s, setup 0ms, collect 4.91s, tests 5.62s, environment 10.26s, prepare 3.51s)
```

### RUN-1287 — MUT-040 mutant
- Время: 2026-10-28T04:04:55.859Z · длительность 6.0s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1287.log` (sha256 c5ba8881862f62ba)

```text
   × SessionPane: состояния > C4: успех: заголовок с 8 символами id и список с четырьмя полями 45ms
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
    <dt>
      Родительская сессия
    </dt>
    <dd>
      нет
    </dd>
  </dl>
</section>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ value src/components/session/SessionPane.test.tsx:31:29
     29| /** Значение <dd> по тексту <dt>. */
     30| function value(label: string): string {
     31|   const dt = within(pane()).getByText(label, { selector: 'dt' });
       |                             ^
     32|   const dd = dt.nextElementSibling;
     33|   expect(dd?.tagName).toBe('DD');
 ❯ src/components/session/SessionPane.test.tsx:74:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:04:56
   Duration  4.79s (transform 1.12s, setup 0ms, collect 4.41s, tests 5.46s, environment 10.53s, prepare 3.62s)
```

### RUN-1288 — MUT-040 restored
- Время: 2026-10-28T04:05:01.984Z · длительность 5.8s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1288.log` (sha256 79d89eea287da711)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 24ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 418ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 788ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 948ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  362ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1223ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1432ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  353ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:05:02
   Duration  4.61s (transform 1.10s, setup 0ms, collect 4.40s, tests 4.95s, environment 10.12s, prepare 3.56s)
```

### MUT-040 — итог: 2.2-C M16 dt Идентификатор сессии
- HEAD: `560e07e`
- blob: `92c0d2c995885f3937a88fbdc50c23536d35380b`
- Файл: `src/components/session/SessionPane.tsx` (sha256: c85ba18e876471546260c4aa6752bd44165ffcbeba8776370cdef62d57c8ebc4 · sha256 до/после: c85ba18e8764 / c85ba18e8764)
- Мутация: `<dt>Идентификатор сессии</dt>` → `<dt>ID</dt>`
- Команда: `npm test`
- Прогоны: baseline RUN-1286 (exit 0) · mutant RUN-1287 (exit 1) · restored RUN-1288 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-041 — 2.2-C M23 display flex -> block (начат)
### RUN-1289 — MUT-041 baseline
- Время: 2026-10-28T04:05:08.126Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1289.log` (sha256 9192cbe4437de96e)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 443ms
 ✓ tests/app_layout.test.ts (3 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 879ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 913ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  387ms
 ✓ tests/domain_contract.test.ts (3 tests) 10ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1141ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1479ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  374ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:05:09
   Duration  4.51s (transform 1.13s, setup 0ms, collect 4.42s, tests 4.99s, environment 9.83s, prepare 3.55s)
```

### RUN-1290 — MUT-041 mutant
- Время: 2026-10-28T04:05:13.888Z · длительность 5.6s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1290.log` (sha256 05a2ba7a468dd073)

```text
   × раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля 8ms
AssertionError: expected '.layout { display: block; gap: 16px; …' to match /\.layout\s*\{[^}]*display\s*:\s*flex/
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (17 tests) 1491ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  386ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_layout.test.ts > раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля
AssertionError: expected '.layout { display: block; gap: 16px; …' to match /\.layout\s*\{[^}]*display\s*:\s*flex/
- Expected: 
/\.layout\s*\{[^}]*display\s*:\s*flex/
+ Received: 
".layout { display: block; gap: 16px; align-items: flex-start; }
.layout > aside { flex: 0 0 360px; max-height: 80vh; overflow: auto; }
.layout > section { flex: 1 1 auto; min-width: 0; }
"
 ❯ tests/app_layout.test.ts:19:17
     17|   it('L2: в App.css есть .layout с display: flex, а боковая панель не …
     18|     const css = read('src/App.css');
     19|     expect(css).toMatch(/\.layout\s*\{[^}]*display\s*:\s*flex/);
       |                 ^
     20|     expect(css).toMatch(/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/);
     21|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:05:14
   Duration  4.42s (transform 1.19s, setup 0ms, collect 4.04s, tests 5.09s, environment 9.69s, prepare 3.31s)
```

### RUN-1291 — MUT-041 restored
- Время: 2026-10-28T04:05:19.554Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1291.log` (sha256 b134194fd7a08cd2)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 13ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 438ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 807ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  344ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 839ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1012ms
 ✓ src/App.test.tsx (17 tests) 1210ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  377ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:05:20
   Duration  4.77s (transform 982ms, setup 0ms, collect 4.02s, tests 4.43s, environment 7.91s, prepare 3.51s)
```

### MUT-041 — итог: 2.2-C M23 display flex -> block
- HEAD: `560e07e`
- blob: `bf011966885d09c1fcc7d7f45724cb5e4be4fd81`
- Файл: `src/App.css` (sha256: ce2099f8612bf1bef2cf0973641b9e364ce9a8183bee44db166cc7b5f3efaf50 · sha256 до/после: ce2099f8612b / ce2099f8612b)
- Мутация: `display: flex` → `display: block`
- Команда: `npm test`
- Прогоны: baseline RUN-1289 (exit 0) · mutant RUN-1290 (exit 1) · restored RUN-1291 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### MUT-042 — 2.2-C M24 aside flex 0 0 -> 1 1 (начат)
### RUN-1292 — MUT-042 baseline
- Время: 2026-10-28T04:05:25.839Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1292.log` (sha256 26f1b0b39041b2a0)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 30ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 374ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 921ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1043ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  415ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1162ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/App.test.tsx (17 tests) 1467ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  361ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:05:26
   Duration  4.47s (transform 1.07s, setup 0ms, collect 4.50s, tests 5.11s, environment 9.87s, prepare 3.46s)
```

### RUN-1293 — MUT-042 mutant
- Время: 2026-10-28T04:05:31.620Z · длительность 5.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1293.log` (sha256 a6af3d79d1cbbcd6)

```text
   × раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля 10ms
AssertionError: expected '.layout { display: flex; gap: 16px; a…' to match /aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\…/
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
--- tail ---
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  397ms
 ✓ src/App.test.tsx (17 tests) 1501ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  330ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_layout.test.ts > раскладка приложения > L2: в App.css есть .layout с display: flex, а боковая панель не сжимается до нуля
AssertionError: expected '.layout { display: flex; gap: 16px; a…' to match /aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\…/
- Expected: 
/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/
+ Received: 
".layout { display: flex; gap: 16px; align-items: flex-start; }
.layout > aside { flex: 1 1 360px; max-height: 80vh; overflow: auto; }
.layout > section { flex: 1 1 auto; min-width: 0; }
"
 ❯ tests/app_layout.test.ts:20:17
     18|     const css = read('src/App.css');
     19|     expect(css).toMatch(/\.layout\s*\{[^}]*display\s*:\s*flex/);
     20|     expect(css).toMatch(/aside[^{]*\{[^}]*flex\s*:\s*0\s+0\s+\d+px/);
       |                 ^
     21|   });
     22| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 17 passed (18)
      Tests  1 failed | 247 passed (248)
   Start at  05:05:32
   Duration  4.48s (transform 1.17s, setup 0ms, collect 4.60s, tests 5.49s, environment 9.73s, prepare 3.41s)
```

### RUN-1294 — MUT-042 restored
- Время: 2026-10-28T04:05:37.415Z · длительность 5.9s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1294.log` (sha256 133a628204d9002b)

```text
 Test Files  18 passed (18)
      Tests  248 passed (248)
--- tail ---
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 13ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 19ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ tests/smoke.test.ts (8 tests) 13ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 11ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 328ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 616ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 624ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 906ms
 ✓ src/App.test.tsx (17 tests) 1161ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  321ms
 Test Files  18 passed (18)
      Tests  248 passed (248)
   Start at  05:05:38
   Duration  4.77s (transform 947ms, setup 0ms, collect 3.90s, tests 3.77s, environment 7.95s, prepare 3.54s)
```

### MUT-042 — итог: 2.2-C M24 aside flex 0 0 -> 1 1
- HEAD: `560e07e`
- blob: `bf011966885d09c1fcc7d7f45724cb5e4be4fd81`
- Файл: `src/App.css` (sha256: ce2099f8612bf1bef2cf0973641b9e364ce9a8183bee44db166cc7b5f3efaf50 · sha256 до/после: ce2099f8612b / ce2099f8612b)
- Мутация: `flex: 0 0 360px` → `flex: 1 1 360px`
- Команда: `npm test`
- Прогоны: baseline RUN-1292 (exit 0) · mutant RUN-1293 (exit 1) · restored RUN-1294 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 248 failed)**

### RUN-1295 — 2.2-C verify (2)
- Время: 2026-10-28T04:05:49.040Z · длительность 0.7s
- HEAD: `560e07e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 58cc7e5 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1295.log` (sha256 c917526449a223be)

```text
Задача 58cc7e5..560e07e · последний коммит с кодом 560e07e · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1216 на 560e07e: 248 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1234 на 560e07e: 248 passed, 0 failed
✔ Мутации [src/App.css]: MUT-041, MUT-042 KILLED на 560e07e
✔ Мутации [src/App.tsx]: MUT-019, MUT-020, MUT-021, MUT-022, MUT-023, MUT-024 KILLED на 560e07e
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-025, MUT-026, MUT-027, MUT-028, MUT-029, MUT-030, MUT-031, MUT-032, MUT-033, MUT-034, MUT-035, MUT-036, MUT-037, MUT-038, MUT-039, MUT-040 KILLED на 560e07e
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 140
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

