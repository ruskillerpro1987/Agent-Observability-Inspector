# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-29T11:18:11.776Z, HEAD `835f71b`

### RUN-1447 — green vitest on F
- Время: 2026-10-29T11:18:16.482Z · длительность 7.0s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1447.log` (sha256 932fab055ed1b139)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  370ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 369ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 344ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 672ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  316ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:18:17
   Duration  5.98s (transform 1.31s, setup 0ms, collect 5.87s, tests 8.62s, environment 14.65s, prepare 4.08s)
```

### RUN-1448 — typecheck on F
- Время: 2026-10-29T11:18:26.921Z · длительность 2.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1448.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1449 — build on F
- Время: 2026-10-29T11:18:33.361Z · длительность 3.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1449.log` (sha256 cf78d83f2ea27229)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 54 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-B7u7GsQe.css    0.56 kB │ gzip:  0.27 kB
dist/assets/index-CbDpmP69.js   274.09 kB │ gzip: 85.04 kB
✓ built in 894ms
```

### MUT-001 — граница палитры fg 30 (начат)
### RUN-1450 — MUT-001 baseline
- Время: 2026-10-29T11:18:42.176Z · длительность 7.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1450.log` (sha256 d9d71fca05c46434)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 429ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 510ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 864ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  381ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:18:43
   Duration  6.12s (transform 1.28s, setup 0ms, collect 5.79s, tests 9.20s, environment 14.19s, prepare 4.22s)
```

### RUN-1451 — MUT-001 mutant
- Время: 2026-10-29T11:18:49.390Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1451.log` (sha256 a66858e44972a78d)

```text
   × parseAnsi: цвета SGR > 30–37 → fg p0..p7 8ms
AssertionError: expected null to be 'p0' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 310ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 684ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  305ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 30–37 → fg p0..p7
AssertionError: expected null to be 'p0' // Object.is equality
- Expected: 
"p0"
+ Received: 
null
 ❯ tests/ansi.test.ts:25:44
     23|   it('30–37 → fg p0..p7', () => {
     24|     expect(parseAnsi(`${ESC}[31mred${ESC}[0m`)).toEqual([{ text: 'red'…
     25|     expect(parseAnsi(`${ESC}[30mx`)[0].fg).toBe('p0');
       |                                            ^
     26|     expect(parseAnsi(`${ESC}[37mx`)[0].fg).toBe('p7');
     27|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:18:50
   Duration  6.57s (transform 1.50s, setup 0ms, collect 6.24s, tests 9.39s, environment 16.25s, prepare 4.21s)
```

### RUN-1452 — MUT-001 restored
- Время: 2026-10-29T11:18:57.053Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1452.log` (sha256 b0a9674dce051ae5)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 945ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  419ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 814ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 858ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 942ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 772ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  409ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1503ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  344ms
 ✓ src/App.test.tsx (17 tests) 1354ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  385ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 207ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 201ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 386ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:18:57
   Duration  6.36s (transform 1.11s, setup 0ms, collect 5.30s, tests 8.13s, environment 12.96s, prepare 3.81s)
```

### MUT-001 — итог: граница палитры fg 30
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 30 && code <= 37` → `code >= 31 && code <= 37`
- Команда: `npm test`
- Прогоны: baseline RUN-1450 (exit 0) · mutant RUN-1451 (exit 1) · restored RUN-1452 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-002 — граница палитры fg 37 (начат)
### RUN-1453 — MUT-002 baseline
- Время: 2026-10-29T11:19:10.231Z · длительность 6.9s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1453.log` (sha256 de602064b5c9efcd)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1513ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  380ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 343ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 356ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 602ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:19:11
   Duration  5.89s (transform 1.33s, setup 0ms, collect 5.88s, tests 8.35s, environment 14.23s, prepare 3.93s)
```

### RUN-1454 — MUT-002 mutant
- Время: 2026-10-29T11:19:17.201Z · длительность 6.9s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1454.log` (sha256 805cda1894147629)

```text
   × parseAnsi: цвета SGR > 30–37 → fg p0..p7 9ms
AssertionError: expected null to be 'p7' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 334ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 607ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 30–37 → fg p0..p7
AssertionError: expected null to be 'p7' // Object.is equality
- Expected: 
"p7"
+ Received: 
null
 ❯ tests/ansi.test.ts:26:44
     24|     expect(parseAnsi(`${ESC}[31mred${ESC}[0m`)).toEqual([{ text: 'red'…
     25|     expect(parseAnsi(`${ESC}[30mx`)[0].fg).toBe('p0');
     26|     expect(parseAnsi(`${ESC}[37mx`)[0].fg).toBe('p7');
       |                                            ^
     27|   });
     28|   it('90–97 → fg p8..p15', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:19:18
   Duration  5.97s (transform 1.53s, setup 0ms, collect 6.13s, tests 8.37s, environment 14.50s, prepare 3.87s)
```

### RUN-1455 — MUT-002 restored
- Время: 2026-10-29T11:19:24.220Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1455.log` (sha256 44391012ecefe23d)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 700ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  332ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 785ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 849ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 856ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  365ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1024ms
 ✓ src/App.test.tsx (17 tests) 1254ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  333ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1473ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  342ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 203ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 216ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 397ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:19:25
   Duration  6.44s (transform 1.24s, setup 0ms, collect 5.53s, tests 7.91s, environment 13.07s, prepare 3.93s)
```

### MUT-002 — итог: граница палитры fg 37
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 30 && code <= 37` → `code >= 30 && code <= 36`
- Команда: `npm test`
- Прогоны: baseline RUN-1453 (exit 0) · mutant RUN-1454 (exit 1) · restored RUN-1455 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-003 — граница палитры bg 47 (начат)
### RUN-1456 — MUT-003 baseline
- Время: 2026-10-29T11:19:36.224Z · длительность 6.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1456.log` (sha256 92b51c93ddbfbd75)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1464ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  332ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 330ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 351ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 628ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:19:37
   Duration  5.83s (transform 1.20s, setup 0ms, collect 5.63s, tests 8.42s, environment 14.33s, prepare 3.86s)
```

### RUN-1457 — MUT-003 mutant
- Время: 2026-10-29T11:19:43.131Z · длительность 6.9s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1457.log` (sha256 f4c82d21e660bc3e)

```text
   × parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15 8ms
AssertionError: expected null to be 'p7' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 310ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 342ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 584ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15
AssertionError: expected null to be 'p7' // Object.is equality
- Expected: 
"p7"
+ Received: 
null
 ❯ tests/ansi.test.ts:34:44
     32|   it('40–47 → bg p0..p7, 100–107 → bg p8..p15', () => {
     33|     expect(parseAnsi(`${ESC}[42mx`)[0].bg).toBe('p2');
     34|     expect(parseAnsi(`${ESC}[47mx`)[0].bg).toBe('p7');
       |                                            ^
     35|     expect(parseAnsi(`${ESC}[100mx`)[0].bg).toBe('p8');
     36|     expect(parseAnsi(`${ESC}[107mx`)[0].bg).toBe('p15');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:19:43
   Duration  5.92s (transform 1.38s, setup 0ms, collect 6.10s, tests 8.31s, environment 14.37s, prepare 3.92s)
```

### RUN-1458 — MUT-003 restored
- Время: 2026-10-29T11:19:50.155Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1458.log` (sha256 fcbd93acd9739ba5)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 784ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 707ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  306ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 816ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 918ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  358ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 997ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1492ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  321ms
 ✓ src/App.test.tsx (17 tests) 1247ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  315ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 196ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 204ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 380ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:19:50
   Duration  6.32s (transform 1.18s, setup 0ms, collect 5.33s, tests 7.90s, environment 13.53s, prepare 3.79s)
```

### MUT-003 — итог: граница палитры bg 47
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 40 && code <= 47` → `code >= 40 && code <= 46`
- Команда: `npm test`
- Прогоны: baseline RUN-1456 (exit 0) · mutant RUN-1457 (exit 1) · restored RUN-1458 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-004 — граница яркой палитры fg 90 (начат)
### RUN-1459 — MUT-004 baseline
- Время: 2026-10-29T11:20:01.428Z · длительность 6.9s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1459.log` (sha256 478de36913306ef7)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  310ms
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 325ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 322ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 668ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:20:02
   Duration  5.92s (transform 1.24s, setup 0ms, collect 5.60s, tests 8.53s, environment 14.41s, prepare 3.91s)
```

### RUN-1460 — MUT-004 mutant
- Время: 2026-10-29T11:20:08.454Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1460.log` (sha256 0af25a793791c5a6)

```text
   × parseAnsi: цвета SGR > 90–97 → fg p8..p15 8ms
AssertionError: expected null to be 'p8' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 766ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  372ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 90–97 → fg p8..p15
AssertionError: expected null to be 'p8' // Object.is equality
- Expected: 
"p8"
+ Received: 
null
 ❯ tests/ansi.test.ts:29:44
     27|   });
     28|   it('90–97 → fg p8..p15', () => {
     29|     expect(parseAnsi(`${ESC}[90mx`)[0].fg).toBe('p8');
       |                                            ^
     30|     expect(parseAnsi(`${ESC}[97mx`)[0].fg).toBe('p15');
     31|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:20:09
   Duration  6.31s (transform 1.68s, setup 0ms, collect 7.11s, tests 8.72s, environment 14.42s, prepare 4.05s)
```

### RUN-1461 — MUT-004 restored
- Время: 2026-10-29T11:20:15.851Z · длительность 7.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1461.log` (sha256 806a3e6dab9da7c7)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 767ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  375ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 772ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 977ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  465ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 888ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1004ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1595ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  364ms
 ✓ src/App.test.tsx (17 tests) 1417ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  364ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 243ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 255ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 487ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:20:16
   Duration  6.83s (transform 1.26s, setup 0ms, collect 5.65s, tests 8.56s, environment 13.66s, prepare 4.12s)
```

### MUT-004 — итог: граница яркой палитры fg 90
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 90 && code <= 97` → `code >= 91 && code <= 97`
- Команда: `npm test`
- Прогоны: baseline RUN-1459 (exit 0) · mutant RUN-1460 (exit 1) · restored RUN-1461 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-005 — граница яркой палитры bg 107 (начат)
### RUN-1462 — MUT-005 baseline
- Время: 2026-10-29T11:20:29.241Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1462.log` (sha256 4a76c87488f6d019)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  415ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 392ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 384ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 721ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  301ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:20:30
   Duration  6.28s (transform 1.36s, setup 0ms, collect 6.14s, tests 9.16s, environment 15.08s, prepare 4.09s)
```

### RUN-1463 — MUT-005 mutant
- Время: 2026-10-29T11:20:36.625Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1463.log` (sha256 daa37e97f90fe654)

```text
   × parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15 9ms
AssertionError: expected null to be 'p15' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 387ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 718ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15
AssertionError: expected null to be 'p15' // Object.is equality
- Expected: 
"p15"
+ Received: 
null
 ❯ tests/ansi.test.ts:36:45
     34|     expect(parseAnsi(`${ESC}[47mx`)[0].bg).toBe('p7');
     35|     expect(parseAnsi(`${ESC}[100mx`)[0].bg).toBe('p8');
     36|     expect(parseAnsi(`${ESC}[107mx`)[0].bg).toBe('p15');
       |                                             ^
     37|   });
     38|   it('границы диапазонов: 38/48/29/98/108 — не цвета 30–37/40–47', () …
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:20:37
   Duration  6.55s (transform 1.79s, setup 0ms, collect 7.21s, tests 9.35s, environment 15.64s, prepare 4.23s)
```

### RUN-1464 — MUT-005 restored
- Время: 2026-10-29T11:20:44.316Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1464.log` (sha256 48d55875b52718a6)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 947ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  395ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 888ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1017ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 777ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  336ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 845ms
 ✓ src/App.test.tsx (17 tests) 1311ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1563ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  305ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 231ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 224ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 451ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:20:45
   Duration  6.76s (transform 1.42s, setup 0ms, collect 6.05s, tests 8.42s, environment 13.68s, prepare 4.11s)
```

### MUT-005 — итог: граница яркой палитры bg 107
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 100 && code <= 107` → `code >= 100 && code <= 106`
- Команда: `npm test`
- Прогоны: baseline RUN-1462 (exit 0) · mutant RUN-1463 (exit 1) · restored RUN-1464 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-006 — сброс bold код 22 (начат)
### RUN-1465 — MUT-006 baseline
- Время: 2026-10-29T11:20:57.075Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1465.log` (sha256 e3f4de7d3fbb929d)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1603ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  393ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 367ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 385ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 693ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:20:57
   Duration  6.28s (transform 1.40s, setup 0ms, collect 6.28s, tests 9.15s, environment 15.17s, prepare 4.23s)
```

### RUN-1466 — MUT-006 mutant
- Время: 2026-10-29T11:21:04.483Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1466.log` (sha256 cdc607d6c36ee0ce)

```text
   × parseAnsi: атрибуты > 22/23/24 выключают bold/italic/underline по отдельности 13ms
AssertionError: expected [ Array(3) ] to deeply equal [ { text: 'a', fg: null, …(4) }, …(3) ]
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
      "italic": false,
      "text": "c",
      "underline": true,
    },
    {
      "bg": null,
-     "bold": false,
+     "bold": true,
      "fg": null,
      "italic": false,
      "text": "d",
      "underline": false,
    },
 ❯ tests/ansi.test.ts:89:15
     87|   it('22/23/24 выключают bold/italic/underline по отдельности', () => {
     88|     const s = parseAnsi(`${ESC}[1;3;4ma${ESC}[22mb${ESC}[23mc${ESC}[24…
     89|     expect(s).toEqual([
       |               ^
     90|       { text: 'a', ...plain, bold: true, italic: true, underline: true…
     91|       { text: 'b', ...plain, italic: true, underline: true },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:21:05
   Duration  6.45s (transform 1.54s, setup 0ms, collect 6.15s, tests 9.09s, environment 15.54s, prepare 4.07s)
```

### RUN-1467 — MUT-006 restored
- Время: 2026-10-29T11:21:12.046Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1467.log` (sha256 27e5aa590789c797)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 765ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  351ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 922ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  368ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 736ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 911ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1054ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  346ms
 ✓ src/App.test.tsx (17 tests) 1282ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  354ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1579ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  367ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 227ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 217ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 399ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:21:12
   Duration  6.73s (transform 1.55s, setup 0ms, collect 6.16s, tests 8.25s, environment 13.48s, prepare 4.16s)
```

### MUT-006 — итог: сброс bold код 22
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 22) {
      style.bold = false;` → `code === 22) {
      style.bold = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1465 (exit 0) · mutant RUN-1466 (exit 1) · restored RUN-1467 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-007 — сброс italic код 23 (начат)
### RUN-1468 — MUT-007 baseline
- Время: 2026-10-29T11:21:24.570Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1468.log` (sha256 609b97a692eedbd1)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  365ms
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 353ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 363ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 691ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:21:25
   Duration  6.29s (transform 1.20s, setup 0ms, collect 5.63s, tests 9.02s, environment 15.65s, prepare 4.03s)
```

### RUN-1469 — MUT-007 mutant
- Время: 2026-10-29T11:21:31.991Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1469.log` (sha256 015c0ca1b26e33ff)

```text
   × parseAnsi: атрибуты > 22/23/24 выключают bold/italic/underline по отдельности 14ms
AssertionError: expected [ { text: 'a', fg: null, …(4) }, …(2) ] to deeply equal [ { text: 'a', fg: null, …(4) }, …(3) ]
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
-     "text": "c",
-     "underline": true,
-   },
-   {
-     "bg": null,
-     "bold": false,
-     "fg": null,
-     "italic": false,
+     "italic": true,
      "text": "d",
      "underline": false,
    },
  ]
 ❯ tests/ansi.test.ts:89:15
     87|   it('22/23/24 выключают bold/italic/underline по отдельности', () => {
     88|     const s = parseAnsi(`${ESC}[1;3;4ma${ESC}[22mb${ESC}[23mc${ESC}[24…
     89|     expect(s).toEqual([
       |               ^
     90|       { text: 'a', ...plain, bold: true, italic: true, underline: true…
     91|       { text: 'b', ...plain, italic: true, underline: true },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:21:32
   Duration  6.50s (transform 1.58s, setup 0ms, collect 6.93s, tests 9.22s, environment 15.80s, prepare 4.20s)
```

### RUN-1470 — MUT-007 restored
- Время: 2026-10-29T11:21:39.640Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1470.log` (sha256 e423b7c6a9c126c0)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 870ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 934ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  369ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 813ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  323ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 833ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1108ms
 ✓ src/App.test.tsx (17 tests) 1281ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1573ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  304ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 250ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 240ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 447ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:21:40
   Duration  6.78s (transform 1.46s, setup 0ms, collect 6.05s, tests 8.51s, environment 13.59s, prepare 4.24s)
```

### MUT-007 — итог: сброс italic код 23
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 23) {
      style.italic = false;` → `code === 23) {
      style.italic = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1468 (exit 0) · mutant RUN-1469 (exit 1) · restored RUN-1470 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-008 — сброс underline код 24 (начат)
### RUN-1471 — MUT-008 baseline
- Время: 2026-10-29T11:21:52.313Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1471.log` (sha256 59e7e336e6ff8953)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  335ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 400ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 416ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 700ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  329ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:21:53
   Duration  6.30s (transform 1.31s, setup 0ms, collect 6.22s, tests 9.05s, environment 15.37s, prepare 4.26s)
```

### RUN-1472 — MUT-008 mutant
- Время: 2026-10-29T11:21:59.734Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1472.log` (sha256 521eec29b90b7ac5)

```text
   × parseAnsi: атрибуты > 22/23/24 выключают bold/italic/underline по отдельности 13ms
AssertionError: expected [ { text: 'a', fg: null, …(4) }, …(2) ] to deeply equal [ { text: 'a', fg: null, …(4) }, …(3) ]
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
-     "text": "c",
+     "text": "cd",
      "underline": true,
-   },
-   {
-     "bg": null,
-     "bold": false,
-     "fg": null,
-     "italic": false,
-     "text": "d",
-     "underline": false,
    },
  ]
 ❯ tests/ansi.test.ts:89:15
     87|   it('22/23/24 выключают bold/italic/underline по отдельности', () => {
     88|     const s = parseAnsi(`${ESC}[1;3;4ma${ESC}[22mb${ESC}[23mc${ESC}[24…
     89|     expect(s).toEqual([
       |               ^
     90|       { text: 'a', ...plain, bold: true, italic: true, underline: true…
     91|       { text: 'b', ...plain, italic: true, underline: true },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:22:00
   Duration  6.42s (transform 1.60s, setup 0ms, collect 6.57s, tests 9.20s, environment 15.20s, prepare 4.23s)
```

### RUN-1473 — MUT-008 restored
- Время: 2026-10-29T11:22:07.267Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1473.log` (sha256 80df8d340d8a0da3)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 12ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 897ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 833ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1033ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 950ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  445ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 815ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  362ms
 ✓ src/App.test.tsx (17 tests) 1340ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  335ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1607ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  345ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 204ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 218ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 400ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:22:08
   Duration  6.68s (transform 1.32s, setup 0ms, collect 5.93s, tests 8.47s, environment 13.45s, prepare 4.19s)
```

### MUT-008 — итог: сброс underline код 24
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 24) {
      style.underline = false;` → `code === 24) {
      style.underline = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1471 (exit 0) · mutant RUN-1472 (exit 1) · restored RUN-1473 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-009 — сброс fg код 39 (начат)
### RUN-1474 — MUT-009 baseline
- Время: 2026-10-29T11:22:20.252Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1474.log` (sha256 c37a0715a60f209f)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  350ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/dialog_setup.test.ts (7 tests) 15ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 359ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 368ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 673ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  353ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:22:21
   Duration  6.37s (transform 1.38s, setup 0ms, collect 6.10s, tests 9.17s, environment 15.35s, prepare 4.24s)
```

### RUN-1475 — MUT-009 mutant
- Время: 2026-10-29T11:22:27.738Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1475.log` (sha256 e0ec23cf48583d16)

```text
   × parseAnsi: цвета SGR > 39 сбрасывает только fg, 49 только bg 13ms
AssertionError: expected [ { text: 'a', fg: 'p1', …(4) }, …(1) ] to deeply equal [ { text: 'a', fg: 'p1', …(4) }, …(2) ]
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
-     "underline": false,
-   },
-   {
      "bg": null,
      "bold": false,
-     "fg": null,
+     "fg": "p1",
      "italic": false,
-     "text": "c",
+     "text": "bc",
      "underline": false,
    },
  ]
 ❯ tests/ansi.test.ts:45:15
     43|   it('39 сбрасывает только fg, 49 только bg', () => {
     44|     const s = parseAnsi(`${ESC}[31;44ma${ESC}[39mb${ESC}[49mc`);
     45|     expect(s).toEqual([
       |               ^
     46|       { text: 'a', ...plain, fg: 'p1', bg: 'p4' },
     47|       { text: 'b', ...plain, bg: 'p4' },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:22:28
   Duration  6.38s (transform 1.43s, setup 0ms, collect 6.01s, tests 9.28s, environment 15.37s, prepare 4.27s)
```

### RUN-1476 — MUT-009 restored
- Время: 2026-10-29T11:22:35.241Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1476.log` (sha256 6d105eb016fae3b0)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 990ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 961ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  398ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 828ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  331ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 962ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  309ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 854ms
 ✓ src/App.test.tsx (17 tests) 1408ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  433ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1594ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  441ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 242ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 220ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 432ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:22:36
   Duration  6.77s (transform 1.54s, setup 0ms, collect 5.92s, tests 8.66s, environment 13.69s, prepare 4.20s)
```

### MUT-009 — итог: сброс fg код 39
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 39) {
      style.fg = null;` → `code === 39) {
      style.bg = null;`
- Команда: `npm test`
- Прогоны: baseline RUN-1474 (exit 0) · mutant RUN-1475 (exit 1) · restored RUN-1476 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-010 — сброс bg код 49 (начат)
### RUN-1477 — MUT-010 baseline
- Время: 2026-10-29T11:22:48.306Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1477.log` (sha256 ae8e38bbd1b3c86c)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 33ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 390ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 353ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 670ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  332ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:22:49
   Duration  6.66s (transform 1.57s, setup 0ms, collect 6.53s, tests 9.70s, environment 15.92s, prepare 4.48s)
```

### RUN-1478 — MUT-010 mutant
- Время: 2026-10-29T11:22:56.108Z · длительность 8.2s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1478.log` (sha256 5165029d01c7d765)

```text
   × parseAnsi: цвета SGR > 39 сбрасывает только fg, 49 только bg 13ms
AssertionError: expected [ { text: 'a', fg: 'p1', …(4) }, …(1) ] to deeply equal [ { text: 'a', fg: 'p1', …(4) }, …(2) ]
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
-     "text": "b",
-     "underline": false,
-   },
-   {
-     "bg": null,
-     "bold": false,
-     "fg": null,
-     "italic": false,
-     "text": "c",
+     "text": "bc",
      "underline": false,
    },
  ]
 ❯ tests/ansi.test.ts:45:15
     43|   it('39 сбрасывает только fg, 49 только bg', () => {
     44|     const s = parseAnsi(`${ESC}[31;44ma${ESC}[39mb${ESC}[49mc`);
     45|     expect(s).toEqual([
       |               ^
     46|       { text: 'a', ...plain, fg: 'p1', bg: 'p4' },
     47|       { text: 'b', ...plain, bg: 'p4' },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:22:56
   Duration  7.13s (transform 1.97s, setup 0ms, collect 7.71s, tests 10.59s, environment 16.22s, prepare 4.30s)
```

### RUN-1479 — MUT-010 restored
- Время: 2026-10-29T11:23:04.398Z · длительность 8.2s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1479.log` (sha256 195ebec9a069b172)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 12ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 728ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1009ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 927ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  369ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 891ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 788ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  409ms
 ✓ src/App.test.tsx (17 tests) 1300ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  306ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1592ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  308ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 212ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 212ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 417ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:23:05
   Duration  7.15s (transform 1.65s, setup 0ms, collect 6.13s, tests 8.24s, environment 14.34s, prepare 4.50s)
```

### MUT-010 — итог: сброс bg код 49
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 49) {
      style.bg = null;` → `code === 49) {
      style.fg = null;`
- Команда: `npm test`
- Прогоны: baseline RUN-1477 (exit 0) · mutant RUN-1478 (exit 1) · restored RUN-1479 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-011 — склейка спанов условие fg (начат)
### RUN-1480 — MUT-011 baseline
- Время: 2026-10-29T11:23:18.035Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1480.log` (sha256 df887822b14631a9)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  413ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 359ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 394ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 719ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  334ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:23:18
   Duration  6.28s (transform 1.33s, setup 0ms, collect 6.06s, tests 9.09s, environment 15.42s, prepare 4.19s)
```

### RUN-1481 — MUT-011 mutant
- Время: 2026-10-29T11:23:25.458Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1481.log` (sha256 059aa17eb6b03b61)

```text
   × parseAnsi: цвета SGR > 39 сбрасывает только fg, 49 только bg 13ms
   × parseAnsi: структура спанов > соседние спаны с одинаковым стилем склеиваются 2ms
   × parseAnsi: структура спанов > стиль не мутирует уже выданные спаны 1ms
   × parseAnsi: не-SGR последовательности вырезаются > не-SGR CSI не сбрасывает и не меняет стиль 1ms
   × parseAnsi: реалистичный вывод > cargo-подобный вывод 2ms
AssertionError: expected [ Array(2) ] to deeply equal [ { text: 'a', fg: 'p1', …(4) }, …(2) ]
AssertionError: expected [ { text: 'a', fg: 'p1', …(4) }, …(1) ] to deeply equal [ { text: 'ab', fg: 'p1', …(4) } ]
AssertionError: expected [ { text: 'a', fg: 'p1', …(4) }, …(1) ] to deeply equal [ { text: 'ab', fg: 'p1', …(4) } ]
AssertionError: expected [ Array(4) ] to deeply equal [ Array(5) ]
+     "text": "error: boom",
 Test Files  1 failed | 26 passed (27)
      Tests  5 failed | 384 passed (389)
--- tail ---
-   },
-   {
-     "bg": null,
-     "bold": true,
-     "fg": null,
-     "italic": false,
-     "text": ": boom",
+     "text": "error: boom",
      "underline": false,
    },
    {
      "bg": null,
      "bold": false,
 ❯ tests/ansi.test.ts:180:28
    178|   it('cargo-подобный вывод', () => {
    179|     const raw = `${ESC}[1m${ESC}[32m   Compiling${ESC}[0m foo v0.1.0\n…
    180|     expect(parseAnsi(raw)).toEqual([
       |                            ^
    181|       { text: '   Compiling', ...plain, bold: true, fg: 'p2' },
    182|       { text: ' foo v0.1.0\n', ...plain },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  5 failed | 384 passed (389)
   Start at  12:23:26
   Duration  6.50s (transform 1.35s, setup 0ms, collect 6.16s, tests 9.06s, environment 16.15s, prepare 4.14s)
```

### RUN-1482 — MUT-011 restored
- Время: 2026-10-29T11:23:33.042Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1482.log` (sha256 2386e4abd98a5e1f)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 830ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 738ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  337ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1033ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 811ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 987ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  405ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1636ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  343ms
 ✓ src/App.test.tsx (17 tests) 1366ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  305ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 222ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 223ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 424ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:23:33
   Duration  6.75s (transform 1.19s, setup 0ms, collect 5.67s, tests 8.42s, environment 13.65s, prepare 4.15s)
```

### MUT-011 — итог: склейка спанов условие fg
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `last.fg === style.fg &&` → `last.fg !== style.fg &&`
- Команда: `npm test`
- Прогоны: baseline RUN-1480 (exit 0) · mutant RUN-1481 (exit 1) · restored RUN-1482 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 389 failed)**

### MUT-012 — длина параметров 38;5 (начат)
### RUN-1483 — MUT-012 baseline
- Время: 2026-10-29T11:23:45.694Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1483.log` (sha256 3d76ce26b184f3d7)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1629ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  383ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 340ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 385ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 677ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:23:46
   Duration  6.47s (transform 1.35s, setup 0ms, collect 6.47s, tests 9.38s, environment 15.33s, prepare 4.27s)
```

### RUN-1484 — MUT-012 mutant
- Время: 2026-10-29T11:23:53.341Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1484.log` (sha256 57015033d443b53b)

```text
   × parseAnsi: цвета SGR > 256 цветов: 38;5;n и 48;5;n 9ms
AssertionError: expected null to be 'p208' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 432ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 696ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  316ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > 256 цветов: 38;5;n и 48;5;n
AssertionError: expected null to be 'p208' // Object.is equality
- Expected: 
"p208"
+ Received: 
null
 ❯ tests/ansi.test.ts:52:50
     50|   });
     51|   it('256 цветов: 38;5;n и 48;5;n', () => {
     52|     expect(parseAnsi(`${ESC}[38;5;208mx`)[0].fg).toBe('p208');
       |                                                  ^
     53|     expect(parseAnsi(`${ESC}[48;5;0mx`)[0].bg).toBe('p0');
     54|     expect(parseAnsi(`${ESC}[38;5;255mx`)[0].fg).toBe('p255');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:23:54
   Duration  6.56s (transform 1.64s, setup 0ms, collect 6.58s, tests 9.12s, environment 15.82s, prepare 4.62s)
```

### RUN-1485 — MUT-012 restored
- Время: 2026-10-29T11:24:01.025Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1485.log` (sha256 592c80260194a2f6)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 835ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 761ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  347ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 909ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  389ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1129ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 822ms
 ✓ src/App.test.tsx (17 tests) 1297ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  305ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1534ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  374ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 210ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 207ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 403ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:24:01
   Duration  6.65s (transform 1.29s, setup 0ms, collect 5.83s, tests 8.27s, environment 13.64s, prepare 4.10s)
```

### MUT-012 — итог: длина параметров 38;5
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (i + 2 < codes.length) {
          const n = codes[i + 2];` → `if (i + 3 < codes.length) {
          const n = codes[i + 2];`
- Команда: `npm test`
- Прогоны: baseline RUN-1483 (exit 0) · mutant RUN-1484 (exit 1) · restored RUN-1485 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-013 — длина параметров 38;2 (начат)
### RUN-1486 — MUT-013 baseline
- Время: 2026-10-29T11:24:15.183Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1486.log` (sha256 225e871758fbdd0f)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1606ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  364ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 14ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 348ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 335ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 646ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:24:16
   Duration  6.42s (transform 1.49s, setup 0ms, collect 6.37s, tests 8.96s, environment 15.60s, prepare 4.03s)
```

### RUN-1487 — MUT-013 mutant
- Время: 2026-10-29T11:24:22.785Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1487.log` (sha256 54fb400645578ab2)

```text
   × parseAnsi: цвета SGR > truecolor: 38;2;r;g;b и 48;2;r;g;b → #rrggbb с нулевым паддингом 9ms
AssertionError: expected null to be '#ff8000' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 350ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 668ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: цвета SGR > truecolor: 38;2;r;g;b и 48;2;r;g;b → #rrggbb с нулевым паддингом
AssertionError: expected null to be '#ff8000' // Object.is equality
- Expected: 
"#ff8000"
+ Received: 
null
 ❯ tests/ansi.test.ts:60:56
     58|   });
     59|   it('truecolor: 38;2;r;g;b и 48;2;r;g;b → #rrggbb с нулевым паддингом…
     60|     expect(parseAnsi(`${ESC}[38;2;255;128;0mx`)[0].fg).toBe('#ff8000');
       |                                                        ^
     61|     expect(parseAnsi(`${ESC}[48;2;1;2;3mx`)[0].bg).toBe('#010203');
     62|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:24:23
   Duration  6.55s (transform 1.45s, setup 0ms, collect 6.13s, tests 9.33s, environment 16.20s, prepare 4.32s)
```

### RUN-1488 — MUT-013 restored
- Время: 2026-10-29T11:24:30.498Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1488.log` (sha256 307e8b9956277445)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 816ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  353ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 838ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1029ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  442ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1041ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 894ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1566ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  333ms
 ✓ src/App.test.tsx (17 tests) 1368ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  331ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 218ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 205ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 415ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:24:31
   Duration  6.69s (transform 1.19s, setup 0ms, collect 5.80s, tests 8.55s, environment 13.55s, prepare 4.15s)
```

### MUT-013 — итог: длина параметров 38;2
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `} else if (mode === 2) {
        if (i + 4 < codes.length) {` → `} else if (mode === 2) {
        if (i + 5 < codes.length) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1486 (exit 0) · mutant RUN-1487 (exit 1) · restored RUN-1488 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-014 — OSC завершение по BEL (начат)
### RUN-1489 — MUT-014 baseline
- Время: 2026-10-29T11:24:45.954Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1489.log` (sha256 006dbf0ef7506b90)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  402ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 368ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 391ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 704ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  314ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:24:46
   Duration  6.32s (transform 1.14s, setup 0ms, collect 5.71s, tests 9.22s, environment 15.47s, prepare 4.16s)
```

### RUN-1490 — MUT-014 mutant
- Время: 2026-10-29T11:24:53.413Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1490.log` (sha256 55c8cc3df1198692)

```text
   × parseAnsi: не-SGR последовательности вырезаются > OSC с BEL (заголовок окна) удаляется 9ms
AssertionError: expected 'a' to be 'ab' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 6ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 403ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 415ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 726ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  305ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > OSC с BEL (заголовок окна) удаляется
AssertionError: expected 'a' to be 'ab' // Object.is equality
Expected: "ab"
Received: "a"
 ❯ tests/ansi.test.ts:148:50
    146|   });
    147|   it('OSC с BEL (заголовок окна) удаляется', () => {
    148|     expect(stripAnsi(`a${ESC}]0;my title\x07b`)).toBe('ab');
       |                                                  ^
    149|   });
    150|   it('OSC с ST (ESC \\) удаляется, гиперссылки OSC 8 не оставляют мусо…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:24:54
   Duration  6.63s (transform 1.65s, setup 0ms, collect 6.53s, tests 9.54s, environment 16.18s, prepare 4.39s)
```

### RUN-1491 — MUT-014 restored
- Время: 2026-10-29T11:25:01.211Z · длительность 7.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1491.log` (sha256 84c736599f2f085d)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 908ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 845ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 831ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  412ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1062ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1002ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  441ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1551ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  322ms
 ✓ src/App.test.tsx (17 tests) 1313ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 246ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 231ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 436ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:25:02
   Duration  6.80s (transform 1.32s, setup 0ms, collect 5.79s, tests 8.59s, environment 13.54s, prepare 4.28s)
```

### MUT-014 — итог: OSC завершение по BEL
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (input.charCodeAt(j) === 7) {` → `if (input.charCodeAt(j) === 8) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1489 (exit 0) · mutant RUN-1490 (exit 1) · restored RUN-1491 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-015 — оборванный ESC в конце (начат)
### RUN-1492 — MUT-015 baseline
- Время: 2026-10-29T11:25:14.027Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1492.log` (sha256 6a3f332268fa353c)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  374ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 340ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 367ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 710ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  303ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:25:14
   Duration  6.36s (transform 1.46s, setup 0ms, collect 6.35s, tests 9.26s, environment 15.42s, prepare 4.24s)
```

### RUN-1493 — MUT-015 mutant
- Время: 2026-10-29T11:25:21.543Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1493.log` (sha256 34691a6ed7debdb7)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 31ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 15ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 355ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 351ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 753ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  335ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:25:22
   Duration  6.46s (transform 1.51s, setup 0ms, collect 6.29s, tests 9.21s, environment 15.57s, prepare 4.21s)
```

### RUN-1494 — MUT-015 restored
- Время: 2026-10-29T11:25:29.171Z · длительность 6.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1494.log` (sha256 ea520e635594b56b)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  336ms
 ✓ tests/ansi.test.ts (39 tests) 33ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 323ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 337ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 639ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:25:29
   Duration  5.86s (transform 1.39s, setup 0ms, collect 6.04s, tests 8.34s, environment 14.21s, prepare 3.83s)
```

### MUT-015 — итог: оборванный ESC в конце
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (i + 1 >= len) {
        textStart = len;
        i = len;
        break;
      }` → `if (false) {
        textStart = len;
        i = len;
        break;
      }`
- Команда: `npm test`
- Прогоны: baseline RUN-1492 (exit 0) · mutant RUN-1493 (exit 0) · restored RUN-1494 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

