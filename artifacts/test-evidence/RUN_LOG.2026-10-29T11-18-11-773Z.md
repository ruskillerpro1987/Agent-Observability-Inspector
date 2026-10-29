# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-29T11:10:13.659Z, HEAD `304a9ca`

### RUN-1434 — test ansi
- Время: 2026-10-29T11:13:44.084Z · длительность 1.9s
- HEAD: `304a9ca` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npx vitest run tests/ansi.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1434.log` (sha256 b0a1bca9baa099d1)

```text
 Test Files  1 passed (1)
      Tests  39 passed (39)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/ansi.test.ts (39 tests) 21ms
 Test Files  1 passed (1)
      Tests  39 passed (39)
   Start at  12:13:45
   Duration  437ms (transform 64ms, setup 0ms, collect 53ms, tests 21ms, environment 0ms, prepare 147ms)
```

### RUN-1435 — vitest full
- Время: 2026-10-29T11:13:50.002Z · длительность 7.8s
- HEAD: `304a9ca` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1435.log` (sha256 cf1378525724fa54)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1648ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  481ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 344ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 372ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 684ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  307ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:13:50
   Duration  6.71s (transform 1.63s, setup 0ms, collect 6.64s, tests 9.16s, environment 17.75s, prepare 4.18s)
```

### RUN-1436 — typecheck
- Время: 2026-10-29T11:14:03.851Z · длительность 2.6s
- HEAD: `304a9ca` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1436.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1437 — build
- Время: 2026-10-29T11:14:09.568Z · длительность 3.5s
- HEAD: `304a9ca` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1437.log` (sha256 a766381dd23ca2e3)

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
✓ built in 953ms
```

### RUN-1438 — green vitest on F
- Время: 2026-10-29T11:15:39.429Z · длительность 7.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1438.log` (sha256 8effe7a16a057b29)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 323ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 345ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 585ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  318ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:15:40
   Duration  6.15s (transform 1.36s, setup 0ms, collect 6.06s, tests 8.71s, environment 14.44s, prepare 3.92s)
```

### RUN-1439 — typecheck on F
- Время: 2026-10-29T11:15:50.676Z · длительность 2.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1439.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1440 — build on F
- Время: 2026-10-29T11:15:56.076Z · длительность 3.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1440.log` (sha256 c99d51fe2addc09b)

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
✓ built in 881ms
```

### MUT-001 — граница палитры fg 30 (начат)
### RUN-1441 — MUT-001 baseline
- Время: 2026-10-29T11:16:16.402Z · длительность 7.0s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1441.log` (sha256 d53de66fc5a95bd7)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1487ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  318ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 357ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 342ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 620ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:16:17
   Duration  6.00s (transform 1.32s, setup 0ms, collect 6.01s, tests 8.49s, environment 14.51s, prepare 3.96s)
```

### RUN-1442 — MUT-001 mutant
- Время: 2026-10-29T11:16:23.537Z · длительность 7.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1442.log` (sha256 2bfe4df08f09e448)

```text
   × parseAnsi: цвета SGR > 30–37 → fg p0..p7 9ms
AssertionError: expected null to be 'p0' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 348ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 641ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  312ms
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
   Start at  12:16:24
   Duration  6.08s (transform 1.41s, setup 0ms, collect 5.91s, tests 8.73s, environment 14.46s, prepare 4.12s)
```

### RUN-1443 — MUT-001 restored
- Время: 2026-10-29T11:16:30.722Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1443.log` (sha256 da0a230657aa7128)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 948ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 920ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  318ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 929ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  384ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 755ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  321ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 740ms
 ✓ src/App.test.tsx (17 tests) 1250ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1468ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  342ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 192ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 198ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 382ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:16:31
   Duration  6.46s (transform 1.08s, setup 0ms, collect 5.47s, tests 7.94s, environment 13.42s, prepare 4.03s)
```

### MUT-001 — итог: граница палитры fg 30
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 30 && code <= 37` → `code >= 31 && code <= 37`
- Команда: `npm test`
- Прогоны: baseline RUN-1441 (exit 0) · mutant RUN-1442 (exit 1) · restored RUN-1443 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-002 — граница палитры bg 40 (начат)
### RUN-1444 — MUT-002 baseline
- Время: 2026-10-29T11:16:48.766Z · длительность 7.0s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1444.log` (sha256 043853ebcc3b4622)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  360ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 344ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 367ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 676ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  311ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:16:49
   Duration  5.96s (transform 1.15s, setup 0ms, collect 5.62s, tests 8.72s, environment 14.31s, prepare 4.07s)
```

### RUN-1445 — MUT-002 mutant
- Время: 2026-10-29T11:16:55.818Z · длительность 7.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1445.log` (sha256 2643e198af52a8f5)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 332ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 343ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 625ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  304ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:16:56
   Duration  6.09s (transform 1.50s, setup 0ms, collect 6.20s, tests 8.65s, environment 14.51s, prepare 4.03s)
```

### RUN-1446 — MUT-002 restored
- Время: 2026-10-29T11:17:02.953Z · длительность 7.0s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1446.log` (sha256 aa69047fcc1a4076)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  365ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 358ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 336ms
 ✓ tests/multiply.test.mjs (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 663ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  316ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:17:03
   Duration  6.01s (transform 1.37s, setup 0ms, collect 6.12s, tests 8.34s, environment 14.79s, prepare 3.89s)
```

### MUT-002 — итог: граница палитры bg 40
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 40 && code <= 47` → `code >= 41 && code <= 47`
- Команда: `npm test`
- Прогоны: baseline RUN-1444 (exit 0) · mutant RUN-1445 (exit 0) · restored RUN-1446 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

