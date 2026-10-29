# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-29T11:25:55.118Z, HEAD `835f71b`

### RUN-1495 — green vitest on F
- Время: 2026-10-29T11:26:00.762Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1495.log` (sha256 5fb5237ec7276e0b)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  335ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 18ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 378ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 364ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 674ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  327ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:26:01
   Duration  6.34s (transform 1.49s, setup 0ms, collect 6.28s, tests 9.02s, environment 15.17s, prepare 4.13s)
```

### RUN-1496 — typecheck on F
- Время: 2026-10-29T11:26:11.972Z · длительность 2.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1496.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1497 — build on F
- Время: 2026-10-29T11:26:18.254Z · длительность 3.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1497.log` (sha256 ddfcbff58d593835)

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
✓ built in 911ms
```

### MUT-001 — граница палитры fg 30 (начат)
### RUN-1498 — MUT-001 baseline
- Время: 2026-10-29T11:26:25.634Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1498.log` (sha256 1da3255a3e2ba724)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1577ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  356ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 328ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 311ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 694ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:26:26
   Duration  6.42s (transform 1.48s, setup 0ms, collect 6.60s, tests 9.00s, environment 15.25s, prepare 4.17s)
```

### RUN-1499 — MUT-001 mutant
- Время: 2026-10-29T11:26:33.203Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1499.log` (sha256 d534a6bee899162f)

```text
   × parseAnsi: цвета SGR > 30–37 → fg p0..p7 9ms
AssertionError: expected null to be 'p0' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  325ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 755ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  350ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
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
   Start at  12:26:34
   Duration  6.58s (transform 1.55s, setup 0ms, collect 6.52s, tests 9.24s, environment 15.83s, prepare 4.14s)
```

### RUN-1500 — MUT-001 restored
- Время: 2026-10-29T11:26:40.919Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1500.log` (sha256 8d1bc1c4eb63d96c)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 787ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1031ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 819ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 942ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  431ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 723ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  366ms
 ✓ src/App.test.tsx (17 tests) 1197ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1569ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  342ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 198ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 207ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 399ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:26:41
   Duration  6.55s (transform 1.39s, setup 0ms, collect 5.84s, tests 8.03s, environment 13.14s, prepare 4.06s)
```

### MUT-001 — итог: граница палитры fg 30
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 30 && code <= 37` → `code >= 31 && code <= 37`
- Команда: `npm test`
- Прогоны: baseline RUN-1498 (exit 0) · mutant RUN-1499 (exit 1) · restored RUN-1500 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-002 — граница палитры fg 37 (начат)
### RUN-1501 — MUT-002 baseline
- Время: 2026-10-29T11:26:53.291Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1501.log` (sha256 31c685f213826f14)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 364ms
 ✓ tests/multiply.test.mjs (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 396ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 758ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  336ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:26:54
   Duration  6.37s (transform 1.16s, setup 0ms, collect 5.85s, tests 9.06s, environment 15.55s, prepare 4.27s)
```

### RUN-1502 — MUT-002 mutant
- Время: 2026-10-29T11:27:00.783Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1502.log` (sha256 adeedc26065af2fb)

```text
   × parseAnsi: цвета SGR > 30–37 → fg p0..p7 9ms
AssertionError: expected null to be 'p7' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 355ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 704ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  318ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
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
   Start at  12:27:01
   Duration  6.53s (transform 1.62s, setup 0ms, collect 6.81s, tests 9.51s, environment 15.87s, prepare 4.29s)
```

### RUN-1503 — MUT-002 restored
- Время: 2026-10-29T11:27:08.444Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1503.log` (sha256 9e6de184e84018e6)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 789ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  398ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 919ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  415ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1044ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 853ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 858ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1533ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  373ms
 ✓ src/App.test.tsx (17 tests) 1377ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  327ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 214ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 208ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 404ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:27:09
   Duration  6.57s (transform 1.32s, setup 0ms, collect 5.64s, tests 8.36s, environment 13.36s, prepare 3.95s)
```

### MUT-002 — итог: граница палитры fg 37
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 30 && code <= 37` → `code >= 30 && code <= 36`
- Команда: `npm test`
- Прогоны: baseline RUN-1501 (exit 0) · mutant RUN-1502 (exit 1) · restored RUN-1503 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-003 — граница палитры bg 47 (начат)
### RUN-1504 — MUT-003 baseline
- Время: 2026-10-29T11:27:20.199Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1504.log` (sha256 aec52fafc4ff1cf5)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 372ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 404ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 727ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  311ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:27:21
   Duration  6.32s (transform 1.35s, setup 0ms, collect 6.22s, tests 9.06s, environment 15.22s, prepare 4.15s)
```

### RUN-1505 — MUT-003 mutant
- Время: 2026-10-29T11:27:27.639Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1505.log` (sha256 508c11105dba06d7)

```text
   × parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15 8ms
AssertionError: expected null to be 'p7' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 353ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 352ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 726ms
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
   Start at  12:27:28
   Duration  6.33s (transform 1.27s, setup 0ms, collect 5.95s, tests 9.14s, environment 15.65s, prepare 4.19s)
```

### RUN-1506 — MUT-003 restored
- Время: 2026-10-29T11:27:35.102Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1506.log` (sha256 015a147e8eed36d6)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 749ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  337ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 756ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 752ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1005ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 928ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  438ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1549ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  339ms
 ✓ src/App.test.tsx (17 tests) 1335ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  318ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 201ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 218ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 409ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:27:35
   Duration  6.54s (transform 1.34s, setup 0ms, collect 5.74s, tests 8.06s, environment 13.62s, prepare 4.07s)
```

### MUT-003 — итог: граница палитры bg 47
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 40 && code <= 47` → `code >= 40 && code <= 46`
- Команда: `npm test`
- Прогоны: baseline RUN-1504 (exit 0) · mutant RUN-1505 (exit 1) · restored RUN-1506 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-004 — граница яркой палитры fg 90 (начат)
### RUN-1507 — MUT-004 baseline
- Время: 2026-10-29T11:27:59.093Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1507.log` (sha256 af16cdcf1c534011)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  363ms
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 365ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 393ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 664ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:27:59
   Duration  6.66s (transform 1.68s, setup 0ms, collect 6.24s, tests 9.37s, environment 16.04s, prepare 4.15s)
```

### RUN-1508 — MUT-004 mutant
- Время: 2026-10-29T11:28:06.925Z · длительность 9.0s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1508.log` (sha256 0d647e734b900494)

```text
   × parseAnsi: цвета SGR > 90–97 → fg p8..p15 8ms
AssertionError: expected null to be 'p8' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  390ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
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
   Start at  12:28:07
   Duration  7.94s (transform 2.83s, setup 0ms, collect 8.49s, tests 10.66s, environment 18.45s, prepare 4.55s)
```

### RUN-1509 — MUT-004 restored
- Время: 2026-10-29T11:28:16.100Z · длительность 8.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1509.log` (sha256 a5133c3e6db54383)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 827ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  426ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1019ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 913ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 828ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 930ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  425ms
 ✓ src/App.test.tsx (17 tests) 1316ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  332ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1601ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 215ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 213ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 403ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:28:17
   Duration  7.07s (transform 1.41s, setup 0ms, collect 6.11s, tests 8.43s, environment 14.45s, prepare 4.55s)
```

### MUT-004 — итог: граница яркой палитры fg 90
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 90 && code <= 97` → `code >= 91 && code <= 97`
- Команда: `npm test`
- Прогоны: baseline RUN-1507 (exit 0) · mutant RUN-1508 (exit 1) · restored RUN-1509 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-005 — граница яркой палитры bg 107 (начат)
### RUN-1510 — MUT-005 baseline
- Время: 2026-10-29T11:28:28.786Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1510.log` (sha256 064df300109f69e8)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  375ms
 ✓ tests/ansi.test.ts (39 tests) 33ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 368ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 366ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 675ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:28:29
   Duration  6.33s (transform 1.42s, setup 0ms, collect 6.11s, tests 8.96s, environment 15.23s, prepare 4.08s)
```

### RUN-1511 — MUT-005 mutant
- Время: 2026-10-29T11:28:36.232Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1511.log` (sha256 2be4b3bb5046a742)

```text
   × parseAnsi: цвета SGR > 40–47 → bg p0..p7, 100–107 → bg p8..p15 8ms
AssertionError: expected null to be 'p15' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 405ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 685ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  309ms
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
   Start at  12:28:37
   Duration  6.42s (transform 1.15s, setup 0ms, collect 5.79s, tests 9.25s, environment 15.75s, prepare 4.23s)
```

### RUN-1512 — MUT-005 restored
- Время: 2026-10-29T11:28:43.748Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1512.log` (sha256 0ba95487c51f9c2b)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 824ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  317ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 777ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 801ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 739ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  344ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1030ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  306ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1558ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  348ms
 ✓ src/App.test.tsx (17 tests) 1339ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 206ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 214ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 401ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:28:44
   Duration  6.50s (transform 1.43s, setup 0ms, collect 5.77s, tests 8.04s, environment 13.61s, prepare 4.01s)
```

### MUT-005 — итог: граница яркой палитры bg 107
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code >= 100 && code <= 107` → `code >= 100 && code <= 106`
- Команда: `npm test`
- Прогоны: baseline RUN-1510 (exit 0) · mutant RUN-1511 (exit 1) · restored RUN-1512 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-006 — сброс bold код 22 (начат)
### RUN-1513 — MUT-006 baseline
- Время: 2026-10-29T11:28:56.242Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1513.log` (sha256 7635e6208b87c793)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1618ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  360ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 340ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 373ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 680ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:28:57
   Duration  6.24s (transform 1.29s, setup 0ms, collect 5.88s, tests 9.09s, environment 15.15s, prepare 4.17s)
```

### RUN-1514 — MUT-006 mutant
- Время: 2026-10-29T11:29:03.598Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1514.log` (sha256 cd96b4d543d30cf2)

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
   Start at  12:29:04
   Duration  6.44s (transform 1.49s, setup 0ms, collect 6.71s, tests 9.00s, environment 15.95s, prepare 4.22s)
```

### RUN-1515 — MUT-006 restored
- Время: 2026-10-29T11:29:11.116Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1515.log` (sha256 e6f9ada0ce5b0a0a)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 11ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 758ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 906ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  306ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 748ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  362ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 987ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 965ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  403ms
 ✓ src/App.test.tsx (17 tests) 1260ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  325ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1547ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  394ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 207ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 203ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 394ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:29:11
   Duration  6.64s (transform 1.27s, setup 0ms, collect 5.70s, tests 8.14s, environment 13.57s, prepare 4.18s)
```

### MUT-006 — итог: сброс bold код 22
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 22) {
      style.bold = false;` → `code === 22) {
      style.bold = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1513 (exit 0) · mutant RUN-1514 (exit 1) · restored RUN-1515 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-007 — сброс italic код 23 (начат)
### RUN-1516 — MUT-007 baseline
- Время: 2026-10-29T11:29:24.095Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1516.log` (sha256 796825ac74a8662f)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  357ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 21ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 362ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 356ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 673ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  302ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:29:24
   Duration  6.35s (transform 1.40s, setup 0ms, collect 6.29s, tests 9.11s, environment 14.99s, prepare 4.14s)
```

### RUN-1517 — MUT-007 mutant
- Время: 2026-10-29T11:29:31.582Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1517.log` (sha256 cda055fbacec7672)

```text
   × parseAnsi: атрибуты > 22/23/24 выключают bold/italic/underline по отдельности 15ms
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
   Start at  12:29:32
   Duration  6.47s (transform 1.41s, setup 0ms, collect 6.19s, tests 9.04s, environment 15.91s, prepare 4.26s)
```

### RUN-1518 — MUT-007 restored
- Время: 2026-10-29T11:29:39.154Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1518.log` (sha256 a3384c98e0d102aa)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 875ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  374ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 804ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 811ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 793ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  372ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1010ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1592ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  371ms
 ✓ src/App.test.tsx (17 tests) 1339ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  337ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 218ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 217ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 423ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:29:39
   Duration  6.51s (transform 1.38s, setup 0ms, collect 5.75s, tests 8.24s, environment 13.47s, prepare 4.01s)
```

### MUT-007 — итог: сброс italic код 23
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 23) {
      style.italic = false;` → `code === 23) {
      style.italic = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1516 (exit 0) · mutant RUN-1517 (exit 1) · restored RUN-1518 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-008 — сброс underline код 24 (начат)
### RUN-1519 — MUT-008 baseline
- Время: 2026-10-29T11:29:51.884Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1519.log` (sha256 37085c5c79e56b17)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1640ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  390ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 13ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 397ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 368ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 614ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:29:52
   Duration  6.37s (transform 1.26s, setup 0ms, collect 5.70s, tests 9.15s, environment 15.42s, prepare 4.15s)
```

### RUN-1520 — MUT-008 mutant
- Время: 2026-10-29T11:29:59.341Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1520.log` (sha256 502b557a89ab790a)

```text
   × parseAnsi: атрибуты > 22/23/24 выключают bold/italic/underline по отдельности 14ms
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
   Start at  12:30:00
   Duration  6.51s (transform 1.41s, setup 0ms, collect 6.28s, tests 9.29s, environment 16.26s, prepare 4.05s)
```

### RUN-1521 — MUT-008 restored
- Время: 2026-10-29T11:30:06.974Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1521.log` (sha256 dde7749f6808d082)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 732ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  323ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 942ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  437ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 743ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 911ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 996ms
 ✓ src/App.test.tsx (17 tests) 1298ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  309ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1521ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  354ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 237ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 232ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 435ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:30:07
   Duration  6.64s (transform 1.56s, setup 0ms, collect 5.87s, tests 8.21s, environment 13.37s, prepare 4.32s)
```

### MUT-008 — итог: сброс underline код 24
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 24) {
      style.underline = false;` → `code === 24) {
      style.underline = true;`
- Команда: `npm test`
- Прогоны: baseline RUN-1519 (exit 0) · mutant RUN-1520 (exit 1) · restored RUN-1521 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-009 — сброс fg код 39 (начат)
### RUN-1522 — MUT-009 baseline
- Время: 2026-10-29T11:30:20.345Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1522.log` (sha256 7bfbf47a87d043a4)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  409ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 22ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 410ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 370ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 740ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  306ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:30:21
   Duration  6.48s (transform 1.43s, setup 0ms, collect 6.41s, tests 9.09s, environment 15.39s, prepare 4.34s)
```

### RUN-1523 — MUT-009 mutant
- Время: 2026-10-29T11:30:27.952Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1523.log` (sha256 3bf4454d7a663b5a)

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
   Start at  12:30:28
   Duration  6.42s (transform 1.69s, setup 0ms, collect 6.94s, tests 9.18s, environment 15.38s, prepare 4.08s)
```

### RUN-1524 — MUT-009 restored
- Время: 2026-10-29T11:30:35.487Z · длительность 7.9s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1524.log` (sha256 9881a1a9fc57aa3e)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 767ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1024ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  339ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 927ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  396ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 762ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  373ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 966ms
 ✓ src/App.test.tsx (17 tests) 1311ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1502ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  344ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 238ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 224ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 446ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:30:36
   Duration  6.85s (transform 1.23s, setup 0ms, collect 5.39s, tests 8.32s, environment 14.05s, prepare 4.19s)
```

### MUT-009 — итог: сброс fg код 39
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 39) {
      style.fg = null;` → `code === 39) {
      style.bg = null;`
- Команда: `npm test`
- Прогоны: baseline RUN-1522 (exit 0) · mutant RUN-1523 (exit 1) · restored RUN-1524 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-010 — сброс bg код 49 (начат)
### RUN-1525 — MUT-010 baseline
- Время: 2026-10-29T11:30:48.139Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1525.log` (sha256 6a79d493d8dff114)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 33ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 385ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 356ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 750ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  301ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:30:48
   Duration  6.44s (transform 1.40s, setup 0ms, collect 6.14s, tests 9.58s, environment 15.37s, prepare 4.26s)
```

### RUN-1526 — MUT-010 mutant
- Время: 2026-10-29T11:30:55.682Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1526.log` (sha256 3f1e87006ddd6371)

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
   Start at  12:30:56
   Duration  6.61s (transform 1.52s, setup 0ms, collect 6.51s, tests 9.17s, environment 16.20s, prepare 4.26s)
```

### RUN-1527 — MUT-010 restored
- Время: 2026-10-29T11:31:03.388Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1527.log` (sha256 9bb7097339084d6c)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 789ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  399ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1034ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 813ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 826ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 885ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  371ms
 ✓ src/App.test.tsx (17 tests) 1295ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  350ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1555ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 208ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 205ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 392ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:31:04
   Duration  6.60s (transform 1.30s, setup 0ms, collect 5.70s, tests 8.16s, environment 13.67s, prepare 4.02s)
```

### MUT-010 — итог: сброс bg код 49
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `code === 49) {
      style.bg = null;` → `code === 49) {
      style.fg = null;`
- Команда: `npm test`
- Прогоны: baseline RUN-1525 (exit 0) · mutant RUN-1526 (exit 1) · restored RUN-1527 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-011 — склейка спанов условие fg (начат)
### RUN-1528 — MUT-011 baseline
- Время: 2026-10-29T11:31:15.655Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1528.log` (sha256 5a909245fb7c40c6)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1561ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  329ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 395ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 393ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 680ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:31:16
   Duration  6.31s (transform 1.29s, setup 0ms, collect 6.03s, tests 8.91s, environment 15.79s, prepare 4.18s)
```

### RUN-1529 — MUT-011 mutant
- Время: 2026-10-29T11:31:23.067Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1529.log` (sha256 6e1946df32a391ce)

```text
   × parseAnsi: цвета SGR > 39 сбрасывает только fg, 49 только bg 13ms
   × parseAnsi: структура спанов > соседние спаны с одинаковым стилем склеиваются 2ms
   × parseAnsi: структура спанов > стиль не мутирует уже выданные спаны 1ms
   × parseAnsi: не-SGR последовательности вырезаются > не-SGR CSI не сбрасывает и не меняет стиль 2ms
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
   Start at  12:31:23
   Duration  6.43s (transform 1.76s, setup 0ms, collect 6.71s, tests 9.05s, environment 16.00s, prepare 4.23s)
```

### RUN-1530 — MUT-011 restored
- Время: 2026-10-29T11:31:30.620Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1530.log` (sha256 62f7e199e43dfa1a)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 755ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 889ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  361ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 918ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 784ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  407ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1113ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  339ms
 ✓ src/App.test.tsx (17 tests) 1310ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  308ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1531ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  331ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 208ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 204ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 397ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:31:31
   Duration  6.49s (transform 1.57s, setup 0ms, collect 5.86s, tests 8.26s, environment 13.33s, prepare 3.90s)
```

### MUT-011 — итог: склейка спанов условие fg
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `last.fg === style.fg &&` → `last.fg !== style.fg &&`
- Команда: `npm test`
- Прогоны: baseline RUN-1528 (exit 0) · mutant RUN-1529 (exit 1) · restored RUN-1530 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 389 failed)**

### MUT-012 — длина параметров 38;5 (начат)
### RUN-1531 — MUT-012 baseline
- Время: 2026-10-29T11:31:43.552Z · длительность 7.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1531.log` (sha256 e8ff256042cf87ef)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  388ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 357ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 433ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  330ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 617ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:31:44
   Duration  6.28s (transform 1.66s, setup 0ms, collect 6.16s, tests 8.95s, environment 15.48s, prepare 4.19s)
```

### RUN-1532 — MUT-012 mutant
- Время: 2026-10-29T11:31:51.005Z · длительность 7.4s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1532.log` (sha256 3f4e25a7b0998d30)

```text
   × parseAnsi: цвета SGR > 256 цветов: 38;5;n и 48;5;n 8ms
AssertionError: expected null to be 'p208' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 320ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 628ms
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
   Start at  12:31:51
   Duration  6.38s (transform 1.46s, setup 0ms, collect 6.15s, tests 8.87s, environment 16.29s, prepare 4.12s)
```

### RUN-1533 — MUT-012 restored
- Время: 2026-10-29T11:31:58.496Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1533.log` (sha256 527d52870914fa46)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 974ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  409ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 956ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  355ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1091ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  323ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 788ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 743ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  331ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1541ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  323ms
 ✓ src/App.test.tsx (17 tests) 1379ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  384ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 207ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 197ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 397ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:31:59
   Duration  6.64s (transform 1.27s, setup 0ms, collect 5.75s, tests 8.43s, environment 13.31s, prepare 4.04s)
```

### MUT-012 — итог: длина параметров 38;5
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (i + 2 < codes.length) {
          const n = codes[i + 2];` → `if (i + 3 < codes.length) {
          const n = codes[i + 2];`
- Команда: `npm test`
- Прогоны: baseline RUN-1531 (exit 0) · mutant RUN-1532 (exit 1) · restored RUN-1533 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-013 — длина параметров 38;2 (начат)
### RUN-1534 — MUT-013 baseline
- Время: 2026-10-29T11:32:11.614Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1534.log` (sha256 0d996bc2a6e39c85)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  423ms
 ✓ tests/ansi.test.ts (39 tests) 32ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 14ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 11ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 333ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 389ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 681ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:32:12
   Duration  6.54s (transform 1.55s, setup 0ms, collect 6.13s, tests 9.35s, environment 16.10s, prepare 4.49s)
```

### RUN-1535 — MUT-013 mutant
- Время: 2026-10-29T11:32:19.470Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1535.log` (sha256 8e3451fabe2df294)

```text
   × parseAnsi: цвета SGR > truecolor: 38;2;r;g;b и 48;2;r;g;b → #rrggbb с нулевым паддингом 8ms
AssertionError: expected null to be '#ff8000' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 328ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 356ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 615ms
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
   Start at  12:32:20
   Duration  6.68s (transform 1.35s, setup 0ms, collect 6.39s, tests 9.20s, environment 16.70s, prepare 4.41s)
```

### RUN-1536 — MUT-013 restored
- Время: 2026-10-29T11:32:27.287Z · длительность 8.1s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1536.log` (sha256 109e142b8dd5e095)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 784ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  394ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 936ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  391ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1007ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1030ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 976ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  301ms
 ✓ src/App.test.tsx (17 tests) 1397ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1642ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  340ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 246ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 241ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 475ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:32:28
   Duration  7.13s (transform 1.41s, setup 0ms, collect 6.26s, tests 8.90s, environment 14.58s, prepare 4.08s)
```

### MUT-013 — итог: длина параметров 38;2
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `} else if (mode === 2) {
        if (i + 4 < codes.length) {` → `} else if (mode === 2) {
        if (i + 5 < codes.length) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1534 (exit 0) · mutant RUN-1535 (exit 1) · restored RUN-1536 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-014 — OSC завершение по BEL (начат)
### RUN-1537 — MUT-014 baseline
- Время: 2026-10-29T11:32:40.592Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1537.log` (sha256 d741f4d87933eebb)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1717ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  374ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 375ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 371ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 691ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:32:41
   Duration  6.52s (transform 1.56s, setup 0ms, collect 6.76s, tests 9.54s, environment 15.61s, prepare 4.11s)
```

### RUN-1538 — MUT-014 mutant
- Время: 2026-10-29T11:32:48.234Z · длительность 7.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1538.log` (sha256 4e9df662bf43782d)

```text
   × parseAnsi: не-SGR последовательности вырезаются > OSC с BEL (заголовок окна) удаляется 8ms
AssertionError: expected 'a' to be 'ab' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 401ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 403ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 671ms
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
   Start at  12:32:49
   Duration  6.68s (transform 1.44s, setup 0ms, collect 6.46s, tests 9.22s, environment 16.35s, prepare 4.37s)
```

### RUN-1539 — MUT-014 restored
- Время: 2026-10-29T11:32:56.033Z · длительность 7.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1539.log` (sha256 7eaa8e4a832ded3a)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 849ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  370ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 809ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 975ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  442ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 950ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1100ms
 ✓ src/App.test.tsx (17 tests) 1372ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  323ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1582ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  383ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 217ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 215ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 446ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:32:56
   Duration  6.78s (transform 1.36s, setup 0ms, collect 5.67s, tests 8.68s, environment 14.01s, prepare 4.10s)
```

### MUT-014 — итог: OSC завершение по BEL
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (input.charCodeAt(j) === 7) {` → `if (input.charCodeAt(j) === 8) {`
- Команда: `npm test`
- Прогоны: baseline RUN-1537 (exit 0) · mutant RUN-1538 (exit 1) · restored RUN-1539 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-015 — оборванный CSI в конце строки (начат)
### RUN-1540 — MUT-015 baseline
- Время: 2026-10-29T11:33:08.739Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1540.log` (sha256 0f8f5374c6603b67)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1671ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  369ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 328ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 369ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 708ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:33:09
   Duration  6.43s (transform 1.21s, setup 0ms, collect 5.91s, tests 9.29s, environment 16.01s, prepare 4.33s)
```

### RUN-1541 — MUT-015 mutant
- Время: 2026-10-29T11:33:16.340Z · длительность 8.7s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1541.log` (sha256 611b644acbb9e4da)

```text
   × parseAnsi: не-SGR последовательности вырезаются > оборванные последовательности в конце не попадают в текст 9ms
AssertionError: expected 'ok\u001b[' to be 'ok' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 379ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 734ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  326ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > оборванные последовательности в конце не попадают в текст
AssertionError: expected 'ok\u001b[' to be 'ok' // Object.is equality
Expected: "ok"
Received: "ok["
 ❯ tests/ansi.test.ts:158:36
    156|   it('оборванные последовательности в конце не попадают в текст', () =…
    157|     expect(stripAnsi(`ok${ESC}`)).toBe('ok');
    158|     expect(stripAnsi(`ok${ESC}[`)).toBe('ok');
       |                                    ^
    159|     expect(stripAnsi(`ok${ESC}[31`)).toBe('ok');
    160|     expect(stripAnsi(`ok${ESC}]0;title`)).toBe('ok');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:33:17
   Duration  7.58s (transform 2.32s, setup 0ms, collect 7.88s, tests 10.71s, environment 17.99s, prepare 4.88s)
```

### RUN-1542 — MUT-015 restored
- Время: 2026-10-29T11:33:25.123Z · длительность 8.3s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1542.log` (sha256 568025833ff338f2)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 910ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 980ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  390ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 747ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  366ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 729ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1015ms
 ✓ src/App.test.tsx (17 tests) 1316ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  371ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1652ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  409ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 217ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 200ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 425ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:33:26
   Duration  7.29s (transform 1.78s, setup 0ms, collect 6.64s, tests 8.35s, environment 14.44s, prepare 4.78s)
```

### MUT-015 — итог: оборванный CSI в конце строки
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (!isFinal) {
          textStart = len;
          i = len;
          break;
        }` → `if (!isFinal) {
          textStart = i;
          break;
        }`
- Команда: `npm test`
- Прогоны: baseline RUN-1540 (exit 0) · mutant RUN-1541 (exit 1) · restored RUN-1542 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### MUT-016 — оборванный OSC в конце строки (начат)
### RUN-1543 — MUT-016 baseline
- Время: 2026-10-29T11:33:38.797Z · длительность 7.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1543.log` (sha256 3663f6dee6a45183)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1786ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  388ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 360ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 361ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 710ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  312ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:33:39
   Duration  6.49s (transform 1.30s, setup 0ms, collect 6.11s, tests 9.55s, environment 15.63s, prepare 4.29s)
```

### RUN-1544 — MUT-016 mutant
- Время: 2026-10-29T11:33:46.426Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1544.log` (sha256 dcf035bc8f1ec44d)

```text
   × parseAnsi: не-SGR последовательности вырезаются > оборванные последовательности в конце не попадают в текст 10ms
AssertionError: expected 'ok\u001b]0;title' to be 'ok' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 3ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 381ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 408ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 683ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > оборванные последовательности в конце не попадают в текст
AssertionError: expected 'ok\u001b]0;title' to be 'ok' // Object.is equality
Expected: "ok"
Received: "ok]0;title"
 ❯ tests/ansi.test.ts:160:43
    158|     expect(stripAnsi(`ok${ESC}[`)).toBe('ok');
    159|     expect(stripAnsi(`ok${ESC}[31`)).toBe('ok');
    160|     expect(stripAnsi(`ok${ESC}]0;title`)).toBe('ok');
       |                                           ^
    161|   });
    162|   it('ESC посреди текста не ломает последующий текст', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 388 passed (389)
   Start at  12:33:47
   Duration  6.60s (transform 1.45s, setup 0ms, collect 6.26s, tests 9.36s, environment 16.65s, prepare 4.52s)
```

### RUN-1545 — MUT-016 restored
- Время: 2026-10-29T11:33:54.145Z · длительность 7.8s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1545.log` (sha256 49b2e9d9a9ef040e)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 705ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  331ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 856ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 804ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1065ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  306ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 996ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  415ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1543ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  345ms
 ✓ src/App.test.tsx (17 tests) 1389ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  309ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 213ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 208ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 417ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:33:54
   Duration  6.81s (transform 1.20s, setup 0ms, collect 5.73s, tests 8.35s, environment 14.21s, prepare 4.18s)
```

### MUT-016 — итог: оборванный OSC в конце строки
- HEAD: `835f71b`
- blob: `cbe37f072b20e2c9ca0c94da36c0cab0a8da5557`
- Файл: `src/components/inspector/ansi.ts` (sha256: 72d862385175a890b40b165efedde198acf73b80b371a1ac84a04cf1a80995eb · sha256 до/после: 72d862385175 / 72d862385175)
- Мутация: `if (!terminated) {
          textStart = len;
          i = len;
          break;
        }` → `if (!terminated) {
          textStart = i;
          break;
        }`
- Команда: `npm test`
- Прогоны: baseline RUN-1543 (exit 0) · mutant RUN-1544 (exit 1) · restored RUN-1545 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 389 failed)**

### RUN-1546 — capture UNIT_RESULTS.md
- Время: 2026-10-29T11:34:07.503Z · длительность 7.6s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1546.log` (sha256 51b7cf3a17e2d8df)

```text
 Test Files  27 passed (27)
      Tests  389 passed (389)
--- tail ---
 ✓ tests/ansi.test.ts (39 tests) 35ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 400ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 448ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 714ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  308ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 Test Files  27 passed (27)
      Tests  389 passed (389)
   Start at  12:34:08
   Duration  6.52s (transform 1.67s, setup 0ms, collect 6.52s, tests 9.17s, environment 15.91s, prepare 4.29s)
```

### RUN-1547 — TASK verify
- Время: 2026-10-29T11:34:25.544Z · длительность 0.5s
- HEAD: `835f71b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 304a9ca --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1547.log` (sha256 4666e33e5a0775c2)

```text
Задача 304a9ca..835f71b · последний коммит с кодом 835f71b · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1495 на 835f71b: 389 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1546 на 835f71b: 389 passed, 0 failed
✔ Мутации [src/components/inspector/ansi.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006, MUT-007, MUT-008, MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-016 KILLED на 835f71b
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 52
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1548 — final verify
- Время: 2026-10-29T11:35:39.107Z · длительность 0.6s
- HEAD: `88f1a8b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 304a9ca --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1548.log` (sha256 4fb530baa157c5ef)

```text
Задача 304a9ca..88f1a8b · последний коммит с кодом 835f71b · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1495 на 835f71b: 389 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1546 на 835f71b: 389 passed, 0 failed
✔ Мутации [src/components/inspector/ansi.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006, MUT-007, MUT-008, MUT-009, MUT-010, MUT-011, MUT-012, MUT-013, MUT-014, MUT-015, MUT-016 KILLED на 835f71b
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 53
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1549 — step 2: baseline ansi test
- Время: 2026-10-29T13:44:08.139Z · длительность 1.6s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/ansi.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1549.log` (sha256 c54b1a148ae97081)

```text
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI (управляющий символ внутри) не съедает остаток вывода 5ms
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI с не-ASCII символом внутри тоже не съедает остаток 1ms
   × parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет 0ms
AssertionError: expected 'a' to be 'a\nb' // Object.is equality
AssertionError: expected 'a' to be 'aЖb' // Object.is equality
AssertionError: expected 'a' to be 'a\u007fb' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 39 passed (42)
--- tail ---
Received: "a"
 ❯ tests/ansi.test.ts:168:38
    166|   });
    167|   it('битая CSI с не-ASCII символом внутри тоже не съедает остаток', (…
    168|     expect(stripAnsi(`a${ESC}[1Жb`)).toBe('aЖb');
       |                                      ^
    169|   });
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет
AssertionError: expected 'a' to be 'a\u007fb' // Object.is equality
Expected: "ab"
Received: "a"
 ❯ tests/ansi.test.ts:172:41
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
    171|     expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    172|     expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
       |                                         ^
    173|     expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
    174|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 39 passed (42)
   Start at  14:44:09
   Duration  375ms (transform 43ms, setup 0ms, collect 45ms, tests 28ms, environment 0ms, prepare 114ms)
```

### RUN-1550 — test ansi after fix
- Время: 2026-10-29T13:45:45.374Z · длительность 1.6s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/ansi.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1550.log` (sha256 5b68a4cd38d0449d)

```text
 Test Files  1 passed (1)
      Tests  42 passed (42)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/ansi.test.ts (42 tests) 21ms
 Test Files  1 passed (1)
      Tests  42 passed (42)
   Start at  14:45:46
   Duration  372ms (transform 45ms, setup 0ms, collect 46ms, tests 21ms, environment 0ms, prepare 111ms)
```

### RUN-1551 — test ansi
- Время: 2026-10-29T13:47:45.583Z · длительность 1.6s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/ansi.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1551.log` (sha256 4275209bbe031678)

```text
 Test Files  1 passed (1)
      Tests  42 passed (42)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/ansi.test.ts (42 tests) 21ms
 Test Files  1 passed (1)
      Tests  42 passed (42)
   Start at  14:47:46
   Duration  354ms (transform 41ms, setup 0ms, collect 44ms, tests 21ms, environment 0ms, prepare 96ms)
```

### RUN-1552 — full vitest
- Время: 2026-10-29T13:47:51.518Z · длительность 6.5s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1552.log` (sha256 2155aeec4361e96e)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/App.test.tsx (17 tests) 1201ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/ansi.test.ts (42 tests) 34ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 547ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 666ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 759ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:47:52
   Duration  5.56s (transform 1.08s, setup 0ms, collect 5.44s, tests 6.97s, environment 12.95s, prepare 3.52s)
```

### RUN-1553 — typecheck
- Время: 2026-10-29T13:48:01.965Z · длительность 2.3s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1553.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1554 — build
- Время: 2026-10-29T13:48:07.837Z · длительность 3.2s
- HEAD: `7c68ffa` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1554.log` (sha256 76038dcfc92c8d58)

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
✓ built in 821ms
```

### RUN-1555 — green gate UNIT
- Время: 2026-10-29T13:48:42.564Z · длительность 6.3s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1555.log` (sha256 a54f695df9ef2a5c)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1360ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  302ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 308ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 341ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 532ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:48:43
   Duration  5.43s (transform 1.16s, setup 0ms, collect 5.61s, tests 7.64s, environment 12.87s, prepare 3.70s)
```

### RUN-1556 — typecheck on H
- Время: 2026-10-29T13:48:52.987Z · длительность 2.3s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1556.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1557 — build on H
- Время: 2026-10-29T13:49:06.043Z · длительность 3.2s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1557.log` (sha256 0a727aa32e392436)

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
✓ built in 818ms
```

### MUT-017 — граница 0x7e/0x7f (начат)
### RUN-1558 — MUT-017 baseline
- Время: 2026-10-29T13:49:33.150Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1558.log` (sha256 253c30ba5d59c8be)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1391ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  356ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 305ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 335ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 584ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:49:33
   Duration  5.41s (transform 1.01s, setup 0ms, collect 5.33s, tests 7.70s, environment 13.25s, prepare 3.69s)
```

### RUN-1559 — MUT-017 mutant
- Время: 2026-10-29T13:49:39.585Z · длительность 6.6s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1559.log` (sha256 1712d33afbeb6e85)

```text
   × parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет 9ms
AssertionError: expected 'ab' to be 'a\u007fb' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 391 passed (392)
--- tail ---
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 320ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 310ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 572ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  325ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет
AssertionError: expected 'ab' to be 'a\u007fb' // Object.is equality
Expected: "ab"
Received: "ab"
 ❯ tests/ansi.test.ts:172:41
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
    171|     expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    172|     expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
       |                                         ^
    173|     expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
    174|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 391 passed (392)
   Start at  14:49:40
   Duration  5.66s (transform 1.17s, setup 0ms, collect 5.70s, tests 7.96s, environment 13.55s, prepare 3.78s)
```

### RUN-1560 — MUT-017 restored
- Время: 2026-10-29T13:49:46.235Z · длительность 6.9s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1560.log` (sha256 64827512fc360b9e)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 692ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 811ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  334ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 706ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 922ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 663ms
 ✓ src/App.test.tsx (17 tests) 1129ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1327ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  303ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 178ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 194ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 364ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:49:47
   Duration  5.95s (transform 1.14s, setup 0ms, collect 5.33s, tests 7.14s, environment 11.82s, prepare 3.86s)
```

### MUT-017 — итог: граница 0x7e/0x7f
- HEAD: `66ae973`
- blob: `08ca2ad9c317aeb03f2826676f12c1fec126c7fb`
- Файл: `src/components/inspector/ansi.ts` (sha256: a2c04413ad5f6ccc38222512cd6313e2cf35141a95bd293f8c6bfe45e683fa77 · sha256 до/после: a2c04413ad5f / a2c04413ad5f)
- Мутация: `code <= 0x7e` → `code <= 0x7f`
- Команда: `npm test`
- Прогоны: baseline RUN-1558 (exit 0) · mutant RUN-1559 (exit 1) · restored RUN-1560 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 392 failed)**

### MUT-018 — граница 0x40 (начат)
### RUN-1561 — MUT-018 baseline
- Время: 2026-10-29T13:49:57.952Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1561.log` (sha256 491e1a2a02d00e06)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1359ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 319ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 307ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 567ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:49:58
   Duration  5.49s (transform 1.20s, setup 0ms, collect 5.74s, tests 7.54s, environment 13.11s, prepare 3.66s)
```

### RUN-1562 — MUT-018 mutant
- Время: 2026-10-29T13:50:04.461Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1562.log` (sha256 4f5404b0fc1dc0b0)

```text
   × parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет 9ms
AssertionError: expected 'a@b' to be 'ab' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 391 passed (392)
--- tail ---
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 310ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 311ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 593ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет
AssertionError: expected 'a@b' to be 'ab' // Object.is equality
Expected: "ab"
Received: "a@b"
 ❯ tests/ansi.test.ts:173:38
    171|     expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    172|     expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
    173|     expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
       |                                      ^
    174|   });
    175|   it('ESC посреди текста не ломает последующий текст', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  1 failed | 391 passed (392)
   Start at  14:50:05
   Duration  5.44s (transform 1.19s, setup 0ms, collect 5.50s, tests 7.76s, environment 13.06s, prepare 3.72s)
```

### RUN-1563 — MUT-018 restored
- Время: 2026-10-29T13:50:10.915Z · длительность 6.7s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1563.log` (sha256 ddf11c0298aacb0f)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 884ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 650ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 735ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 738ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 839ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  350ms
 ✓ src/App.test.tsx (17 tests) 1120ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1362ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 185ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 203ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 376ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:50:11
   Duration  5.79s (transform 1.15s, setup 0ms, collect 5.16s, tests 7.24s, environment 11.69s, prepare 3.58s)
```

### MUT-018 — итог: граница 0x40
- HEAD: `66ae973`
- blob: `08ca2ad9c317aeb03f2826676f12c1fec126c7fb`
- Файл: `src/components/inspector/ansi.ts` (sha256: a2c04413ad5f6ccc38222512cd6313e2cf35141a95bd293f8c6bfe45e683fa77 · sha256 до/после: a2c04413ad5f / a2c04413ad5f)
- Мутация: `code >= 0x40` → `code >= 0x41`
- Команда: `npm test`
- Прогоны: baseline RUN-1561 (exit 0) · mutant RUN-1562 (exit 1) · restored RUN-1563 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 392 failed)**

### MUT-019 — сохранение текста после битой CSI (начат)
### RUN-1564 — MUT-019 baseline
- Время: 2026-10-29T13:50:24.424Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1564.log` (sha256 f7435aaae55ee411)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1343ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 340ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 299ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 566ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:50:25
   Duration  5.42s (transform 1.18s, setup 0ms, collect 5.44s, tests 7.70s, environment 13.04s, prepare 3.61s)
```

### RUN-1565 — MUT-019 mutant
- Время: 2026-10-29T13:50:30.877Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1565.log` (sha256 0aef52693e9c2bef)

```text
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI (управляющий символ внутри) не съедает остаток вывода 8ms
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI с не-ASCII символом внутри тоже не съедает остаток 2ms
   × parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет 1ms
AssertionError: expected 'a' to be 'a\nb' // Object.is equality
AssertionError: expected 'a' to be 'aЖb' // Object.is equality
AssertionError: expected 'a' to be 'a\u007fb' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  3 failed | 389 passed (392)
--- tail ---
Received: "a"
 ❯ tests/ansi.test.ts:168:38
    166|   });
    167|   it('битая CSI с не-ASCII символом внутри тоже не съедает остаток', (…
    168|     expect(stripAnsi(`a${ESC}[1Жb`)).toBe('aЖb');
       |                                      ^
    169|   });
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет
AssertionError: expected 'a' to be 'a\u007fb' // Object.is equality
Expected: "ab"
Received: "a"
 ❯ tests/ansi.test.ts:172:41
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
    171|     expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    172|     expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
       |                                         ^
    173|     expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
    174|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  3 failed | 389 passed (392)
   Start at  14:50:31
   Duration  5.52s (transform 1.18s, setup 0ms, collect 5.58s, tests 8.02s, environment 13.36s, prepare 3.62s)
```

### RUN-1566 — MUT-019 restored
- Время: 2026-10-29T13:50:37.397Z · длительность 7.0s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1566.log` (sha256 f20f96cc31ec85ed)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 757ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  323ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 908ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  418ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 815ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 790ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 982ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1434ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  308ms
 ✓ src/App.test.tsx (17 tests) 1269ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  354ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 187ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 187ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 361ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:50:38
   Duration  6.06s (transform 1.20s, setup 0ms, collect 5.24s, tests 7.84s, environment 11.81s, prepare 3.86s)
```

### MUT-019 — итог: сохранение текста после битой CSI
- HEAD: `66ae973`
- blob: `08ca2ad9c317aeb03f2826676f12c1fec126c7fb`
- Файл: `src/components/inspector/ansi.ts` (sha256: a2c04413ad5f6ccc38222512cd6313e2cf35141a95bd293f8c6bfe45e683fa77 · sha256 до/после: a2c04413ad5f / a2c04413ad5f)
- Мутация: `            i = j;
            textStart = i;` → `            i = j;
            textStart = len;`
- Команда: `npm test`
- Прогоны: baseline RUN-1564 (exit 0) · mutant RUN-1565 (exit 1) · restored RUN-1566 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 392 failed)**

### MUT-020 — смещение i = j на j+1 (начат)
### RUN-1567 — MUT-020 baseline
- Время: 2026-10-29T13:50:49.435Z · длительность 6.4s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1567.log` (sha256 ef3612d9bd5425cc)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1387ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  319ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 11ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 296ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 341ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 574ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:50:50
   Duration  5.44s (transform 1.27s, setup 0ms, collect 5.61s, tests 7.56s, environment 13.12s, prepare 3.74s)
```

### RUN-1568 — MUT-020 mutant
- Время: 2026-10-29T13:50:55.927Z · длительность 7.3s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1568.log` (sha256 e64353f49936fa84)

```text
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI (управляющий символ внутри) не съедает остаток вывода 10ms
   × parseAnsi: не-SGR последовательности вырезаются > битая CSI с не-ASCII символом внутри тоже не съедает остаток 2ms
   × parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет 1ms
AssertionError: expected 'ab' to be 'a\nb' // Object.is equality
AssertionError: expected 'ab' to be 'aЖb' // Object.is equality
AssertionError: expected 'ab' to be 'a\u007fb' // Object.is equality
 Test Files  1 failed | 26 passed (27)
      Tests  3 failed | 389 passed (392)
--- tail ---
Received: "ab"
 ❯ tests/ansi.test.ts:168:38
    166|   });
    167|   it('битая CSI с не-ASCII символом внутри тоже не съедает остаток', (…
    168|     expect(stripAnsi(`a${ESC}[1Жb`)).toBe('aЖb');
       |                                      ^
    169|   });
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/ansi.test.ts > parseAnsi: не-SGR последовательности вырезаются > граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет
AssertionError: expected 'ab' to be 'a\u007fb' // Object.is equality
Expected: "ab"
Received: "ab"
 ❯ tests/ansi.test.ts:172:41
    170|   it('граница final-байта CSI: ~ (0x7e) — финальный, DEL (0x7f) — нет'…
    171|     expect(stripAnsi(`a${ESC}[1~b`)).toBe('ab');
    172|     expect(stripAnsi(`a${ESC}[1\x7fb`)).toBe('a\x7fb');
       |                                         ^
    173|     expect(stripAnsi(`a${ESC}[1@b`)).toBe('ab');
    174|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 26 passed (27)
      Tests  3 failed | 389 passed (392)
   Start at  14:50:56
   Duration  5.73s (transform 1.38s, setup 0ms, collect 6.13s, tests 8.08s, environment 13.81s, prepare 3.79s)
```

### RUN-1569 — MUT-020 restored
- Время: 2026-10-29T13:51:03.304Z · длительность 6.9s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1569.log` (sha256 c7c833b5fbd13d9a)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 743ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 663ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 817ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  365ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 645ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 915ms
 ✓ src/App.test.tsx (17 tests) 1101ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1359ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  315ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 195ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 220ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 363ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:51:04
   Duration  5.79s (transform 930ms, setup 0ms, collect 4.81s, tests 7.17s, environment 11.77s, prepare 3.57s)
```

### MUT-020 — итог: смещение i = j на j+1
- HEAD: `66ae973`
- blob: `08ca2ad9c317aeb03f2826676f12c1fec126c7fb`
- Файл: `src/components/inspector/ansi.ts` (sha256: a2c04413ad5f6ccc38222512cd6313e2cf35141a95bd293f8c6bfe45e683fa77 · sha256 до/после: a2c04413ad5f / a2c04413ad5f)
- Мутация: `i = j;` → `i = j + 1;`
- Команда: `npm test`
- Прогоны: baseline RUN-1567 (exit 0) · mutant RUN-1568 (exit 1) · restored RUN-1569 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 392 failed)**

### RUN-1570 — capture UNIT_RESULTS.md
- Время: 2026-10-29T13:51:16.638Z · длительность 7.5s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1570.log` (sha256 609afc2005118515)

```text
 Test Files  27 passed (27)
      Tests  392 passed (392)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 477ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  338ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 521ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 1011ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  556ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 Test Files  27 passed (27)
      Tests  392 passed (392)
   Start at  14:51:17
   Duration  6.45s (transform 1.55s, setup 0ms, collect 7.40s, tests 8.40s, environment 13.35s, prepare 4.02s)
```

### RUN-1571 — TASK verify
- Время: 2026-10-29T13:51:40.402Z · длительность 0.8s
- HEAD: `66ae973` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 304a9ca --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1571.log` (sha256 c27c882a3a945060)

```text
Задача 304a9ca..66ae973 · последний коммит с кодом 66ae973 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1555 на 66ae973: 392 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1570 на 66ae973: 392 passed, 0 failed
✔ Мутации [src/components/inspector/ansi.ts]: MUT-017, MUT-018, MUT-019, MUT-020 KILLED на 66ae973
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 76
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1572 — final verify
- Время: 2026-10-29T13:52:18.790Z · длительность 0.9s
- HEAD: `c9d471a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 304a9ca --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1572.log` (sha256 8b1d7868bdb41cda)

```text
Задача 304a9ca..c9d471a · последний коммит с кодом 66ae973 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1555 на 66ae973: 392 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1570 на 66ae973: 392 passed, 0 failed
✔ Мутации [src/components/inspector/ansi.ts]: MUT-017, MUT-018, MUT-019, MUT-020 KILLED на 66ae973
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 77
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

