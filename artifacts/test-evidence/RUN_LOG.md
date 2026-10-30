# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-30T08:54:53.854Z, HEAD `16066da`

### RUN-1893 — baseline app_css.test.ts
- Время: 2026-10-30T08:55:08.049Z · длительность 1.9s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1893.log` (sha256 62624e54e3840376)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container: колонка ровно в высоту окна (height: 100vh|100dvh) с overflow: hidden 5ms
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container не использует min-height: 100vh (иначе страница растёт и прокручивается вместе с шапкой) 1ms
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto) 0ms
AssertionError: expected '\n  display: flex;\n  flex-direction:…' to match /(?:^|[;\s])height\s*:\s*100d?vh/
AssertionError: expected '\n  display: flex;\n  flex-direction:…' not to match /min-height\s*:\s*100d?vh/
AssertionError: expected '\n  padding: 12px 16px;\n  border-bot…' to match /flex\s*:\s*0\s+0\s+auto/
 Test Files  1 failed (1)
      Tests  3 failed | 12 passed (15)
--- tail ---
     68|   });
     69|   it('.layout занимает остаток высоты и может сжиматься (flex: 1 …, mi…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)
AssertionError: expected '\n  padding: 12px 16px;\n  border-bot…' to match /flex\s*:\s*0\s+0\s+auto/
- Expected: 
/flex\s*:\s*0\s+0\s+auto/
+ Received: 
"
  padding: 12px 16px;
  border-bottom: 1px solid var(--aoi-border);
  background: var(--aoi-bg-panel);
"
 ❯ tests/app_css.test.ts:75:44
     73|   });
     74|   it('шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)', (…
     75|     expect(first('header', '.app-header')).toMatch(/flex\s*:\s*0\s+0\s…
       |                                            ^
     76|     expect(rule('.status-bar')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
     77|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 12 passed (15)
   Start at  09:55:09
   Duration  450ms (transform 36ms, setup 0ms, collect 34ms, tests 12ms, environment 0ms, prepare 122ms)
```

### RUN-1894 — app_css.test.ts
- Время: 2026-10-30T08:55:28.937Z · длительность 1.7s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1894.log` (sha256 25bfc1fc8b2a41b6)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:55:30
   Duration  383ms (transform 32ms, setup 0ms, collect 31ms, tests 6ms, environment 0ms, prepare 119ms)
```

### RUN-1895 — full-vitest
- Время: 2026-10-30T08:55:47.117Z · длительность 9.3s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1895.log` (sha256 b786087495975fdf)

```text
 Test Files  32 passed (32)
      Tests  528 passed (528)
--- tail ---
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 367ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 792ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 820ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  375ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ tests/app_css.test.ts (15 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 3ms
 Test Files  32 passed (32)
      Tests  528 passed (528)
   Start at  09:55:47
   Duration  8.21s (transform 2.34s, setup 0ms, collect 8.27s, tests 11.13s, environment 21.35s, prepare 5.06s)
```

### RUN-1896 — typecheck
- Время: 2026-10-30T08:56:02.103Z · длительность 3.0s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1896.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1897 — build
- Время: 2026-10-30T08:56:08.919Z · длительность 3.9s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1897.log` (sha256 25207d957c36a263)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 59 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-CTLrOaP8.css    2.26 kB │ gzip:  0.78 kB
dist/assets/index-qmWoD-Ga.js   281.33 kB │ gzip: 87.31 kB
✓ built in 986ms
```

### RUN-1898 — cargo-check
- Время: 2026-10-30T08:56:45.808Z · длительность 4.7s
- HEAD: `16066da` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --tests --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1898.log` (sha256 b9becb84916178f3)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 4.62s
```

### MUT-001 — height 100vh -> min-height (начат)
### RUN-1899 — MUT-001 baseline
- Время: 2026-10-30T08:57:28.476Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1899.log` (sha256 b57072d3b8b4479c)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:57:29
   Duration  386ms (transform 32ms, setup 0ms, collect 32ms, tests 6ms, environment 0ms, prepare 120ms)
```

### RUN-1900 — MUT-001 mutant
- Время: 2026-10-30T08:57:30.344Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1900.log` (sha256 2d4ce4e0da2a85d7)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container: колонка ровно в высоту окна (height: 100vh|100dvh) с overflow: hidden 5ms
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container не использует min-height: 100vh (иначе страница растёт и прокручивается вместе с шапкой) 0ms
AssertionError: expected '\n  display: flex;\n  flex-direction:…' to match /(?:^|[;\s])height\s*:\s*100d?vh/
AssertionError: expected '\n  display: flex;\n  flex-direction:…' not to match /min-height\s*:\s*100d?vh/
 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
--- tail ---
     65|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container не использует min-height: 100vh (иначе страница растёт и прокручивается вместе с шапкой)
AssertionError: expected '\n  display: flex;\n  flex-direction:…' not to match /min-height\s*:\s*100d?vh/
- Expected: 
/min-height\s*:\s*100d?vh/
+ Received: 
"
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
"
 ❯ tests/app_css.test.ts:67:36
     65|   });
     66|   it('.container не использует min-height: 100vh (иначе страница растё…
     67|     expect(rule('.container')).not.toMatch(/min-height\s*:\s*100d?vh/);
       |                                    ^
     68|   });
     69|   it('.layout занимает остаток высоты и может сжиматься (flex: 1 …, mi…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
   Start at  09:57:31
   Duration  405ms (transform 34ms, setup 0ms, collect 29ms, tests 11ms, environment 0ms, prepare 145ms)
```

### RUN-1901 — MUT-001 restored
- Время: 2026-10-30T08:57:32.255Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1901.log` (sha256 b679a4bfce70a7b9)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 7ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:57:33
   Duration  377ms (transform 33ms, setup 0ms, collect 34ms, tests 7ms, environment 0ms, prepare 112ms)
```

### MUT-001 — итог: height 100vh -> min-height
- HEAD: `12bb2fe`
- blob: `ffe825207bb42cbeb50a2c48ae4ea47249beb9ef`
- Файл: `src/App.css` (sha256: bf3a451b120293d2f87ab8bebdf4ef20c2538bebbcdf93bd9f2f32b58e54ceeb · sha256 до/после: bf3a451b1202 / bf3a451b1202)
- Мутация: `  height: 100vh;` → `  min-height: 100vh;`
- Команда: `npx vitest run tests/app_css.test.ts`
- Прогоны: baseline RUN-1899 (exit 0) · mutant RUN-1900 (exit 1) · restored RUN-1901 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 15 failed)**

### MUT-002 — container remove overflow: hidden (начат)
### RUN-1902 — MUT-002 baseline
- Время: 2026-10-30T08:58:25.993Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1902.log` (sha256 41e1acef5a74e7a4)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:58:27
   Duration  428ms (transform 34ms, setup 0ms, collect 32ms, tests 6ms, environment 0ms, prepare 132ms)
```

### RUN-1903 — MUT-002 mutant
- Время: 2026-10-30T08:58:27.890Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1903.log` (sha256 3f26d6138f3f6b6e)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container: колонка ровно в высоту окна (height: 100vh|100dvh) с overflow: hidden 5ms
AssertionError: expected '\n  display: flex;\n  flex-direction:…' to match /overflow\s*:\s*hidden/
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
--- tail ---
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > прокрутка внутри областей: .panel и центральная секция — overflow: auto|scroll 0ms
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > body без внешних отступов (margin: 0) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .container: колонка ровно в высоту окна (height: 100vh|100dvh) с overflow: hidden
AssertionError: expected '\n  display: flex;\n  flex-direction:…' to match /overflow\s*:\s*hidden/
- Expected: 
/overflow\s*:\s*hidden/
+ Received: 
"
  display: flex;
  flex-direction: column;
  height: 100vh;
"
 ❯ tests/app_css.test.ts:64:15
     62|     expect(c).toMatch(/flex-direction\s*:\s*column/);
     63|     expect(c).toMatch(/(?:^|[;\s])height\s*:\s*100d?vh/);
     64|     expect(c).toMatch(/overflow\s*:\s*hidden/);
       |               ^
     65|   });
     66|   it('.container не использует min-height: 100vh (иначе страница растё…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  09:58:29
   Duration  377ms (transform 32ms, setup 0ms, collect 30ms, tests 11ms, environment 0ms, prepare 109ms)
```

### RUN-1904 — MUT-002 restored
- Время: 2026-10-30T08:58:29.752Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1904.log` (sha256 59777f306f10fb38)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:58:30
   Duration  394ms (transform 31ms, setup 0ms, collect 30ms, tests 6ms, environment 0ms, prepare 141ms)
```

### MUT-002 — итог: container remove overflow: hidden
- HEAD: `12bb2fe`
- blob: `ffe825207bb42cbeb50a2c48ae4ea47249beb9ef`
- Файл: `src/App.css` (sha256: bf3a451b120293d2f87ab8bebdf4ef20c2538bebbcdf93bd9f2f32b58e54ceeb · sha256 до/после: bf3a451b1202 / bf3a451b1202)
- Мутация: `  height: 100vh;
  overflow: hidden;` → `  height: 100vh;`
- Команда: `npx vitest run tests/app_css.test.ts`
- Прогоны: baseline RUN-1902 (exit 0) · mutant RUN-1903 (exit 1) · restored RUN-1904 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### MUT-003 — header remove flex: 0 0 auto (начат)
### RUN-1905 — MUT-003 baseline
- Время: 2026-10-30T08:58:43.454Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1905.log` (sha256 e8816fd79359ce35)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:58:44
   Duration  399ms (transform 32ms, setup 0ms, collect 31ms, tests 6ms, environment 0ms, prepare 120ms)
```

### RUN-1906 — MUT-003 mutant
- Время: 2026-10-30T08:58:45.297Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1906.log` (sha256 cc4d41692ab895a7)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto) 6ms
AssertionError: expected '\n  padding: 12px 16px;\n  border-bot…' to match /flex\s*:\s*0\s+0\s+auto/
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
--- tail ---
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > прокрутка внутри областей: .panel и центральная секция — overflow: auto|scroll 0ms
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > body без внешних отступов (margin: 0) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)
AssertionError: expected '\n  padding: 12px 16px;\n  border-bot…' to match /flex\s*:\s*0\s+0\s+auto/
- Expected: 
/flex\s*:\s*0\s+0\s+auto/
+ Received: 
"
  padding: 12px 16px;
  border-bottom: 1px solid var(--aoi-border);
  background: var(--aoi-bg-panel);
"
 ❯ tests/app_css.test.ts:75:44
     73|   });
     74|   it('шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)', (…
     75|     expect(first('header', '.app-header')).toMatch(/flex\s*:\s*0\s+0\s…
       |                                            ^
     76|     expect(rule('.status-bar')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
     77|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  09:58:46
   Duration  412ms (transform 32ms, setup 0ms, collect 31ms, tests 12ms, environment 0ms, prepare 109ms)
```

### RUN-1907 — MUT-003 restored
- Время: 2026-10-30T08:58:47.181Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1907.log` (sha256 e0f848ce03af9a08)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:58:48
   Duration  396ms (transform 30ms, setup 0ms, collect 30ms, tests 6ms, environment 0ms, prepare 115ms)
```

### MUT-003 — итог: header remove flex: 0 0 auto
- HEAD: `12bb2fe`
- blob: `ffe825207bb42cbeb50a2c48ae4ea47249beb9ef`
- Файл: `src/App.css` (sha256: bf3a451b120293d2f87ab8bebdf4ef20c2538bebbcdf93bd9f2f32b58e54ceeb · sha256 до/после: bf3a451b1202 / bf3a451b1202)
- Мутация: `  background: var(--aoi-bg-panel);
  flex: 0 0 auto;` → `  background: var(--aoi-bg-panel);`
- Команда: `npx vitest run tests/app_css.test.ts`
- Прогоны: baseline RUN-1905 (exit 0) · mutant RUN-1906 (exit 1) · restored RUN-1907 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### MUT-004 — status-bar remove flex: 0 0 auto (начат)
### RUN-1908 — MUT-004 baseline
- Время: 2026-10-30T08:59:01.643Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1908.log` (sha256 a521058c927c2bf5)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:59:02
   Duration  414ms (transform 37ms, setup 0ms, collect 35ms, tests 6ms, environment 0ms, prepare 125ms)
```

### RUN-1909 — MUT-004 mutant
- Время: 2026-10-30T08:59:03.470Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1909.log` (sha256 a019053e5165f911)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto) 5ms
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /flex\s*:\s*0\s+0\s+auto/
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)
AssertionError: expected '\n  padding: 4px 16px;\n  font-size: …' to match /flex\s*:\s*0\s+0\s+auto/
- Expected: 
/flex\s*:\s*0\s+0\s+auto/
+ Received: 
"
  padding: 4px 16px;
  font-size: 12px;
  background: var(--aoi-accent);
  color: var(--aoi-accent-text);
  border-top: 1px solid var(--aoi-border);
"
 ❯ tests/app_css.test.ts:76:33
     74|   it('шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)', (…
     75|     expect(first('header', '.app-header')).toMatch(/flex\s*:\s*0\s+0\s…
     76|     expect(rule('.status-bar')).toMatch(/flex\s*:\s*0\s+0\s+auto/);
       |                                 ^
     77|   });
     78|   it('прокрутка внутри областей: .panel и центральная секция — overflo…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  09:59:04
   Duration  389ms (transform 33ms, setup 0ms, collect 30ms, tests 11ms, environment 0ms, prepare 130ms)
```

### RUN-1910 — MUT-004 restored
- Время: 2026-10-30T08:59:05.302Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1910.log` (sha256 888fabb3e8425994)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:59:06
   Duration  383ms (transform 34ms, setup 0ms, collect 31ms, tests 6ms, environment 0ms, prepare 128ms)
```

### MUT-004 — итог: status-bar remove flex: 0 0 auto
- HEAD: `12bb2fe`
- blob: `ffe825207bb42cbeb50a2c48ae4ea47249beb9ef`
- Файл: `src/App.css` (sha256: bf3a451b120293d2f87ab8bebdf4ef20c2538bebbcdf93bd9f2f32b58e54ceeb · sha256 до/после: bf3a451b1202 / bf3a451b1202)
- Мутация: `  border-top: 1px solid var(--aoi-border);
  flex: 0 0 auto;` → `  border-top: 1px solid var(--aoi-border);`
- Команда: `npx vitest run tests/app_css.test.ts`
- Прогоны: baseline RUN-1908 (exit 0) · mutant RUN-1909 (exit 1) · restored RUN-1910 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### MUT-005 — layout remove min-height: 0 (начат)
### RUN-1911 — MUT-005 baseline
- Время: 2026-10-30T08:59:19.221Z · длительность 1.7s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1911.log` (sha256 5cd82abd57839f75)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:59:20
   Duration  403ms (transform 32ms, setup 0ms, collect 30ms, tests 6ms, environment 0ms, prepare 106ms)
```

### RUN-1912 — MUT-005 mutant
- Время: 2026-10-30T08:59:21.068Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1912.log` (sha256 f501ddb3fcc4644c)

```text
   × App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .layout занимает остаток высоты и может сжиматься (flex: 1 …, min-height: 0) 5ms
AssertionError: expected '\n  display: flex;\n  flex: 1 1 auto;…' to match /min-height\s*:\s*0/
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
--- tail ---
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > прокрутка внутри областей: .panel и центральная секция — overflow: auto|scroll 0ms
   ✓ App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > body без внешних отступов (margin: 0) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/app_css.test.ts > App.css: окно не прокручивается целиком, шапка и статус-бар закреплены (живая проверка 2.5-B) > .layout занимает остаток высоты и может сжиматься (flex: 1 …, min-height: 0)
AssertionError: expected '\n  display: flex;\n  flex: 1 1 auto;…' to match /min-height\s*:\s*0/
- Expected: 
/min-height\s*:\s*0/
+ Received: 
"
  display: flex;
  flex: 1 1 auto;
--label  overflow: hidden;
"
 ❯ tests/app_css.test.ts:72:15
     70|     const l = rule('.layout');
     71|     expect(l).toMatch(/flex\s*:\s*1\s+1\s+(?:auto|0|0px|0%)/);
     72|     expect(l).toMatch(/min-height\s*:\s*0/);
       |               ^
     73|   });
     74|   it('шапка и статус-бар не сжимаются и не растут (flex: 0 0 auto)', (…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  09:59:22
   Duration  414ms (transform 33ms, setup 0ms, collect 31ms, tests 11ms, environment 0ms, prepare 136ms)
```

### RUN-1913 — MUT-005 restored
- Время: 2026-10-30T08:59:22.965Z · длительность 1.8s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run tests/app_css.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1913.log` (sha256 2aecda38ec01dc6e)

```text
 Test Files  1 passed (1)
      Tests  15 passed (15)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/app_css.test.ts (15 tests) 6ms
 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  09:59:24
   Duration  413ms (transform 33ms, setup 0ms, collect 32ms, tests 6ms, environment 0ms, prepare 128ms)
```

### MUT-005 — итог: layout remove min-height: 0
- HEAD: `12bb2fe`
- blob: `ffe825207bb42cbeb50a2c48ae4ea47249beb9ef`
- Файл: `src/App.css` (sha256: bf3a451b120293d2f87ab8bebdf4ef20c2538bebbcdf93bd9f2f32b58e54ceeb · sha256 до/после: bf3a451b1202 / bf3a451b1202)
- Мутация: `  min-height: 0;
` → `--label`
- Команда: `npx vitest run tests/app_css.test.ts`
- Прогоны: baseline RUN-1911 (exit 0) · mutant RUN-1912 (exit 1) · restored RUN-1913 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### RUN-1914 — capture UNIT_RESULTS.md
- Время: 2026-10-30T09:00:26.628Z · длительность 9.2s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1914.log` (sha256 cb8430bbc5f97b49)

```text
 Test Files  32 passed (32)
      Tests  528 passed (528)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 375ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 819ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  401ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 783ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 13ms
 ✓ tests/app_css.test.ts (15 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 Test Files  32 passed (32)
      Tests  528 passed (528)
   Start at  10:00:27
   Duration  8.11s (transform 1.92s, setup 0ms, collect 7.57s, tests 11.27s, environment 21.19s, prepare 5.23s)
```

### RUN-1915 — verify_task
- Время: 2026-10-30T09:01:16.227Z · длительность 0.5s
- HEAD: `12bb2fe` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base origin/main --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1915.log` (sha256 849b857a9ff04caf)

```text
Задача origin/..12bb2fe · последний коммит с кодом 12bb2fe · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1914 на 12bb2fe: 528 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1914 на 12bb2fe: 528 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 KILLED на 12bb2fe
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 22
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-1916 — verify_task final
- Время: 2026-10-30T09:02:10.844Z · длительность 0.6s
- HEAD: `2cfbe9b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base origin/main --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1916.log` (sha256 854e767872254b53)

```text
Задача origin/..2cfbe9b · последний коммит с кодом 12bb2fe · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1914 на 12bb2fe: 528 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1914 на 12bb2fe: 528 passed, 0 failed
✔ Мутации [src/App.css]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 KILLED на 12bb2fe
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 23
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

