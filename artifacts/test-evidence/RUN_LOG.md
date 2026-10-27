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

### MUT-001 — mut a: String(err) (начат)
### RUN-1149 — MUT-001 baseline
- Время: 2026-10-27T20:40:09.120Z · длительность 3.1s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1149.log` (sha256 d33456ede6515d24)

```text
 Test Files  1 passed (1)
      Tests  23 passed (23)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 294ms
 Test Files  1 passed (1)
      Tests  23 passed (23)
   Start at  21:40:10
   Duration  1.73s (transform 100ms, setup 0ms, collect 267ms, tests 294ms, environment 841ms, prepare 108ms)
```

### RUN-1150 — MUT-001 mutant
- Время: 2026-10-27T20:40:12.258Z · длительность 3.2s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1150.log` (sha256 e9495f8bb38ff5ed)

```text
   × SessionSidebar: кнопка «Открыть .db» > B4: ошибка диалога: role="alert" с текстом и кодом, файл не открывается; следующая попытка очищает сообщение 19ms
   × SessionSidebar: кнопка «Открыть .db» > B5: ошибка диалога без кода показывается без пустых скобок 11ms
   ✓ SessionSidebar: открытый файл > B12c: детали файла при статусе error: «шагов:» в секции нет 4ms
AssertionError: expected 'IpcCommandError: dialog.open not allo…' to be 'dialog.open not allowed (denied)' // Object.is equality
AssertionError: expected 'IpcCommandError: plain failure' to be 'plain failure' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 21 passed (23)
--- tail ---
Received: "IpcCommandError: dialog.open not allowed (denied)"
 ❯ src/components/sidebar/SessionSidebar.open.test.tsx:118:51
    116|     render(<SessionSidebar />);
    117|     await clickAndSettle(openBtn());
    118|     expect(screen.getByRole('alert').textContent).toBe('dialog.open no…
       |                                                   ^
    119|     expect(openDbFile).not.toHaveBeenCalled();
    120|     pickMock.mockResolvedValueOnce(null);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/sidebar/SessionSidebar.open.test.tsx > SessionSidebar: кнопка «Открыть .db» > B5: ошибка диалога без кода показывается без пустых скобок
AssertionError: expected 'IpcCommandError: plain failure' to be 'plain failure' // Object.is equality
Expected: "plain failure"
Received: "IpcCommandError: plain failure"
 ❯ src/components/sidebar/SessionSidebar.open.test.tsx:130:51
    128|     render(<SessionSidebar />);
    129|     await clickAndSettle(openBtn());
    130|     expect(screen.getByRole('alert').textContent).toBe('plain failure'…
       |                                                   ^
    131|   });
    132| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 21 passed (23)
   Start at  21:40:13
   Duration  1.91s (transform 127ms, setup 0ms, collect 317ms, tests 312ms, environment 877ms, prepare 137ms)
```

### RUN-1151 — MUT-001 restored
- Время: 2026-10-27T20:40:15.580Z · длительность 3.2s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1151.log` (sha256 499ff90dd07a00fe)

```text
 Test Files  1 passed (1)
      Tests  23 passed (23)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 365ms
 Test Files  1 passed (1)
      Tests  23 passed (23)
   Start at  21:40:16
   Duration  1.87s (transform 107ms, setup 0ms, collect 277ms, tests 365ms, environment 862ms, prepare 125ms)
```

### MUT-001 — итог: mut a: String(err)
- HEAD: `997516c`
- blob: `f4ff4a4fd9f5a4aada4f7dc0a4d649736e04c176`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: 8dcafeac009b8c2bd66dd6e1b59847d412694943e82bdf1285ead6926889db4d · sha256 до/после: 8dcafeac009b / 8dcafeac009b)
- Мутация: `const message = err instanceof Error ? err.message : String(err);` → `const message = String(err);`
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Прогоны: baseline RUN-1149 (exit 0) · mutant RUN-1150 (exit 1) · restored RUN-1151 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 23 failed)**

### MUT-002 — mut b: 'x' (начат)
### RUN-1152 — MUT-002 baseline
- Время: 2026-10-27T20:40:19.114Z · длительность 3.1s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1152.log` (sha256 8dcfac4d8ab45aa5)

```text
 Test Files  1 passed (1)
      Tests  23 passed (23)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 302ms
 Test Files  1 passed (1)
      Tests  23 passed (23)
   Start at  21:40:20
   Duration  1.75s (transform 114ms, setup 0ms, collect 300ms, tests 302ms, environment 801ms, prepare 105ms)
```

### RUN-1153 — MUT-002 mutant
- Время: 2026-10-27T20:40:22.331Z · длительность 3.1s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1153.log` (sha256 1b5883b228342f10)

```text
   × SessionSidebar: кнопка «Открыть .db» > B4: ошибка диалога: role="alert" с текстом и кодом, файл не открывается; следующая попытка очищает сообщение 17ms
   × SessionSidebar: кнопка «Открыть .db» > B5: ошибка диалога без кода показывается без пустых скобок 11ms
   ✓ SessionSidebar: открытый файл > B12c: детали файла при статусе error: «шагов:» в секции нет 5ms
AssertionError: expected 'x (denied)' to be 'dialog.open not allowed (denied)' // Object.is equality
AssertionError: expected 'x' to be 'plain failure' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 21 passed (23)
--- tail ---
Received: "x (denied)"
 ❯ src/components/sidebar/SessionSidebar.open.test.tsx:118:51
    116|     render(<SessionSidebar />);
    117|     await clickAndSettle(openBtn());
    118|     expect(screen.getByRole('alert').textContent).toBe('dialog.open no…
       |                                                   ^
    119|     expect(openDbFile).not.toHaveBeenCalled();
    120|     pickMock.mockResolvedValueOnce(null);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/sidebar/SessionSidebar.open.test.tsx > SessionSidebar: кнопка «Открыть .db» > B5: ошибка диалога без кода показывается без пустых скобок
AssertionError: expected 'x' to be 'plain failure' // Object.is equality
Expected: "plain failure"
Received: "x"
 ❯ src/components/sidebar/SessionSidebar.open.test.tsx:130:51
    128|     render(<SessionSidebar />);
    129|     await clickAndSettle(openBtn());
    130|     expect(screen.getByRole('alert').textContent).toBe('plain failure'…
       |                                                   ^
    131|   });
    132| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 21 passed (23)
   Start at  21:40:23
   Duration  1.79s (transform 95ms, setup 0ms, collect 258ms, tests 303ms, environment 837ms, prepare 101ms)
```

### RUN-1154 — MUT-002 restored
- Время: 2026-10-27T20:40:25.503Z · длительность 3.0s
- HEAD: `997516c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1154.log` (sha256 3b3d776c42a44a8c)

```text
 Test Files  1 passed (1)
      Tests  23 passed (23)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 288ms
 Test Files  1 passed (1)
      Tests  23 passed (23)
   Start at  21:40:26
   Duration  1.74s (transform 97ms, setup 0ms, collect 264ms, tests 288ms, environment 860ms, prepare 111ms)
```

### MUT-002 — итог: mut b: 'x'
- HEAD: `997516c`
- blob: `f4ff4a4fd9f5a4aada4f7dc0a4d649736e04c176`
- Файл: `src/components/sidebar/SessionSidebar.tsx` (sha256: 8dcafeac009b8c2bd66dd6e1b59847d412694943e82bdf1285ead6926889db4d · sha256 до/после: 8dcafeac009b / 8dcafeac009b)
- Мутация: `const message = err instanceof Error ? err.message : String(err);` → `const message = 'x';`
- Команда: `npx vitest run src/components/sidebar/SessionSidebar.open.test.tsx`
- Прогоны: baseline RUN-1152 (exit 0) · mutant RUN-1153 (exit 1) · restored RUN-1154 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 23 failed)**

