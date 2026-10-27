# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-27T20:39:30.778Z, HEAD `9fe69c1`

### RUN-1145 — typecheck
- Время: 2026-10-27T20:39:30.903Z · длительность 2.3s
- HEAD: `9fe69c1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1145.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1146 — test
- Время: 2026-10-27T20:39:33.454Z · длительность 4.3s
- HEAD: `9fe69c1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1146.log` (sha256 130373c0f884392e)

```text
 Test Files  15 passed (15)
      Tests  229 passed (229)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/App.test.tsx (10 tests) 480ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 576ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 589ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 777ms
 Test Files  15 passed (15)
      Tests  229 passed (229)
   Start at  21:39:34
   Duration  3.20s (transform 799ms, setup 0ms, collect 3.10s, tests 2.53s, environment 6.60s, prepare 2.39s)
```

### RUN-1147 — build
- Время: 2026-10-27T20:39:37.906Z · длительность 3.4s
- HEAD: `9fe69c1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1147.log` (sha256 89539d660e6a0afb)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 32 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/index-DeMoYlQf.js  225.53 kB │ gzip: 70.34 kB
✓ built in 850ms
```

### RUN-1148 — capture UNIT_RESULTS.md
- Время: 2026-10-27T20:39:47.019Z · длительность 4.5s
- HEAD: `2de3adf` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1148.log` (sha256 24cbac741f4b4d84)

```text
 Test Files  15 passed (15)
      Tests  229 passed (229)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.test.tsx (10 tests) 397ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 469ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 511ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 656ms
 Test Files  15 passed (15)
      Tests  229 passed (229)
   Start at  21:39:48
   Duration  3.33s (transform 1.14s, setup 0ms, collect 3.28s, tests 2.14s, environment 7.18s, prepare 2.80s)
```

