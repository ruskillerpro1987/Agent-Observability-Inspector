# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-26T12:26:47.818Z, HEAD `73ec4d5`

### RUN-953 — step-1-red-phase
- Время: 2026-10-26T12:26:53.115Z · длительность 1.5s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-953.log` (sha256 7ad2f6315e04b671)

```text
   × dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 6ms
   × dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 1ms
AssertionError: expected '5173' to be '1420' // Object.is equality
AssertionError: expected 'http://localhost:5173' to be 'http://localhost:1420' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
--- tail ---
Received: "5173"
 ❯ tests/dev_config.test.ts:22:22
     20|     expect(url.protocol).toBe('http:');
     21|     expect(['localhost', '127.0.0.1']).toContain(url.hostname);
     22|     expect(url.port).toBe(String(server?.port));
       |                      ^
     23|   });
     24| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl)
AssertionError: expected 'http://localhost:5173' to be 'http://localhost:1420' // Object.is equality
Expected: "http://localhost:1420"
Received: "http://localhost:5173"
 ❯ tests/dev_config.test.ts:31:36
     29|   it('V4: порт Vite зафиксирован как 1420 (менять только осознанно вме…
     30|     expect(server?.port).toBe(1420);
     31|     expect(tauriConf.build.devUrl).toBe('http://localhost:1420');
       |                                    ^
     32|   });
     33| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 3 passed (5)
   Start at  13:26:53
   Duration  553ms (transform 33ms, setup 0ms, collect 234ms, tests 9ms, environment 0ms, prepare 104ms)
```

### RUN-954 — full test suite
- Время: 2026-10-26T12:27:32.140Z · длительность 3.2s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-954.log` (sha256 8037e779a2287234)

```text
 Test Files  9 passed (9)
      Tests  108 passed (108)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 11ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 13ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (5 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ src/App.test.tsx (10 tests) 332ms
 Test Files  9 passed (9)
      Tests  108 passed (108)
   Start at  13:27:32
   Duration  2.25s (transform 444ms, setup 0ms, collect 1.46s, tests 387ms, environment 866ms, prepare 1.20s)
```

### RUN-955 — typecheck tsc
- Время: 2026-10-26T12:27:39.127Z · длительность 1.8s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-955.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-956 — build frontend
- Время: 2026-10-26T12:27:44.719Z · длительность 2.6s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-956.log` (sha256 ffeab743ed4ef588)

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
✓ built in 706ms
```

### RUN-957 — cargo check
- Время: 2026-10-26T12:27:50.533Z · длительность 1.4s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-957.log` (sha256 684bf213e114aa34)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.33s
```

### RUN-958 — step-1-v6-red-phase
- Время: 2026-10-26T15:15:10.036Z · длительность 1.6s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-958.log` (sha256 64908f1a4bbde716)

```text
   × dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 4ms
AssertionError: expected 0 to be greater than 0
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/dev_config.test.ts (7 tests | 1 failed) 8ms
   ✓ dev config contract (vite <-> tauri) > V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт) 1ms
   ✓ dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 1ms
   ✓ dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev 0ms
   ✓ dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 0ms
   ✓ dev config contract (vite <-> tauri) > V5: frontendDist и beforeBuildCommand согласованы со сборкой Vite 0ms
   × dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 4ms
     → expected 0 to be greater than 0
   ✓ dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows)
AssertionError: expected 0 to be greater than 0
 ❯ tests/dev_config.test.ts:45:30
     43|     const patterns = Array.isArray(ignored) ? ignored : ignored === un…
     44|     const asStrings = patterns.filter((p): p is string => typeof p ===…
     45|     expect(asStrings.length).toBeGreaterThan(0);
       |                              ^
     46|     expect(asStrings.some((p) => p.replace(/\\/g, '/').includes('src-t…
     47|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:15:10
   Duration  589ms (transform 37ms, setup 0ms, collect 254ms, tests 8ms, environment 0ms, prepare 107ms)
```

### RUN-959 — full test suite 110
- Время: 2026-10-26T15:15:31.051Z · длительность 3.4s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 1
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-959.log` (sha256 bbd2b24b17995dc8)

```text
 Test Files  9 passed (9)
      Tests  110 passed (110)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 19ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/App.test.tsx (10 tests) 341ms
 Test Files  9 passed (9)
      Tests  110 passed (110)
   Start at  16:15:31
   Duration  2.38s (transform 443ms, setup 0ms, collect 1.56s, tests 411ms, environment 921ms, prepare 1.35s)
```

### RUN-960 — typecheck tsc
- Время: 2026-10-26T15:15:38.710Z · длительность 2.0s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 1
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-960.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-961 — frontend build
- Время: 2026-10-26T15:15:47.187Z · длительность 3.2s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 1
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-961.log` (sha256 d2671d9a85b03dd5)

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
✓ built in 877ms
```

### RUN-962 — cargo check
- Время: 2026-10-26T15:15:55.045Z · длительность 1.4s
- HEAD: `73ec4d5` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 1
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-962.log` (sha256 5502f3de15b36bd3)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.28s
```

### MUT-001 — tauri devUrl to 5173 (начат)
### RUN-963 — MUT-001 baseline
- Время: 2026-10-26T15:19:31.940Z · длительность 2.0s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-963.log` (sha256 eb3891dc577cd01c)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:19:32
   Duration  847ms (transform 51ms, setup 0ms, collect 304ms, tests 6ms, environment 0ms, prepare 199ms)
```

### RUN-964 — MUT-001 mutant
- Время: 2026-10-26T15:19:34.045Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-964.log` (sha256 82b2f4dcca6d8466)

```text
   × dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 8ms
   × dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 1ms
AssertionError: expected '5173' to be '1420' // Object.is equality
AssertionError: expected 'http://localhost:5173' to be 'http://localhost:1420' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
--- tail ---
Received: "5173"
 ❯ tests/dev_config.test.ts:24:22
     22|     expect(url.protocol).toBe('http:');
     23|     expect(['localhost', '127.0.0.1']).toContain(url.hostname);
     24|     expect(url.port).toBe(String(server?.port));
       |                      ^
     25|   });
     26| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl)
AssertionError: expected 'http://localhost:5173' to be 'http://localhost:1420' // Object.is equality
Expected: "http://localhost:1420"
Received: "http://localhost:5173"
 ❯ tests/dev_config.test.ts:33:36
     31|   it('V4: порт Vite зафиксирован как 1420 (менять только осознанно вме…
     32|     expect(server?.port).toBe(1420);
     33|     expect(tauriConf.build.devUrl).toBe('http://localhost:1420');
       |                                    ^
     34|   });
     35| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  16:19:35
   Duration  708ms (transform 41ms, setup 0ms, collect 303ms, tests 13ms, environment 0ms, prepare 130ms)
```

### RUN-965 — MUT-001 restored
- Время: 2026-10-26T15:19:36.038Z · длительность 1.8s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-965.log` (sha256 c89f5e26c8edf0ad)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 5ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:19:36
   Duration  765ms (transform 52ms, setup 0ms, collect 276ms, tests 5ms, environment 0ms, prepare 141ms)
```

### MUT-001 — итог: tauri devUrl to 5173
- HEAD: `d53951a`
- blob: `569485c112d5e3cf29eff6d11a4aec3936fc1485`
- Файл: `src-tauri/tauri.conf.json` (sha256: 37eb9217f901e1cf296d8290c068e9759be10f01a6649812e2440086bd8e3664 · sha256 до/после: 37eb9217f901 / 37eb9217f901)
- Мутация: `"devUrl": "http://localhost:1420"` → `"devUrl": "http://localhost:5173"`
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Прогоны: baseline RUN-963 (exit 0) · mutant RUN-964 (exit 1) · restored RUN-965 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 7 failed)**

### MUT-002 — vite strictPort false (начат)
### RUN-966 — MUT-002 baseline
- Время: 2026-10-26T15:19:50.956Z · длительность 1.8s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-966.log` (sha256 1250c9ac79f316fe)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 4ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:19:51
   Duration  670ms (transform 42ms, setup 0ms, collect 293ms, tests 4ms, environment 0ms, prepare 127ms)
```

### RUN-967 — MUT-002 mutant
- Время: 2026-10-26T15:19:52.928Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-967.log` (sha256 e9a3a96769a262b0)

```text
   × dev config contract (vite <-> tauri) > V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт) 7ms
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 1ms
   ✓ dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev 0ms
   ✓ dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 0ms
   ✓ dev config contract (vite <-> tauri) > V5: frontendDist и beforeBuildCommand согласованы со сборкой Vite 0ms
   ✓ dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 0ms
   ✓ dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт)
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/dev_config.test.ts:17:32
     15|     expect(server).toBeDefined();
     16|     expect(typeof server?.port).toBe('number');
     17|     expect(server?.strictPort).toBe(true);
       |                                ^
     18|   });
     19| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:19:53
   Duration  682ms (transform 45ms, setup 0ms, collect 278ms, tests 10ms, environment 0ms, prepare 147ms)
```

### RUN-968 — MUT-002 restored
- Время: 2026-10-26T15:19:54.951Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-968.log` (sha256 6ed3340898d45f24)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:19:55
   Duration  721ms (transform 43ms, setup 0ms, collect 325ms, tests 6ms, environment 0ms, prepare 149ms)
```

### MUT-002 — итог: vite strictPort false
- HEAD: `d53951a`
- blob: `d64aa01e158a793f9179b9a46c26b46ea0c0d1e1`
- Файл: `vite.config.ts` (sha256: 21ae7c3366365482be09d6625100b8139aba74a973639c02ded35b24474a0921 · sha256 до/после: 21ae7c336636 / 21ae7c336636)
- Мутация: `strictPort: true,` → `strictPort: false,`
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Прогоны: baseline RUN-966 (exit 0) · mutant RUN-967 (exit 1) · restored RUN-968 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-003 — tauri beforeDevCommand to vite (начат)
### RUN-969 — MUT-003 baseline
- Время: 2026-10-26T15:20:11.697Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-969.log` (sha256 0481d661f86faab0)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 5ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:20:12
   Duration  680ms (transform 39ms, setup 0ms, collect 308ms, tests 5ms, environment 0ms, prepare 119ms)
```

### RUN-970 — MUT-003 mutant
- Время: 2026-10-26T15:20:13.675Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-970.log` (sha256 904b0f1a5548f6a7)

```text
   × dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev 7ms
AssertionError: expected 'vite' to be 'npm run dev' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
   ✓ dev config contract (vite <-> tauri) > V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт) 2ms
   ✓ dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 1ms
   × dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev 7ms
     → expected 'vite' to be 'npm run dev' // Object.is equality
   ✓ dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 0ms
   ✓ dev config contract (vite <-> tauri) > V5: frontendDist и beforeBuildCommand согласованы со сборкой Vite 0ms
   ✓ dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 1ms
   ✓ dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком) 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev
AssertionError: expected 'vite' to be 'npm run dev' // Object.is equality
Expected: "npm run dev"
Received: "vite"
 ❯ tests/dev_config.test.ts:28:46
     26| 
     27|   it('V3: beforeDevCommand запускает Vite через npm run dev', () => {
     28|     expect(tauriConf.build.beforeDevCommand).toBe('npm run dev');
       |                                              ^
     29|   });
     30| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:20:14
   Duration  794ms (transform 47ms, setup 0ms, collect 329ms, tests 12ms, environment 0ms, prepare 144ms)
```

### RUN-971 — MUT-003 restored
- Время: 2026-10-26T15:20:15.704Z · длительность 1.8s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-971.log` (sha256 5808c91581c23374)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 4ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:20:16
   Duration  675ms (transform 54ms, setup 0ms, collect 281ms, tests 4ms, environment 0ms, prepare 143ms)
```

### MUT-003 — итог: tauri beforeDevCommand to vite
- HEAD: `d53951a`
- blob: `569485c112d5e3cf29eff6d11a4aec3936fc1485`
- Файл: `src-tauri/tauri.conf.json` (sha256: 37eb9217f901e1cf296d8290c068e9759be10f01a6649812e2440086bd8e3664 · sha256 до/после: 37eb9217f901 / 37eb9217f901)
- Мутация: `"beforeDevCommand": "npm run dev",` → `"beforeDevCommand": "vite",`
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Прогоны: baseline RUN-969 (exit 0) · mutant RUN-970 (exit 1) · restored RUN-971 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-004 — remove watch block (начат)
### RUN-972 — MUT-004 baseline
- Время: 2026-10-26T15:20:40.102Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-972.log` (sha256 cd2dfec7fdb068e9)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 5ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:20:41
   Duration  738ms (transform 44ms, setup 0ms, collect 288ms, tests 5ms, environment 0ms, prepare 140ms)
```

### RUN-973 — MUT-004 mutant
- Время: 2026-10-26T15:20:42.131Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-973.log` (sha256 845877071f3eccbc)

```text
   × dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 5ms
AssertionError: expected 0 to be greater than 0
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/dev_config.test.ts (7 tests | 1 failed) 9ms
   ✓ dev config contract (vite <-> tauri) > V1: Vite задаёт порт явно и strictPort === true (иначе при занятом порте он уедет на другой, и Tauri его не найдёт) 1ms
   ✓ dev config contract (vite <-> tauri) > V2: tauri.conf.json build.devUrl указывает на порт Vite (localhost) 1ms
   ✓ dev config contract (vite <-> tauri) > V3: beforeDevCommand запускает Vite через npm run dev 0ms
   ✓ dev config contract (vite <-> tauri) > V4: порт Vite зафиксирован как 1420 (менять только осознанно вместе с devUrl) 0ms
   ✓ dev config contract (vite <-> tauri) > V5: frontendDist и beforeBuildCommand согласованы со сборкой Vite 0ms
   × dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 5ms
     → expected 0 to be greater than 0
   ✓ dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows)
AssertionError: expected 0 to be greater than 0
 ❯ tests/dev_config.test.ts:45:30
     43|     const patterns = Array.isArray(ignored) ? ignored : ignored === un…
     44|     const asStrings = patterns.filter((p): p is string => typeof p ===…
     45|     expect(asStrings.length).toBeGreaterThan(0);
       |                              ^
     46|     expect(asStrings.some((p) => p.replace(/\\/g, '/').includes('src-t…
     47|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  16:20:43
   Duration  689ms (transform 46ms, setup 0ms, collect 297ms, tests 9ms, environment 0ms, prepare 127ms)
```

### RUN-974 — MUT-004 restored
- Время: 2026-10-26T15:20:44.091Z · длительность 1.9s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-974.log` (sha256 72a76bce580c3d62)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 4ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:20:45
   Duration  651ms (transform 41ms, setup 0ms, collect 268ms, tests 4ms, environment 0ms, prepare 110ms)
```

### MUT-004 — итог: remove watch block
- HEAD: `d53951a`
- blob: `d64aa01e158a793f9179b9a46c26b46ea0c0d1e1`
- Файл: `vite.config.ts` (sha256: 21ae7c3366365482be09d6625100b8139aba74a973639c02ded35b24474a0921 · sha256 до/после: 21ae7c336636 / 21ae7c336636)
- Мутация: `    strictPort: true,
    watch: {
      ignored: ['**/src-tauri/**'],
    },` → `    strictPort: true,`
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Прогоны: baseline RUN-972 (exit 0) · mutant RUN-973 (exit 1) · restored RUN-974 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 7 failed)**

### MUT-005 — ignored to all (начат)
### RUN-975 — MUT-005 baseline
- Время: 2026-10-26T15:21:03.462Z · длительность 2.0s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-975.log` (sha256 804b65dbb2fd905d)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 4ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:21:04
   Duration  792ms (transform 61ms, setup 0ms, collect 297ms, tests 4ms, environment 0ms, prepare 238ms)
```

### RUN-976 — MUT-005 mutant
- Время: 2026-10-26T15:21:05.554Z · длительность 1.8s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-976.log` (sha256 03f8021940b7b661)

```text
   × dev config contract (vite <-> tauri) > V6: Vite не следит за src-tauri (иначе EBUSY на .dll из target/ роняет dev-сервер на Windows) 6ms
   × dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком) 1ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected '**' not to be '**' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
--- tail ---
+ Received
- true
+ false
 ❯ tests/dev_config.test.ts:46:80
     44|     const asStrings = patterns.filter((p): p is string => typeof p ===…
     45|     expect(asStrings.length).toBeGreaterThan(0);
     46|     expect(asStrings.some((p) => p.replace(/\\/g, '/').includes('src-t…
       |                                                                                ^
     47|   });
     48| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/dev_config.test.ts > dev config contract (vite <-> tauri) > V7: игнор src-tauri не должен зацепить исходники фронтенда (шаблон не содержит src/ целиком)
AssertionError: expected '**' not to be '**' // Object.is equality
 ❯ tests/dev_config.test.ts:55:21
     53|       expect(typeof p).toBe('string');
     54|       expect(p).not.toMatch(/^\*\*\/src\/?\*{0,2}$/);
     55|       expect(p).not.toBe('**');
       |                     ^
     56|       expect(p).not.toBe('**/*');
     57|     }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  16:21:06
   Duration  660ms (transform 42ms, setup 0ms, collect 276ms, tests 10ms, environment 0ms, prepare 134ms)
```

### RUN-977 — MUT-005 restored
- Время: 2026-10-26T15:21:07.468Z · длительность 1.8s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-977.log` (sha256 6fc4cd6e97c4c08c)

```text
 Test Files  1 passed (1)
      Tests  7 passed (7)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/dev_config.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/dev_config.test.ts (7 tests) 5ms
 Test Files  1 passed (1)
      Tests  7 passed (7)
   Start at  16:21:08
   Duration  685ms (transform 45ms, setup 0ms, collect 269ms, tests 5ms, environment 0ms, prepare 154ms)
```

### MUT-005 — итог: ignored to all
- HEAD: `d53951a`
- blob: `d64aa01e158a793f9179b9a46c26b46ea0c0d1e1`
- Файл: `vite.config.ts` (sha256: 21ae7c3366365482be09d6625100b8139aba74a973639c02ded35b24474a0921 · sha256 до/после: 21ae7c336636 / 21ae7c336636)
- Мутация: `ignored: ['**/src-tauri/**'],` → `ignored: ['**'],`
- Команда: `npm test -- --run tests/dev_config.test.ts`
- Прогоны: baseline RUN-975 (exit 0) · mutant RUN-976 (exit 1) · restored RUN-977 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 7 failed)**

### RUN-978 — capture UNIT_RESULTS.md
- Время: 2026-10-26T15:21:19.307Z · длительность 3.6s
- HEAD: `d53951a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-978.log` (sha256 90382448c825ea56)

```text
 Test Files  9 passed (9)
      Tests  110 passed (110)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/App.test.tsx (10 tests) 353ms
 Test Files  9 passed (9)
      Tests  110 passed (110)
   Start at  16:21:20
   Duration  2.47s (transform 749ms, setup 0ms, collect 2.10s, tests 418ms, environment 1.45s, prepare 1.71s)
```

