# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-01T13:58:35.783Z, HEAD `b8a1f73`

### RUN-2112 — 2.10 typecheck
- Время: 2026-11-01T14:01:27.425Z · длительность 3.7s
- HEAD: `b8a1f73` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 5
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2112.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-2113 — 2.10 new tests
- Время: 2026-11-01T14:01:31.375Z · длительность 5.0s
- HEAD: `b8a1f73` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 5
- Команда: `npm test -- src/analysis/auditConfig.test.ts src/components/audit/AuditPanel.test.tsx src/components/session/SessionPane.audit.test.tsx src/components/session/SessionPane.layout.test.tsx src/components/session/SessionPane.test.tsx tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2113.log` (sha256 fe422cb1eab79164)

```text
 Test Files  6 passed (6)
      Tests  128 passed (128)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/analysis/auditConfig.test.ts src/components/audit/AuditPanel.test.tsx src/components/session/SessionPane.audit.test.tsx src/components/session/SessionPane.layout.test.tsx src/components/session/SessionPane.test.tsx tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ tests/app_css.test.ts (52 tests) 30ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 209ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 363ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 292ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 1141ms
 Test Files  6 passed (6)
      Tests  128 passed (128)
   Start at  15:01:32
   Duration  3.89s (transform 538ms, setup 0ms, collect 2.14s, tests 2.05s, environment 7.10s, prepare 1.13s)
```

### RUN-2114 — 2.10 build
- Время: 2026-11-01T14:01:57.043Z · длительность 4.8s
- HEAD: `b8a1f73` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 5
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2114.log` (sha256 4aa8ef22c701233f)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 70 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-BKA9XJla.css    5.06 kB │ gzip:  1.39 kB
dist/assets/index-BOUxie7x.js   314.00 kB │ gzip: 98.35 kB
✓ built in 1.08s
```

### RUN-2115 — 2.10 full test suite
- Время: 2026-11-01T14:02:02.028Z · длительность 17.1s
- HEAD: `b8a1f73` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 5
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2115.log` (sha256 aea6e6711856f576)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  331ms
 Test Files  50 passed (50)
      Tests  1107 passed (1107)
--- tail ---
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 86ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 47ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 267ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  50 passed (50)
      Tests  1107 passed (1107)
   Start at  15:02:02
   Duration  15.98s (transform 3.31s, setup 0ms, collect 14.64s, tests 21.35s, environment 46.68s, prepare 8.99s)
```

### RUN-2116 — capture UNIT_RESULTS.md
- Время: 2026-11-01T14:05:05.492Z · длительность 16.0s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2116.log` (sha256 b89c750952b16296)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  329ms
 Test Files  50 passed (50)
      Tests  1107 passed (1107)
--- tail ---
 ✓ tests/themes.test.ts (31 tests) 36ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 97ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 53ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 166ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 Test Files  50 passed (50)
      Tests  1107 passed (1107)
   Start at  15:05:06
   Duration  14.92s (transform 3.11s, setup 0ms, collect 13.60s, tests 19.71s, environment 43.86s, prepare 8.45s)
```

### MUT-001 — 2.10 auditConfig allowPush (начат)
### RUN-2117 — MUT-001 baseline
- Время: 2026-11-01T14:05:34.350Z · длительность 1.9s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/analysis/auditConfig.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2117.log` (sha256 47d017261a04acc3)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·····················
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  15:05:35
   Duration  490ms (transform 53ms, setup 0ms, collect 52ms, tests 7ms, environment 0ms, prepare 184ms)
```

### RUN-2118 — MUT-001 mutant
- Время: 2026-11-01T14:05:36.327Z · длительность 1.8s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/analysis/auditConfig.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2118.log` (sha256 7ace33c531946396)

```text
AssertionError: expected [] to deeply equal [ 'push' ]
 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··················x··
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/auditConfig.test.ts > makeAuditConfig > C2: флажок push → allow = [push]
AssertionError: expected [] to deeply equal [ 'push' ]
- Expected
+ Received
- [
-   "push",
- ]
+ []
 ❯ src/analysis/auditConfig.test.ts:99:72
     97|   });
     98|   it('C2: флажок push → allow = [push]', () => {
     99|     expect(makeAuditConfig({ ...form, allowPush: true }).config.allow)…
       |                                                                        ^
    100|   });
    101|   it('C3: ошибки обязательных действий возвращаются отдельно, конфиг о…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
   Start at  15:05:37
   Duration  428ms (transform 46ms, setup 0ms, collect 46ms, tests 14ms, environment 0ms, prepare 125ms)
```

### RUN-2119 — MUT-001 restored
- Время: 2026-11-01T14:05:38.207Z · длительность 1.9s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/analysis/auditConfig.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2119.log` (sha256 edaab3caa43ac877)

```text
 Test Files  1 passed (1)
      Tests  21 passed (21)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·····················
 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  15:05:39
   Duration  435ms (transform 47ms, setup 0ms, collect 50ms, tests 7ms, environment 0ms, prepare 143ms)
```

### MUT-001 — итог: 2.10 auditConfig allowPush
- HEAD: `eea57ea`
- blob: `d98f94f383caee51feea5044b4b01f269fd7c84e`
- Файл: `src/analysis/auditConfig.ts` (sha256: 35f63e853e84d69bd152a2978faade24efdd260331a4d6b2ae523664bb080464 · sha256 до/после: 35f63e853e84 / 35f63e853e84)
- Мутация: `allow: form.allowPush ? ['push'] : [],` → `allow: [],`
- Команда: `npx vitest run --reporter=dot src/analysis/auditConfig.test.ts`
- Прогоны: baseline RUN-2117 (exit 0) · mutant RUN-2118 (exit 1) · restored RUN-2119 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 21 failed)**

### MUT-002 — 2.10 AuditPanel truncateCommand (начат)
### RUN-2120 — MUT-002 baseline
- Время: 2026-11-01T14:06:03.618Z · длительность 3.9s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/audit/AuditPanel.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2120.log` (sha256 03de64cf519e3514)

```text
 Test Files  1 passed (1)
      Tests  33 passed (33)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·································
 Test Files  1 passed (1)
      Tests  33 passed (33)
   Start at  15:06:04
   Duration  2.54s (transform 124ms, setup 0ms, collect 303ms, tests 946ms, environment 887ms, prepare 124ms)
```

### RUN-2121 — MUT-002 mutant
- Время: 2026-11-01T14:06:07.660Z · длительность 4.0s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/audit/AuditPanel.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2121.log` (sha256 dba2a5e7b1890999)

```text
AssertionError: expected 'шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxx…' to be 'шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxx…' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 32 passed (33)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·············x···················
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/AuditPanel.test.tsx > AuditPanel: разделы > S7: длинная команда обрезается до 160 знаков с «…», пробелы схлопываются
AssertionError: expected 'шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxx…' to be 'шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxx…' // Object.is equality
Expected: "шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy…"
Received: "шаг 18 · xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy"
 ❯ src/components/audit/AuditPanel.test.tsx:166:32
    164|     const json = JSON.stringify(REAL).replace('Get-ChildItem -Name', l…
    165|     mount(JSON.parse(json));
    166|     expect(rows('Команды')[0]).toBe(`шаг 18 · ${'x'.repeat(100)} ${'y'…
       |                                ^
    167|   });
    168| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 32 passed (33)
   Start at  15:06:08
   Duration  2.63s (transform 134ms, setup 0ms, collect 321ms, tests 959ms, environment 936ms, prepare 146ms)
```

### RUN-2122 — MUT-002 restored
- Время: 2026-11-01T14:06:11.771Z · длительность 4.0s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/audit/AuditPanel.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2122.log` (sha256 3a518a5af025b097)

```text
 Test Files  1 passed (1)
      Tests  33 passed (33)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·································
 Test Files  1 passed (1)
      Tests  33 passed (33)
   Start at  15:06:13
   Duration  2.61s (transform 131ms, setup 0ms, collect 307ms, tests 1.00s, environment 883ms, prepare 128ms)
```

### MUT-002 — итог: 2.10 AuditPanel truncateCommand
- HEAD: `eea57ea`
- blob: `4bab0de69b42e23661592a379b0de058ab537f4f`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: ff88a95ff64c91cc17f8ed44c363ff5ac9a05fc496cb19ed21cf8fb49917cc64 · sha256 до/после: ff88a95ff64c / ff88a95ff64c)
- Мутация: `collapsed.length > 160` → `collapsed.length > 1000`
- Команда: `npx vitest run --reporter=dot src/components/audit/AuditPanel.test.tsx`
- Прогоны: baseline RUN-2120 (exit 0) · mutant RUN-2121 (exit 1) · restored RUN-2122 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-003 — 2.10 SessionPane default view (начат)
### RUN-2123 — MUT-003 baseline
- Время: 2026-11-01T14:06:16.146Z · длительность 3.1s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/session/SessionPane.audit.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2123.log` (sha256 b893309c3e3e52dd)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
···········
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  15:06:17
   Duration  1.76s (transform 76ms, setup 0ms, collect 230ms, tests 227ms, environment 899ms, prepare 119ms)
```

### RUN-2124 — MUT-003 mutant
- Время: 2026-11-01T14:06:19.378Z · длительность 3.2s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/session/SessionPane.audit.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2124.log` (sha256 13ef0a1b515e2766)

```text
AssertionError: expected 'false' to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 8 passed (11)
--- tail ---
      <div
        class="audit-panel"
        data-n="2"
        data-sid="6c8c9cd8-f549-4add-938c-9611919cb1f7"
        data-testid="audit"
      />
    </section>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/session/SessionPane.audit.test.tsx:128:49
    126|     seed(A);
    127|     render(<SessionPane />);
    128|     expect(pane().lastElementChild).toBe(screen.getByTestId('stream'));
       |                                                 ^
    129|     expect(pane().querySelectorAll('[role="list"]')).toHaveLength(1);
    130|     expect(pane().getAttribute('style')).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 8 passed (11)
   Start at  15:06:20
   Duration  1.80s (transform 82ms, setup 0ms, collect 250ms, tests 220ms, environment 926ms, prepare 144ms)
```

### RUN-2125 — MUT-003 restored
- Время: 2026-11-01T14:06:22.669Z · длительность 3.3s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot src/components/session/SessionPane.audit.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2125.log` (sha256 d3f6f69d90f6e8a8)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
···········
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  15:06:23
   Duration  1.90s (transform 80ms, setup 0ms, collect 263ms, tests 242ms, environment 950ms, prepare 118ms)
```

### MUT-003 — итог: 2.10 SessionPane default view
- HEAD: `eea57ea`
- blob: `e36842fcfda19cca6646a3fc0fb9d5d1daaca3a2`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 46340d38655efbd1a1147fefb42c4c68424512a7a39f2e84921798b746fa3e98 · sha256 до/после: 46340d38655e / 46340d38655e)
- Мутация: `useState<'stream' | 'audit'>('stream')` → `useState<'stream' | 'audit'>('audit')`
- Команда: `npx vitest run --reporter=dot src/components/session/SessionPane.audit.test.tsx`
- Прогоны: baseline RUN-2123 (exit 0) · mutant RUN-2124 (exit 1) · restored RUN-2125 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 11 failed)**

### MUT-004 — 2.10 App.css audit-panel flex (начат)
### RUN-2126 — MUT-004 baseline
- Время: 2026-11-01T14:06:26.271Z · длительность 1.9s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2126.log` (sha256 b816ea3d0322cf5f)

```text
 Test Files  1 passed (1)
      Tests  52 passed (52)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
····················································
 Test Files  1 passed (1)
      Tests  52 passed (52)
   Start at  15:06:27
   Duration  521ms (transform 66ms, setup 0ms, collect 69ms, tests 19ms, environment 0ms, prepare 132ms)
```

### RUN-2127 — MUT-004 mutant
- Время: 2026-11-01T14:06:28.262Z · длительность 1.9s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2127.log` (sha256 cf7ae50231e78678)

```text
AssertionError: expected '\n  flex: 0 0 auto;\n  min-height: 0;…' to match /flex\s*:\s*1 1 0%/
 Test Files  1 failed (1)
      Tests  1 failed | 51 passed (52)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
···········································x········
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: страница «Аудит» и переключатель вида (шаг 2.10) > .audit-panel — единственная прокручиваемая область: занимает остаток высоты секции, min-height 0, overflow auto
AssertionError: expected '\n  flex: 0 0 auto;\n  min-height: 0;…' to match /flex\s*:\s*1 1 0%/
- Expected: 
/flex\s*:\s*1 1 0%/
+ Received: 
"
  flex: 0 0 auto;
  min-height: 0;
  overflow: auto;
"
 ❯ tests/app_css.test.ts:266:15
    264|   it('.audit-panel — единственная прокручиваемая область: занимает ост…
    265|     const r = rule('.layout > section > .audit-panel');
    266|     expect(r).toMatch(/flex\s*:\s*1 1 0%/);
       |               ^
    267|     expect(r).toMatch(/min-height\s*:\s*0/);
    268|     expect(r).toMatch(/overflow(?:-y)?\s*:\s*auto/);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 51 passed (52)
   Start at  15:06:29
   Duration  493ms (transform 61ms, setup 0ms, collect 69ms, tests 23ms, environment 0ms, prepare 135ms)
```

### RUN-2128 — MUT-004 restored
- Время: 2026-11-01T14:06:30.291Z · длительность 1.8s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run --reporter=dot tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2128.log` (sha256 78acde7fb5b075af)

```text
 Test Files  1 passed (1)
      Tests  52 passed (52)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
····················································
 Test Files  1 passed (1)
      Tests  52 passed (52)
   Start at  15:06:31
   Duration  470ms (transform 55ms, setup 0ms, collect 61ms, tests 17ms, environment 0ms, prepare 106ms)
```

### MUT-004 — итог: 2.10 App.css audit-panel flex
- HEAD: `eea57ea`
- blob: `ce85d688d31a2c6bb772b5ea4a037aa398702346`
- Файл: `src/App.css` (sha256: fa902610bc40683ba9f6d94e3771b5710828bcf44247d625ad52b8fdfabcf5ed · sha256 до/после: fa902610bc40 / fa902610bc40)
- Мутация: `.layout > section > .audit-panel {
  flex: 1 1 0%;` → `.layout > section > .audit-panel {
  flex: 0 0 auto;`
- Команда: `npx vitest run --reporter=dot tests/app_css.test.ts`
- Прогоны: baseline RUN-2126 (exit 0) · mutant RUN-2127 (exit 1) · restored RUN-2128 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 52 failed)**

### RUN-2129 — 2.10 verify_task
- Время: 2026-11-01T14:06:59.188Z · длительность 0.6s
- HEAD: `eea57ea` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base b8a1f73 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2129.log` (sha256 54f59165ef1898db)

```text
Задача b8a1f73..eea57ea · последний коммит с кодом eea57ea · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2116 на eea57ea: 1107 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-2116 на eea57ea: 1107 passed, 0 failed
✔ Мутации [src/App.css]: MUT-004 KILLED на eea57ea
✔ Мутации [src/analysis/auditConfig.ts]: MUT-001 KILLED на eea57ea
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-002 KILLED на eea57ea
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-003 KILLED на eea57ea
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 17
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

