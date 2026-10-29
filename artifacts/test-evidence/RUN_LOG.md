# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-29T15:53:22.162Z, HEAD `8c2e70a`

### RUN-1573 — themes test
- Время: 2026-10-29T15:55:08.730Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1573.log` (sha256 5dedcdb8bd4a6e8d)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:55:09
   Duration  1.23s (transform 39ms, setup 0ms, collect 42ms, tests 18ms, environment 832ms, prepare 114ms)
```

### RUN-1574 — useLayoutStore test
- Время: 2026-10-29T15:55:14.422Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1574.log` (sha256 9fdf205a071e9795)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:55:15
   Duration  1.24s (transform 43ms, setup 0ms, collect 36ms, tests 56ms, environment 818ms, prepare 106ms)
```

### RUN-1575 — full vitest
- Время: 2026-10-29T15:55:22.473Z · длительность 7.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1575.log` (sha256 28b1aae929573423)

```text
 Test Files  29 passed (29)
      Tests  447 passed (447)
--- tail ---
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 129ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 346ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 383ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 666ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 8ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  29 passed (29)
      Tests  447 passed (447)
   Start at  16:55:23
   Duration  6.65s (transform 1.30s, setup 0ms, collect 6.13s, tests 9.08s, environment 17.53s, prepare 4.17s)
```

### RUN-1576 — typecheck
- Время: 2026-10-29T15:55:56.323Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1576.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1577 — build
- Время: 2026-10-29T15:56:04.214Z · длительность 3.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1577.log` (sha256 956099946503e9cc)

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
✓ built in 884ms
```

### MUT-001 — luminance red weight (начат)
### RUN-1578 — MUT-001 baseline
- Время: 2026-10-29T15:56:28.841Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1578.log` (sha256 71364d2d2e7137a5)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:56:29
   Duration  1.24s (transform 39ms, setup 0ms, collect 41ms, tests 18ms, environment 823ms, prepare 126ms)
```

### RUN-1579 — MUT-001 mutant
- Время: 2026-10-29T15:56:31.448Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1579.log` (sha256 634ab7a0a6a84c54)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 6ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 1ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 0ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 23 to be close to 21, received difference is 2, but expected 0.000005
AssertionError: expected 4.546847463180309 to be close to 4.4778, received difference is 0.06904746318030863, but expected 0.0005
AssertionError: expected 3.1715388858246008 to be close to 3.9985, received difference is 0.8269611141753992, but expected 0.0005
AssertionError: expected 1.0333879681903722 to be close to 1.0304, received difference is 0.00298796819037217, but expected 0.00005
 Test Files  1 failed (1)
      Tests  4 failed | 27 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0
AssertionError: expected 3.1715388858246008 to be close to 3.9985, received difference is 0.8269611141753992, but expected 0.0005
 ❯ tests/themes.test.ts:29:49
     27|   });
     28|   it('известное значение: #ff0000 на белом ≈ 4.0', () => {
     29|     expect(contrastRatio('#ff0000', '#ffffff')).toBeCloseTo(3.9985, 3);
       |                                                 ^
     30|   });
     31|   it('известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса канал…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0333879681903722 to be close to 1.0304, received difference is 0.00298796819037217, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 27 passed (31)
   Start at  16:56:32
   Duration  1.22s (transform 43ms, setup 0ms, collect 46ms, tests 24ms, environment 812ms, prepare 102ms)
```

### RUN-1580 — MUT-001 restored
- Время: 2026-10-29T15:56:34.038Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1580.log` (sha256 3b03ac0dc9d55f43)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:56:35
   Duration  1.20s (transform 39ms, setup 0ms, collect 41ms, tests 18ms, environment 792ms, prepare 104ms)
```

### MUT-001 — итог: luminance red weight
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.2126` → `0.3126`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1578 (exit 0) · mutant RUN-1579 (exit 1) · restored RUN-1580 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 31 failed)**

### MUT-002 — luminance green weight (начат)
### RUN-1581 — MUT-002 baseline
- Время: 2026-10-29T15:56:42.247Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1581.log` (sha256 08e807e41b67e8d9)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:56:43
   Duration  1.22s (transform 40ms, setup 0ms, collect 42ms, tests 18ms, environment 819ms, prepare 120ms)
```

### RUN-1582 — MUT-002 mutant
- Время: 2026-10-29T15:56:44.862Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1582.log` (sha256 1e5e5594bb642b82)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 6ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 1ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 0ms
   × contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов) 0ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 19 to be close to 21, received difference is 2, but expected 0.000005
AssertionError: expected 4.397588370769078 to be close to 4.4778, received difference is 0.08021162923092184, but expected 0.0005
AssertionError: expected 3.617669459253618 to be close to 3.9985, received difference is 0.3808305407463819, but expected 0.0005
AssertionError: expected 13.304 to be close to 15.3, received difference is 1.9960000000000004, but expected 0.05
AssertionError: expected 1.0273174285193953 to be close to 1.0304, received difference is 0.0030825714806046456, but expected 0.00005
 Test Files  1 failed (1)
      Tests  5 failed | 26 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов)
AssertionError: expected 13.304 to be close to 15.3, received difference is 1.9960000000000004, but expected 0.05
 ❯ tests/themes.test.ts:32:49
     30|   });
     31|   it('известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса канал…
     32|     expect(contrastRatio('#00ff00', '#000000')).toBeCloseTo(15.3, 1);
       |                                                 ^
     33|   });
     34|   it('известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0273174285193953 to be close to 1.0304, received difference is 0.0030825714806046456, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 26 passed (31)
   Start at  16:56:46
   Duration  1.26s (transform 41ms, setup 0ms, collect 43ms, tests 26ms, environment 817ms, prepare 116ms)
```

### RUN-1583 — MUT-002 restored
- Время: 2026-10-29T15:56:47.521Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1583.log` (sha256 6c8e806a7ed3369d)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:56:48
   Duration  1.36s (transform 46ms, setup 0ms, collect 44ms, tests 20ms, environment 901ms, prepare 130ms)
```

### MUT-002 — итог: luminance green weight
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.7152` → `0.6152`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1581 (exit 0) · mutant RUN-1582 (exit 1) · restored RUN-1583 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 31 failed)**

### MUT-003 — luminance gamma exponent (начат)
### RUN-1584 — MUT-003 baseline
- Время: 2026-10-29T15:56:55.065Z · длительность 2.8s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1584.log` (sha256 520c6f16e4944bfd)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 24ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:56:56
   Duration  1.49s (transform 46ms, setup 0ms, collect 50ms, tests 24ms, environment 1.02s, prepare 139ms)
```

### RUN-1585 — MUT-003 mutant
- Время: 2026-10-29T15:56:57.933Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1585.log` (sha256 a6fd98f91ed4bd60)

```text
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 8ms
   × токены тем > текст на акцентной заливке: ≥ 4.5 0ms
AssertionError: expected 4.001861001703298 to be close to 4.4778, received difference is 0.4759389982967024, but expected 0.0005
AssertionError: dark: expected 4.2043824138823 to be greater than or equal to 4.5
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48
AssertionError: expected 4.001861001703298 to be close to 4.4778, received difference is 0.4759389982967024, but expected 0.0005
 ❯ tests/themes.test.ts:26:49
     24|   });
     25|   it('известное значение: #777777 на белом ≈ 4.48', () => {
     26|     expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.4778, 3);
       |                                                 ^
     27|   });
     28|   it('известное значение: #ff0000 на белом ≈ 4.0', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/themes.test.ts > токены тем > текст на акцентной заливке: ≥ 4.5
AssertionError: dark: expected 4.2043824138823 to be greater than or equal to 4.5
 ❯ tests/themes.test.ts:124:72
    122|   it('текст на акцентной заливке: ≥ 4.5', () => {
    123|     for (const n of NAMES) {
    124|       expect(contrastRatio(THEMES[n].accentText, THEMES[n].accent), n)…
       |                                                                        ^
    125|     }
    126|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
   Start at  16:56:59
   Duration  1.26s (transform 42ms, setup 0ms, collect 41ms, tests 27ms, environment 815ms, prepare 139ms)
```

### RUN-1586 — MUT-003 restored
- Время: 2026-10-29T15:57:00.556Z · длительность 2.4s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1586.log` (sha256 5fafd4ce195a6315)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:01
   Duration  1.19s (transform 38ms, setup 0ms, collect 40ms, tests 18ms, environment 806ms, prepare 103ms)
```

### MUT-003 — итог: luminance gamma exponent
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `2.4` → `2.2`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1584 (exit 0) · mutant RUN-1585 (exit 1) · restored RUN-1586 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 31 failed)**

### MUT-004 — srgb linear threshold (начат)
### RUN-1587 — MUT-004 baseline
- Время: 2026-10-29T15:57:17.818Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1587.log` (sha256 dcb5fc24c0d7d9b2)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 23ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:18
   Duration  1.34s (transform 46ms, setup 0ms, collect 51ms, tests 23ms, environment 935ms, prepare 117ms)
```

### RUN-1588 — MUT-004 mutant
- Время: 2026-10-29T15:57:20.533Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1588.log` (sha256 e642f7776ec6d418)

```text
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 4ms
AssertionError: expected 1.0346662493535774 to be close to 1.0304, received difference is 0.004266249353577445, but expected 0.00005
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
--- tail ---
   ✓ токены тем > текст на акцентной заливке: ≥ 4.5 0ms
   ✓ токены тем > цвета статусов читаемы как текст: ≥ 4.5 на всех поверхностях 0ms
   ✓ токены тем > кольцо фокуса: ≥ 3 на всех поверхностях 0ms
   ✓ токены тем > статусы ok / error / cancelled различаются между собой в каждой теме 0ms
   ✓ токены тем > темы различаются: bg, bgPanel, text, border не совпадают 0ms
   ✓ applyTheme > ставит data-theme и все 12 переменных, значения = токены 6ms
   ✓ applyTheme > color-scheme совпадает с темой 1ms
   ✓ applyTheme > повторное применение полностью заменяет значения 1ms
   ✓ applyTheme > не трогает чужие inline-стили 2ms
   ✓ applyTheme > работает на documentElement 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0346662493535774 to be close to 1.0304, received difference is 0.004266249353577445, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
   Start at  16:57:21
   Duration  1.26s (transform 38ms, setup 0ms, collect 40ms, tests 23ms, environment 825ms, prepare 114ms)
```

### RUN-1589 — MUT-004 restored
- Время: 2026-10-29T15:57:23.144Z · длительность 2.4s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1589.log` (sha256 21890a7c154602d1)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:24
   Duration  1.20s (transform 39ms, setup 0ms, collect 41ms, tests 18ms, environment 813ms, prepare 101ms)
```

### MUT-004 — итог: srgb linear threshold
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.03928` → `0.01`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1587 (exit 0) · mutant RUN-1588 (exit 1) · restored RUN-1589 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 31 failed)**

### MUT-005 — hex regex 3 to 6 digits (начат)
### RUN-1590 — MUT-005 baseline
- Время: 2026-10-29T15:57:31.408Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1590.log` (sha256 8861a2ddf41728dd)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:32
   Duration  1.20s (transform 40ms, setup 0ms, collect 41ms, tests 18ms, environment 795ms, prepare 103ms)
```

### RUN-1591 — MUT-005 mutant
- Время: 2026-10-29T15:57:33.956Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1591.log` (sha256 020353fcb85b3484)

```text
   × contrastRatio (WCAG 2.x) > некорректный цвет → ошибка (Fail Loudly) 6ms
AssertionError: expected [Function] to throw an error
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
--- tail ---
   ✓ токены тем > текст на акцентной заливке: ≥ 4.5 0ms
   ✓ токены тем > цвета статусов читаемы как текст: ≥ 4.5 на всех поверхностях 0ms
   ✓ токены тем > кольцо фокуса: ≥ 3 на всех поверхностях 0ms
   ✓ токены тем > статусы ok / error / cancelled различаются между собой в каждой теме 0ms
   ✓ токены тем > темы различаются: bg, bgPanel, text, border не совпадают 0ms
   ✓ applyTheme > ставит data-theme и все 12 переменных, значения = токены 7ms
   ✓ applyTheme > color-scheme совпадает с темой 1ms
   ✓ applyTheme > повторное применение полностью заменяет значения 1ms
   ✓ applyTheme > не трогает чужие inline-стили 1ms
   ✓ applyTheme > работает на documentElement 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > некорректный цвет → ошибка (Fail Loudly)
AssertionError: expected [Function] to throw an error
 ❯ tests/themes.test.ts:45:52
     43|   it('некорректный цвет → ошибка (Fail Loudly)', () => {
     44|     expect(() => contrastRatio('red', '#ffffff')).toThrow();
     45|     expect(() => contrastRatio('#fff', '#ffffff')).toThrow();
       |                                                    ^
     46|     expect(() => contrastRatio('#ffffff', '#12345g')).toThrow();
     47|     expect(() => contrastRatio('#ffffff', '')).toThrow();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
   Start at  16:57:35
   Duration  1.31s (transform 42ms, setup 0ms, collect 42ms, tests 24ms, environment 826ms, prepare 140ms)
```

### RUN-1592 — MUT-005 restored
- Время: 2026-10-29T15:57:36.646Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1592.log` (sha256 5a62651636c27d05)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:37
   Duration  1.20s (transform 38ms, setup 0ms, collect 40ms, tests 18ms, environment 807ms, prepare 103ms)
```

### MUT-005 — итог: hex regex 3 to 6 digits
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `{6}` → `{3,6}`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1590 (exit 0) · mutant RUN-1591 (exit 1) · restored RUN-1592 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 31 failed)**

### MUT-006 — css var prefix (начат)
### RUN-1593 — MUT-006 baseline
- Время: 2026-10-29T15:57:44.502Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1593.log` (sha256 79a5e256a3fcf64a)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:45
   Duration  1.22s (transform 39ms, setup 0ms, collect 40ms, tests 19ms, environment 818ms, prepare 114ms)
```

### RUN-1594 — MUT-006 mutant
- Время: 2026-10-29T15:57:47.178Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1594.log` (sha256 5f752c30da29cd83)

```text
   × cssVarName > kebab-case с префиксом --aoi- 6ms
   × applyTheme > работает на documentElement 1ms
AssertionError: expected '--theme-bg' to be '--aoi-bg' // Object.is equality
AssertionError: expected '' to be '#17181c' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
--- tail ---
 ❯ tests/themes.test.ts:66:30
     64| describe('cssVarName', () => {
     65|   it('kebab-case с префиксом --aoi-', () => {
     66|     expect(cssVarName('bg')).toBe('--aoi-bg');
       |                              ^
     67|     expect(cssVarName('bgPanel')).toBe('--aoi-bg-panel');
     68|     expect(cssVarName('bgElevated')).toBe('--aoi-bg-elevated');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/themes.test.ts > applyTheme > работает на documentElement
AssertionError: expected '' to be '#17181c' // Object.is equality
- Expected
+ Received
- #17181c
 ❯ tests/themes.test.ts:184:73
    182|     applyTheme(document.documentElement, 'dark');
    183|     expect(document.documentElement.dataset.theme).toBe('dark');
    184|     expect(document.documentElement.style.getPropertyValue('--aoi-bg')…
       |                                                                         ^
    185|   });
    186| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
   Start at  16:57:48
   Duration  1.23s (transform 42ms, setup 0ms, collect 43ms, tests 25ms, environment 810ms, prepare 120ms)
```

### RUN-1595 — MUT-006 restored
- Время: 2026-10-29T15:57:49.790Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1595.log` (sha256 f556cfe91c38b585)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:57:50
   Duration  1.40s (transform 39ms, setup 0ms, collect 41ms, tests 18ms, environment 920ms, prepare 132ms)
```

### MUT-006 — итог: css var prefix
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `'--aoi-'` → `'--theme-'`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1593 (exit 0) · mutant RUN-1594 (exit 1) · restored RUN-1595 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 31 failed)**

### MUT-007 — css var lowercase (начат)
### RUN-1596 — MUT-007 baseline
- Время: 2026-10-29T15:58:10.893Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1596.log` (sha256 bcf0480c18b50630)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:58:11
   Duration  1.24s (transform 39ms, setup 0ms, collect 41ms, tests 20ms, environment 815ms, prepare 94ms)
```

### RUN-1597 — MUT-007 mutant
- Время: 2026-10-29T15:58:13.560Z · длительность 3.0s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1597.log` (sha256 a5d205c9f971e2a6)

```text
Error: Transform failed with 1 error:
 Test Files  1 failed (1)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts [ tests/themes.test.ts ]
Error: Transform failed with 1 error:
F:/AI/Antigravity/src/theme/themes.ts:86:52: ERROR: Expected ";" but found "label"
  Plugin: vite:esbuild
  File: F:/AI/Antigravity/src/theme/themes.ts:86:52
  Expected ";" but found "label"
  84 |  
  85 |  export function cssVarName(key: TokenKey): string {
  86 |    return '--aoi-' + key.replace(/([A-Z])/g, '-$1')--label;
     |                                                      ^
  87 |  }
  88 |  
 ❯ failureErrorWithLog node_modules/esbuild/lib/main.js:1467:15
 ❯ node_modules/esbuild/lib/main.js:736:50
 ❯ responseCallbacks.<computed> node_modules/esbuild/lib/main.js:603:9
 ❯ handleIncomingPacket node_modules/esbuild/lib/main.js:658:12
 ❯ Socket.readFromStdout node_modules/esbuild/lib/main.js:581:7
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  no tests
   Start at  16:58:15
   Duration  1.38s (transform 37ms, setup 0ms, collect 0ms, tests 0ms, environment 833ms, prepare 181ms)
```

### RUN-1598 — MUT-007 restored
- Время: 2026-10-29T15:58:16.679Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1598.log` (sha256 01bbb8b549e4e1dc)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:58:17
   Duration  1.22s (transform 40ms, setup 0ms, collect 42ms, tests 19ms, environment 798ms, prepare 101ms)
```

### MUT-007 — итог: css var lowercase
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `.toLowerCase()` → `--label`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1596 (exit 0) · mutant RUN-1597 (exit 1) · restored RUN-1598 (exit 0)
- **Вердикт: INVALID (мутант упал не на проверках: не удалось распарсить итог тестов — сборка/импорт/краш раннера)**

### MUT-008 — contrast ratio offset (начат)
### RUN-1599 — MUT-008 baseline
- Время: 2026-10-29T15:58:26.447Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1599.log` (sha256 f6b32656bf938102)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:58:27
   Duration  1.32s (transform 37ms, setup 0ms, collect 39ms, tests 20ms, environment 861ms, prepare 103ms)
```

### RUN-1600 — MUT-008 mutant
- Время: 2026-10-29T15:58:29.261Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1600.log` (sha256 9cc1d28a7bc036f3)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 6ms
   × contrastRatio (WCAG 2.x) > одинаковые цвета = 1 1ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 0ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 0ms
   × contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов) 0ms
   × contrastRatio (WCAG 2.x) > известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов) 0ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 21.2 to be close to 21, received difference is 0.1999999999999993, but expected 0.000005
AssertionError: expected 1.0571217794253056 to be close to 1, received difference is 0.05712177942530561, but expected 5e-11
AssertionError: expected 4.520737924563663 to be close to 4.4778, received difference is 0.04293792456366319, but expected 0.0005
AssertionError: expected 4.036557501904037 to be close to 3.9985, received difference is 0.03805750190403678, but expected 0.0005
AssertionError: expected 15.503999999999998 to be close to 15.3, received difference is 0.20399999999999707, but expected 0.05
AssertionError: expected 2.6439999999999997 to be close to 2.444, received difference is 0.19999999999999973, but expected 0.005
AssertionError: expected 1.2303526983548836 to be close to 1.0304, received difference is 0.1999526983548836, but expected 0.00005
 Test Files  1 failed (1)
      Tests  7 failed | 24 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов)
AssertionError: expected 2.6439999999999997 to be close to 2.444, received difference is 0.19999999999999973, but expected 0.005
 ❯ tests/themes.test.ts:35:49
     33|   });
     34|   it('известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов…
     35|     expect(contrastRatio('#0000ff', '#000000')).toBeCloseTo(2.444, 2);
       |                                                 ^
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.2303526983548836 to be close to 1.0304, received difference is 0.1999526983548836, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 24 passed (31)
   Start at  16:58:30
   Duration  1.35s (transform 39ms, setup 0ms, collect 41ms, tests 25ms, environment 870ms, prepare 132ms)
```

### RUN-1601 — MUT-008 restored
- Время: 2026-10-29T15:58:31.981Z · длительность 2.4s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1601.log` (sha256 74103eae6d5d2ad5)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 17ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  16:58:33
   Duration  1.12s (transform 38ms, setup 0ms, collect 40ms, tests 17ms, environment 760ms, prepare 98ms)
```

### MUT-008 — итог: contrast ratio offset
- HEAD: `8c2e70a`
- blob: `HEAD:src/theme/themes.ts`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `(lighter + 0.05)` → `(lighter + 0.06)`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1599 (exit 0) · mutant RUN-1600 (exit 1) · restored RUN-1601 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 31 failed)**

### MUT-009 — left min boundary (начат)
### RUN-1602 — MUT-009 baseline
- Время: 2026-10-29T15:58:43.637Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1602.log` (sha256 b1cc32dd3e6e006c)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:58:44
   Duration  1.51s (transform 43ms, setup 0ms, collect 37ms, tests 56ms, environment 961ms, prepare 115ms)
```

### RUN-1603 — MUT-009 mutant
- Время: 2026-10-29T15:58:46.550Z · длительность 3.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1603.log` (sha256 a58789fa49ce54a3)

```text
   × константы > ключ хранилища и границы ширин 43ms
   × действия > setLeftWidth: границы 200..600 включительно, за границей — зажим 4ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
AssertionError: expected [ 201, 320, 600 ] to deeply equal [ 200, 320, 600 ]
AssertionError: expected 201 to be 200 // Object.is equality
AssertionError: expected 201 to be 200 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     70|     const { useLayoutStore } = await fresh();
     71|     const set = (n: number) => { useLayoutStore.getState().setLeftWidt…
     72|     expect(set(200)).toBe(200);
       |                      ^
     73|     expect(set(600)).toBe(600);
     74|     expect(set(199)).toBe(200);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 201 to be 200 // Object.is equality
- Expected
+ Received
- 200
+ 201
 ❯ tests/useLayoutStore.test.ts:210:49
    208|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 10, r…
    209|     const { useLayoutStore } = await fresh();
    210|     expect(useLayoutStore.getState().leftWidth).toBe(200);
       |                                                 ^
    211|     expect(useLayoutStore.getState().rightWidth).toBe(700);
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  16:58:47
   Duration  2.21s (transform 80ms, setup 0ms, collect 74ms, tests 124ms, environment 1.36s, prepare 206ms)
```

### RUN-1604 — MUT-009 restored
- Время: 2026-10-29T15:58:50.343Z · длительность 4.1s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1604.log` (sha256 8cce65d3ef5b5fbf)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 110ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:58:51
   Duration  2.46s (transform 76ms, setup 0ms, collect 67ms, tests 110ms, environment 1.71s, prepare 193ms)
```

### MUT-009 — итог: left min boundary
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `LEFT_MIN = 200` → `LEFT_MIN = 201`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1602 (exit 0) · mutant RUN-1603 (exit 1) · restored RUN-1604 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-010 — left max boundary (начат)
### RUN-1605 — MUT-010 baseline
- Время: 2026-10-29T15:59:04.899Z · длительность 2.4s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1605.log` (sha256 9d4ed03fb1dce88d)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:05
   Duration  1.18s (transform 49ms, setup 0ms, collect 42ms, tests 62ms, environment 757ms, prepare 113ms)
```

### RUN-1606 — MUT-010 mutant
- Время: 2026-10-29T15:59:07.403Z · длительность 3.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1606.log` (sha256 ccb3ecdba9089de8)

```text
   × константы > ключ хранилища и границы ширин 26ms
   × действия > setLeftWidth: границы 200..600 включительно, за границей — зажим 2ms
   × сохранение > в хранилище попадает уже зажатое значение 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
AssertionError: expected [ 200, 320, 599 ] to deeply equal [ 200, 320, 600 ]
AssertionError: expected 599 to be 600 // Object.is equality
AssertionError: expected 599 to be 600 // Object.is equality
AssertionError: expected 599 to be 600 // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
--- tail ---
    151|     const { useLayoutStore } = await fresh();
    152|     useLayoutStore.getState().setLeftWidth(5000);
    153|     expect(JSON.parse(window.localStorage.getItem(KEY) as string).left…
       |                                                                              ^
    154|   });
    155|   it('сохранённое состояние восстанавливается после перезагрузки модул…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 599 to be 600 // Object.is equality
- Expected
+ Received
- 600
+ 599
 ❯ tests/useLayoutStore.test.ts:214:55
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
    213|     const again = await fresh();
    214|     expect(again.useLayoutStore.getState().leftWidth).toBe(600);
       |                                                       ^
    215|     expect(again.useLayoutStore.getState().rightWidth).toBe(240);
    216|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  16:59:08
   Duration  1.80s (transform 56ms, setup 0ms, collect 43ms, tests 74ms, environment 1.11s, prepare 165ms)
```

### RUN-1607 — MUT-010 restored
- Время: 2026-10-29T15:59:11.041Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1607.log` (sha256 a2559a5da7b9d5d9)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 65ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:12
   Duration  1.25s (transform 43ms, setup 0ms, collect 36ms, tests 65ms, environment 800ms, prepare 113ms)
```

### MUT-010 — итог: left max boundary
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `LEFT_MAX = 600` → `LEFT_MAX = 599`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1605 (exit 0) · mutant RUN-1606 (exit 1) · restored RUN-1607 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 24 failed)**

### MUT-011 — right min boundary (начат)
### RUN-1608 — MUT-011 baseline
- Время: 2026-10-29T15:59:17.718Z · длительность 3.1s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1608.log` (sha256 a5c4fc39a082d64c)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 51ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:19
   Duration  1.48s (transform 48ms, setup 0ms, collect 35ms, tests 51ms, environment 940ms, prepare 175ms)
```

### RUN-1609 — MUT-011 mutant
- Время: 2026-10-29T15:59:20.887Z · длительность 3.1s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1609.log` (sha256 de152165a77d580f)

```text
   × константы > ключ хранилища и границы ширин 27ms
   × действия > setRightWidth: границы 240..700 включительно, за границей — зажим 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 5ms
AssertionError: expected [ 241, 360, 700 ] to deeply equal [ 240, 360, 700 ]
AssertionError: expected 241 to be 240 // Object.is equality
AssertionError: expected 241 to be 240 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     80|     const { useLayoutStore } = await fresh();
     81|     const set = (n: number) => { useLayoutStore.getState().setRightWid…
     82|     expect(set(240)).toBe(240);
       |                      ^
     83|     expect(set(700)).toBe(700);
     84|     expect(set(239)).toBe(240);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 241 to be 240 // Object.is equality
- Expected
+ Received
- 240
+ 241
 ❯ tests/useLayoutStore.test.ts:215:56
    213|     const again = await fresh();
    214|     expect(again.useLayoutStore.getState().leftWidth).toBe(600);
    215|     expect(again.useLayoutStore.getState().rightWidth).toBe(240);
       |                                                        ^
    216|   });
    217|   it('нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и …
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  16:59:22
   Duration  1.59s (transform 51ms, setup 0ms, collect 35ms, tests 89ms, environment 986ms, prepare 170ms)
```

### RUN-1610 — MUT-011 restored
- Время: 2026-10-29T15:59:24.075Z · длительность 2.9s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1610.log` (sha256 418914db457ef90b)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 76ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:25
   Duration  1.50s (transform 48ms, setup 0ms, collect 40ms, tests 76ms, environment 1.06s, prepare 117ms)
```

### MUT-011 — итог: right min boundary
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `RIGHT_MIN = 240` → `RIGHT_MIN = 241`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1608 (exit 0) · mutant RUN-1609 (exit 1) · restored RUN-1610 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-012 — right max boundary (начат)
### RUN-1611 — MUT-012 baseline
- Время: 2026-10-29T15:59:32.908Z · длительность 3.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1611.log` (sha256 c1a95e3e0fd5bc35)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 63ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:34
   Duration  1.76s (transform 54ms, setup 0ms, collect 41ms, tests 63ms, environment 1.02s, prepare 171ms)
```

### RUN-1612 — MUT-012 mutant
- Время: 2026-10-29T15:59:36.503Z · длительность 2.9s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1612.log` (sha256 0753120f83fd56f7)

```text
   × константы > ключ хранилища и границы ширин 25ms
   × действия > setRightWidth: границы 240..700 включительно, за границей — зажим 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
AssertionError: expected [ 240, 360, 699 ] to deeply equal [ 240, 360, 700 ]
AssertionError: expected 699 to be 700 // Object.is equality
AssertionError: expected 699 to be 700 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     81|     const set = (n: number) => { useLayoutStore.getState().setRightWid…
     82|     expect(set(240)).toBe(240);
     83|     expect(set(700)).toBe(700);
       |                      ^
     84|     expect(set(239)).toBe(240);
     85|     expect(set(701)).toBe(700);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 699 to be 700 // Object.is equality
- Expected
+ Received
- 700
+ 699
 ❯ tests/useLayoutStore.test.ts:211:50
    209|     const { useLayoutStore } = await fresh();
    210|     expect(useLayoutStore.getState().leftWidth).toBe(200);
    211|     expect(useLayoutStore.getState().rightWidth).toBe(700);
       |                                                  ^
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
    213|     const again = await fresh();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  16:59:37
   Duration  1.34s (transform 45ms, setup 0ms, collect 35ms, tests 91ms, environment 832ms, prepare 126ms)
```

### RUN-1613 — MUT-012 restored
- Время: 2026-10-29T15:59:39.515Z · длительность 3.1s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1613.log` (sha256 96a35613662bd1be)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 100ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:40
   Duration  1.68s (transform 73ms, setup 0ms, collect 64ms, tests 100ms, environment 1.05s, prepare 111ms)
```

### MUT-012 — итог: right max boundary
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `RIGHT_MAX = 700` → `RIGHT_MAX = 699`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1611 (exit 0) · mutant RUN-1612 (exit 1) · restored RUN-1613 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-013 — left width rounding floor instead of round (начат)
### RUN-1614 — MUT-013 baseline
- Время: 2026-10-29T15:59:55.563Z · длительность 4.1s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1614.log` (sha256 623103f90c8c0d6e)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 96ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  16:59:57
   Duration  2.29s (transform 59ms, setup 0ms, collect 50ms, tests 96ms, environment 1.49s, prepare 163ms)
```

### RUN-1615 — MUT-013 mutant
- Время: 2026-10-29T15:59:59.930Z · длительность 2.8s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1615.log` (sha256 aa3d35c0ab2b0b9a)

```text
   × действия > setLeftWidth: значение в диапазоне сохраняется, округляется до целого 7ms
AssertionError: expected 410 to be 411 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 1ms
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 1ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > действия > setLeftWidth: значение в диапазоне сохраняется, округляется до целого
AssertionError: expected 410 to be 411 // Object.is equality
- Expected
+ Received
- 411
+ 410
 ❯ tests/useLayoutStore.test.ts:67:49
     65|     expect(useLayoutStore.getState().leftWidth).toBe(410);
     66|     useLayoutStore.getState().setLeftWidth(410.6);
     67|     expect(useLayoutStore.getState().leftWidth).toBe(411);
       |                                                 ^
     68|   });
     69|   it('setLeftWidth: границы 200..600 включительно, за границей — зажим…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:00:01
   Duration  1.33s (transform 45ms, setup 0ms, collect 34ms, tests 73ms, environment 854ms, prepare 136ms)
```

### RUN-1616 — MUT-013 restored
- Время: 2026-10-29T16:00:02.835Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1616.log` (sha256 6265cbc980c92907)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 66ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:00:03
   Duration  1.35s (transform 59ms, setup 0ms, collect 49ms, tests 66ms, environment 835ms, prepare 131ms)
```

### MUT-013 — итог: left width rounding floor instead of round
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(width)));` → `const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.floor(width)));`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1614 (exit 0) · mutant RUN-1615 (exit 1) · restored RUN-1616 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-014 — finite check in safeLoad leftWidth (начат)
### RUN-1617 — MUT-014 baseline
- Время: 2026-10-29T16:00:27.563Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1617.log` (sha256 3b3e077d0b8b729e)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 59ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:00:28
   Duration  1.29s (transform 46ms, setup 0ms, collect 40ms, tests 59ms, environment 839ms, prepare 114ms)
```

### RUN-1618 — MUT-014 mutant
- Время: 2026-10-29T16:00:30.321Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1618.log` (sha256 3e528e164cceef09)

```text
   × устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 7ms
AssertionError: expected 600 to be 320 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
   × устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 7ms
     → expected 600 to be 320 // Object.is equality
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default
AssertionError: expected 600 to be 320 // Object.is equality
- Expected
+ Received
- 320
+ 600
 ❯ tests/useLayoutStore.test.ts:220:49
    218|     window.localStorage.setItem(KEY, '{"leftWidth":1e999,"rightWidth":…
    219|     const { useLayoutStore } = await fresh();
    220|     expect(useLayoutStore.getState().leftWidth).toBe(320);
       |                                                 ^
    221|     expect(useLayoutStore.getState().rightWidth).toBe(360);
    222|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:00:31
   Duration  1.28s (transform 43ms, setup 0ms, collect 36ms, tests 64ms, environment 826ms, prepare 111ms)
```

### RUN-1619 — MUT-014 restored
- Время: 2026-10-29T16:00:33.000Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1619.log` (sha256 dcf63ea6eb28ce7a)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 59ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:00:34
   Duration  1.25s (transform 43ms, setup 0ms, collect 35ms, tests 59ms, environment 816ms, prepare 111ms)
```

### MUT-014 — итог: finite check in safeLoad leftWidth
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: 84161ee61d158090c8ea3f1b1e3fba82c53eb905d160fc28893c123ec88908fc · sha256 до/после: 84161ee61d15 / 84161ee61d15)
- Мутация: `typeof parsed.leftWidth === 'number' && Number.isFinite(parsed.leftWidth)` → `typeof parsed.leftWidth === 'number'`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1617 (exit 0) · mutant RUN-1618 (exit 1) · restored RUN-1619 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-015 — nan protection in setLeftWidth (начат)
### RUN-1620 — MUT-015 baseline
- Время: 2026-10-29T16:00:51.682Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1620.log` (sha256 e99ec3e185d39792)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 60ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:00:52
   Duration  1.39s (transform 44ms, setup 0ms, collect 38ms, tests 60ms, environment 919ms, prepare 117ms)
```

### RUN-1621 — MUT-015 mutant
- Время: 2026-10-29T16:00:54.478Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1621.log` (sha256 41a344f61b277d25)

```text
   × действия > NaN и ±Infinity игнорируются (состояние и хранилище не меняются) 8ms
AssertionError: expected 200 to be 300 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 1ms
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 1ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 3ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > действия > NaN и ±Infinity игнорируются (состояние и хранилище не меняются)
AssertionError: expected 200 to be 300 // Object.is equality
- Expected
+ Received
- 300
+ 200
 ❯ tests/useLayoutStore.test.ts:106:49
    104|       useLayoutStore.getState().setRightWidth(bad);
    105|     }
    106|     expect(useLayoutStore.getState().leftWidth).toBe(300);
       |                                                 ^
    107|     expect(useLayoutStore.getState().rightWidth).toBe(400);
    108|     expect(window.localStorage.getItem(KEY)).toBe(before);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:00:55
   Duration  1.36s (transform 45ms, setup 0ms, collect 37ms, tests 67ms, environment 893ms, prepare 123ms)
```

### RUN-1622 — MUT-015 restored
- Время: 2026-10-29T16:00:57.257Z · длительность 2.8s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1622.log` (sha256 069dadbfdae6e7fc)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 57ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:00:58
   Duration  1.39s (transform 45ms, setup 0ms, collect 36ms, tests 57ms, environment 911ms, prepare 108ms)
```

### MUT-015 — итог: nan protection in setLeftWidth
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `!Number.isFinite(leftW)` → `false`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1620 (exit 0) · mutant RUN-1621 (exit 1) · restored RUN-1622 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-016 — array in storage fallback (начат)
### RUN-1623 — MUT-016 baseline
- Время: 2026-10-29T16:01:05.048Z · длительность 2.7s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1623.log` (sha256 ad84afacb80b1077)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:06
   Duration  1.30s (transform 42ms, setup 0ms, collect 37ms, tests 67ms, environment 836ms, prepare 123ms)
```

### RUN-1624 — MUT-016 mutant
- Время: 2026-10-29T16:01:07.829Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1624.log` (sha256 535a69136bb71523)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:08
   Duration  1.31s (transform 44ms, setup 0ms, collect 36ms, tests 62ms, environment 851ms, prepare 115ms)
```

### RUN-1625 — MUT-016 restored
- Время: 2026-10-29T16:01:10.530Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1625.log` (sha256 d04944c5270a6ab4)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 57ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:11
   Duration  1.27s (transform 42ms, setup 0ms, collect 36ms, tests 57ms, environment 838ms, prepare 102ms)
```

### MUT-016 — итог: array in storage fallback
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `Array.isArray(parsed)` → `false`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1623 (exit 0) · mutant RUN-1624 (exit 0) · restored RUN-1625 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

### MUT-017 — corrupted storage theme validation (начат)
### RUN-1626 — MUT-017 baseline
- Время: 2026-10-29T16:01:20.163Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1626.log` (sha256 0ecd8dc19a3a8215)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 54ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:21
   Duration  1.25s (transform 42ms, setup 0ms, collect 34ms, tests 54ms, environment 824ms, prepare 113ms)
```

### RUN-1627 — MUT-017 mutant
- Время: 2026-10-29T16:01:22.797Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1627.log` (sha256 441908348188920a)

```text
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 7ms
AssertionError: expected 'solarized' to be 'system' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > не объект (null, число, массив, строка) → defaults 5ms
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 7ms
     → expected 'solarized' to be 'system' // Object.is equality
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 1ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются
AssertionError: expected 'solarized' to be 'system' // Object.is equality
Expected: "system"
Received: "solarized"
 ❯ tests/useLayoutStore.test.ts:195:45
    193|     window.localStorage.setItem(KEY, JSON.stringify({ theme: 'solarize…
    194|     const { useLayoutStore } = await fresh();
    195|     expect(useLayoutStore.getState().theme).toBe('system');
       |                                             ^
    196|     expect(useLayoutStore.getState().leftWidth).toBe(410);
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:01:23
   Duration  1.31s (transform 44ms, setup 0ms, collect 36ms, tests 64ms, environment 867ms, prepare 113ms)
```

### RUN-1628 — MUT-017 restored
- Время: 2026-10-29T16:01:25.521Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1628.log` (sha256 abaef0b6c10a3911)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:26
   Duration  1.28s (transform 45ms, setup 0ms, collect 36ms, tests 56ms, environment 847ms, prepare 114ms)
```

### MUT-017 — итог: corrupted storage theme validation
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'` → `true`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1626 (exit 0) · mutant RUN-1627 (exit 1) · restored RUN-1628 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-018 — corrupted storage theme fallback to light (начат)
### RUN-1629 — MUT-018 baseline
- Время: 2026-10-29T16:01:36.215Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1629.log` (sha256 3b671f8ee0e2f477)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:37
   Duration  1.27s (transform 47ms, setup 0ms, collect 39ms, tests 62ms, environment 813ms, prepare 129ms)
```

### RUN-1630 — MUT-018 mutant
- Время: 2026-10-29T16:01:38.931Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1630.log` (sha256 417acd4ea6fc1339)

```text
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 8ms
AssertionError: expected 'light' to be 'system' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > не объект (null, число, массив, строка) → defaults 3ms
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 8ms
     → expected 'light' to be 'system' // Object.is equality
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 5ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 3ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются
AssertionError: expected 'light' to be 'system' // Object.is equality
Expected: "system"
Received: "light"
 ❯ tests/useLayoutStore.test.ts:195:45
    193|     window.localStorage.setItem(KEY, JSON.stringify({ theme: 'solarize…
    194|     const { useLayoutStore } = await fresh();
    195|     expect(useLayoutStore.getState().theme).toBe('system');
       |                                             ^
    196|     expect(useLayoutStore.getState().leftWidth).toBe(410);
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:01:40
   Duration  1.27s (transform 45ms, setup 0ms, collect 38ms, tests 67ms, environment 817ms, prepare 112ms)
```

### RUN-1631 — MUT-018 restored
- Время: 2026-10-29T16:01:41.640Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1631.log` (sha256 a9023684f386b821)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 55ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:42
   Duration  1.33s (transform 46ms, setup 0ms, collect 36ms, tests 55ms, environment 848ms, prepare 132ms)
```

### MUT-018 — итог: corrupted storage theme fallback to light
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `: defaults.theme;` → `: 'light';`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1629 (exit 0) · mutant RUN-1630 (exit 1) · restored RUN-1631 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-019 — save to wrong storage key (начат)
### RUN-1632 — MUT-019 baseline
- Время: 2026-10-29T16:01:50.436Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1632.log` (sha256 d586535eeb1dc077)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 66ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:51
   Duration  1.29s (transform 46ms, setup 0ms, collect 38ms, tests 66ms, environment 835ms, prepare 124ms)
```

### RUN-1633 — MUT-019 mutant
- Время: 2026-10-29T16:01:53.161Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1633.log` (sha256 e81eb50417591262)

```text
   × действия > reset возвращает defaults и перезаписывает хранилище 7ms
   × сохранение > каждое действие пишет в localStorage ровно 5 полей 7ms
   × сохранение > в хранилище попадает уже зажатое значение 2ms
   × сохранение > цикл: действие → «перезапуск» → то же состояние 6ms
AssertionError: expected null to deeply equal { theme: 'system', …(4) }
AssertionError: expected null to deeply equal { theme: 'dark', …(4) }
AssertionError: expected [ 'system', false, false, 320, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
--- tail ---
AssertionError: expected [ 'system', false, false, 320, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
- Expected
+ Received
  [
-   "dark",
+   "system",
    false,
-   true,
-   280,
+   false,
+   320,
    360,
  ]
 ❯ tests/useLayoutStore.test.ts:172:8
    170|     const s = m.useLayoutStore.getState();
    171|     expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s…
    172|       .toEqual(['dark', false, true, 280, 360]);
       |        ^
    173|   });
    174| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  17:01:54
   Duration  1.32s (transform 44ms, setup 0ms, collect 35ms, tests 76ms, environment 870ms, prepare 108ms)
```

### RUN-1634 — MUT-019 restored
- Время: 2026-10-29T16:01:55.859Z · длительность 2.5s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1634.log` (sha256 61dbc1825f335f57)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:01:56
   Duration  1.27s (transform 46ms, setup 0ms, collect 40ms, tests 73ms, environment 826ms, prepare 103ms)
```

### MUT-019 — итог: save to wrong storage key
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `window.localStorage.setItem(LAYOUT_STORAGE_KEY,` → `window.localStorage.setItem('bad_key',`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1632 (exit 0) · mutant RUN-1633 (exit 1) · restored RUN-1634 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 24 failed)**

### MUT-020 — save payload hardcoded theme (начат)
### RUN-1635 — MUT-020 baseline
- Время: 2026-10-29T16:02:07.830Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1635.log` (sha256 6fd5ad8a902d6ec5)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 64ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:02:08
   Duration  1.31s (transform 50ms, setup 0ms, collect 40ms, tests 64ms, environment 848ms, prepare 126ms)
```

### RUN-1636 — MUT-020 mutant
- Время: 2026-10-29T16:02:10.572Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1636.log` (sha256 8a9a9c5af0a6c6b8)

```text
   × сохранение > каждое действие пишет в localStorage ровно 5 полей 9ms
   × сохранение > цикл: действие → «перезапуск» → то же состояние 3ms
AssertionError: expected { theme: 'system', …(4) } to deeply equal { theme: 'dark', …(4) }
AssertionError: expected [ 'system', false, true, 280, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
 Test Files  1 failed (1)
      Tests  2 failed | 22 passed (24)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/useLayoutStore.test.ts > сохранение > цикл: действие → «перезапуск» → то же состояние
AssertionError: expected [ 'system', false, true, 280, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
- Expected
+ Received
  [
-   "dark",
+   "system",
    false,
    true,
    280,
    360,
  ]
 ❯ tests/useLayoutStore.test.ts:172:8
    170|     const s = m.useLayoutStore.getState();
    171|     expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s…
    172|       .toEqual(['dark', false, true, 280, 360]);
       |        ^
    173|   });
    174| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 22 passed (24)
   Start at  17:02:11
   Duration  1.30s (transform 44ms, setup 0ms, collect 34ms, tests 69ms, environment 816ms, prepare 114ms)
```

### RUN-1637 — MUT-020 restored
- Время: 2026-10-29T16:02:13.261Z · длительность 2.6s
- HEAD: `8c2e70a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 4
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1637.log` (sha256 4484e7c2191d0750)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 55ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:02:14
   Duration  1.26s (transform 43ms, setup 0ms, collect 35ms, tests 55ms, environment 833ms, prepare 111ms)
```

### MUT-020 — итог: save payload hardcoded theme
- HEAD: `8c2e70a`
- blob: `HEAD:src/store/useLayoutStore.ts`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `theme: state.theme,` → `theme: 'system',`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1635 (exit 0) · mutant RUN-1636 (exit 1) · restored RUN-1637 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 24 failed)**

### RUN-1638 — capture UNIT_RESULTS.md
- Время: 2026-10-29T16:04:20.729Z · длительность 8.1s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1638.log` (sha256 4d60073df0a4076b)

```text
 Test Files  29 passed (29)
      Tests  447 passed (447)
--- tail ---
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 122ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 333ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 402ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 811ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  372ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 5ms
 Test Files  29 passed (29)
      Tests  447 passed (447)
   Start at  17:04:21
   Duration  7.07s (transform 1.46s, setup 0ms, collect 6.44s, tests 9.71s, environment 18.87s, prepare 4.31s)
```

### MUT-021 — luminance red weight (начат)
### RUN-1639 — MUT-021 baseline
- Время: 2026-10-29T16:04:45.909Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1639.log` (sha256 9ad38ea9bd8fe14d)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:04:47
   Duration  1.24s (transform 43ms, setup 0ms, collect 42ms, tests 20ms, environment 824ms, prepare 122ms)
```

### RUN-1640 — MUT-021 mutant
- Время: 2026-10-29T16:04:48.538Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1640.log` (sha256 bf87ca4de0998b62)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 6ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 1ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 0ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 23 to be close to 21, received difference is 2, but expected 0.000005
AssertionError: expected 4.546847463180309 to be close to 4.4778, received difference is 0.06904746318030863, but expected 0.0005
AssertionError: expected 3.1715388858246008 to be close to 3.9985, received difference is 0.8269611141753992, but expected 0.0005
AssertionError: expected 1.0333879681903722 to be close to 1.0304, received difference is 0.00298796819037217, but expected 0.00005
 Test Files  1 failed (1)
      Tests  4 failed | 27 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0
AssertionError: expected 3.1715388858246008 to be close to 3.9985, received difference is 0.8269611141753992, but expected 0.0005
 ❯ tests/themes.test.ts:29:49
     27|   });
     28|   it('известное значение: #ff0000 на белом ≈ 4.0', () => {
     29|     expect(contrastRatio('#ff0000', '#ffffff')).toBeCloseTo(3.9985, 3);
       |                                                 ^
     30|   });
     31|   it('известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса канал…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0333879681903722 to be close to 1.0304, received difference is 0.00298796819037217, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 27 passed (31)
   Start at  17:04:49
   Duration  1.24s (transform 42ms, setup 0ms, collect 43ms, tests 24ms, environment 825ms, prepare 129ms)
```

### RUN-1641 — MUT-021 restored
- Время: 2026-10-29T16:04:51.169Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1641.log` (sha256 055ac560d21f27ba)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:04:52
   Duration  1.23s (transform 41ms, setup 0ms, collect 42ms, tests 20ms, environment 812ms, prepare 101ms)
```

### MUT-021 — итог: luminance red weight
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.2126` → `0.3126`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1639 (exit 0) · mutant RUN-1640 (exit 1) · restored RUN-1641 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 31 failed)**

### MUT-022 — luminance green weight (начат)
### RUN-1642 — MUT-022 baseline
- Время: 2026-10-29T16:04:58.234Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1642.log` (sha256 89965bbda59e8980)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:04:59
   Duration  1.29s (transform 40ms, setup 0ms, collect 41ms, tests 19ms, environment 878ms, prepare 116ms)
```

### RUN-1643 — MUT-022 mutant
- Время: 2026-10-29T16:05:00.904Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1643.log` (sha256 1c46263ba11a422b)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 6ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 1ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 1ms
   × contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов) 1ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 19 to be close to 21, received difference is 2, but expected 0.000005
AssertionError: expected 4.397588370769078 to be close to 4.4778, received difference is 0.08021162923092184, but expected 0.0005
AssertionError: expected 3.617669459253618 to be close to 3.9985, received difference is 0.3808305407463819, but expected 0.0005
AssertionError: expected 13.304 to be close to 15.3, received difference is 1.9960000000000004, but expected 0.05
AssertionError: expected 1.0273174285193953 to be close to 1.0304, received difference is 0.0030825714806046456, but expected 0.00005
 Test Files  1 failed (1)
      Tests  5 failed | 26 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов)
AssertionError: expected 13.304 to be close to 15.3, received difference is 1.9960000000000004, but expected 0.05
 ❯ tests/themes.test.ts:32:49
     30|   });
     31|   it('известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса канал…
     32|     expect(contrastRatio('#00ff00', '#000000')).toBeCloseTo(15.3, 1);
       |                                                 ^
     33|   });
     34|   it('известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0273174285193953 to be close to 1.0304, received difference is 0.0030825714806046456, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 26 passed (31)
   Start at  17:05:02
   Duration  1.24s (transform 41ms, setup 0ms, collect 41ms, tests 28ms, environment 825ms, prepare 131ms)
```

### RUN-1644 — MUT-022 restored
- Время: 2026-10-29T16:05:03.557Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1644.log` (sha256 e6c892fb2b050b8a)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:04
   Duration  1.23s (transform 41ms, setup 0ms, collect 45ms, tests 19ms, environment 828ms, prepare 113ms)
```

### MUT-022 — итог: luminance green weight
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.7152` → `0.6152`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1642 (exit 0) · mutant RUN-1643 (exit 1) · restored RUN-1644 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 31 failed)**

### MUT-023 — luminance gamma exponent (начат)
### RUN-1645 — MUT-023 baseline
- Время: 2026-10-29T16:05:10.566Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1645.log` (sha256 fe75a050a179ea86)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 31ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:11
   Duration  1.25s (transform 46ms, setup 0ms, collect 50ms, tests 31ms, environment 827ms, prepare 118ms)
```

### RUN-1646 — MUT-023 mutant
- Время: 2026-10-29T16:05:13.204Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1646.log` (sha256 5200843abf9a6012)

```text
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 6ms
   × токены тем > текст на акцентной заливке: ≥ 4.5 0ms
AssertionError: expected 4.001861001703298 to be close to 4.4778, received difference is 0.4759389982967024, but expected 0.0005
AssertionError: dark: expected 4.2043824138823 to be greater than or equal to 4.5
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48
AssertionError: expected 4.001861001703298 to be close to 4.4778, received difference is 0.4759389982967024, but expected 0.0005
 ❯ tests/themes.test.ts:26:49
     24|   });
     25|   it('известное значение: #777777 на белом ≈ 4.48', () => {
     26|     expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.4778, 3);
       |                                                 ^
     27|   });
     28|   it('известное значение: #ff0000 на белом ≈ 4.0', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/themes.test.ts > токены тем > текст на акцентной заливке: ≥ 4.5
AssertionError: dark: expected 4.2043824138823 to be greater than or equal to 4.5
 ❯ tests/themes.test.ts:124:72
    122|   it('текст на акцентной заливке: ≥ 4.5', () => {
    123|     for (const n of NAMES) {
    124|       expect(contrastRatio(THEMES[n].accentText, THEMES[n].accent), n)…
       |                                                                        ^
    125|     }
    126|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
   Start at  17:05:14
   Duration  1.26s (transform 40ms, setup 0ms, collect 44ms, tests 27ms, environment 836ms, prepare 122ms)
```

### RUN-1647 — MUT-023 restored
- Время: 2026-10-29T16:05:15.891Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1647.log` (sha256 ba538334b208d50c)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:16
   Duration  1.33s (transform 38ms, setup 0ms, collect 39ms, tests 19ms, environment 921ms, prepare 117ms)
```

### MUT-023 — итог: luminance gamma exponent
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `2.4` → `2.2`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1645 (exit 0) · mutant RUN-1646 (exit 1) · restored RUN-1647 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 31 failed)**

### MUT-024 — srgb linear threshold (начат)
### RUN-1648 — MUT-024 baseline
- Время: 2026-10-29T16:05:22.719Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1648.log` (sha256 d30f986ec0515238)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:23
   Duration  1.25s (transform 44ms, setup 0ms, collect 42ms, tests 19ms, environment 822ms, prepare 126ms)
```

### RUN-1649 — MUT-024 mutant
- Время: 2026-10-29T16:05:25.416Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1649.log` (sha256 367dd667d0dd0732)

```text
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 4ms
AssertionError: expected 1.0346662493535774 to be close to 1.0304, received difference is 0.004266249353577445, but expected 0.00005
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
--- tail ---
   ✓ токены тем > текст на акцентной заливке: ≥ 4.5 0ms
   ✓ токены тем > цвета статусов читаемы как текст: ≥ 4.5 на всех поверхностях 0ms
   ✓ токены тем > кольцо фокуса: ≥ 3 на всех поверхностях 0ms
   ✓ токены тем > статусы ok / error / cancelled различаются между собой в каждой теме 0ms
   ✓ токены тем > темы различаются: bg, bgPanel, text, border не совпадают 0ms
   ✓ applyTheme > ставит data-theme и все 12 переменных, значения = токены 7ms
   ✓ applyTheme > color-scheme совпадает с темой 1ms
   ✓ applyTheme > повторное применение полностью заменяет значения 1ms
   ✓ applyTheme > не трогает чужие inline-стили 1ms
   ✓ applyTheme > работает на documentElement 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.0346662493535774 to be close to 1.0304, received difference is 0.004266249353577445, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
   Start at  17:05:26
   Duration  1.25s (transform 40ms, setup 0ms, collect 40ms, tests 23ms, environment 838ms, prepare 137ms)
```

### RUN-1650 — MUT-024 restored
- Время: 2026-10-29T16:05:28.127Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1650.log` (sha256 cba440994761886e)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:29
   Duration  1.26s (transform 39ms, setup 0ms, collect 40ms, tests 18ms, environment 854ms, prepare 97ms)
```

### MUT-024 — итог: srgb linear threshold
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `0.03928` → `0.01`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1648 (exit 0) · mutant RUN-1649 (exit 1) · restored RUN-1650 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 31 failed)**

### MUT-025 — hex regex 3 to 6 digits (начат)
### RUN-1651 — MUT-025 baseline
- Время: 2026-10-29T16:05:35.343Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1651.log` (sha256 0ec715408fd279ca)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:36
   Duration  1.25s (transform 39ms, setup 0ms, collect 40ms, tests 19ms, environment 835ms, prepare 111ms)
```

### RUN-1652 — MUT-025 mutant
- Время: 2026-10-29T16:05:38.001Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1652.log` (sha256 8fff5c70f89ffe8f)

```text
   × contrastRatio (WCAG 2.x) > некорректный цвет → ошибка (Fail Loudly) 6ms
AssertionError: expected [Function] to throw an error
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
--- tail ---
   ✓ токены тем > текст на акцентной заливке: ≥ 4.5 0ms
   ✓ токены тем > цвета статусов читаемы как текст: ≥ 4.5 на всех поверхностях 0ms
   ✓ токены тем > кольцо фокуса: ≥ 3 на всех поверхностях 0ms
   ✓ токены тем > статусы ok / error / cancelled различаются между собой в каждой теме 0ms
   ✓ токены тем > темы различаются: bg, bgPanel, text, border не совпадают 0ms
   ✓ applyTheme > ставит data-theme и все 12 переменных, значения = токены 6ms
   ✓ applyTheme > color-scheme совпадает с темой 1ms
   ✓ applyTheme > повторное применение полностью заменяет значения 1ms
   ✓ applyTheme > не трогает чужие inline-стили 2ms
   ✓ applyTheme > работает на documentElement 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > некорректный цвет → ошибка (Fail Loudly)
AssertionError: expected [Function] to throw an error
 ❯ tests/themes.test.ts:45:52
     43|   it('некорректный цвет → ошибка (Fail Loudly)', () => {
     44|     expect(() => contrastRatio('red', '#ffffff')).toThrow();
     45|     expect(() => contrastRatio('#fff', '#ffffff')).toThrow();
       |                                                    ^
     46|     expect(() => contrastRatio('#ffffff', '#12345g')).toThrow();
     47|     expect(() => contrastRatio('#ffffff', '')).toThrow();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 30 passed (31)
   Start at  17:05:39
   Duration  1.26s (transform 40ms, setup 0ms, collect 42ms, tests 24ms, environment 820ms, prepare 122ms)
```

### RUN-1653 — MUT-025 restored
- Время: 2026-10-29T16:05:40.676Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1653.log` (sha256 da91539823f2061e)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:41
   Duration  1.27s (transform 41ms, setup 0ms, collect 41ms, tests 19ms, environment 852ms, prepare 114ms)
```

### MUT-025 — итог: hex regex 3 to 6 digits
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `{6}` → `{3,6}`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1651 (exit 0) · mutant RUN-1652 (exit 1) · restored RUN-1653 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 31 failed)**

### MUT-026 — css var prefix (начат)
### RUN-1654 — MUT-026 baseline
- Время: 2026-10-29T16:05:48.533Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1654.log` (sha256 7ed82aabdc1288cd)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 21ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:49
   Duration  1.26s (transform 42ms, setup 0ms, collect 40ms, tests 21ms, environment 829ms, prepare 140ms)
```

### RUN-1655 — MUT-026 mutant
- Время: 2026-10-29T16:05:51.198Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1655.log` (sha256 56d3c615274daa2b)

```text
   × cssVarName > kebab-case с префиксом --aoi- 6ms
   × applyTheme > работает на documentElement 2ms
AssertionError: expected '--theme-bg' to be '--aoi-bg' // Object.is equality
AssertionError: expected '' to be '#17181c' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
--- tail ---
 ❯ tests/themes.test.ts:66:30
     64| describe('cssVarName', () => {
     65|   it('kebab-case с префиксом --aoi-', () => {
     66|     expect(cssVarName('bg')).toBe('--aoi-bg');
       |                              ^
     67|     expect(cssVarName('bgPanel')).toBe('--aoi-bg-panel');
     68|     expect(cssVarName('bgElevated')).toBe('--aoi-bg-elevated');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/themes.test.ts > applyTheme > работает на documentElement
AssertionError: expected '' to be '#17181c' // Object.is equality
- Expected
+ Received
- #17181c
 ❯ tests/themes.test.ts:184:73
    182|     applyTheme(document.documentElement, 'dark');
    183|     expect(document.documentElement.dataset.theme).toBe('dark');
    184|     expect(document.documentElement.style.getPropertyValue('--aoi-bg')…
       |                                                                         ^
    185|   });
    186| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 29 passed (31)
   Start at  17:05:52
   Duration  1.26s (transform 42ms, setup 0ms, collect 42ms, tests 26ms, environment 828ms, prepare 128ms)
```

### RUN-1656 — MUT-026 restored
- Время: 2026-10-29T16:05:53.886Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1656.log` (sha256 b161e5d34b50826c)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 20ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:05:55
   Duration  1.25s (transform 41ms, setup 0ms, collect 40ms, tests 20ms, environment 831ms, prepare 106ms)
```

### MUT-026 — итог: css var prefix
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `'--aoi-'` → `'--theme-'`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1654 (exit 0) · mutant RUN-1655 (exit 1) · restored RUN-1656 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 31 failed)**

### MUT-027 — contrast ratio offset (начат)
### RUN-1657 — MUT-027 baseline
- Время: 2026-10-29T16:06:00.493Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1657.log` (sha256 c4e3514274a464cc)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:06:01
   Duration  1.24s (transform 40ms, setup 0ms, collect 41ms, tests 19ms, environment 825ms, prepare 121ms)
```

### RUN-1658 — MUT-027 mutant
- Время: 2026-10-29T16:06:03.115Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1658.log` (sha256 c9149c1586ef9cb4)

```text
   × contrastRatio (WCAG 2.x) > чёрный на белом = 21 5ms
   × contrastRatio (WCAG 2.x) > одинаковые цвета = 1 0ms
   × contrastRatio (WCAG 2.x) > известное значение: #777777 на белом ≈ 4.48 0ms
   × contrastRatio (WCAG 2.x) > известное значение: #ff0000 на белом ≈ 4.0 0ms
   × contrastRatio (WCAG 2.x) > известное значение: зелёный #00ff00 на чёрном ≈ 15.3 (веса каналов) 0ms
   × contrastRatio (WCAG 2.x) > известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов) 0ms
   × contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304 0ms
AssertionError: expected 21.2 to be close to 21, received difference is 0.1999999999999993, but expected 0.000005
AssertionError: expected 1.0571217794253056 to be close to 1, received difference is 0.05712177942530561, but expected 5e-11
AssertionError: expected 4.520737924563663 to be close to 4.4778, received difference is 0.04293792456366319, but expected 0.0005
AssertionError: expected 4.036557501904037 to be close to 3.9985, received difference is 0.03805750190403678, but expected 0.0005
AssertionError: expected 15.503999999999998 to be close to 15.3, received difference is 0.20399999999999707, but expected 0.05
AssertionError: expected 2.6439999999999997 to be close to 2.444, received difference is 0.19999999999999973, but expected 0.005
AssertionError: expected 1.2303526983548836 to be close to 1.0304, received difference is 0.1999526983548836, but expected 0.00005
 Test Files  1 failed (1)
      Tests  7 failed | 24 passed (31)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов)
AssertionError: expected 2.6439999999999997 to be close to 2.444, received difference is 0.19999999999999973, but expected 0.005
 ❯ tests/themes.test.ts:35:49
     33|   });
     34|   it('известное значение: синий #0000ff на чёрном ≈ 2.44 (веса каналов…
     35|     expect(contrastRatio('#0000ff', '#000000')).toBeCloseTo(2.444, 2);
       |                                                 ^
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  tests/themes.test.ts > contrastRatio (WCAG 2.x) > известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0304
AssertionError: expected 1.2303526983548836 to be close to 1.0304, received difference is 0.1999526983548836, but expected 0.00005
 ❯ tests/themes.test.ts:38:49
     36|   });
     37|   it('известное значение в линейной зоне sRGB: #050505 на чёрном ≈ 1.0…
     38|     expect(contrastRatio('#050505', '#000000')).toBeCloseTo(1.0304, 4);
       |                                                 ^
     39|   });
     40|   it('регистр hex не важен', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 24 passed (31)
   Start at  17:06:04
   Duration  1.26s (transform 38ms, setup 0ms, collect 42ms, tests 24ms, environment 835ms, prepare 108ms)
```

### RUN-1659 — MUT-027 restored
- Время: 2026-10-29T16:06:05.775Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/themes.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1659.log` (sha256 7753740e784aaf41)

```text
 Test Files  1 passed (1)
      Tests  31 passed (31)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  17:06:06
   Duration  1.24s (transform 39ms, setup 0ms, collect 40ms, tests 19ms, environment 827ms, prepare 116ms)
```

### MUT-027 — итог: contrast ratio offset
- HEAD: `6068fbd`
- blob: `97cf9ddb54a7f4033a6a4505a822c2e008f9f32b`
- Файл: `src/theme/themes.ts` (sha256: c30d829addd119dc59b2434ae1f2301b049510ef90f3e3e975d3d11da3a6c3ed · sha256 до/после: c30d829addd1 / c30d829addd1)
- Мутация: `(lighter + 0.05)` → `(lighter + 0.06)`
- Команда: `npx vitest run tests/themes.test.ts`
- Прогоны: baseline RUN-1657 (exit 0) · mutant RUN-1658 (exit 1) · restored RUN-1659 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 31 failed)**

### MUT-028 — left min boundary (начат)
### RUN-1660 — MUT-028 baseline
- Время: 2026-10-29T16:06:13.210Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1660.log` (sha256 7b59bbf88f197f06)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:14
   Duration  1.29s (transform 42ms, setup 0ms, collect 34ms, tests 62ms, environment 847ms, prepare 116ms)
```

### RUN-1661 — MUT-028 mutant
- Время: 2026-10-29T16:06:15.894Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1661.log` (sha256 4607f38d96e54fc5)

```text
   × константы > ключ хранилища и границы ширин 26ms
   × действия > setLeftWidth: границы 200..600 включительно, за границей — зажим 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
AssertionError: expected [ 201, 320, 600 ] to deeply equal [ 200, 320, 600 ]
AssertionError: expected 201 to be 200 // Object.is equality
AssertionError: expected 201 to be 200 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     70|     const { useLayoutStore } = await fresh();
     71|     const set = (n: number) => { useLayoutStore.getState().setLeftWidt…
     72|     expect(set(200)).toBe(200);
       |                      ^
     73|     expect(set(600)).toBe(600);
     74|     expect(set(199)).toBe(200);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 201 to be 200 // Object.is equality
- Expected
+ Received
- 200
+ 201
 ❯ tests/useLayoutStore.test.ts:210:49
    208|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 10, r…
    209|     const { useLayoutStore } = await fresh();
    210|     expect(useLayoutStore.getState().leftWidth).toBe(200);
       |                                                 ^
    211|     expect(useLayoutStore.getState().rightWidth).toBe(700);
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  17:06:17
   Duration  1.32s (transform 46ms, setup 0ms, collect 38ms, tests 81ms, environment 821ms, prepare 122ms)
```

### RUN-1662 — MUT-028 restored
- Время: 2026-10-29T16:06:18.598Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1662.log` (sha256 93739bd3e910c9e0)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:19
   Duration  1.27s (transform 42ms, setup 0ms, collect 34ms, tests 56ms, environment 827ms, prepare 113ms)
```

### MUT-028 — итог: left min boundary
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `LEFT_MIN = 200` → `LEFT_MIN = 201`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1660 (exit 0) · mutant RUN-1661 (exit 1) · restored RUN-1662 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-029 — left max boundary (начат)
### RUN-1663 — MUT-029 baseline
- Время: 2026-10-29T16:06:25.667Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1663.log` (sha256 ce1b2c5080ebe3a4)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:26
   Duration  1.32s (transform 43ms, setup 0ms, collect 37ms, tests 67ms, environment 836ms, prepare 112ms)
```

### RUN-1664 — MUT-029 mutant
- Время: 2026-10-29T16:06:28.389Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1664.log` (sha256 ae8f61c93f82135c)

```text
   × константы > ключ хранилища и границы ширин 23ms
   × действия > setLeftWidth: границы 200..600 включительно, за границей — зажим 2ms
   × сохранение > в хранилище попадает уже зажатое значение 1ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 8ms
AssertionError: expected [ 200, 320, 599 ] to deeply equal [ 200, 320, 600 ]
AssertionError: expected 599 to be 600 // Object.is equality
AssertionError: expected 599 to be 600 // Object.is equality
AssertionError: expected 599 to be 600 // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
--- tail ---
    151|     const { useLayoutStore } = await fresh();
    152|     useLayoutStore.getState().setLeftWidth(5000);
    153|     expect(JSON.parse(window.localStorage.getItem(KEY) as string).left…
       |                                                                              ^
    154|   });
    155|   it('сохранённое состояние восстанавливается после перезагрузки модул…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 599 to be 600 // Object.is equality
- Expected
+ Received
- 600
+ 599
 ❯ tests/useLayoutStore.test.ts:214:55
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
    213|     const again = await fresh();
    214|     expect(again.useLayoutStore.getState().leftWidth).toBe(600);
       |                                                       ^
    215|     expect(again.useLayoutStore.getState().rightWidth).toBe(240);
    216|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  17:06:29
   Duration  1.31s (transform 43ms, setup 0ms, collect 35ms, tests 75ms, environment 839ms, prepare 128ms)
```

### RUN-1665 — MUT-029 restored
- Время: 2026-10-29T16:06:31.105Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1665.log` (sha256 a16d3dd4e9802568)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:32
   Duration  1.28s (transform 45ms, setup 0ms, collect 37ms, tests 67ms, environment 826ms, prepare 121ms)
```

### MUT-029 — итог: left max boundary
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `LEFT_MAX = 600` → `LEFT_MAX = 599`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1663 (exit 0) · mutant RUN-1664 (exit 1) · restored RUN-1665 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 24 failed)**

### MUT-030 — right min boundary (начат)
### RUN-1666 — MUT-030 baseline
- Время: 2026-10-29T16:06:45.483Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1666.log` (sha256 cd20ac9cad4c8714)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:46
   Duration  1.29s (transform 44ms, setup 0ms, collect 35ms, tests 56ms, environment 825ms, prepare 126ms)
```

### RUN-1667 — MUT-030 mutant
- Время: 2026-10-29T16:06:48.174Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1667.log` (sha256 b3786a7307d68f53)

```text
   × константы > ключ хранилища и границы ширин 27ms
   × действия > setRightWidth: границы 240..700 включительно, за границей — зажим 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
AssertionError: expected [ 241, 360, 700 ] to deeply equal [ 240, 360, 700 ]
AssertionError: expected 241 to be 240 // Object.is equality
AssertionError: expected 241 to be 240 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     80|     const { useLayoutStore } = await fresh();
     81|     const set = (n: number) => { useLayoutStore.getState().setRightWid…
     82|     expect(set(240)).toBe(240);
       |                      ^
     83|     expect(set(700)).toBe(700);
     84|     expect(set(239)).toBe(240);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 241 to be 240 // Object.is equality
- Expected
+ Received
- 240
+ 241
 ❯ tests/useLayoutStore.test.ts:215:56
    213|     const again = await fresh();
    214|     expect(again.useLayoutStore.getState().leftWidth).toBe(600);
    215|     expect(again.useLayoutStore.getState().rightWidth).toBe(240);
       |                                                        ^
    216|   });
    217|   it('нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и …
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  17:06:49
   Duration  1.29s (transform 46ms, setup 0ms, collect 37ms, tests 67ms, environment 832ms, prepare 117ms)
```

### RUN-1668 — MUT-030 restored
- Время: 2026-10-29T16:06:50.879Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1668.log` (sha256 288d96a5b3a3170a)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 54ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:52
   Duration  1.31s (transform 44ms, setup 0ms, collect 34ms, tests 54ms, environment 830ms, prepare 137ms)
```

### MUT-030 — итог: right min boundary
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `RIGHT_MIN = 240` → `RIGHT_MIN = 241`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1666 (exit 0) · mutant RUN-1667 (exit 1) · restored RUN-1668 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-031 — right max boundary (начат)
### RUN-1669 — MUT-031 baseline
- Время: 2026-10-29T16:06:58.164Z · длительность 2.7s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1669.log` (sha256 f3b779e14ec46574)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 61ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:06:59
   Duration  1.34s (transform 44ms, setup 0ms, collect 36ms, tests 61ms, environment 862ms, prepare 129ms)
```

### RUN-1670 — MUT-031 mutant
- Время: 2026-10-29T16:07:00.907Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1670.log` (sha256 414619a3a88bd650)

```text
   × константы > ключ хранилища и границы ширин 24ms
   × действия > setRightWidth: границы 240..700 включительно, за границей — зажим 2ms
   × устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
AssertionError: expected [ 240, 360, 699 ] to deeply equal [ 240, 360, 700 ]
AssertionError: expected 699 to be 700 // Object.is equality
AssertionError: expected 699 to be 700 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
--- tail ---
     81|     const set = (n: number) => { useLayoutStore.getState().setRightWid…
     82|     expect(set(240)).toBe(240);
     83|     expect(set(700)).toBe(700);
       |                      ^
     84|     expect(set(239)).toBe(240);
     85|     expect(set(701)).toBe(700);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке
AssertionError: expected 699 to be 700 // Object.is equality
- Expected
+ Received
- 700
+ 699
 ❯ tests/useLayoutStore.test.ts:211:50
    209|     const { useLayoutStore } = await fresh();
    210|     expect(useLayoutStore.getState().leftWidth).toBe(200);
    211|     expect(useLayoutStore.getState().rightWidth).toBe(700);
       |                                                  ^
    212|     window.localStorage.setItem(KEY, JSON.stringify({ leftWidth: 9999,…
    213|     const again = await fresh();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 21 passed (24)
   Start at  17:07:02
   Duration  1.29s (transform 45ms, setup 0ms, collect 36ms, tests 64ms, environment 816ms, prepare 107ms)
```

### RUN-1671 — MUT-031 restored
- Время: 2026-10-29T16:07:03.607Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1671.log` (sha256 d51084fdac98e6ad)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 55ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:04
   Duration  1.28s (transform 46ms, setup 0ms, collect 36ms, tests 55ms, environment 831ms, prepare 122ms)
```

### MUT-031 — итог: right max boundary
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `RIGHT_MAX = 700` → `RIGHT_MAX = 699`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1669 (exit 0) · mutant RUN-1670 (exit 1) · restored RUN-1671 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 24 failed)**

### MUT-032 — left width rounding floor instead of round (начат)
### RUN-1672 — MUT-032 baseline
- Время: 2026-10-29T16:07:11.813Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1672.log` (sha256 c5761ce8285fca91)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:12
   Duration  1.28s (transform 43ms, setup 0ms, collect 36ms, tests 74ms, environment 825ms, prepare 110ms)
```

### RUN-1673 — MUT-032 mutant
- Время: 2026-10-29T16:07:14.487Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1673.log` (sha256 2722017a15207608)

```text
   × действия > setLeftWidth: значение в диапазоне сохраняется, округляется до целого 7ms
AssertionError: expected 410 to be 411 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 1ms
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 1ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > действия > setLeftWidth: значение в диапазоне сохраняется, округляется до целого
AssertionError: expected 410 to be 411 // Object.is equality
- Expected
+ Received
- 411
+ 410
 ❯ tests/useLayoutStore.test.ts:67:49
     65|     expect(useLayoutStore.getState().leftWidth).toBe(410);
     66|     useLayoutStore.getState().setLeftWidth(410.6);
     67|     expect(useLayoutStore.getState().leftWidth).toBe(411);
       |                                                 ^
     68|   });
     69|   it('setLeftWidth: границы 200..600 включительно, за границей — зажим…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:07:15
   Duration  1.31s (transform 45ms, setup 0ms, collect 34ms, tests 64ms, environment 836ms, prepare 127ms)
```

### RUN-1674 — MUT-032 restored
- Время: 2026-10-29T16:07:17.211Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1674.log` (sha256 46b2a0ea0e26f962)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 77ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:18
   Duration  1.31s (transform 48ms, setup 0ms, collect 42ms, tests 77ms, environment 827ms, prepare 126ms)
```

### MUT-032 — итог: left width rounding floor instead of round
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(leftW)));` → `const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.floor(leftW)));`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1672 (exit 0) · mutant RUN-1673 (exit 1) · restored RUN-1674 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-033 — finite check in safeLoad leftWidth (начат)
### RUN-1675 — MUT-033 baseline
- Время: 2026-10-29T16:07:29.499Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1675.log` (sha256 e6e3237eb34c3dc1)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 67ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:30
   Duration  1.29s (transform 42ms, setup 0ms, collect 34ms, tests 67ms, environment 817ms, prepare 124ms)
```

### RUN-1676 — MUT-033 mutant
- Время: 2026-10-29T16:07:32.186Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1676.log` (sha256 b3e345840b3ce27e)

```text
   × устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 7ms
AssertionError: expected 600 to be 320 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 2ms
   × устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 7ms
     → expected 600 to be 320 // Object.is equality
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default
AssertionError: expected 600 to be 320 // Object.is equality
- Expected
+ Received
- 320
+ 600
 ❯ tests/useLayoutStore.test.ts:220:49
    218|     window.localStorage.setItem(KEY, '{"leftWidth":1e999,"rightWidth":…
    219|     const { useLayoutStore } = await fresh();
    220|     expect(useLayoutStore.getState().leftWidth).toBe(320);
       |                                                 ^
    221|     expect(useLayoutStore.getState().rightWidth).toBe(360);
    222|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:07:33
   Duration  1.28s (transform 47ms, setup 0ms, collect 36ms, tests 61ms, environment 825ms, prepare 125ms)
```

### RUN-1677 — MUT-033 restored
- Время: 2026-10-29T16:07:34.881Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1677.log` (sha256 c4ee7ade2711e03b)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 54ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:35
   Duration  1.27s (transform 44ms, setup 0ms, collect 36ms, tests 54ms, environment 824ms, prepare 107ms)
```

### MUT-033 — итог: finite check in safeLoad leftWidth
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `typeof parsed.leftWidth === 'number' && Number.isFinite(parsed.leftWidth)` → `typeof parsed.leftWidth === 'number'`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1675 (exit 0) · mutant RUN-1676 (exit 1) · restored RUN-1677 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-034 — nan protection in setLeftWidth (начат)
### RUN-1678 — MUT-034 baseline
- Время: 2026-10-29T16:07:41.787Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1678.log` (sha256 de5aae649ceb2563)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:42
   Duration  1.28s (transform 46ms, setup 0ms, collect 34ms, tests 62ms, environment 823ms, prepare 130ms)
```

### RUN-1679 — MUT-034 mutant
- Время: 2026-10-29T16:07:44.504Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1679.log` (sha256 e035af595d155015)

```text
   × действия > NaN и ±Infinity игнорируются (состояние и хранилище не меняются) 9ms
AssertionError: expected 200 to be 300 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 1ms
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 2ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 2ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > действия > NaN и ±Infinity игнорируются (состояние и хранилище не меняются)
AssertionError: expected 200 to be 300 // Object.is equality
- Expected
+ Received
- 300
+ 200
 ❯ tests/useLayoutStore.test.ts:106:49
    104|       useLayoutStore.getState().setRightWidth(bad);
    105|     }
    106|     expect(useLayoutStore.getState().leftWidth).toBe(300);
       |                                                 ^
    107|     expect(useLayoutStore.getState().rightWidth).toBe(400);
    108|     expect(window.localStorage.getItem(KEY)).toBe(before);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:07:45
   Duration  1.31s (transform 47ms, setup 0ms, collect 39ms, tests 72ms, environment 827ms, prepare 123ms)
```

### RUN-1680 — MUT-034 restored
- Время: 2026-10-29T16:07:47.232Z · длительность 2.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1680.log` (sha256 fedc0655cf599cf8)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 60ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:48
   Duration  1.27s (transform 42ms, setup 0ms, collect 36ms, tests 60ms, environment 834ms, prepare 111ms)
```

### MUT-034 — итог: nan protection in setLeftWidth
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `!Number.isFinite(leftW)` → `false`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1678 (exit 0) · mutant RUN-1679 (exit 1) · restored RUN-1680 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-035 — corrupted storage theme validation (начат)
### RUN-1681 — MUT-035 baseline
- Время: 2026-10-29T16:07:53.978Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1681.log` (sha256 ca2ed5069e2f22de)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 58ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:07:55
   Duration  1.30s (transform 45ms, setup 0ms, collect 40ms, tests 58ms, environment 830ms, prepare 119ms)
```

### RUN-1682 — MUT-035 mutant
- Время: 2026-10-29T16:07:56.700Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1682.log` (sha256 aa29545df02bc6aa)

```text
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 7ms
AssertionError: expected 'solarized' to be 'system' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > не объект (null, число, массив, строка) → defaults 6ms
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 7ms
     → expected 'solarized' to be 'system' // Object.is equality
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 7ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 4ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 2ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 7ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются
AssertionError: expected 'solarized' to be 'system' // Object.is equality
Expected: "system"
Received: "solarized"
 ❯ tests/useLayoutStore.test.ts:195:45
    193|     window.localStorage.setItem(KEY, JSON.stringify({ theme: 'solarize…
    194|     const { useLayoutStore } = await fresh();
    195|     expect(useLayoutStore.getState().theme).toBe('system');
       |                                             ^
    196|     expect(useLayoutStore.getState().leftWidth).toBe(410);
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:07:57
   Duration  1.35s (transform 47ms, setup 0ms, collect 42ms, tests 84ms, environment 829ms, prepare 112ms)
```

### RUN-1683 — MUT-035 restored
- Время: 2026-10-29T16:07:59.441Z · длительность 3.5s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1683.log` (sha256 c365449216a815ab)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:01
   Duration  1.77s (transform 53ms, setup 0ms, collect 40ms, tests 73ms, environment 1.12s, prepare 164ms)
```

### MUT-035 — итог: corrupted storage theme validation
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'` → `true`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1681 (exit 0) · mutant RUN-1682 (exit 1) · restored RUN-1683 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-036 — corrupted storage theme fallback to light (начат)
### RUN-1684 — MUT-036 baseline
- Время: 2026-10-29T16:08:14.022Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1684.log` (sha256 0e0bf25d4ca48951)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 54ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:15
   Duration  1.30s (transform 45ms, setup 0ms, collect 38ms, tests 54ms, environment 839ms, prepare 117ms)
```

### RUN-1685 — MUT-036 mutant
- Время: 2026-10-29T16:08:16.715Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1685.log` (sha256 6ecf44158056f6f7)

```text
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 11ms
AssertionError: expected 'light' to be 'system' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
--- tail ---
   ✓ устойчивость к плохим данным > не объект (null, число, массив, строка) → defaults 7ms
   × устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются 11ms
     → expected 'light' to be 'system' // Object.is equality
   ✓ устойчивость к плохим данным > поля неверного типа заменяются на defaults по отдельности 1ms
   ✓ устойчивость к плохим данным > ширины вне диапазона зажимаются при загрузке 3ms
   ✓ устойчивость к плохим данным > нечисловая ширина (NaN из JSON невозможен, но Infinity-строка и null) → default 1ms
   ✓ устойчивость к плохим данным > getItem бросает → defaults, без исключения 2ms
   ✓ устойчивость к плохим данным > setItem бросает → действия работают, исключения нет 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/useLayoutStore.test.ts > устойчивость к плохим данным > неизвестная тема → system; остальные поля сохраняются
AssertionError: expected 'light' to be 'system' // Object.is equality
Expected: "system"
Received: "light"
 ❯ tests/useLayoutStore.test.ts:195:45
    193|     window.localStorage.setItem(KEY, JSON.stringify({ theme: 'solarize…
    194|     const { useLayoutStore } = await fresh();
    195|     expect(useLayoutStore.getState().theme).toBe('system');
       |                                             ^
    196|     expect(useLayoutStore.getState().leftWidth).toBe(410);
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  17:08:17
   Duration  1.28s (transform 44ms, setup 0ms, collect 36ms, tests 77ms, environment 818ms, prepare 109ms)
```

### RUN-1686 — MUT-036 restored
- Время: 2026-10-29T16:08:19.440Z · длительность 2.9s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1686.log` (sha256 0fdf0f199ad4adc3)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 56ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:20
   Duration  1.64s (transform 47ms, setup 0ms, collect 38ms, tests 56ms, environment 898ms, prepare 135ms)
```

### MUT-036 — итог: corrupted storage theme fallback to light
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `: defaults.theme;` → `: 'light';`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1684 (exit 0) · mutant RUN-1685 (exit 1) · restored RUN-1686 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 24 failed)**

### MUT-037 — save to wrong storage key (начат)
### RUN-1687 — MUT-037 baseline
- Время: 2026-10-29T16:08:30.992Z · длительность 3.3s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1687.log` (sha256 3d0ccf66d0a099bf)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 62ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:32
   Duration  1.68s (transform 46ms, setup 0ms, collect 36ms, tests 62ms, environment 1.11s, prepare 152ms)
```

### RUN-1688 — MUT-037 mutant
- Время: 2026-10-29T16:08:34.370Z · длительность 2.7s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1688.log` (sha256 b3bd27e2ed7e068b)

```text
   × действия > reset возвращает defaults и перезаписывает хранилище 8ms
   × сохранение > каждое действие пишет в localStorage ровно 5 полей 2ms
   × сохранение > в хранилище попадает уже зажатое значение 1ms
   × сохранение > цикл: действие → «перезапуск» → то же состояние 4ms
AssertionError: expected null to deeply equal { theme: 'system', …(4) }
AssertionError: expected null to deeply equal { theme: 'dark', …(4) }
AssertionError: expected [ 'system', false, false, 320, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
--- tail ---
AssertionError: expected [ 'system', false, false, 320, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
- Expected
+ Received
  [
-   "dark",
+   "system",
    false,
-   true,
-   280,
+   false,
+   320,
    360,
  ]
 ❯ tests/useLayoutStore.test.ts:172:8
    170|     const s = m.useLayoutStore.getState();
    171|     expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s…
    172|       .toEqual(['dark', false, true, 280, 360]);
       |        ^
    173|   });
    174| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  17:08:35
   Duration  1.34s (transform 46ms, setup 0ms, collect 37ms, tests 65ms, environment 832ms, prepare 122ms)
```

### RUN-1689 — MUT-037 restored
- Время: 2026-10-29T16:08:37.126Z · длительность 2.8s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1689.log` (sha256 70b3a17d2d9f1037)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 68ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:38
   Duration  1.39s (transform 51ms, setup 0ms, collect 39ms, tests 68ms, environment 839ms, prepare 115ms)
```

### MUT-037 — итог: save to wrong storage key
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `window.localStorage.setItem(LAYOUT_STORAGE_KEY,` → `window.localStorage.setItem('bad_key',`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1687 (exit 0) · mutant RUN-1688 (exit 1) · restored RUN-1689 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 24 failed)**

### MUT-038 — save payload hardcoded theme (начат)
### RUN-1690 — MUT-038 baseline
- Время: 2026-10-29T16:08:45.277Z · длительность 2.9s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1690.log` (sha256 2e59635e5d24b30a)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 57ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:46
   Duration  1.44s (transform 47ms, setup 0ms, collect 37ms, tests 57ms, environment 854ms, prepare 213ms)
```

### RUN-1691 — MUT-038 mutant
- Время: 2026-10-29T16:08:48.315Z · длительность 2.7s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1691.log` (sha256 86b7076a30988f60)

```text
   × сохранение > каждое действие пишет в localStorage ровно 5 полей 9ms
   × сохранение > цикл: действие → «перезапуск» → то же состояние 3ms
AssertionError: expected { theme: 'system', …(4) } to deeply equal { theme: 'dark', …(4) }
AssertionError: expected [ 'system', false, true, 280, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
 Test Files  1 failed (1)
      Tests  2 failed | 22 passed (24)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/useLayoutStore.test.ts > сохранение > цикл: действие → «перезапуск» → то же состояние
AssertionError: expected [ 'system', false, true, 280, 360 ] to deeply equal [ 'dark', false, true, 280, 360 ]
- Expected
+ Received
  [
-   "dark",
+   "system",
    false,
    true,
    280,
    360,
  ]
 ❯ tests/useLayoutStore.test.ts:172:8
    170|     const s = m.useLayoutStore.getState();
    171|     expect([s.theme, s.leftCollapsed, s.rightCollapsed, s.leftWidth, s…
    172|       .toEqual(['dark', false, true, 280, 360]);
       |        ^
    173|   });
    174| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 22 passed (24)
   Start at  17:08:49
   Duration  1.33s (transform 48ms, setup 0ms, collect 39ms, tests 71ms, environment 859ms, prepare 116ms)
```

### RUN-1692 — MUT-038 restored
- Время: 2026-10-29T16:08:51.064Z · длительность 2.6s
- HEAD: `6068fbd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1692.log` (sha256 02af761deb620199)

```text
 Test Files  1 passed (1)
      Tests  24 passed (24)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/useLayoutStore.test.ts (24 tests) 57ms
 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  17:08:52
   Duration  1.30s (transform 47ms, setup 0ms, collect 39ms, tests 57ms, environment 826ms, prepare 139ms)
```

### MUT-038 — итог: save payload hardcoded theme
- HEAD: `6068fbd`
- blob: `907af3b5bb2094fdbfea6a95d5e8564c9d42ae82`
- Файл: `src/store/useLayoutStore.ts` (sha256: ef3005889df2e7e7916747e54f4407b5f83dfa3547bbb861ca66e6f4a1f1d864 · sha256 до/после: ef3005889df2 / ef3005889df2)
- Мутация: `theme: state.theme,` → `theme: 'system',`
- Команда: `npx vitest run tests/useLayoutStore.test.ts`
- Прогоны: baseline RUN-1690 (exit 0) · mutant RUN-1691 (exit 1) · restored RUN-1692 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 24 failed)**

### RUN-1693 — verify 2.5-A
- Время: 2026-10-29T16:10:13.660Z · длительность 0.7s
- HEAD: `5220844` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 8c2e70a --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1693.log` (sha256 489f68bbc6940052)

```text
Задача 8c2e70a..5220844 · последний коммит с кодом 6068fbd · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1638 на 6068fbd: 447 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1638 на 6068fbd: 447 passed, 0 failed
✔ Мутации [src/store/useLayoutStore.ts]: MUT-028, MUT-029, MUT-030, MUT-031, MUT-032, MUT-033, MUT-034, MUT-035, MUT-036, MUT-037, MUT-038 KILLED на 6068fbd
✔ Мутации [src/theme/themes.ts]: MUT-021, MUT-022, MUT-023, MUT-024, MUT-025, MUT-026, MUT-027 KILLED на 6068fbd
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 120
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

