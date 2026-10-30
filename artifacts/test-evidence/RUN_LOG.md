# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-30T04:30:59.335Z, HEAD `8d4a1e3`

### RUN-1771 — 1. format.test.ts
- Время: 2026-10-30T04:31:03.327Z · длительность 1.5s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1771.log` (sha256 3334137517bdb65d)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:31:04
   Duration  427ms (transform 39ms, setup 0ms, collect 35ms, tests 4ms, environment 0ms, prepare 141ms)
```

### RUN-1772 — 2. app_css.test.ts
- Время: 2026-10-30T04:31:08.390Z · длительность 1.5s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1772.log` (sha256 1dad73392ce96a0d)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 6ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:31:09
   Duration  451ms (transform 34ms, setup 0ms, collect 33ms, tests 6ms, environment 0ms, prepare 125ms)
```

### RUN-1773 — 3. App.shell.test.tsx
- Время: 2026-10-30T04:31:14.117Z · длительность 3.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1773.log` (sha256 bb7d9bf7db906f1b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 446ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:31:15
   Duration  2.15s (transform 127ms, setup 0ms, collect 304ms, tests 446ms, environment 994ms, prepare 133ms)
```

### RUN-1774 — 4. All Vitest
- Время: 2026-10-30T04:31:21.025Z · длительность 11.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1774.log` (sha256 69a6e79eb976334e)

```text
 Test Files  32 passed (32)
      Tests  522 passed (522)
--- tail ---
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 829ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  355ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/App.shell.test.tsx (34 tests) 1007ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  301ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css.test.ts (9 tests) 8ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 17ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  05:31:21
   Duration  10.41s (transform 2.73s, setup 0ms, collect 8.71s, tests 11.39s, environment 30.36s, prepare 6.03s)
```

### RUN-1775 — 5. npx tsc --noEmit
- Время: 2026-10-30T04:31:37.384Z · длительность 4.0s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1775.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1776 — 6. npm run build
- Время: 2026-10-30T04:31:47.778Z · длительность 4.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1776.log` (sha256 087babcd86db1607)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 59 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-DEZx3ZUR.css    2.24 kB │ gzip:  0.78 kB
dist/assets/index-CVsQpAfj.js   281.33 kB │ gzip: 87.31 kB
✓ built in 1.04s
```

### MUT-001 — склонение: включение 11 в шаг (начат)
### RUN-1777 — MUT-001 baseline
- Время: 2026-10-30T04:31:57.315Z · длительность 1.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1777.log` (sha256 155701c803cad307)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 6ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:31:58
   Duration  525ms (transform 45ms, setup 0ms, collect 43ms, tests 6ms, environment 0ms, prepare 170ms)
```

### RUN-1778 — MUT-001 mutant
- Время: 2026-10-30T04:31:59.359Z · длительность 2.2s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1778.log` (sha256 ef5c1c8e93dbacb4)

```text
   × pluralSteps > 11 → «11 шагов» 7ms
   × pluralSteps > 111 → «111 шагов» 1ms
AssertionError: expected '11 шаг' to be '11 шагов' // Object.is equality
AssertionError: expected '111 шаг' to be '111 шагов' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 30 passed (32)
--- tail ---
Received: "11 шаг"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/format.test.ts > pluralSteps > 111 → «111 шагов»
AssertionError: expected '111 шаг' to be '111 шагов' // Object.is equality
Expected: "111 шагов"
Received: "111 шаг"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 30 passed (32)
   Start at  05:32:00
   Duration  566ms (transform 47ms, setup 0ms, collect 45ms, tests 13ms, environment 0ms, prepare 146ms)
```

### RUN-1779 — MUT-001 restored
- Время: 2026-10-30T04:32:01.629Z · длительность 1.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1779.log` (sha256 1b841d9a5ee44f1c)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:02
   Duration  505ms (transform 49ms, setup 0ms, collect 48ms, tests 7ms, environment 0ms, prepare 162ms)
```

### MUT-001 — итог: склонение: включение 11 в шаг
- HEAD: `8d4a1e3`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `rem100 < 11 || rem100 > 14` → `rem100 <= 11 || rem100 > 14`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1777 (exit 0) · mutant RUN-1778 (exit 1) · restored RUN-1779 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 32 failed)**

### MUT-002 — склонение: окончание шаг (начат)
### RUN-1780 — MUT-002 baseline
- Время: 2026-10-30T04:32:07.891Z · длительность 1.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1780.log` (sha256 f6c59ea27fbb7f18)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 5ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:08
   Duration  534ms (transform 38ms, setup 0ms, collect 38ms, tests 5ms, environment 0ms, prepare 125ms)
```

### RUN-1781 — MUT-002 mutant
- Время: 2026-10-30T04:32:09.824Z · длительность 1.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1781.log` (sha256 5955156b8c334c95)

```text
   × pluralSteps > 1 → «1 шаг» 6ms
   × pluralSteps > 2 → «2 шага» 1ms
   × pluralSteps > 21 → «21 шаг» 1ms
   × pluralSteps > 22 → «22 шага» 0ms
   × pluralSteps > 101 → «101 шаг» 1ms
   × pluralSteps > 102 → «102 шага» 1ms
   × pluralSteps > 121 → «121 шаг» 1ms
   × pluralSteps > 1001 → «1001 шаг» 1ms
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 1ms
AssertionError: expected '1 шагов' to be '1 шаг' // Object.is equality
AssertionError: expected '2 шаг' to be '2 шага' // Object.is equality
AssertionError: expected '21 шагов' to be '21 шаг' // Object.is equality
AssertionError: expected '22 шаг' to be '22 шага' // Object.is equality
AssertionError: expected '101 шагов' to be '101 шаг' // Object.is equality
AssertionError: expected '102 шаг' to be '102 шага' // Object.is equality
AssertionError: expected '121 шагов' to be '121 шаг' // Object.is equality
AssertionError: expected '1001 шагов' to be '1001 шаг' // Object.is equality
AssertionError: expected 'Сессия aaaaaaaa · 1 шагов' to be 'Сессия aaaaaaaa · 1 шаг' // Object.is equality
 Test Files  1 failed (1)
      Tests  9 failed | 23 passed (32)
--- tail ---
Received: "1001 шагов"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением
AssertionError: expected 'Сессия aaaaaaaa · 1 шагов' to be 'Сессия aaaaaaaa · 1 шаг' // Object.is equality
Expected: "Сессия aaaaaaaa · 1 шаг"
Received: "Сессия aaaaaaaa · 1 шагов"
 ❯ src/components/shell/format.test.ts:34:89
     32|     expect(statusBarText({ detailsStatus: 'success', details: d('7363f…
     33|       .toBe('Сессия 7363ff4a · 356 шагов');
     34|     expect(statusBarText({ detailsStatus: 'success', details: d('aaaaa…
       |                                                                                         ^
     35|     expect(statusBarText({ detailsStatus: 'success', details: d('bbbbb…
     36|     expect(statusBarText({ detailsStatus: 'success', details: d('ccccc…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯
 Test Files  1 failed (1)
      Tests  9 failed | 23 passed (32)
   Start at  05:32:10
   Duration  533ms (transform 40ms, setup 0ms, collect 45ms, tests 17ms, environment 0ms, prepare 122ms)
```

### RUN-1782 — MUT-002 restored
- Время: 2026-10-30T04:32:11.730Z · длительность 1.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1782.log` (sha256 05adeff13964ca42)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:12
   Duration  577ms (transform 59ms, setup 0ms, collect 62ms, tests 8ms, environment 0ms, prepare 195ms)
```

### MUT-002 — итог: склонение: окончание шаг
- HEAD: `8d4a1e3`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `rem10 === 1` → `rem10 === 2`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1780 (exit 0) · mutant RUN-1781 (exit 1) · restored RUN-1782 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 9 из 32 failed)**

### MUT-003 — статус-бар: ветка idle (начат)
### RUN-1783 — MUT-003 baseline
- Время: 2026-10-30T04:32:18.969Z · длительность 1.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1783.log` (sha256 8c9616ce49240adf)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:20
   Duration  474ms (transform 38ms, setup 0ms, collect 38ms, tests 4ms, environment 0ms, prepare 132ms)
```

### RUN-1784 — MUT-003 mutant
- Время: 2026-10-30T04:32:20.952Z · длительность 1.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1784.log` (sha256 e4bf64710b419725)

```text
   × statusBarText > loading → «Загрузка сессии» 8ms
AssertionError: expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
--- tail ---
   ✓ pluralSteps > 1001 → «1001 шаг» 0ms
   ✓ pluralSteps > 11000 → «11000 шагов» 0ms
   ✓ statusBarText > idle → «Сессия не выбрана» (даже если details почему-то заполнен) 0ms
   × statusBarText > loading → «Загрузка сессии» 8ms
     → expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
   ✓ statusBarText > error → «Сессия не загружена» 0ms
   ✓ statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 0ms
   ✓ statusBarText > success без details (рассинхрон) → «Сессия не выбрана», без исключения 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > loading → «Загрузка сессии»
AssertionError: expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
Expected: "Загрузка сессии"
Received: "Сессия не выбрана"
 ❯ src/components/shell/format.test.ts:26:72
     24|   });
     25|   it('loading → «Загрузка сессии»', () => {
     26|     expect(statusBarText({ detailsStatus: 'loading', details: null }))…
       |                                                                        ^
     27|   });
     28|   it('error → «Сессия не загружена»', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  05:32:22
   Duration  529ms (transform 46ms, setup 0ms, collect 41ms, tests 14ms, environment 0ms, prepare 149ms)
```

### RUN-1785 — MUT-003 restored
- Время: 2026-10-30T04:32:22.870Z · длительность 1.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1785.log` (sha256 7b5fb8c5eecaeff3)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:23
   Duration  461ms (transform 55ms, setup 0ms, collect 55ms, tests 7ms, environment 0ms, prepare 159ms)
```

### MUT-003 — итог: статус-бар: ветка idle
- HEAD: `8d4a1e3`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `state.detailsStatus === 'idle'` → `state.detailsStatus === 'loading'`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1783 (exit 0) · mutant RUN-1784 (exit 1) · restored RUN-1785 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-004 — статус-бар: разделитель интерпункт (начат)
### RUN-1786 — MUT-004 baseline
- Время: 2026-10-30T04:32:30.419Z · длительность 3.1s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1786.log` (sha256 43bf142a0b1395f7)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:32
   Duration  807ms (transform 62ms, setup 0ms, collect 68ms, tests 7ms, environment 0ms, prepare 213ms)
```

### RUN-1787 — MUT-004 mutant
- Время: 2026-10-30T04:32:33.678Z · длительность 2.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1787.log` (sha256 e154efcf8a24853c)

```text
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 9ms
AssertionError: expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
--- tail ---
   ✓ pluralSteps > 1001 → «1001 шаг» 0ms
   ✓ pluralSteps > 11000 → «11000 шагов» 0ms
   ✓ statusBarText > idle → «Сессия не выбрана» (даже если details почему-то заполнен) 0ms
   ✓ statusBarText > loading → «Загрузка сессии» 0ms
   ✓ statusBarText > error → «Сессия не загружена» 0ms
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 9ms
     → expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
   ✓ statusBarText > success без details (рассинхрон) → «Сессия не выбрана», без исключения 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением
AssertionError: expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
Expected: "Сессия 7363ff4a · 356 шагов"
Received: "Сессия 7363ff4a - 356 шагов"
 ❯ src/components/shell/format.test.ts:33:8
     31|   it('success: первые 8 символов id, разделитель « · », шаги со склоне…
     32|     expect(statusBarText({ detailsStatus: 'success', details: d('7363f…
     33|       .toBe('Сессия 7363ff4a · 356 шагов');
       |        ^
     34|     expect(statusBarText({ detailsStatus: 'success', details: d('aaaaa…
     35|     expect(statusBarText({ detailsStatus: 'success', details: d('bbbbb…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  05:32:35
   Duration  719ms (transform 67ms, setup 0ms, collect 77ms, tests 15ms, environment 0ms, prepare 243ms)
```

### RUN-1788 — MUT-004 restored
- Время: 2026-10-30T04:32:36.603Z · длительность 2.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1788.log` (sha256 f653883387e0c16c)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  05:32:38
   Duration  747ms (transform 57ms, setup 0ms, collect 58ms, tests 7ms, environment 0ms, prepare 185ms)
```

### MUT-004 — итог: статус-бар: разделитель интерпункт
- HEAD: `8d4a1e3`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `Сессия ${idPrefix} · ${steps}` → `Сессия ${idPrefix} - ${steps}`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1786 (exit 0) · mutant RUN-1787 (exit 1) · restored RUN-1788 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-005 — перетаскивание: знак смещения правой ручки (начат)
### RUN-1789 — MUT-005 baseline
- Время: 2026-10-30T04:32:51.286Z · длительность 5.0s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1789.log` (sha256 984399b2fd2603a0)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 641ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:32:52
   Duration  3.65s (transform 188ms, setup 0ms, collect 536ms, tests 641ms, environment 1.80s, prepare 233ms)
```

### RUN-1790 — MUT-005 mutant
- Время: 2026-10-30T04:32:56.471Z · длительность 5.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1790.log` (sha256 774ebfa90f979fc5)

```text
   × ручки изменения ширины > S16: правая ручка тянется в обратную сторону 30ms
   × ручки изменения ширины > S17: границы при перетаскивании: зажим 200..600 и 240..700 33ms
AssertionError: expected '310px' to be '410px' // Object.is equality
AssertionError: expected '240px' to be '700px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "310px"
 ❯ src/App.shell.test.tsx:230:42
    228|     fireEvent.mouseDown(r, { clientX: 800, button: 0 });
    229|     fireEvent.mouseMove(window, { clientX: 750 });
    230|     expect(right(container).style.width).toBe('410px');
       |                                          ^
    231|     fireEvent.mouseMove(window, { clientX: 830 });
    232|     expect(right(container).style.width).toBe('330px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S17: границы при перетаскивании: зажим 200..600 и 240..700
AssertionError: expected '240px' to be '700px' // Object.is equality
Expected: "700px"
Received: "240px"
 ❯ src/App.shell.test.tsx:245:42
    243|     fireEvent.mouseDown(hRight() as HTMLElement, { clientX: 0, button:…
    244|     fireEvent.mouseMove(window, { clientX: -10000 });
    245|     expect(right(container).style.width).toBe('700px');
       |                                          ^
    246|     fireEvent.mouseMove(window, { clientX: 10000 });
    247|     expect(right(container).style.width).toBe('240px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:32:57
   Duration  3.66s (transform 216ms, setup 0ms, collect 632ms, tests 1.04s, environment 1.38s, prepare 286ms)
```

### RUN-1791 — MUT-005 restored
- Время: 2026-10-30T04:33:01.888Z · длительность 4.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1791.log` (sha256 b8c44b232b534e56)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 639ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:03
   Duration  3.03s (transform 181ms, setup 0ms, collect 412ms, tests 639ms, environment 1.37s, prepare 217ms)
```

### MUT-005 — итог: перетаскивание: знак смещения правой ручки
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const nextWidth = side === 'left' ? startWidth + deltaX : startWidth - deltaX;` → `const nextWidth = side === 'left' ? startWidth + deltaX : startWidth + deltaX;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1789 (exit 0) · mutant RUN-1790 (exit 1) · restored RUN-1791 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-006 — клавиши: шаг с Shift (64) (начат)
### RUN-1792 — MUT-006 baseline
- Время: 2026-10-30T04:33:12.515Z · длительность 5.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1792.log` (sha256 7e6db8ff76d8bae3)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 564ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:14
   Duration  3.69s (transform 178ms, setup 0ms, collect 382ms, tests 564ms, environment 1.96s, prepare 223ms)
```

### RUN-1793 — MUT-006 mutant
- Время: 2026-10-30T04:33:18.382Z · длительность 3.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1793.log` (sha256 2789a65fc2984884)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 34ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 17ms
AssertionError: expected '336px' to be '368px' // Object.is equality
AssertionError: expected '376px' to be '408px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "336px"
 ❯ src/App.shell.test.tsx:180:41
    178|     expect(left(container).style.width).toBe('304px');
    179|     fireEvent.keyDown(l, { key: 'ArrowRight', shiftKey: true });
    180|     expect(left(container).style.width).toBe('368px');
       |                                         ^
    181|     fireEvent.keyDown(l, { key: 'ArrowLeft', shiftKey: true });
    182|     expect(left(container).style.width).toBe('304px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End
AssertionError: expected '376px' to be '408px' // Object.is equality
Expected: "408px"
Received: "376px"
 ❯ src/App.shell.test.tsx:198:42
    196|     expect(right(container).style.width).toBe('344px');
    197|     fireEvent.keyDown(r, { key: 'ArrowLeft', shiftKey: true });
    198|     expect(right(container).style.width).toBe('408px');
       |                                          ^
    199|     fireEvent.keyDown(r, { key: 'Home' });
    200|     expect(right(container).style.width).toBe('240px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:33:19
   Duration  2.20s (transform 136ms, setup 0ms, collect 317ms, tests 534ms, environment 953ms, prepare 122ms)
```

### RUN-1794 — MUT-006 restored
- Время: 2026-10-30T04:33:21.813Z · длительность 3.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1794.log` (sha256 bbb11efad1fc378b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 453ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:22
   Duration  2.18s (transform 132ms, setup 0ms, collect 324ms, tests 453ms, environment 923ms, prepare 139ms)
```

### MUT-006 — итог: клавиши: шаг с Shift (64)
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const step = e.shiftKey ? 64 : 16;` → `const step = e.shiftKey ? 32 : 16;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1792 (exit 0) · mutant RUN-1793 (exit 1) · restored RUN-1794 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-007 — клавиши: шаг без Shift (16) (начат)
### RUN-1795 — MUT-007 baseline
- Время: 2026-10-30T04:33:29.377Z · длительность 3.1s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1795.log` (sha256 7aea3293ce021955)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 475ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:30
   Duration  2.05s (transform 126ms, setup 0ms, collect 302ms, tests 475ms, environment 855ms, prepare 150ms)
```

### RUN-1796 — MUT-007 mutant
- Время: 2026-10-30T04:33:32.606Z · длительность 7.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1796.log` (sha256 d073b13f7a4869a8)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 29ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 34ms
   × ручки изменения ширины > S20: ширина сохраняется в localStorage 29ms
AssertionError: expected '328px' to be '336px' // Object.is equality
AssertionError: expected '368px' to be '376px' // Object.is equality
AssertionError: expected 328 to be 336 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
--- tail ---
    191|     const r = hRight() as HTMLElement;
    192|     fireEvent.keyDown(r, { key: 'ArrowLeft' });
    193|     expect(right(container).style.width).toBe('376px');
       |                                          ^
    194|     fireEvent.keyDown(r, { key: 'ArrowRight' });
    195|     fireEvent.keyDown(r, { key: 'ArrowRight' });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S20: ширина сохраняется в localStorage
AssertionError: expected 328 to be 336 // Object.is equality
- Expected
+ Received
- 336
+ 328
 ❯ src/App.shell.test.tsx:280:78
    278|     render(<App />);
    279|     fireEvent.keyDown(hLeft() as HTMLElement, { key: 'ArrowRight' });
    280|     expect(JSON.parse(window.localStorage.getItem(KEY) as string).left…
       |                                                                              ^
    281|   });
    282| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
   Start at  05:33:34
   Duration  5.27s (transform 235ms, setup 0ms, collect 630ms, tests 1.11s, environment 2.60s, prepare 239ms)
```

### RUN-1797 — MUT-007 restored
- Время: 2026-10-30T04:33:40.440Z · длительность 5.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1797.log` (sha256 f8e4205760f946ab)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 882ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:42
   Duration  3.67s (transform 183ms, setup 0ms, collect 531ms, tests 882ms, environment 1.53s, prepare 233ms)
```

### MUT-007 — итог: клавиши: шаг без Shift (16)
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const step = e.shiftKey ? 64 : 16;` → `const step = e.shiftKey ? 64 : 8;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1795 (exit 0) · mutant RUN-1796 (exit 1) · restored RUN-1797 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 34 failed)**

### MUT-008 — клавиши: Home переход к минимуму (начат)
### RUN-1798 — MUT-008 baseline
- Время: 2026-10-30T04:33:54.488Z · длительность 6.4s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1798.log` (sha256 3a5182c94d1da065)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 795ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  350ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:33:55
   Duration  4.68s (transform 204ms, setup 0ms, collect 622ms, tests 795ms, environment 2.29s, prepare 377ms)
```

### RUN-1799 — MUT-008 mutant
- Время: 2026-10-30T04:34:01.016Z · длительность 4.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1799.log` (sha256 06692ab78ae6f689)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 54ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 32ms
AssertionError: expected '600px' to be '200px' // Object.is equality
AssertionError: expected '700px' to be '240px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "600px"
 ❯ src/App.shell.test.tsx:184:41
    182|     expect(left(container).style.width).toBe('304px');
    183|     fireEvent.keyDown(l, { key: 'Home' });
    184|     expect(left(container).style.width).toBe('200px');
       |                                         ^
    185|     fireEvent.keyDown(l, { key: 'End' });
    186|     expect(left(container).style.width).toBe('600px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End
AssertionError: expected '700px' to be '240px' // Object.is equality
Expected: "240px"
Received: "700px"
 ❯ src/App.shell.test.tsx:200:42
    198|     expect(right(container).style.width).toBe('408px');
    199|     fireEvent.keyDown(r, { key: 'Home' });
    200|     expect(right(container).style.width).toBe('240px');
       |                                          ^
    201|     fireEvent.keyDown(r, { key: 'End' });
    202|     expect(right(container).style.width).toBe('700px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:34:02
   Duration  3.45s (transform 181ms, setup 0ms, collect 527ms, tests 837ms, environment 1.54s, prepare 142ms)
```

### RUN-1800 — MUT-008 restored
- Время: 2026-10-30T04:34:05.921Z · длительность 3.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1800.log` (sha256 6792730253dbd50a)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 518ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:07
   Duration  2.41s (transform 152ms, setup 0ms, collect 361ms, tests 518ms, environment 1.07s, prepare 169ms)
```

### MUT-008 — итог: клавиши: Home переход к минимуму
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `onChange(min);` → `onChange(max);`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1798 (exit 0) · mutant RUN-1799 (exit 1) · restored RUN-1800 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-009 — мышь: фильтр основной кнопки (начат)
### RUN-1801 — MUT-009 baseline
- Время: 2026-10-30T04:34:15.533Z · длительность 4.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1801.log` (sha256 6fd6aaaccb8f8134)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 636ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:17
   Duration  2.96s (transform 172ms, setup 0ms, collect 425ms, tests 636ms, environment 1.24s, prepare 145ms)
```

### RUN-1802 — MUT-009 mutant
- Время: 2026-10-30T04:34:20.594Z · длительность 4.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1802.log` (sha256 f059707769df6723)

```text
   × ручки изменения ширины > S15: перетаскивание левой ручки мышью: ширина = стартовая + смещение; после mouseup движения игнорируются 22ms
   × ручки изменения ширины > S16: правая ручка тянется в обратную сторону 18ms
   × ручки изменения ширины > S17: границы при перетаскивании: зажим 200..600 и 240..700 30ms
   × ручки изменения ширины > S18: только основная кнопка мыши начинает перетаскивание 31ms
   × ручки изменения ширины > S18b: mousedown основной кнопкой гасит выделение текста (preventDefault), правой — нет 12ms
   × ручки изменения ширины > S19: размонтирование во время перетаскивания снимает обработчики 16ms
AssertionError: expected '320px' to be '370px' // Object.is equality
AssertionError: expected '360px' to be '410px' // Object.is equality
AssertionError: expected '320px' to be '600px' // Object.is equality
AssertionError: expected '420px' to be '320px' // Object.is equality
AssertionError: expected false to be true // Object.is equality
AssertionError: expected 0 to be greater than or equal to 2
 Test Files  1 failed (1)
      Tests  6 failed | 28 passed (34)
--- tail ---
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:260:63
    258|     render(<App />);
    259|     const l = hLeft() as HTMLElement;
    260|     expect(fireEvent.mouseDown(l, { clientX: 1, button: 2 })).toBe(tru…
       |                                                               ^
    261|     expect(fireEvent.mouseDown(l, { clientX: 1, button: 0 })).toBe(fal…
    262|     fireEvent.mouseUp(window);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S19: размонтирование во время перетаскивания снимает обработчики
AssertionError: expected 0 to be greater than or equal to 2
 ❯ src/App.shell.test.tsx:270:19
    268|     fireEvent.mouseDown(hLeft() as HTMLElement, { clientX: 300, button…
    269|     const added = add.mock.calls.filter((c) => c[0] === 'mousemove' ||…
    270|     expect(added).toBeGreaterThanOrEqual(2);
       |                   ^
    271|     unmount();
    272|     const removed = rem.mock.calls.filter((c) => c[0] === 'mousemove' …
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 28 passed (34)
   Start at  05:34:21
   Duration  3.23s (transform 168ms, setup 0ms, collect 403ms, tests 781ms, environment 1.26s, prepare 211ms)
```

### RUN-1803 — MUT-009 restored
- Время: 2026-10-30T04:34:25.567Z · длительность 6.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1803.log` (sha256 df1f6bb9671f7f91)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 1027ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  364ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:27
   Duration  4.70s (transform 260ms, setup 0ms, collect 637ms, tests 1.03s, environment 2.31s, prepare 291ms)
```

### MUT-009 — итог: мышь: фильтр основной кнопки
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `if (e.button !== 0) {` → `if (e.button === 0) {`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1801 (exit 0) · mutant RUN-1802 (exit 1) · restored RUN-1803 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 34 failed)**

### MUT-010 — мышь: preventDefault при mousedown (начат)
### RUN-1804 — MUT-010 baseline
- Время: 2026-10-30T04:34:38.169Z · длительность 3.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1804.log` (sha256 96e434dfdba7a9ff)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 546ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:39
   Duration  2.43s (transform 145ms, setup 0ms, collect 357ms, tests 546ms, environment 1.04s, prepare 121ms)
```

### RUN-1805 — MUT-010 mutant
- Время: 2026-10-30T04:34:41.922Z · длительность 4.2s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1805.log` (sha256 dfa158afc3897661)

```text
   × ручки изменения ширины > S18b: mousedown основной кнопкой гасит выделение текста (preventDefault), правой — нет 16ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S28: system следует за системой и реагирует на смену 4ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 10ms
   ✓ тема > S30: размонтирование снимает подписку на систему 6ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 3ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 4ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 9ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S18b: mousedown основной кнопкой гасит выделение текста (preventDefault), правой — нет
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ src/App.shell.test.tsx:261:63
    259|     const l = hLeft() as HTMLElement;
    260|     expect(fireEvent.mouseDown(l, { clientX: 1, button: 2 })).toBe(tru…
    261|     expect(fireEvent.mouseDown(l, { clientX: 1, button: 0 })).toBe(fal…
       |                                                               ^
    262|     fireEvent.mouseUp(window);
    263|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:34:42
   Duration  2.97s (transform 170ms, setup 0ms, collect 418ms, tests 649ms, environment 1.28s, prepare 284ms)
```

### RUN-1806 — MUT-010 restored
- Время: 2026-10-30T04:34:46.293Z · длительность 5.2s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1806.log` (sha256 d32c404c70f67981)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 833ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:47
   Duration  3.67s (transform 169ms, setup 0ms, collect 439ms, tests 833ms, environment 1.65s, prepare 203ms)
```

### MUT-010 — итог: мышь: preventDefault при mousedown
- HEAD: `8d4a1e3`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `e.preventDefault();

    if (cleanupRef.current)` → `if (cleanupRef.current)`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1804 (exit 0) · mutant RUN-1805 (exit 1) · restored RUN-1806 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-011 — горячие клавиши: игнорирование input (начат)
### RUN-1807 — MUT-011 baseline
- Время: 2026-10-30T04:34:58.064Z · длительность 3.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1807.log` (sha256 45f4ec748f99aebc)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 535ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:34:59
   Duration  2.39s (transform 152ms, setup 0ms, collect 364ms, tests 535ms, environment 990ms, prepare 150ms)
```

### RUN-1808 — MUT-011 mutant
- Время: 2026-10-30T04:35:01.789Z · длительность 3.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1808.log` (sha256 0460be30d552e839)

```text
   × горячие клавиши > S23: в полях ввода и select горячие клавиши не срабатывают 15ms
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S28: system следует за системой и реагирует на смену 3ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 6ms
   ✓ тема > S30: размонтирование снимает подписку на систему 4ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 4ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 3ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 7ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > горячие клавиши > S23: в полях ввода и select горячие клавиши не срабатывают
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:312:67
    310|     const input = document.createElement('input');
    311|     document.body.appendChild(input);
    312|     expect(fireEvent.keyDown(input, { key: 'b', ctrlKey: true })).toBe…
       |                                                                   ^
    313|     const ta = document.createElement('textarea');
    314|     document.body.appendChild(ta);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:35:02
   Duration  2.39s (transform 163ms, setup 0ms, collect 361ms, tests 548ms, environment 982ms, prepare 155ms)
```

### RUN-1809 — MUT-011 restored
- Время: 2026-10-30T04:35:05.471Z · длительность 4.2s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1809.log` (sha256 8bc2f4bb55ec60f9)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 708ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:35:06
   Duration  2.96s (transform 191ms, setup 0ms, collect 466ms, tests 708ms, environment 1.31s, prepare 155ms)
```

### MUT-011 — итог: горячие клавиши: игнорирование input
- HEAD: `8d4a1e3`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `tag === 'input' ||` → `false ||`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1807 (exit 0) · mutant RUN-1808 (exit 1) · restored RUN-1809 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-012 — горячие клавиши: проверка altKey (начат)
### RUN-1810 — MUT-012 baseline
- Время: 2026-10-30T04:35:16.767Z · длительность 6.0s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1810.log` (sha256 791b60c587e3e1ab)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 742ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:35:18
   Duration  3.90s (transform 228ms, setup 0ms, collect 482ms, tests 742ms, environment 1.53s, prepare 338ms)
```

### RUN-1811 — MUT-012 mutant
- Время: 2026-10-30T04:35:22.910Z · длительность 4.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1811.log` (sha256 3dc1051cc3a77394)

```text
   × горячие клавиши > S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как Ctrl 14ms
   × горячие клавиши > S22: без Ctrl/Meta, с Alt или другой клавишей — ничего не происходит и действие по умолчанию цело 7ms
AssertionError: expected true to be false // Object.is equality
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
    285|   it('S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как …
    286|     const { container } = render(<App />);
    287|     expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true …
       |                                                                           ^
    288|     expect(left(container).hidden).toBe(true);
    289|     fireEvent.keyDown(document.body, { key: 'b', metaKey: true });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > горячие клавиши > S22: без Ctrl/Meta, с Alt или другой клавишей — ничего не происходит и действие по умолчанию цело
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:300:89
    298|     const { container } = render(<App />);
    299|     expect(fireEvent.keyDown(document.body, { key: 'b' })).toBe(true);
    300|     expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true,…
       |                                                                                         ^
    301|     expect(fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true …
    302|     expect(left(container).hidden).toBe(false);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:35:24
   Duration  2.63s (transform 130ms, setup 0ms, collect 331ms, tests 553ms, environment 1.11s, prepare 207ms)
```

### RUN-1812 — MUT-012 restored
- Время: 2026-10-30T04:35:27.440Z · длительность 6.0s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1812.log` (sha256 e0607843ed9e2b55)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 1362ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  493ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:35:28
   Duration  4.41s (transform 304ms, setup 0ms, collect 827ms, tests 1.36s, environment 1.68s, prepare 212ms)
```

### MUT-012 — итог: горячие клавиши: проверка altKey
- HEAD: `8d4a1e3`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `if (e.altKey) {` → `if (!e.altKey) {`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1810 (exit 0) · mutant RUN-1811 (exit 1) · restored RUN-1812 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-013 — горячие клавиши: Shift переключает правую панель (начат)
### RUN-1813 — MUT-013 baseline
- Время: 2026-10-30T04:35:39.509Z · длительность 8.4s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1813.log` (sha256 a6f4d51bf013a516)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 1454ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  452ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:35:41
   Duration  5.68s (transform 292ms, setup 0ms, collect 800ms, tests 1.45s, environment 2.35s, prepare 230ms)
```

### RUN-1814 — MUT-013 mutant
- Время: 2026-10-30T04:35:48.140Z · длительность 5.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1814.log` (sha256 f8883056d6a6afa7)

```text
   × горячие клавиши > S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как Ctrl 21ms
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S28: system следует за системой и реагирует на смену 5ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 19ms
   ✓ тема > S30: размонтирование снимает подписку на систему 26ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 5ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 5ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 19ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > горячие клавиши > S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как Ctrl
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:292:37
    290|     expect(left(container).hidden).toBe(false);
    291|     expect(fireEvent.keyDown(document.body, { key: 'B', ctrlKey: true,…
    292|     expect(right(container).hidden).toBe(true);
       |                                     ^
    293|     expect(left(container).hidden).toBe(false);
    294|     fireEvent.keyDown(document.body, { key: 'B', metaKey: true, shiftK…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:35:50
   Duration  3.61s (transform 177ms, setup 0ms, collect 431ms, tests 709ms, environment 1.59s, prepare 171ms)
```

### RUN-1815 — MUT-013 restored
- Время: 2026-10-30T04:35:54.249Z · длительность 6.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1815.log` (sha256 2bc729ae8bfd5749)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 1085ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:35:55
   Duration  4.64s (transform 233ms, setup 0ms, collect 630ms, tests 1.09s, environment 2.11s, prepare 172ms)
```

### MUT-013 — итог: горячие клавиши: Shift переключает правую панель
- HEAD: `8d4a1e3`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `if (e.shiftKey) {
          useLayoutStore.getState().toggleRight();
        } else {` → `if (e.shiftKey) {
          useLayoutStore.getState().toggleLeft();
        } else {`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1813 (exit 0) · mutant RUN-1814 (exit 1) · restored RUN-1815 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-014 — схлопывание: скрытие левой ручки (начат)
### RUN-1816 — MUT-014 baseline
- Время: 2026-10-30T04:36:10.402Z · длительность 6.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1816.log` (sha256 e8bc10b290fa353e)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 999ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:36:12
   Duration  4.32s (transform 204ms, setup 0ms, collect 567ms, tests 999ms, environment 1.91s, prepare 228ms)
```

### RUN-1817 — MUT-014 mutant
- Время: 2026-10-30T04:36:16.948Z · длительность 7.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1817.log` (sha256 b92485f7c1bb3519)

```text
   × ручки изменения ширины > S11: две ручки с aria-значениями; у схлопнутой панели ручки нет 90ms
AssertionError: expected <div role="separator" …(7)></div> to be null
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
- Expected: 
null
+ Received: 
<div
  aria-label="Изменить ширину панели сессий"
  aria-orientation="vertical"
  aria-valuemax="600"
  aria-valuemin="200"
  aria-valuenow="320"
  class="resize-handle"
  role="separator"
  tabindex="0"
/>
 ❯ src/App.shell.test.tsx:166:21
    164|     expect(r.tabIndex).toBe(0);
    165|     fireEvent.click(screen.getByRole('button', { name: 'Свернуть панел…
    166|     expect(hLeft()).toBeNull();
       |                     ^
    167|     expect(hRight()).not.toBeNull();
    168|     fireEvent.click(screen.getByRole('button', { name: 'Свернуть инспе…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:36:18
   Duration  5.00s (transform 249ms, setup 0ms, collect 631ms, tests 1.30s, environment 2.15s, prepare 355ms)
```

### RUN-1818 — MUT-014 restored
- Время: 2026-10-30T04:36:24.398Z · длительность 7.1s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1818.log` (sha256 77fa5f606c67a7db)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 1021ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  421ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:36:26
   Duration  4.77s (transform 194ms, setup 0ms, collect 609ms, tests 1.02s, environment 2.27s, prepare 216ms)
```

### MUT-014 — итог: схлопывание: скрытие левой ручки
- HEAD: `8d4a1e3`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `{!leftCollapsed && (` → `{true && (`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1816 (exit 0) · mutant RUN-1817 (exit 1) · restored RUN-1818 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-015 — кнопка: aria-expanded левой панели (начат)
### RUN-1819 — MUT-015 baseline
- Время: 2026-10-30T04:36:37.613Z · длительность 3.1s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1819.log` (sha256 075d3269e3507389)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 436ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:36:38
   Duration  1.99s (transform 120ms, setup 0ms, collect 291ms, tests 436ms, environment 881ms, prepare 147ms)
```

### RUN-1820 — MUT-015 mutant
- Время: 2026-10-30T04:36:40.774Z · длительность 3.2s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1820.log` (sha256 82c2aaf5431b29d5)

```text
   × схлопывание > S5: кнопка левой панели: имя, aria-expanded, aria-controls; клик прячет панель 16ms
AssertionError: expected 'false' to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S26: выбор темы применяет токены к <html> и сохраняет выбор 6ms
   ✓ тема > S27: system без matchMedia → светлая, без исключений 4ms
   ✓ тема > S28: system следует за системой и реагирует на смену 5ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 6ms
   ✓ тема > S30: размонтирование снимает подписку на систему 4ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 3ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 3ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 6ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > схлопывание > S5: кнопка левой панели: имя, aria-expanded, aria-controls; клик прячет панель
AssertionError: expected 'false' to be 'true' // Object.is equality
Expected: "true"
Received: "false"
 ❯ src/App.shell.test.tsx:101:47
     99|     const { container } = render(<App />);
    100|     const btn = screen.getByRole('button', { name: 'Свернуть панель се…
    101|     expect(btn.getAttribute('aria-expanded')).toBe('true');
       |                                               ^
    102|     expect(btn.getAttribute('aria-controls')).toBe(left(container).id);
    103|     expect(left(container).id).not.toBe('');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  05:36:41
   Duration  2.14s (transform 149ms, setup 0ms, collect 392ms, tests 436ms, environment 941ms, prepare 110ms)
```

### RUN-1821 — MUT-015 restored
- Время: 2026-10-30T04:36:44.045Z · длительность 3.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1821.log` (sha256 04045361c7dc4a10)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 459ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:36:45
   Duration  2.02s (transform 121ms, setup 0ms, collect 286ms, tests 459ms, environment 871ms, prepare 127ms)
```

### MUT-015 — итог: кнопка: aria-expanded левой панели
- HEAD: `8d4a1e3`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `aria-expanded={!leftCollapsed}` → `aria-expanded={leftCollapsed}`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1819 (exit 0) · mutant RUN-1820 (exit 1) · restored RUN-1821 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-016 — тема: снятие слушателя matchMedia (начат)
### RUN-1822 — MUT-016 baseline
- Время: 2026-10-30T04:36:56.263Z · длительность 3.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1822.log` (sha256 709c0c9b33d1fc72)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 552ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:36:57
   Duration  2.26s (transform 155ms, setup 0ms, collect 369ms, tests 552ms, environment 902ms, prepare 177ms)
```

### RUN-1823 — MUT-016 mutant
- Время: 2026-10-30T04:36:59.962Z · длительность 3.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1823.log` (sha256 3ebcd77f3ce2e9dc)

```text
   × тема > S29: явная тема игнорирует систему и не держит подписку 12ms
   × тема > S30: размонтирование снимает подписку на систему 4ms
AssertionError: expected 1 to be +0 // Object.is equality
AssertionError: expected 1 to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
    369|     fireEvent.change(screen.getByLabelText('Тема'), { target: { value:…
    370|     expect(document.documentElement.dataset.theme).toBe('light');
    371|     expect(mm.count()).toBe(0);
       |                        ^
    372|     act(() => mm.set(false));
    373|     act(() => mm.set(true));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > тема > S30: размонтирование снимает подписку на систему
AssertionError: expected 1 to be +0 // Object.is equality
- Expected
+ Received
- 0
+ 1
 ❯ src/App.shell.test.tsx:384:24
    382|     expect(mm.count()).toBe(1);
    383|     unmount();
    384|     expect(mm.count()).toBe(0);
       |                        ^
    385|     expect(mm.mql.removeEventListener).toHaveBeenCalledWith('change', …
    386|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  05:37:00
   Duration  2.48s (transform 169ms, setup 0ms, collect 426ms, tests 566ms, environment 1.03s, prepare 140ms)
```

### RUN-1824 — MUT-016 restored
- Время: 2026-10-30T04:37:03.753Z · длительность 3.3s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1824.log` (sha256 3bb63b2e7dd8fc5e)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 473ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  05:37:04
   Duration  2.26s (transform 136ms, setup 0ms, collect 337ms, tests 473ms, environment 1.02s, prepare 142ms)
```

### MUT-016 — итог: тема: снятие слушателя matchMedia
- HEAD: `8d4a1e3`
- blob: `92219714eafe7e0a69745a4af9493f99288db14d`
- Файл: `src/theme/useThemeEffect.ts` (sha256: dc08d99a469ebff667f16a297e2b0a9009264f46523b4dafd9c8002ddf41072a · sha256 до/после: dc08d99a469e / dc08d99a469e)
- Мутация: `mql.removeEventListener('change', listener);` → `// mql.removeEventListener('change', listener);`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1822 (exit 0) · mutant RUN-1823 (exit 1) · restored RUN-1824 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-017 — CSS: border-color карточки шага из токена border (начат)
### RUN-1825 — MUT-017 baseline
- Время: 2026-10-30T04:37:13.403Z · длительность 1.6s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1825.log` (sha256 ba8945520f44e4c8)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:14
   Duration  425ms (transform 32ms, setup 0ms, collect 30ms, tests 5ms, environment 0ms, prepare 148ms)
```

### RUN-1826 — MUT-017 mutant
- Время: 2026-10-30T04:37:15.130Z · длительность 1.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1826.log` (sha256 033c8d710fd01995)

```text
   × App.css: цвета только из токенов > карточка шага: рамка из токена перекрывает inline-значение (!important), фон — elevated 7ms
AssertionError: expected '\n  border-color: var(--aoi-ok) !impo…' to match /border-color\s*:\s*var\(--aoi-border\…/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
   ✓ App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём 0ms
   ✓ App.css: цвета только из токенов > раскладка: .layout — flex, центральная секция сжимается (min-width: 0), панели не сжимаются 0ms
   ✓ App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > карточка шага: рамка из токена перекрывает inline-значение (!important), фон — elevated
AssertionError: expected '\n  border-color: var(--aoi-ok) !impo…' to match /border-color\s*:\s*var\(--aoi-border\…/
- Expected: 
/border-color\s*:\s*var\(--aoi-border\)\s*!important/
+ Received: 
"
  border-color: var(--aoi-ok) !important;
  background: var(--aoi-bg-elevated);
"
 ❯ tests/app_css.test.ts:36:18
     34|   it('карточка шага: рамка из токена перекрывает inline-значение (!imp…
     35|     const card = rule('.step-card');
     36|     expect(card).toMatch(/border-color\s*:\s*var\(--aoi-border\)\s*!im…
       |                  ^
     37|     expect(card).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-el…
     38|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  05:37:16
   Duration  564ms (transform 33ms, setup 0ms, collect 33ms, tests 13ms, environment 0ms, prepare 213ms)
```

### RUN-1827 — MUT-017 restored
- Время: 2026-10-30T04:37:16.992Z · длительность 2.0s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1827.log` (sha256 54f67546bbfd6d2d)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:18
   Duration  650ms (transform 46ms, setup 0ms, collect 44ms, tests 5ms, environment 0ms, prepare 229ms)
```

### MUT-017 — итог: CSS: border-color карточки шага из токена border
- HEAD: `8d4a1e3`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `border-color: var(--aoi-border) !important;` → `border-color: var(--aoi-ok) !important;`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1825 (exit 0) · mutant RUN-1826 (exit 1) · restored RUN-1827 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### MUT-018 — CSS: фон статус-бара из токена accent (начат)
### RUN-1828 — MUT-018 baseline
- Время: 2026-10-30T04:37:23.071Z · длительность 1.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1828.log` (sha256 1b60a2a017367176)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:24
   Duration  516ms (transform 35ms, setup 0ms, collect 32ms, tests 5ms, environment 0ms, prepare 137ms)
```

### RUN-1829 — MUT-018 mutant
- Время: 2026-10-30T04:37:24.943Z · длительность 1.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1829.log` (sha256 95c87a0593bb4177)

```text
   × App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём 9ms
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /background(?:-color)?\s*:\s*var\(--ao…/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /background(?:-color)?\s*:\s*var\(--ao…/
- Expected: 
/background(?:-color)?\s*:\s*var\(--aoi-accent\)/
+ Received: 
"
  padding: 4px 16px;
  font-size: 12px;
  background: var(--aoi-bg);
  color: var(--aoi-accent-text);
  border-top: 1px solid var(--aoi-border);
  flex: 0 0 auto;
"
 ❯ tests/app_css.test.ts:44:16
     42|   it('статус-бар: акцентный фон и текст на нём', () => {
     43|     const sb = rule('.status-bar');
     44|     expect(sb).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-accent\…
       |                ^
     45|     expect(sb).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-accent-text\…
     46|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  05:37:26
   Duration  580ms (transform 50ms, setup 0ms, collect 44ms, tests 17ms, environment 0ms, prepare 190ms)
```

### RUN-1830 — MUT-018 restored
- Время: 2026-10-30T04:37:26.909Z · длительность 1.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1830.log` (sha256 96e1f301386f05c0)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 6ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:28
   Duration  546ms (transform 43ms, setup 0ms, collect 40ms, tests 6ms, environment 0ms, prepare 155ms)
```

### MUT-018 — итог: CSS: фон статус-бара из токена accent
- HEAD: `8d4a1e3`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `background: var(--aoi-accent);` → `background: var(--aoi-bg);`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1828 (exit 0) · mutant RUN-1829 (exit 1) · restored RUN-1830 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### MUT-019 — CSS: курсор ручки col-resize (начат)
### RUN-1831 — MUT-019 baseline
- Время: 2026-10-30T04:37:39.412Z · длительность 1.9s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1831.log` (sha256 98084d30a0997c91)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 6ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:40
   Duration  689ms (transform 41ms, setup 0ms, collect 33ms, tests 6ms, environment 0ms, prepare 123ms)
```

### RUN-1832 — MUT-019 mutant
- Время: 2026-10-30T04:37:41.461Z · длительность 1.8s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1832.log` (sha256 5be7de6b28b82f9b)

```text
   × App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize 9ms
AssertionError: expected '\n  width: 4px;\n  cursor: pointer;\n…' to match /cursor\s*:\s*col-resize/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize
AssertionError: expected '\n  width: 4px;\n  cursor: pointer;\n…' to match /cursor\s*:\s*col-resize/
- Expected: 
/cursor\s*:\s*col-resize/
+ Received: 
"
  width: 4px;
  cursor: pointer;
  flex: 0 0 4px;
  background: var(--aoi-border);
  user-select: none;
  transition: background 0.15s ease;
"
 ❯ tests/app_css.test.ts:53:36
     51|   });
     52|   it('ручка изменения ширины: курсор col-resize', () => {
     53|     expect(rule('.resize-handle')).toMatch(/cursor\s*:\s*col-resize/);
       |                                    ^
     54|   });
     55| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  05:37:42
   Duration  483ms (transform 41ms, setup 0ms, collect 43ms, tests 18ms, environment 0ms, prepare 127ms)
```

### RUN-1833 — MUT-019 restored
- Время: 2026-10-30T04:37:43.366Z · длительность 1.4s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1833.log` (sha256 01c00f7b7cea0af3)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  05:37:44
   Duration  406ms (transform 31ms, setup 0ms, collect 28ms, tests 5ms, environment 0ms, prepare 131ms)
```

### MUT-019 — итог: CSS: курсор ручки col-resize
- HEAD: `8d4a1e3`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `cursor: col-resize;` → `cursor: pointer;`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1831 (exit 0) · mutant RUN-1832 (exit 1) · restored RUN-1833 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### RUN-1834 — capture UNIT_RESULTS.md
- Время: 2026-10-30T04:37:51.106Z · длительность 12.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1834.log` (sha256 78826dfe66d7998b)

```text
 Test Files  32 passed (32)
      Tests  522 passed (522)
--- tail ---
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 841ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  396ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/App.shell.test.tsx (34 tests) 1165ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  400ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/app_css.test.ts (9 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  05:37:52
   Duration  11.36s (transform 4.03s, setup 0ms, collect 12.03s, tests 15.17s, environment 26.96s, prepare 6.79s)
```

### RUN-1835 — TASK-2.5-B verify
- Время: 2026-10-30T04:38:12.721Z · длительность 0.7s
- HEAD: `8d4a1e3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 1b3e6d5 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1835.log` (sha256 2638e54284d3117c)

```text
Задача 1b3e6d5..8d4a1e3 · последний коммит с кодом 8d4a1e3 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1774 на 8d4a1e3: 522 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1834 на 8d4a1e3: 522 passed, 0 failed
✔ Мутации [src/App.css]: MUT-017, MUT-018, MUT-019 KILLED на 8d4a1e3
✔ Мутации [src/App.tsx]: MUT-011, MUT-012, MUT-013, MUT-014, MUT-015 KILLED на 8d4a1e3
✔ Мутации [src/components/shell/ResizeHandle.tsx]: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009, MUT-010 KILLED на 8d4a1e3
✔ Мутации [src/components/shell/format.ts]: MUT-001, MUT-002, MUT-003, MUT-004 KILLED на 8d4a1e3
✔ Мутации [src/theme/useThemeEffect.ts]: MUT-016 KILLED на 8d4a1e3
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 64
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1836 — pre-check App.shell
- Время: 2026-10-30T05:23:26.029Z · длительность 3.3s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1836.log` (sha256 dfb65a0bd813c1cd)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 467ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:23:26
   Duration  2.21s (transform 149ms, setup 0ms, collect 370ms, tests 467ms, environment 936ms, prepare 111ms)
```

### RUN-1837 — pre-check format
- Время: 2026-10-30T05:23:32.838Z · длительность 1.6s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1837.log` (sha256 63989b4e7dd708df)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 5ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:23:33
   Duration  428ms (transform 38ms, setup 0ms, collect 36ms, tests 5ms, environment 0ms, prepare 131ms)
```

### RUN-1838 — pre-check app_css
- Время: 2026-10-30T05:23:39.544Z · длительность 1.7s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1838.log` (sha256 744832346cd42d1e)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:23:40
   Duration  492ms (transform 38ms, setup 0ms, collect 33ms, tests 5ms, environment 0ms, prepare 151ms)
```

### RUN-1839 — pre-check vitest full
- Время: 2026-10-30T05:23:44.563Z · длительность 10.9s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1839.log` (sha256 053f03d70c090ed6)

```text
 Test Files  32 passed (32)
      Tests  522 passed (522)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 395ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/App.shell.test.tsx (34 tests) 1106ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  360ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 9ms
 ✓ tests/app_css.test.ts (9 tests) 6ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 24ms
 ✓ tests/dev_config.test.ts (7 tests) 19ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  06:23:45
   Duration  9.75s (transform 3.03s, setup 0ms, collect 9.55s, tests 12.50s, environment 25.44s, prepare 5.82s)
```

### RUN-1840 — typecheck tsc --noEmit
- Время: 2026-10-30T05:24:07.153Z · длительность 3.2s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1840.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1841 — build npm run build
- Время: 2026-10-30T05:24:15.999Z · длительность 4.5s
- HEAD: `aa75c9b` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1841.log` (sha256 a484b019146912be)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 59 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-DEZx3ZUR.css    2.24 kB │ gzip:  0.78 kB
dist/assets/index-CVsQpAfj.js   281.33 kB │ gzip: 87.31 kB
✓ built in 1.11s
```

### MUT-020 — склонение: включение 11 в шаг (начат)
### RUN-1842 — MUT-020 baseline
- Время: 2026-10-30T05:25:02.483Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1842.log` (sha256 a1ed766540574c4d)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 5ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:03
   Duration  483ms (transform 48ms, setup 0ms, collect 44ms, tests 5ms, environment 0ms, prepare 167ms)
```

### RUN-1843 — MUT-020 mutant
- Время: 2026-10-30T05:25:04.160Z · длительность 1.7s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1843.log` (sha256 a270e66ae88e668f)

```text
   × pluralSteps > 11 → «11 шагов» 6ms
   × pluralSteps > 111 → «111 шагов» 0ms
AssertionError: expected '11 шаг' to be '11 шагов' // Object.is equality
AssertionError: expected '111 шаг' to be '111 шагов' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 30 passed (32)
--- tail ---
Received: "11 шаг"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/shell/format.test.ts > pluralSteps > 111 → «111 шагов»
AssertionError: expected '111 шаг' to be '111 шагов' // Object.is equality
Expected: "111 шагов"
Received: "111 шаг"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 30 passed (32)
   Start at  06:25:05
   Duration  494ms (transform 38ms, setup 0ms, collect 37ms, tests 11ms, environment 0ms, prepare 129ms)
```

### RUN-1844 — MUT-020 restored
- Время: 2026-10-30T05:25:05.924Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1844.log` (sha256 136fea146bf67d30)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:06
   Duration  423ms (transform 36ms, setup 0ms, collect 38ms, tests 4ms, environment 0ms, prepare 132ms)
```

### MUT-020 — итог: склонение: включение 11 в шаг
- HEAD: `9545877`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `rem100 < 11 || rem100 > 14` → `rem100 <= 11 || rem100 > 14`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1842 (exit 0) · mutant RUN-1843 (exit 1) · restored RUN-1844 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 32 failed)**

### MUT-021 — склонение: окончание шаг (начат)
### RUN-1845 — MUT-021 baseline
- Время: 2026-10-30T05:25:19.582Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1845.log` (sha256 65cff046ba1680e1)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:20
   Duration  432ms (transform 38ms, setup 0ms, collect 37ms, tests 4ms, environment 0ms, prepare 130ms)
```

### RUN-1846 — MUT-021 mutant
- Время: 2026-10-30T05:25:21.150Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1846.log` (sha256 5731d0f59c94c866)

```text
   × pluralSteps > 1 → «1 шаг» 7ms
   × pluralSteps > 2 → «2 шага» 0ms
   × pluralSteps > 21 → «21 шаг» 0ms
   × pluralSteps > 22 → «22 шага» 0ms
   × pluralSteps > 101 → «101 шаг» 0ms
   × pluralSteps > 102 → «102 шага» 0ms
   × pluralSteps > 121 → «121 шаг» 0ms
   × pluralSteps > 1001 → «1001 шаг» 0ms
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 0ms
AssertionError: expected '1 шагов' to be '1 шаг' // Object.is equality
AssertionError: expected '2 шаг' to be '2 шага' // Object.is equality
AssertionError: expected '21 шагов' to be '21 шаг' // Object.is equality
AssertionError: expected '22 шаг' to be '22 шага' // Object.is equality
AssertionError: expected '101 шагов' to be '101 шаг' // Object.is equality
AssertionError: expected '102 шаг' to be '102 шага' // Object.is equality
AssertionError: expected '121 шагов' to be '121 шаг' // Object.is equality
AssertionError: expected '1001 шагов' to be '1001 шаг' // Object.is equality
AssertionError: expected 'Сессия aaaaaaaa · 1 шагов' to be 'Сессия aaaaaaaa · 1 шаг' // Object.is equality
 Test Files  1 failed (1)
      Tests  9 failed | 23 passed (32)
--- tail ---
Received: "1001 шагов"
 ❯ src/components/shell/format.test.ts:14:30
     12|   for (const [n, want] of cases) {
     13|     it(`${n} → «${want}»`, () => {
     14|       expect(pluralSteps(n)).toBe(want);
       |                              ^
     15|     });
     16|   }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением
AssertionError: expected 'Сессия aaaaaaaa · 1 шагов' to be 'Сессия aaaaaaaa · 1 шаг' // Object.is equality
Expected: "Сессия aaaaaaaa · 1 шаг"
Received: "Сессия aaaaaaaa · 1 шагов"
 ❯ src/components/shell/format.test.ts:34:89
     32|     expect(statusBarText({ detailsStatus: 'success', details: d('7363f…
     33|       .toBe('Сессия 7363ff4a · 356 шагов');
     34|     expect(statusBarText({ detailsStatus: 'success', details: d('aaaaa…
       |                                                                                         ^
     35|     expect(statusBarText({ detailsStatus: 'success', details: d('bbbbb…
     36|     expect(statusBarText({ detailsStatus: 'success', details: d('ccccc…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯
 Test Files  1 failed (1)
      Tests  9 failed | 23 passed (32)
   Start at  06:25:22
   Duration  427ms (transform 35ms, setup 0ms, collect 36ms, tests 13ms, environment 0ms, prepare 120ms)
```

### RUN-1847 — MUT-021 restored
- Время: 2026-10-30T05:25:22.732Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1847.log` (sha256 4e5e2c6dbf7accd7)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:23
   Duration  432ms (transform 37ms, setup 0ms, collect 36ms, tests 4ms, environment 0ms, prepare 143ms)
```

### MUT-021 — итог: склонение: окончание шаг
- HEAD: `9545877`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `rem10 === 1` → `rem10 === 2`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1845 (exit 0) · mutant RUN-1846 (exit 1) · restored RUN-1847 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 9 из 32 failed)**

### MUT-022 — статус-бар: ветка idle (начат)
### RUN-1848 — MUT-022 baseline
- Время: 2026-10-30T05:25:28.301Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1848.log` (sha256 8777d20ed1a106a7)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 6ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:29
   Duration  469ms (transform 43ms, setup 0ms, collect 46ms, tests 6ms, environment 0ms, prepare 140ms)
```

### RUN-1849 — MUT-022 mutant
- Время: 2026-10-30T05:25:29.938Z · длительность 1.6s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1849.log` (sha256 b74b799383328099)

```text
   × statusBarText > loading → «Загрузка сессии» 6ms
AssertionError: expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
--- tail ---
   ✓ pluralSteps > 1001 → «1001 шаг» 0ms
   ✓ pluralSteps > 11000 → «11000 шагов» 0ms
   ✓ statusBarText > idle → «Сессия не выбрана» (даже если details почему-то заполнен) 0ms
   × statusBarText > loading → «Загрузка сессии» 6ms
     → expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
   ✓ statusBarText > error → «Сессия не загружена» 0ms
   ✓ statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 0ms
   ✓ statusBarText > success без details (рассинхрон) → «Сессия не выбрана», без исключения 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > loading → «Загрузка сессии»
AssertionError: expected 'Сессия не выбрана' to be 'Загрузка сессии' // Object.is equality
Expected: "Загрузка сессии"
Received: "Сессия не выбрана"
 ❯ src/components/shell/format.test.ts:26:72
     24|   });
     25|   it('loading → «Загрузка сессии»', () => {
     26|     expect(statusBarText({ detailsStatus: 'loading', details: null }))…
       |                                                                        ^
     27|   });
     28|   it('error → «Сессия не загружена»', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  06:25:30
   Duration  508ms (transform 39ms, setup 0ms, collect 44ms, tests 11ms, environment 0ms, prepare 131ms)
```

### RUN-1850 — MUT-022 restored
- Время: 2026-10-30T05:25:31.659Z · длительность 1.7s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1850.log` (sha256 a01f35b5919b1fce)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 4ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:25:32
   Duration  454ms (transform 40ms, setup 0ms, collect 40ms, tests 4ms, environment 0ms, prepare 119ms)
```

### MUT-022 — итог: статус-бар: ветка idle
- HEAD: `9545877`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `state.detailsStatus === 'idle'` → `state.detailsStatus === 'loading'`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1848 (exit 0) · mutant RUN-1849 (exit 1) · restored RUN-1850 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-023 — статус-бар: разделитель интерпункт (начат)
### RUN-1851 — MUT-023 baseline
- Время: 2026-10-30T05:26:53.049Z · длительность 1.6s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1851.log` (sha256 d14e8f4efc331b8f)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 5ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:26:54
   Duration  476ms (transform 40ms, setup 0ms, collect 38ms, tests 5ms, environment 0ms, prepare 147ms)
```

### RUN-1852 — MUT-023 mutant
- Время: 2026-10-30T05:26:54.763Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1852.log` (sha256 a866645eae3746d9)

```text
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 6ms
AssertionError: expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
--- tail ---
   ✓ pluralSteps > 1001 → «1001 шаг» 0ms
   ✓ pluralSteps > 11000 → «11000 шагов» 0ms
   ✓ statusBarText > idle → «Сессия не выбрана» (даже если details почему-то заполнен) 0ms
   ✓ statusBarText > loading → «Загрузка сессии» 0ms
   ✓ statusBarText > error → «Сессия не загружена» 0ms
   × statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением 6ms
     → expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
   ✓ statusBarText > success без details (рассинхрон) → «Сессия не выбрана», без исключения 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/shell/format.test.ts > statusBarText > success: первые 8 символов id, разделитель « · », шаги со склонением
AssertionError: expected 'Сессия 7363ff4a - 356 шагов' to be 'Сессия 7363ff4a · 356 шагов' // Object.is equality
Expected: "Сессия 7363ff4a · 356 шагов"
Received: "Сессия 7363ff4a - 356 шагов"
 ❯ src/components/shell/format.test.ts:33:8
     31|   it('success: первые 8 символов id, разделитель « · », шаги со склоне…
     32|     expect(statusBarText({ detailsStatus: 'success', details: d('7363f…
     33|       .toBe('Сессия 7363ff4a · 356 шагов');
       |        ^
     34|     expect(statusBarText({ detailsStatus: 'success', details: d('aaaaa…
     35|     expect(statusBarText({ detailsStatus: 'success', details: d('bbbbb…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 31 passed (32)
   Start at  06:26:55
   Duration  412ms (transform 39ms, setup 0ms, collect 38ms, tests 10ms, environment 0ms, prepare 123ms)
```

### RUN-1853 — MUT-023 restored
- Время: 2026-10-30T05:26:56.335Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/components/shell/format.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1853.log` (sha256 df39eb12702fb74c)

```text
 Test Files  1 passed (1)
      Tests  32 passed (32)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/components/shell/format.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/shell/format.test.ts (32 tests) 5ms
 Test Files  1 passed (1)
      Tests  32 passed (32)
   Start at  06:26:57
   Duration  432ms (transform 40ms, setup 0ms, collect 39ms, tests 5ms, environment 0ms, prepare 120ms)
```

### MUT-023 — итог: статус-бар: разделитель интерпункт
- HEAD: `9545877`
- blob: `36adef764c982d980f6373f157ef0efca194b788`
- Файл: `src/components/shell/format.ts` (sha256: b2680bee7189f07b4adc93d7060c0a6a084a3d8866717b85bbe2375320a35c59 · sha256 до/после: b2680bee7189 / b2680bee7189)
- Мутация: `Сессия ${idPrefix} · ${steps}` → `Сессия ${idPrefix} - ${steps}`
- Команда: `npm test -- src/components/shell/format.test.ts`
- Прогоны: baseline RUN-1851 (exit 0) · mutant RUN-1852 (exit 1) · restored RUN-1853 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-024 — перетаскивание: знак смещения правой ручки (начат)
### RUN-1854 — MUT-024 baseline
- Время: 2026-10-30T05:26:58.114Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1854.log` (sha256 be39e8d20dc8598f)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 414ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:26:58
   Duration  1.97s (transform 126ms, setup 0ms, collect 296ms, tests 414ms, environment 885ms, prepare 115ms)
```

### RUN-1855 — MUT-024 mutant
- Время: 2026-10-30T05:27:01.200Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1855.log` (sha256 9350bc34b49c6012)

```text
   × ручки изменения ширины > S16: правая ручка тянется в обратную сторону 14ms
   × ручки изменения ширины > S17: границы при перетаскивании: зажим 200..600 и 240..700 15ms
AssertionError: expected '310px' to be '410px' // Object.is equality
AssertionError: expected '240px' to be '700px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "310px"
 ❯ src/App.shell.test.tsx:230:42
    228|     fireEvent.mouseDown(r, { clientX: 800, button: 0 });
    229|     fireEvent.mouseMove(window, { clientX: 750 });
    230|     expect(right(container).style.width).toBe('410px');
       |                                          ^
    231|     fireEvent.mouseMove(window, { clientX: 830 });
    232|     expect(right(container).style.width).toBe('330px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S17: границы при перетаскивании: зажим 200..600 и 240..700
AssertionError: expected '240px' to be '700px' // Object.is equality
Expected: "700px"
Received: "240px"
 ❯ src/App.shell.test.tsx:245:42
    243|     fireEvent.mouseDown(hRight() as HTMLElement, { clientX: 0, button:…
    244|     fireEvent.mouseMove(window, { clientX: -10000 });
    245|     expect(right(container).style.width).toBe('700px');
       |                                          ^
    246|     fireEvent.mouseMove(window, { clientX: 10000 });
    247|     expect(right(container).style.width).toBe('240px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  06:27:02
   Duration  2.03s (transform 126ms, setup 0ms, collect 293ms, tests 427ms, environment 932ms, prepare 114ms)
```

### RUN-1856 — MUT-024 restored
- Время: 2026-10-30T05:27:04.349Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1856.log` (sha256 d06490b1db7b86f5)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 484ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:05
   Duration  2.05s (transform 130ms, setup 0ms, collect 334ms, tests 484ms, environment 870ms, prepare 119ms)
```

### MUT-024 — итог: перетаскивание: знак смещения правой ручки
- HEAD: `9545877`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const nextWidth = side === 'left' ? startWidth + deltaX : startWidth - deltaX;` → `const nextWidth = side === 'left' ? startWidth + deltaX : startWidth + deltaX;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1854 (exit 0) · mutant RUN-1855 (exit 1) · restored RUN-1856 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-025 — клавиши: шаг с Shift (64) (начат)
### RUN-1857 — MUT-025 baseline
- Время: 2026-10-30T05:27:07.739Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1857.log` (sha256 d5c04202c8a7da1b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 421ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:08
   Duration  2.04s (transform 125ms, setup 0ms, collect 300ms, tests 421ms, environment 871ms, prepare 132ms)
```

### RUN-1858 — MUT-025 mutant
- Время: 2026-10-30T05:27:10.913Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1858.log` (sha256 8868f310e9b3101c)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 20ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 14ms
AssertionError: expected '336px' to be '368px' // Object.is equality
AssertionError: expected '376px' to be '408px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "336px"
 ❯ src/App.shell.test.tsx:180:41
    178|     expect(left(container).style.width).toBe('304px');
    179|     fireEvent.keyDown(l, { key: 'ArrowRight', shiftKey: true });
    180|     expect(left(container).style.width).toBe('368px');
       |                                         ^
    181|     fireEvent.keyDown(l, { key: 'ArrowLeft', shiftKey: true });
    182|     expect(left(container).style.width).toBe('304px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End
AssertionError: expected '376px' to be '408px' // Object.is equality
Expected: "408px"
Received: "376px"
 ❯ src/App.shell.test.tsx:198:42
    196|     expect(right(container).style.width).toBe('344px');
    197|     fireEvent.keyDown(r, { key: 'ArrowLeft', shiftKey: true });
    198|     expect(right(container).style.width).toBe('408px');
       |                                          ^
    199|     fireEvent.keyDown(r, { key: 'Home' });
    200|     expect(right(container).style.width).toBe('240px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  06:27:11
   Duration  2.08s (transform 127ms, setup 0ms, collect 302ms, tests 455ms, environment 850ms, prepare 115ms)
```

### RUN-1859 — MUT-025 restored
- Время: 2026-10-30T05:27:14.105Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1859.log` (sha256 d4475d78d055c818)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 442ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:14
   Duration  2.12s (transform 132ms, setup 0ms, collect 298ms, tests 442ms, environment 887ms, prepare 175ms)
```

### MUT-025 — итог: клавиши: шаг с Shift (64)
- HEAD: `9545877`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const step = e.shiftKey ? 64 : 16;` → `const step = e.shiftKey ? 32 : 16;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1857 (exit 0) · mutant RUN-1858 (exit 1) · restored RUN-1859 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-026 — клавиши: шаг без Shift (16) (начат)
### RUN-1860 — MUT-026 baseline
- Время: 2026-10-30T05:27:17.566Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1860.log` (sha256 66fbcabb45d5160b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 414ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:18
   Duration  1.92s (transform 122ms, setup 0ms, collect 308ms, tests 414ms, environment 832ms, prepare 121ms)
```

### RUN-1861 — MUT-026 mutant
- Время: 2026-10-30T05:27:20.637Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1861.log` (sha256 7a64576a6143154b)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 14ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 7ms
   × ручки изменения ширины > S20: ширина сохраняется в localStorage 10ms
AssertionError: expected '328px' to be '336px' // Object.is equality
AssertionError: expected '368px' to be '376px' // Object.is equality
AssertionError: expected 328 to be 336 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
--- tail ---
    191|     const r = hRight() as HTMLElement;
    192|     fireEvent.keyDown(r, { key: 'ArrowLeft' });
    193|     expect(right(container).style.width).toBe('376px');
       |                                          ^
    194|     fireEvent.keyDown(r, { key: 'ArrowRight' });
    195|     fireEvent.keyDown(r, { key: 'ArrowRight' });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S20: ширина сохраняется в localStorage
AssertionError: expected 328 to be 336 // Object.is equality
- Expected
+ Received
- 336
+ 328
 ❯ src/App.shell.test.tsx:280:78
    278|     render(<App />);
    279|     fireEvent.keyDown(hLeft() as HTMLElement, { key: 'ArrowRight' });
    280|     expect(JSON.parse(window.localStorage.getItem(KEY) as string).left…
       |                                                                              ^
    281|   });
    282| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 31 passed (34)
   Start at  06:27:21
   Duration  1.94s (transform 126ms, setup 0ms, collect 301ms, tests 417ms, environment 849ms, prepare 122ms)
```

### RUN-1862 — MUT-026 restored
- Время: 2026-10-30T05:27:23.907Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1862.log` (sha256 bf851e5382167be9)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 482ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:24
   Duration  2.04s (transform 126ms, setup 0ms, collect 305ms, tests 482ms, environment 859ms, prepare 132ms)
```

### MUT-026 — итог: клавиши: шаг без Shift (16)
- HEAD: `9545877`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `const step = e.shiftKey ? 64 : 16;` → `const step = e.shiftKey ? 64 : 8;`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1860 (exit 0) · mutant RUN-1861 (exit 1) · restored RUN-1862 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 34 failed)**

### MUT-027 — клавиши: Home переход к минимуму (начат)
### RUN-1863 — MUT-027 baseline
- Время: 2026-10-30T05:27:27.438Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1863.log` (sha256 13810934aad8f871)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 433ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:28
   Duration  1.97s (transform 132ms, setup 0ms, collect 311ms, tests 433ms, environment 863ms, prepare 125ms)
```

### RUN-1864 — MUT-027 mutant
- Время: 2026-10-30T05:27:30.596Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1864.log` (sha256 ee34cdd06aad4530)

```text
   × ручки изменения ширины > S12: клавиши левой ручки: → +16, ← −16, Shift+→ +64, Home/End 19ms
   × ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End 12ms
AssertionError: expected '600px' to be '200px' // Object.is equality
AssertionError: expected '700px' to be '240px' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
Received: "600px"
 ❯ src/App.shell.test.tsx:184:41
    182|     expect(left(container).style.width).toBe('304px');
    183|     fireEvent.keyDown(l, { key: 'Home' });
    184|     expect(left(container).style.width).toBe('200px');
       |                                         ^
    185|     fireEvent.keyDown(l, { key: 'End' });
    186|     expect(left(container).style.width).toBe('600px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > ручки изменения ширины > S13: клавиши правой ручки зеркальны: ← +16, → −16, Home/End
AssertionError: expected '700px' to be '240px' // Object.is equality
Expected: "240px"
Received: "700px"
 ❯ src/App.shell.test.tsx:200:42
    198|     expect(right(container).style.width).toBe('408px');
    199|     fireEvent.keyDown(r, { key: 'Home' });
    200|     expect(right(container).style.width).toBe('240px');
       |                                          ^
    201|     fireEvent.keyDown(r, { key: 'End' });
    202|     expect(right(container).style.width).toBe('700px');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  06:27:31
   Duration  1.98s (transform 118ms, setup 0ms, collect 292ms, tests 431ms, environment 880ms, prepare 107ms)
```

### RUN-1865 — MUT-027 restored
- Время: 2026-10-30T05:27:33.688Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1865.log` (sha256 0a7d493ca2f053ab)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 475ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:34
   Duration  2.04s (transform 132ms, setup 0ms, collect 312ms, tests 475ms, environment 854ms, prepare 148ms)
```

### MUT-027 — итог: клавиши: Home переход к минимуму
- HEAD: `9545877`
- blob: `6642f0a342980345371bda4b0e58069e3b109235`
- Файл: `src/components/shell/ResizeHandle.tsx` (sha256: 5853cf583ad988f538c8f0c294d69eb66f7ddb047fe678b51171107ac6a18138 · sha256 до/после: 5853cf583ad9 / 5853cf583ad9)
- Мутация: `onChange(min);` → `onChange(max);`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1863 (exit 0) · mutant RUN-1864 (exit 1) · restored RUN-1865 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-028 — горячие клавиши: игнорирование input (начат)
### RUN-1866 — MUT-028 baseline
- Время: 2026-10-30T05:27:37.089Z · длительность 3.2s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1866.log` (sha256 9748fc0f7b240830)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 437ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:38
   Duration  2.08s (transform 141ms, setup 0ms, collect 329ms, tests 437ms, environment 830ms, prepare 172ms)
```

### RUN-1867 — MUT-028 mutant
- Время: 2026-10-30T05:27:40.349Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1867.log` (sha256 2afe194733070370)

```text
   × горячие клавиши > S23: в полях ввода и select горячие клавиши не срабатывают 15ms
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S28: system следует за системой и реагирует на смену 3ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 6ms
   ✓ тема > S30: размонтирование снимает подписку на систему 4ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 3ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 3ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 5ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > горячие клавиши > S23: в полях ввода и select горячие клавиши не срабатывают
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:312:67
    310|     const input = document.createElement('input');
    311|     document.body.appendChild(input);
    312|     expect(fireEvent.keyDown(input, { key: 'b', ctrlKey: true })).toBe…
       |                                                                   ^
    313|     const ta = document.createElement('textarea');
    314|     document.body.appendChild(ta);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  06:27:41
   Duration  1.97s (transform 130ms, setup 0ms, collect 318ms, tests 438ms, environment 845ms, prepare 108ms)
```

### RUN-1868 — MUT-028 restored
- Время: 2026-10-30T05:27:43.432Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1868.log` (sha256 333c4812e8bd2637)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 464ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:44
   Duration  2.01s (transform 133ms, setup 0ms, collect 322ms, tests 464ms, environment 846ms, prepare 128ms)
```

### MUT-028 — итог: горячие клавиши: игнорирование input
- HEAD: `9545877`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `tag === 'input' ||` → `false ||`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1866 (exit 0) · mutant RUN-1867 (exit 1) · restored RUN-1868 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-029 — горячие клавиши: проверка altKey (начат)
### RUN-1869 — MUT-029 baseline
- Время: 2026-10-30T05:27:46.760Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1869.log` (sha256 9b0a7f977cfe29fb)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 425ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:47
   Duration  2.01s (transform 120ms, setup 0ms, collect 290ms, tests 425ms, environment 894ms, prepare 128ms)
```

### RUN-1870 — MUT-029 mutant
- Время: 2026-10-30T05:27:49.935Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1870.log` (sha256 9cfc2d169d93303e)

```text
   × горячие клавиши > S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как Ctrl 9ms
   × горячие клавиши > S22: без Ctrl/Meta, с Alt или другой клавишей — ничего не происходит и действие по умолчанию цело 4ms
AssertionError: expected true to be false // Object.is equality
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
    285|   it('S21: Ctrl+B — левая панель, Ctrl+Shift+B — правая, Meta+B — как …
    286|     const { container } = render(<App />);
    287|     expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true …
       |                                                                           ^
    288|     expect(left(container).hidden).toBe(true);
    289|     fireEvent.keyDown(document.body, { key: 'b', metaKey: true });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > горячие клавиши > S22: без Ctrl/Meta, с Alt или другой клавишей — ничего не происходит и действие по умолчанию цело
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/App.shell.test.tsx:300:89
    298|     const { container } = render(<App />);
    299|     expect(fireEvent.keyDown(document.body, { key: 'b' })).toBe(true);
    300|     expect(fireEvent.keyDown(document.body, { key: 'b', ctrlKey: true,…
       |                                                                                         ^
    301|     expect(fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true …
    302|     expect(left(container).hidden).toBe(false);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  06:27:50
   Duration  1.96s (transform 119ms, setup 0ms, collect 287ms, tests 409ms, environment 877ms, prepare 131ms)
```

### RUN-1871 — MUT-029 restored
- Время: 2026-10-30T05:27:53.004Z · длительность 2.9s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1871.log` (sha256 571cc02d280d3ed6)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 411ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:53
   Duration  1.93s (transform 126ms, setup 0ms, collect 291ms, tests 411ms, environment 866ms, prepare 109ms)
```

### MUT-029 — итог: горячие клавиши: проверка altKey
- HEAD: `9545877`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `if (e.altKey) {` → `if (!e.altKey) {`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1869 (exit 0) · mutant RUN-1870 (exit 1) · restored RUN-1871 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-030 — схлопывание: скрытие левой ручки (начат)
### RUN-1872 — MUT-030 baseline
- Время: 2026-10-30T05:27:56.251Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1872.log` (sha256 a096a5d74cdc4435)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 444ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:27:57
   Duration  2.06s (transform 122ms, setup 0ms, collect 286ms, tests 444ms, environment 897ms, prepare 159ms)
```

### RUN-1873 — MUT-030 mutant
- Время: 2026-10-30T05:27:59.501Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1873.log` (sha256 60fa5ee3c05ffe1e)

```text
   × ручки изменения ширины > S11: две ручки с aria-значениями; у схлопнутой панели ручки нет 24ms
AssertionError: expected <div role="separator" …(7)></div> to be null
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
- Expected: 
null
+ Received: 
<div
  aria-label="Изменить ширину панели сессий"
  aria-orientation="vertical"
  aria-valuemax="600"
  aria-valuemin="200"
  aria-valuenow="320"
  class="resize-handle"
  role="separator"
  tabindex="0"
/>
 ❯ src/App.shell.test.tsx:166:21
    164|     expect(r.tabIndex).toBe(0);
    165|     fireEvent.click(screen.getByRole('button', { name: 'Свернуть панел…
    166|     expect(hLeft()).toBeNull();
       |                     ^
    167|     expect(hRight()).not.toBeNull();
    168|     fireEvent.click(screen.getByRole('button', { name: 'Свернуть инспе…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  06:28:00
   Duration  1.97s (transform 124ms, setup 0ms, collect 296ms, tests 445ms, environment 853ms, prepare 129ms)
```

### RUN-1874 — MUT-030 restored
- Время: 2026-10-30T05:28:02.613Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1874.log` (sha256 0c3e96e2f98f62ba)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 423ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:28:03
   Duration  1.98s (transform 122ms, setup 0ms, collect 285ms, tests 423ms, environment 868ms, prepare 136ms)
```

### MUT-030 — итог: схлопывание: скрытие левой ручки
- HEAD: `9545877`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `{!leftCollapsed && (` → `{true && (`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1872 (exit 0) · mutant RUN-1873 (exit 1) · restored RUN-1874 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-031 — кнопка: aria-expanded левой панели (начат)
### RUN-1875 — MUT-031 baseline
- Время: 2026-10-30T05:28:05.867Z · длительность 3.2s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1875.log` (sha256 dbf894ec4df4297b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 432ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:28:06
   Duration  2.08s (transform 135ms, setup 0ms, collect 318ms, tests 432ms, environment 899ms, prepare 145ms)
```

### RUN-1876 — MUT-031 mutant
- Время: 2026-10-30T05:28:09.123Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1876.log` (sha256 5c260ab39a463f50)

```text
   × схлопывание > S5: кнопка левой панели: имя, aria-expanded, aria-controls; клик прячет панель 17ms
AssertionError: expected 'false' to be 'true' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
--- tail ---
   ✓ тема > S26: выбор темы применяет токены к <html> и сохраняет выбор 6ms
   ✓ тема > S27: system без matchMedia → светлая, без исключений 3ms
   ✓ тема > S28: system следует за системой и реагирует на смену 4ms
   ✓ тема > S29: явная тема игнорирует систему и не держит подписку 6ms
   ✓ тема > S30: размонтирование снимает подписку на систему 3ms
   ✓ тема > S31: сохранённая тёмная тема применяется при старте 3ms
   ✓ строка состояния > S32: idle → «Сессия не выбрана» 3ms
   ✓ строка состояния > S33: следит за хранилищем: загрузка → успех → ошибка 6ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/App.shell.test.tsx > схлопывание > S5: кнопка левой панели: имя, aria-expanded, aria-controls; клик прячет панель
AssertionError: expected 'false' to be 'true' // Object.is equality
Expected: "true"
Received: "false"
 ❯ src/App.shell.test.tsx:101:47
     99|     const { container } = render(<App />);
    100|     const btn = screen.getByRole('button', { name: 'Свернуть панель се…
    101|     expect(btn.getAttribute('aria-expanded')).toBe('true');
       |                                               ^
    102|     expect(btn.getAttribute('aria-controls')).toBe(left(container).id);
    103|     expect(left(container).id).not.toBe('');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  06:28:10
   Duration  2.03s (transform 129ms, setup 0ms, collect 298ms, tests 407ms, environment 858ms, prepare 147ms)
```

### RUN-1877 — MUT-031 restored
- Время: 2026-10-30T05:28:12.292Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1877.log` (sha256 0efb1f36faddbe9b)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 486ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:28:13
   Duration  2.11s (transform 140ms, setup 0ms, collect 322ms, tests 486ms, environment 863ms, prepare 152ms)
```

### MUT-031 — итог: кнопка: aria-expanded левой панели
- HEAD: `9545877`
- blob: `2da0b8edcfcc3d22811f67d86948259062eb8f69`
- Файл: `src/App.tsx` (sha256: 2d0dadf286b3c7ed8251cfe7d0abea78e1d8b11177ec76a7f486122c72ea0a60 · sha256 до/после: 2d0dadf286b3 / 2d0dadf286b3)
- Мутация: `aria-expanded={!leftCollapsed}` → `aria-expanded={leftCollapsed}`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1875 (exit 0) · mutant RUN-1876 (exit 1) · restored RUN-1877 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 34 failed)**

### MUT-032 — тема: снятие слушателя matchMedia (начат)
### RUN-1878 — MUT-032 baseline
- Время: 2026-10-30T05:28:15.738Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1878.log` (sha256 a22e2e641574b942)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 432ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:28:16
   Duration  2.01s (transform 133ms, setup 0ms, collect 314ms, tests 432ms, environment 878ms, prepare 122ms)
```

### RUN-1879 — MUT-032 mutant
- Время: 2026-10-30T05:28:18.949Z · длительность 3.1s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1879.log` (sha256 ce8fdbf10b01e3e1)

```text
   × тема > S29: явная тема игнорирует систему и не держит подписку 13ms
   × тема > S30: размонтирование снимает подписку на систему 4ms
AssertionError: expected 1 to be +0 // Object.is equality
AssertionError: expected 1 to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
--- tail ---
    369|     fireEvent.change(screen.getByLabelText('Тема'), { target: { value:…
    370|     expect(document.documentElement.dataset.theme).toBe('light');
    371|     expect(mm.count()).toBe(0);
       |                        ^
    372|     act(() => mm.set(false));
    373|     act(() => mm.set(true));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/App.shell.test.tsx > тема > S30: размонтирование снимает подписку на систему
AssertionError: expected 1 to be +0 // Object.is equality
- Expected
+ Received
- 0
+ 1
 ❯ src/App.shell.test.tsx:384:24
    382|     expect(mm.count()).toBe(1);
    383|     unmount();
    384|     expect(mm.count()).toBe(0);
       |                        ^
    385|     expect(mm.mql.removeEventListener).toHaveBeenCalledWith('change', …
    386|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  06:28:19
   Duration  2.00s (transform 125ms, setup 0ms, collect 299ms, tests 435ms, environment 872ms, prepare 131ms)
```

### RUN-1880 — MUT-032 restored
- Время: 2026-10-30T05:28:22.123Z · длительность 3.0s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- src/App.shell.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1880.log` (sha256 5d6010b724dcf017)

```text
 Test Files  1 passed (1)
      Tests  34 passed (34)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest src/App.shell.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/App.shell.test.tsx (34 tests) 436ms
 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  06:28:23
   Duration  1.96s (transform 124ms, setup 0ms, collect 293ms, tests 436ms, environment 829ms, prepare 97ms)
```

### MUT-032 — итог: тема: снятие слушателя matchMedia
- HEAD: `9545877`
- blob: `92219714eafe7e0a69745a4af9493f99288db14d`
- Файл: `src/theme/useThemeEffect.ts` (sha256: dc08d99a469ebff667f16a297e2b0a9009264f46523b4dafd9c8002ddf41072a · sha256 до/после: dc08d99a469e / dc08d99a469e)
- Мутация: `mql.removeEventListener('change', listener);` → `// mql.removeEventListener('change', listener);`
- Команда: `npm test -- src/App.shell.test.tsx`
- Прогоны: baseline RUN-1878 (exit 0) · mutant RUN-1879 (exit 1) · restored RUN-1880 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 34 failed)**

### MUT-033 — CSS: border-color карточки шага из токена border (начат)
### RUN-1881 — MUT-033 baseline
- Время: 2026-10-30T05:28:25.414Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1881.log` (sha256 77d4d3cc8c4f0d14)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:26
   Duration  398ms (transform 29ms, setup 0ms, collect 29ms, tests 5ms, environment 0ms, prepare 117ms)
```

### RUN-1882 — MUT-033 mutant
- Время: 2026-10-30T05:28:26.963Z · длительность 1.4s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1882.log` (sha256 ef69762cb550fcaf)

```text
   × App.css: цвета только из токенов > карточка шага: рамка из токена перекрывает inline-значение (!important), фон — elevated 5ms
AssertionError: expected '\n  border-color: var(--aoi-ok) !impo…' to match /border-color\s*:\s*var\(--aoi-border\…/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
   ✓ App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём 0ms
   ✓ App.css: цвета только из токенов > раскладка: .layout — flex, центральная секция сжимается (min-width: 0), панели не сжимаются 0ms
   ✓ App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > карточка шага: рамка из токена перекрывает inline-значение (!important), фон — elevated
AssertionError: expected '\n  border-color: var(--aoi-ok) !impo…' to match /border-color\s*:\s*var\(--aoi-border\…/
- Expected: 
/border-color\s*:\s*var\(--aoi-border\)\s*!important/
+ Received: 
"
  border-color: var(--aoi-ok) !important;
  background: var(--aoi-bg-elevated);
"
 ❯ tests/app_css.test.ts:36:18
     34|   it('карточка шага: рамка из токена перекрывает inline-значение (!imp…
     35|     const card = rule('.step-card');
     36|     expect(card).toMatch(/border-color\s*:\s*var\(--aoi-border\)\s*!im…
       |                  ^
     37|     expect(card).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-bg-el…
     38|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  06:28:27
   Duration  398ms (transform 32ms, setup 0ms, collect 30ms, tests 10ms, environment 0ms, prepare 116ms)
```

### RUN-1883 — MUT-033 restored
- Время: 2026-10-30T05:28:28.440Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1883.log` (sha256 ebda03113f0e7ea9)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:29
   Duration  405ms (transform 30ms, setup 0ms, collect 28ms, tests 5ms, environment 0ms, prepare 125ms)
```

### MUT-033 — итог: CSS: border-color карточки шага из токена border
- HEAD: `9545877`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `border-color: var(--aoi-border) !important;` → `border-color: var(--aoi-ok) !important;`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1881 (exit 0) · mutant RUN-1882 (exit 1) · restored RUN-1883 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### MUT-034 — CSS: фон статус-бара из токена accent (начат)
### RUN-1884 — MUT-034 baseline
- Время: 2026-10-30T05:28:30.203Z · длительность 1.4s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1884.log` (sha256 2483743ae975b463)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:31
   Duration  409ms (transform 31ms, setup 0ms, collect 28ms, tests 5ms, environment 0ms, prepare 125ms)
```

### RUN-1885 — MUT-034 mutant
- Время: 2026-10-30T05:28:31.747Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1885.log` (sha256 7c25fbafd094a6a4)

```text
   × App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём 6ms
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /background(?:-color)?\s*:\s*var\(--ao…/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > статус-бар: акцентный фон и текст на нём
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /background(?:-color)?\s*:\s*var\(--ao…/
- Expected: 
/background(?:-color)?\s*:\s*var\(--aoi-accent\)/
+ Received: 
"
  padding: 4px 16px;
  font-size: 12px;
  background: var(--aoi-bg);
  color: var(--aoi-accent-text);
  border-top: 1px solid var(--aoi-border);
  flex: 0 0 auto;
"
 ❯ tests/app_css.test.ts:44:16
     42|   it('статус-бар: акцентный фон и текст на нём', () => {
     43|     const sb = rule('.status-bar');
     44|     expect(sb).toMatch(/background(?:-color)?\s*:\s*var\(--aoi-accent\…
       |                ^
     45|     expect(sb).toMatch(/(?:^|[;\s])color\s*:\s*var\(--aoi-accent-text\…
     46|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  06:28:32
   Duration  412ms (transform 37ms, setup 0ms, collect 32ms, tests 10ms, environment 0ms, prepare 131ms)
```

### RUN-1886 — MUT-034 restored
- Время: 2026-10-30T05:28:33.339Z · длительность 1.4s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1886.log` (sha256 849a77aed6c5f92f)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 4ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:34
   Duration  388ms (transform 33ms, setup 0ms, collect 32ms, tests 4ms, environment 0ms, prepare 118ms)
```

### MUT-034 — итог: CSS: фон статус-бара из токена accent
- HEAD: `9545877`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `background: var(--aoi-accent);` → `background: var(--aoi-bg);`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1884 (exit 0) · mutant RUN-1885 (exit 1) · restored RUN-1886 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### MUT-035 — CSS: курсор ручки col-resize (начат)
### RUN-1887 — MUT-035 baseline
- Время: 2026-10-30T05:28:35.021Z · длительность 1.4s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1887.log` (sha256 4fa114daeab24293)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 4ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:35
   Duration  395ms (transform 31ms, setup 0ms, collect 28ms, tests 4ms, environment 0ms, prepare 102ms)
```

### RUN-1888 — MUT-035 mutant
- Время: 2026-10-30T05:28:36.529Z · длительность 1.5s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1888.log` (sha256 b8f77b7e5e42e3fa)

```text
   × App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize 7ms
AssertionError: expected '\n  width: 4px;\n  cursor: pointer;\n…' to match /cursor\s*:\s*col-resize/
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
--- tail ---
 FAIL  tests/app_css.test.ts > App.css: цвета только из токенов > ручка изменения ширины: курсор col-resize
AssertionError: expected '\n  width: 4px;\n  cursor: pointer;\n…' to match /cursor\s*:\s*col-resize/
- Expected: 
/cursor\s*:\s*col-resize/
+ Received: 
"
  width: 4px;
  cursor: pointer;
  flex: 0 0 4px;
  background: var(--aoi-border);
  user-select: none;
  transition: background 0.15s ease;
"
 ❯ tests/app_css.test.ts:53:36
     51|   });
     52|   it('ручка изменения ширины: курсор col-resize', () => {
     53|     expect(rule('.resize-handle')).toMatch(/cursor\s*:\s*col-resize/);
       |                                    ^
     54|   });
     55| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  06:28:37
   Duration  417ms (transform 37ms, setup 0ms, collect 34ms, tests 13ms, environment 0ms, prepare 129ms)
```

### RUN-1889 — MUT-035 restored
- Время: 2026-10-30T05:28:38.096Z · длительность 1.4s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1889.log` (sha256 255750c43dd5aae4)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest tests/app_css.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (9 tests) 5ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  06:28:38
   Duration  411ms (transform 32ms, setup 0ms, collect 30ms, tests 5ms, environment 0ms, prepare 119ms)
```

### MUT-035 — итог: CSS: курсор ручки col-resize
- HEAD: `9545877`
- blob: `b4be35c98862289c8e33dab391d6018f650b130b`
- Файл: `src/App.css` (sha256: 01efd66597c54a47024a83cee0bd53b8a148cb76dc85db6c8bc28ebb3902b749 · sha256 до/после: 01efd66597c5 / 01efd66597c5)
- Мутация: `cursor: col-resize;` → `cursor: pointer;`
- Команда: `npm test -- tests/app_css.test.ts`
- Прогоны: baseline RUN-1887 (exit 0) · mutant RUN-1888 (exit 1) · restored RUN-1889 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 9 failed)**

### RUN-1890 — capture UNIT_RESULTS.md
- Время: 2026-10-30T05:28:48.855Z · длительность 11.9s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1890.log` (sha256 7871b55a828b6d9c)

```text
 Test Files  32 passed (32)
      Tests  522 passed (522)
--- tail ---
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 905ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  344ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ src/App.shell.test.tsx (34 tests) 1163ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  349ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css.test.ts (9 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 11ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  06:28:49
   Duration  10.48s (transform 2.93s, setup 0ms, collect 9.83s, tests 14.19s, environment 28.20s, prepare 6.18s)
```

### RUN-1891 — verify step 2.5-B rework
- Время: 2026-10-30T05:29:14.798Z · длительность 0.9s
- HEAD: `9545877` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 1b3e6d5 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1891.log` (sha256 59a4fd1f441e8794)

```text
Задача 1b3e6d5..9545877 · последний коммит с кодом 9545877 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1890 на 9545877: 522 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1890 на 9545877: 522 passed, 0 failed
✔ Мутации [src/App.css]: MUT-033, MUT-034, MUT-035 KILLED на 9545877
✔ Мутации [src/App.tsx]: MUT-028, MUT-029, MUT-030, MUT-031 KILLED на 9545877
✔ Мутации [src/components/shell/ResizeHandle.tsx]: MUT-024, MUT-025, MUT-026, MUT-027 KILLED на 9545877
✔ Мутации [src/components/shell/format.ts]: MUT-020, MUT-021, MUT-022, MUT-023 KILLED на 9545877
✔ Мутации [src/theme/useThemeEffect.ts]: MUT-032 KILLED на 9545877
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 120
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1892 — verify_task final
- Время: 2026-10-30T05:30:41.739Z · длительность 1.2s
- HEAD: `584e488` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 1b3e6d5 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1892.log` (sha256 2c8a7528b14aed8e)

```text
Задача 1b3e6d5..584e488 · последний коммит с кодом 9545877 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1890 на 9545877: 522 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1890 на 9545877: 522 passed, 0 failed
✔ Мутации [src/App.css]: MUT-033, MUT-034, MUT-035 KILLED на 9545877
✔ Мутации [src/App.tsx]: MUT-028, MUT-029, MUT-030, MUT-031 KILLED на 9545877
✔ Мутации [src/components/shell/ResizeHandle.tsx]: MUT-024, MUT-025, MUT-026, MUT-027 KILLED на 9545877
✔ Мутации [src/components/shell/format.ts]: MUT-020, MUT-021, MUT-022, MUT-023 KILLED на 9545877
✔ Мутации [src/theme/useThemeEffect.ts]: MUT-032 KILLED на 9545877
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 121
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

