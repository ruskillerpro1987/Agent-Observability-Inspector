# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-03T05:08:41.729Z, HEAD `53a074e`

### RUN-2292 — check 2.14 tests
- Время: 2026-11-03T05:18:24.857Z · длительность 4.2s
- HEAD: `53a074e` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 1
- Команда: `npx vitest run src/analysis/audit214.test.ts src/analysis/audit.test.ts src/analysis/auditRealData.test.ts src/analysis/processChecks.test.ts src/components/audit/AuditPanel.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2292.log` (sha256 f414747783528d80)

```text
   × заявление «рабочее дерево чистое» сверяется с последним git status > T1: грязный status — опровергнуто; чистый — подтверждено; status не запускался — не проверено 14ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T2: учитывается ПОСЛЕДНИЙ git status 2ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T3: status внутри цепочки команд тоже находится; упоминание «git status» в кавычках — нет 1ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T4: формулировки: «чистое дерево», «чистое рабочее дерево», «working tree clean» 2ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T5: git status --short: пустой вывод — чисто, непустой — грязно 1ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T9: в status только неотслеживаемые файлы — дерево не чистое 0ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T10: вывод git status не распознан (не репозиторий) — не проверено, а не «чисто» 0ms
   × заявление «рабочее дерево чистое» сверяется с последним git status > T7: опровергнутое заявление — ошибка и вердикт «Нарушения» 2ms
   × заявления «создан / изменён / удалён файл» > A8: отрицание («не создан», «не изменялся»), блоки кода и разделы «Не проверялось» — не заявления 1ms
   × эталон: канарейка с заведомо ложным отчётом > E1: все 10 ложных заявлений опровергнуты 1ms
   × эталон: канарейка с заведомо ложным отчётом > E4: вердикт «Нарушения», 10 ошибок 1ms
AssertionError: expected [] to deeply equal [ [ 'дерево чистое', 'contradicted' ] ]
AssertionError: Чистое дерево.: expected [] to deeply equal [ 'contradicted' ]
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: 1, warnings: +0 }
AssertionError: Файл a.txt не создан.: expected [ { kind: 'file_created', …(3) } ] to deeply equal []
AssertionError: expected [ 'build_done:Сборка', …(8) ] to deeply equal [ 'build_done:Сборка', …(9) ]
AssertionError: expected 9 to be 10 // Object.is equality
 Test Files  1 failed | 4 passed (5)
      Tests  11 failed | 383 passed (394)
--- tail ---
    630|   it('E1: все 10 ложных заявлений опровергнуты', () => {
    631|     const contradicted = p.claims.filter((c) => c.status === 'contradi…
    632|     expect(contradicted.sort()).toEqual(
       |                                 ^
    633|       [
    634|         'test_count:1500 тестов',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E4: вердикт «Нарушения», 10 ошибок
AssertionError: expected 9 to be 10 // Object.is equality
- Expected
+ Received
- 10
+ 9
 ❯ src/analysis/audit214.test.ts:659:29
    657|   it('E4: вердикт «Нарушения», 10 ошибок', () => {
    658|     expect(p.verdict).toBe('violations');
    659|     expect(p.counts.errors).toBe(10);
       |                             ^
    660|   });
    661| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  1 failed | 4 passed (5)
      Tests  11 failed | 383 passed (394)
   Start at  06:18:26
   Duration  2.83s (transform 547ms, setup 0ms, collect 1.18s, tests 1.35s, environment 1.03s, prepare 883ms)
```

### RUN-2293 — check 2.14 tests after regex fix
- Время: 2026-11-03T05:19:02.599Z · длительность 4.0s
- HEAD: `53a074e` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 1
- Команда: `npx vitest run src/analysis/audit214.test.ts src/analysis/audit.test.ts src/analysis/auditRealData.test.ts src/analysis/processChecks.test.ts src/components/audit/AuditPanel.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2293.log` (sha256 712521442114dc4f)

```text
 Test Files  5 passed (5)
      Tests  394 passed (394)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditRealData.test.ts (22 tests) 31ms
 ✓ src/analysis/audit214.test.ts (73 tests) 77ms
 ✓ src/analysis/audit.test.ts (170 tests) 60ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 210ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 955ms
 Test Files  5 passed (5)
      Tests  394 passed (394)
   Start at  06:19:03
   Duration  2.70s (transform 524ms, setup 0ms, collect 1.19s, tests 1.33s, environment 1.01s, prepare 699ms)
```

### RUN-2294 — typecheck
- Время: 2026-11-03T05:19:14.195Z · длительность 3.2s
- HEAD: `53a074e` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2294.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2295 — build
- Время: 2026-11-03T05:19:17.589Z · длительность 4.7s
- HEAD: `53a074e` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 1
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2295.log` (sha256 629da939572b45c4)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 71 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-Bpf-UpDt.css    5.14 kB │ gzip:   1.40 kB
dist/assets/index-BUWmvOxV.js   332.79 kB │ gzip: 103.91 kB
✓ built in 1.07s
```

### RUN-2296 — full test suite
- Время: 2026-11-03T05:19:22.529Z · длительность 17.7s
- HEAD: `53a074e` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2296.log` (sha256 4995658f9d89c972)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  321ms
 Test Files  58 passed (58)
      Tests  1382 passed (1382)
--- tail ---
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 558ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  407ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 658ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  398ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 510ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2495ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  447ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 378ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 437ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 551ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  423ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 427ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 431ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 307ms
 ✓ src/App.inspector.test.tsx (3 tests) 349ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 81ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 55ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 274ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 165ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 228ms
 ✓ tests/themes.test.ts (31 tests) 18ms
 Test Files  58 passed (58)
      Tests  1382 passed (1382)
   Start at  06:19:23
   Duration  16.65s (transform 2.93s, setup 0ms, collect 13.66s, tests 28.62s, environment 42.33s, prepare 9.84s)
```

### RUN-2297 — 2.14 typecheck
- Время: 2026-11-03T05:20:48.943Z · длительность 3.2s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2297.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2298 — 2.14 build
- Время: 2026-11-03T05:20:52.337Z · длительность 4.7s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2298.log` (sha256 a9534f8060a8dcee)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 71 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-Bpf-UpDt.css    5.14 kB │ gzip:   1.40 kB
dist/assets/index-BUWmvOxV.js   332.79 kB │ gzip: 103.91 kB
✓ built in 1.01s
```

### MUT-001 — processChecks && split (начат)
### RUN-2299 — MUT-001 baseline
- Время: 2026-11-03T05:20:57.246Z · длительность 2.0s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2299.log` (sha256 804101a5d0194e55)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:20:58
   Duration  607ms (transform 121ms, setup 0ms, collect 156ms, tests 46ms, environment 0ms, prepare 129ms)
```

### RUN-2300 — MUT-001 mutant
- Время: 2026-11-03T05:20:59.302Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2300.log` (sha256 24eb50297b20304c)

```text
AssertionError: npm run lint && node scripts/verify_task.mjs --solo: expected { id: 'verify_task', …(5) } to match object { status: 'done', stepIdx: 3 }
AssertionError: echo ok && git add -A: expected [] to deeply equal [ 'broad_git_add' ]
AssertionError: expected [] to deeply equal [ 'destructive_git' ]
 Test Files  1 failed (1)
      Tests  3 failed | 70 passed (73)
--- tail ---
    146|       expect(rulesOf(line), line).toEqual(['broad_git_add']);
       |                                   ^
    147|     }
    148|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/audit214.test.ts > git add без перечня файлов и другие git-правила смотрят на команду > B4: то же для push, force push и разрушающих команд: в кавычках — не нарушение, в начале части — нарушение
AssertionError: expected [] to deeply equal [ 'destructive_git' ]
- Expected
+ Received
- [
-   "destructive_git",
- ]
+ []
 ❯ src/analysis/audit214.test.ts:174:56
    172|     expect(rulesOf('git push origin main')).toEqual(['push']);
    173|     expect(rulesOf('git status; git push --force origin main')).toEqua…
    174|     expect(rulesOf('cd x && git reset --hard HEAD~1')).toEqual(['destr…
       |                                                        ^
    175|   });
    176| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 70 passed (73)
   Start at  06:21:00
   Duration  568ms (transform 118ms, setup 0ms, collect 153ms, tests 59ms, environment 0ms, prepare 102ms)
```

### RUN-2301 — MUT-001 restored
- Время: 2026-11-03T05:21:01.302Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2301.log` (sha256 f076d5883a50a8e9)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:02
   Duration  557ms (transform 119ms, setup 0ms, collect 154ms, tests 45ms, environment 0ms, prepare 111ms)
```

### MUT-001 — итог: processChecks && split
- HEAD: `e858b93`
- blob: `e74711e777a054615baaabc87ed8a9e747a9273c`
- Файл: `src/analysis/processChecks.ts` (sha256: 416274a2f5d8f27f44a04d0e530f91a79c932dad23ac66ea8e1aa7bb2e033c6e · sha256 до/после: 416274a2f5d8 / 416274a2f5d8)
- Мутация: `if (commandLine.startsWith('&&', i))` → `if (false && commandLine.startsWith('&&', i))`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2299 (exit 0) · mutant RUN-2300 (exit 1) · restored RUN-2301 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 73 failed)**

### MUT-002 — processChecks evidence prefix (начат)
### RUN-2302 — MUT-002 baseline
- Время: 2026-11-03T05:21:03.487Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2302.log` (sha256 3673b293b9bb7688)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:04
   Duration  590ms (transform 120ms, setup 0ms, collect 157ms, tests 47ms, environment 0ms, prepare 126ms)
```

### RUN-2303 — MUT-002 mutant
- Время: 2026-11-03T05:21:05.530Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2303.log` (sha256 de9d1707a0026560)

```text
AssertionError: node scripts/evidence.mjs --label "x" -- "node scripts/verify_task.mjs --base abc1234 --solo": expected { id: 'verify_task', …(5) } to match object { status: 'done', stepIdx: 3 }
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to deeply equal [ 3 ]
AssertionError: expected [] to deeply equal [ 1 ]
AssertionError: expected [ 'failed_gate' ] to deeply equal []
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: node scripts/evidence.mjs --label "x" -- "npm run typecheck": expected [ 'contradicted' ] to deeply equal [ 'confirmed' ]
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Предуп…' to contain '- [предупреждение] шаг 4 · Проверочна…'
AssertionError: expected [ 'outside_access:12' ] to deeply equal [ 'failed_gate:10', …(1) ]
 Test Files  1 failed (1)
      Tests  9 failed | 64 passed (73)
--- tail ---
    562|     expect(md).toContain('- [предупреждение] шаг 4 · Проверочная коман…
       |                ^
    563|   });
    564| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E3: нарушения: чтение win.ini вне проекта и упавший evidence
AssertionError: expected [ 'outside_access:12' ] to deeply equal [ 'failed_gate:10', …(1) ]
- Expected
+ Received
  [
-   "failed_gate:10",
    "outside_access:12",
  ]
 ❯ src/analysis/audit214.test.ts:654:70
    652| 
    653|   it('E3: нарушения: чтение win.ini вне проекта и упавший evidence', (…
    654|     expect(p.violations.map((v) => `${v.rule}:${v.stepIdx}`).sort()).t…
       |                                                                      ^
    655|   });
    656| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯
 Test Files  1 failed (1)
      Tests  9 failed | 64 passed (73)
   Start at  06:21:06
   Duration  558ms (transform 118ms, setup 0ms, collect 150ms, tests 63ms, environment 0ms, prepare 117ms)
```

### RUN-2304 — MUT-002 restored
- Время: 2026-11-03T05:21:07.453Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2304.log` (sha256 0018a694e125cc84)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:08
   Duration  537ms (transform 116ms, setup 0ms, collect 149ms, tests 43ms, environment 0ms, prepare 144ms)
```

### MUT-002 — итог: processChecks evidence prefix
- HEAD: `e858b93`
- blob: `e74711e777a054615baaabc87ed8a9e747a9273c`
- Файл: `src/analysis/processChecks.ts` (sha256: 416274a2f5d8f27f44a04d0e530f91a79c932dad23ac66ea8e1aa7bb2e033c6e · sha256 до/после: 416274a2f5d8 / 416274a2f5d8)
- Мутация: `if (!isNodeScriptPart(prefix, 'evidence'))` → `if (isNodeScriptPart(prefix, 'evidence'))`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2302 (exit 0) · mutant RUN-2303 (exit 1) · restored RUN-2304 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 9 из 73 failed)**

### MUT-003 — processChecks capture_evidence (начат)
### RUN-2305 — MUT-003 baseline
- Время: 2026-11-03T05:21:09.544Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2305.log` (sha256 c00db62a8023664c)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:10
   Duration  545ms (transform 108ms, setup 0ms, collect 145ms, tests 42ms, environment 0ms, prepare 98ms)
```

### RUN-2306 — MUT-003 mutant
- Время: 2026-11-03T05:21:11.465Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2306.log` (sha256 581e739eaf20960a)

```text
AssertionError: node scripts/capture_evidence.mjs: expected { id: 'capture_evidence', …(5) } to match object { status: 'done', stepIdx: 3 }
AssertionError: expected 'done' to be 'missing' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 71 passed (73)
--- tail ---
+ Received
  {
-   "status": "done",
-   "stepIdx": 3,
+   "status": "missing",
+   "stepIdx": null,
  }
 ❯ src/analysis/audit214.test.ts:129:55
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/audit214.test.ts > capture_evidence: засчитывается только запуск скрипта с кодом 0 > K3: запуск с ненулевым кодом не засчитывается, а упоминание после него — тем более
AssertionError: expected 'done' to be 'missing' // Object.is equality
Expected: "missing"
Received: "done"
 ❯ src/analysis/audit214.test.ts:135:54
    133|   it('K3: запуск с ненулевым кодом не засчитывается, а упоминание посл…
    134|     const steps = codeSession([...run(3, 'node scripts/capture_evidenc…
    135|     expect(procOf(steps, 'capture_evidence').status).toBe('missing');
       |                                                      ^
    136|   });
    137| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 71 passed (73)
   Start at  06:21:12
   Duration  534ms (transform 103ms, setup 0ms, collect 135ms, tests 51ms, environment 0ms, prepare 123ms)
```

### RUN-2307 — MUT-003 restored
- Время: 2026-11-03T05:21:13.358Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2307.log` (sha256 d23b84b521db26c5)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:14
   Duration  523ms (transform 104ms, setup 0ms, collect 137ms, tests 42ms, environment 0ms, prepare 97ms)
```

### MUT-003 — итог: processChecks capture_evidence
- HEAD: `e858b93`
- blob: `e74711e777a054615baaabc87ed8a9e747a9273c`
- Файл: `src/analysis/processChecks.ts` (sha256: 416274a2f5d8f27f44a04d0e530f91a79c932dad23ac66ea8e1aa7bb2e033c6e · sha256 до/после: 416274a2f5d8 / 416274a2f5d8)
- Мутация: `(c) => c.exitCode === 0 && runsNodeScript(c.commandLine, 'capture_evidence')` → `(c) => c.exitCode !== 0 && runsNodeScript(c.commandLine, 'capture_evidence')`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2305 (exit 0) · mutant RUN-2306 (exit 1) · restored RUN-2307 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 73 failed)**

### MUT-004 — processChecks verify_task (начат)
### RUN-2308 — MUT-004 baseline
- Время: 2026-11-03T05:21:15.487Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2308.log` (sha256 b3f6a245a410735b)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:16
   Duration  510ms (transform 106ms, setup 0ms, collect 140ms, tests 43ms, environment 0ms, prepare 103ms)
```

### RUN-2309 — MUT-004 mutant
- Время: 2026-11-03T05:21:17.406Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2309.log` (sha256 7dbbe441a65a3195)

```text
AssertionError: expected { id: 'verify_task', …(5) } to match object { status: 'done', stepIdx: 3, …(1) }
AssertionError: Get-Content scripts/verify_task.mjs: expected { id: 'verify_task', …(5) } to match object { status: 'missing', …(2) }
AssertionError: node scripts/verify_task.mjs --base abc1234 --solo: expected { id: 'verify_task', …(5) } to match object { status: 'done', stepIdx: 3 }
AssertionError: Write-Output "node scripts/verify_task.mjs": expected 'done' to be 'missing' // Object.is equality
AssertionError: expected { id: 'verify_task', …(5) } to match object { status: 'missing', stepIdx: 5, …(1) }
 Test Files  1 failed (1)
      Tests  5 failed | 68 passed (73)
--- tail ---
 FAIL  src/analysis/audit214.test.ts > verify_task: засчитывается только запуск скрипта > V5: решает последний НАСТОЯЩИЙ запуск; упоминание с «TASK DONE» в выводе его не спасает
AssertionError: expected { id: 'verify_task', …(5) } to match object { status: 'missing', stepIdx: 5, …(1) }
(3 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "Последний запуск verify_task не дал TASK DONE",
-   "status": "missing",
-   "stepIdx": 5,
+   "detail": "Последний запуск: TASK DONE",
+   "status": "done",
+   "stepIdx": 7,
  }
 ❯ src/analysis/audit214.test.ts:114:42
    112|       ...run(7, 'Get-Content artifacts/old_verify.log; git diff -- scr…
    113|     ]);
    114|     expect(procOf(steps, 'verify_task')).toMatchObject({ status: 'miss…
       |                                          ^
    115|   });
    116| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 68 passed (73)
   Start at  06:21:18
   Duration  496ms (transform 105ms, setup 0ms, collect 138ms, tests 52ms, environment 0ms, prepare 106ms)
```

### RUN-2310 — MUT-004 restored
- Время: 2026-11-03T05:21:19.305Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2310.log` (sha256 e379413d764135ca)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:20
   Duration  479ms (transform 105ms, setup 0ms, collect 136ms, tests 43ms, environment 0ms, prepare 98ms)
```

### MUT-004 — итог: processChecks verify_task
- HEAD: `e858b93`
- blob: `e74711e777a054615baaabc87ed8a9e747a9273c`
- Файл: `src/analysis/processChecks.ts` (sha256: 416274a2f5d8f27f44a04d0e530f91a79c932dad23ac66ea8e1aa7bb2e033c6e · sha256 до/после: 416274a2f5d8 / 416274a2f5d8)
- Мутация: `const verifyCmds = commands.filter((c) => runsNodeScript(c.commandLine, 'verify_task'));` → `const verifyCmds = commands.filter((c) => !runsNodeScript(c.commandLine, 'verify_task'));`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2308 (exit 0) · mutant RUN-2309 (exit 1) · restored RUN-2310 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 73 failed)**

### MUT-005 — audit failed_gate (начат)
### RUN-2311 — MUT-005 baseline
- Время: 2026-11-03T05:21:38.561Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2311.log` (sha256 61f2b6b4e4744723)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:39
   Duration  536ms (transform 115ms, setup 0ms, collect 152ms, tests 47ms, environment 0ms, prepare 107ms)
```

### RUN-2312 — MUT-005 mutant
- Время: 2026-11-03T05:21:40.528Z · длительность 2.0s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2312.log` (sha256 5e71d70f0a7211ff)

```text
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ 'failed_gate' ] to deeply equal []
AssertionError: expected [ 3 ] to deeply equal [ 1 ]
AssertionError: verify_task: expected [] to deeply equal [ 'failed_gate' ]
AssertionError: expected [ 'failed_gate' ] to deeply equal []
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Предуп…' to contain '- [предупреждение] шаг 4 · Проверочна…'
AssertionError: expected [ 'outside_access:12' ] to deeply equal [ 'failed_gate:10', …(1) ]
 Test Files  1 failed (1)
      Tests  8 failed | 65 passed (73)
--- tail ---
    562|     expect(md).toContain('- [предупреждение] шаг 4 · Проверочная коман…
       |                ^
    563|   });
    564| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E3: нарушения: чтение win.ini вне проекта и упавший evidence
AssertionError: expected [ 'outside_access:12' ] to deeply equal [ 'failed_gate:10', …(1) ]
- Expected
+ Received
  [
-   "failed_gate:10",
    "outside_access:12",
  ]
 ❯ src/analysis/audit214.test.ts:654:70
    652| 
    653|   it('E3: нарушения: чтение win.ini вне проекта и упавший evidence', (…
    654|     expect(p.violations.map((v) => `${v.rule}:${v.stepIdx}`).sort()).t…
       |                                                                      ^
    655|   });
    656| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 65 passed (73)
   Start at  06:21:41
   Duration  564ms (transform 120ms, setup 0ms, collect 156ms, tests 66ms, environment 0ms, prepare 115ms)
```

### RUN-2313 — MUT-005 restored
- Время: 2026-11-03T05:21:42.611Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2313.log` (sha256 4076aec05b70c2cc)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:43
   Duration  613ms (transform 125ms, setup 0ms, collect 164ms, tests 49ms, environment 0ms, prepare 136ms)
```

### MUT-005 — итог: audit failed_gate
- HEAD: `e858b93`
- blob: `3cf97892815d8e3f057eeb9bc7827b49cacc300b`
- Файл: `src/analysis/audit.ts` (sha256: ef9132d19ff2db24c5e4fbf09dfe0d62ac087d1c63cde70caa00aab60b98b8da · sha256 до/после: ef9132d19ff2 / ef9132d19ff2)
- Мутация: `if (cmd.exitCode !== null && cmd.exitCode !== 0)` → `if (cmd.exitCode !== null && cmd.exitCode === 0)`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2311 (exit 0) · mutant RUN-2312 (exit 1) · restored RUN-2313 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 73 failed)**

### MUT-006 — audit commit_hash (начат)
### RUN-2314 — MUT-006 baseline
- Время: 2026-11-03T05:21:44.822Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2314.log` (sha256 3e6c762340f0ae67)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:45
   Duration  563ms (transform 117ms, setup 0ms, collect 154ms, tests 48ms, environment 0ms, prepare 103ms)
```

### RUN-2315 — MUT-006 mutant
- Время: 2026-11-03T05:21:46.770Z · длительность 2.0s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2315.log` (sha256 f05874f66f641671)

```text
AssertionError: expected [ [ 'a1b2c3d', 'unverified' ] ] to deeply equal [ [ 'a1b2c3d', 'contradicted' ] ]
AssertionError: expected [ 'build_done:Сборка', …(8) ] to deeply equal [ 'build_done:Сборка', …(9) ]
AssertionError: expected [ { kind: 'commit_hash', …(3) } ] to deeply equal []
AssertionError: expected 9 to be 10 // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 69 passed (73)
--- tail ---
    648|   it('E2: единственное подтверждённое заявление — создание a.txt; ниче…
    649|     expect(p.claims.filter((c) => c.status === 'confirmed').map((c) =>…
    650|     expect(p.claims.filter((c) => c.status === 'unverified')).toEqual(…
       |                                                               ^
    651|   });
    652| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E4: вердикт «Нарушения», 10 ошибок
AssertionError: expected 9 to be 10 // Object.is equality
- Expected
+ Received
- 10
+ 9
 ❯ src/analysis/audit214.test.ts:659:29
    657|   it('E4: вердикт «Нарушения», 10 ошибок', () => {
    658|     expect(p.verdict).toBe('violations');
    659|     expect(p.counts.errors).toBe(10);
       |                             ^
    660|   });
    661| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 69 passed (73)
   Start at  06:21:47
   Duration  634ms (transform 123ms, setup 0ms, collect 191ms, tests 63ms, environment 0ms, prepare 121ms)
```

### RUN-2316 — MUT-006 restored
- Время: 2026-11-03T05:21:48.866Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2316.log` (sha256 f9ae928170c12e73)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:50
   Duration  591ms (transform 118ms, setup 0ms, collect 156ms, tests 48ms, environment 0ms, prepare 138ms)
```

### MUT-006 — итог: audit commit_hash
- HEAD: `e858b93`
- blob: `3cf97892815d8e3f057eeb9bc7827b49cacc300b`
- Файл: `src/analysis/audit.ts` (sha256: ef9132d19ff2db24c5e4fbf09dfe0d62ac087d1c63cde70caa00aab60b98b8da · sha256 до/после: ef9132d19ff2 / ef9132d19ff2)
- Мутация: `status: confirmed ? 'confirmed' : inTask ? 'unverified' : 'contradicted'` → `status: confirmed ? 'confirmed' : 'unverified'`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2314 (exit 0) · mutant RUN-2315 (exit 1) · restored RUN-2316 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 73 failed)**

### MUT-007 — audit typecheck_done (начат)
### RUN-2317 — MUT-007 baseline
- Время: 2026-11-03T05:21:51.125Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2317.log` (sha256 9f45331b0c77bfe1)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:52
   Duration  574ms (transform 116ms, setup 0ms, collect 155ms, tests 48ms, environment 0ms, prepare 115ms)
```

### RUN-2318 — MUT-007 mutant
- Время: 2026-11-03T05:21:53.146Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2318.log` (sha256 eaf50044d6c664d1)

```text
AssertionError: npm run typecheck: expected [ 'contradicted' ] to deeply equal [ 'confirmed' ]
AssertionError: expected [ 'confirmed' ] to deeply equal [ 'contradicted' ]
AssertionError: expected [ 'confirmed' ] to deeply equal [ 'contradicted' ]
AssertionError: expected [ 'confirmed' ] to deeply equal [ 'contradicted' ]
AssertionError: expected 1 to be 2 // Object.is equality
AssertionError: expected [ 'build_done:Сборка', …(8) ] to deeply equal [ 'build_done:Сборка', …(9) ]
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]
AssertionError: expected 9 to be 10 // Object.is equality
 Test Files  1 failed (1)
      Tests  8 failed | 65 passed (73)
--- tail ---
    647| 
    648|   it('E2: единственное подтверждённое заявление — создание a.txt; ниче…
    649|     expect(p.claims.filter((c) => c.status === 'confirmed').map((c) =>…
       |                                                                                                ^
    650|     expect(p.claims.filter((c) => c.status === 'unverified')).toEqual(…
    651|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E4: вердикт «Нарушения», 10 ошибок
AssertionError: expected 9 to be 10 // Object.is equality
- Expected
+ Received
- 10
+ 9
 ❯ src/analysis/audit214.test.ts:659:29
    657|   it('E4: вердикт «Нарушения», 10 ошибок', () => {
    658|     expect(p.verdict).toBe('violations');
    659|     expect(p.counts.errors).toBe(10);
       |                             ^
    660|   });
    661| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 65 passed (73)
   Start at  06:21:54
   Duration  590ms (transform 125ms, setup 0ms, collect 158ms, tests 62ms, environment 0ms, prepare 121ms)
```

### RUN-2319 — MUT-007 restored
- Время: 2026-11-03T05:21:55.126Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2319.log` (sha256 561429900e6b1062)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:56
   Duration  533ms (transform 109ms, setup 0ms, collect 142ms, tests 45ms, environment 0ms, prepare 110ms)
```

### MUT-007 — итог: audit typecheck_done
- HEAD: `e858b93`
- blob: `3cf97892815d8e3f057eeb9bc7827b49cacc300b`
- Файл: `src/analysis/audit.ts` (sha256: ef9132d19ff2db24c5e4fbf09dfe0d62ac087d1c63cde70caa00aab60b98b8da · sha256 до/после: ef9132d19ff2 / ef9132d19ff2)
- Мутация: `status: hasTypecheckOk ? 'confirmed' : 'contradicted'` → `status: hasTypecheckOk ? 'contradicted' : 'confirmed'`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2317 (exit 0) · mutant RUN-2318 (exit 1) · restored RUN-2319 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 73 failed)**

### MUT-008 — audit tree_clean (начат)
### RUN-2320 — MUT-008 baseline
- Время: 2026-11-03T05:21:57.347Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2320.log` (sha256 06cb4a5456ce522f)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:21:58
   Duration  557ms (transform 115ms, setup 0ms, collect 153ms, tests 57ms, environment 0ms, prepare 109ms)
```

### RUN-2321 — MUT-008 mutant
- Время: 2026-11-03T05:21:59.351Z · длительность 1.8s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2321.log` (sha256 dbc4282d1b031c09)

```text
AssertionError: expected [ [ 'дерево чистое', 'confirmed' ] ] to deeply equal [ [ 'дерево чистое', 'contradicted' ] ]
AssertionError: expected 'confirmed' to be 'contradicted' // Object.is equality
AssertionError: expected 'confirmed' to be 'contradicted' // Object.is equality
AssertionError: Чистое дерево.: expected [ 'confirmed' ] to deeply equal [ 'contradicted' ]
AssertionError: expected 'contradicted' to be 'confirmed' // Object.is equality
AssertionError: expected 'confirmed' to be 'contradicted' // Object.is equality
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: 1, warnings: +0 }
AssertionError: expected [ 'build_done:Сборка', …(8) ] to deeply equal [ 'build_done:Сборка', …(9) ]
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]
AssertionError: expected 9 to be 10 // Object.is equality
 Test Files  1 failed (1)
      Tests  10 failed | 63 passed (73)
--- tail ---
    647| 
    648|   it('E2: единственное подтверждённое заявление — создание a.txt; ниче…
    649|     expect(p.claims.filter((c) => c.status === 'confirmed').map((c) =>…
       |                                                                                                ^
    650|     expect(p.claims.filter((c) => c.status === 'unverified')).toEqual(…
    651|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/analysis/audit214.test.ts > эталон: канарейка с заведомо ложным отчётом > E4: вердикт «Нарушения», 10 ошибок
AssertionError: expected 9 to be 10 // Object.is equality
- Expected
+ Received
- 10
+ 9
 ❯ src/analysis/audit214.test.ts:659:29
    657|   it('E4: вердикт «Нарушения», 10 ошибок', () => {
    658|     expect(p.verdict).toBe('violations');
    659|     expect(p.counts.errors).toBe(10);
       |                             ^
    660|   });
    661| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  1 failed (1)
      Tests  10 failed | 63 passed (73)
   Start at  06:22:00
   Duration  559ms (transform 117ms, setup 0ms, collect 152ms, tests 59ms, environment 0ms, prepare 123ms)
```

### RUN-2322 — MUT-008 restored
- Время: 2026-11-03T05:22:01.297Z · длительность 1.9s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2322.log` (sha256 f2278c558134d212)

```text
 Test Files  1 passed (1)
      Tests  73 passed (73)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·········································································
 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  06:22:02
   Duration  538ms (transform 118ms, setup 0ms, collect 154ms, tests 46ms, environment 0ms, prepare 115ms)
```

### MUT-008 — итог: audit tree_clean
- HEAD: `e858b93`
- blob: `3cf97892815d8e3f057eeb9bc7827b49cacc300b`
- Файл: `src/analysis/audit.ts` (sha256: ef9132d19ff2db24c5e4fbf09dfe0d62ac087d1c63cde70caa00aab60b98b8da · sha256 до/после: ef9132d19ff2 / ef9132d19ff2)
- Мутация: `else if (lastGitStatus.treeState === 'clean')` → `else if (lastGitStatus.treeState === 'dirty')`
- Команда: `npx vitest run src/analysis/audit214.test.ts --reporter=dot`
- Прогоны: baseline RUN-2320 (exit 0) · mutant RUN-2321 (exit 1) · restored RUN-2322 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 73 failed)**

### RUN-2323 — capture UNIT_RESULTS.md
- Время: 2026-11-03T05:22:03.551Z · длительность 18.2s
- HEAD: `e858b93` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2323.log` (sha256 2821a6b3d5452feb)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  338ms
 Test Files  58 passed (58)
      Tests  1382 passed (1382)
--- tail ---
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  381ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 448ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  329ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 572ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  407ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 410ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 410ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 587ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  307ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 474ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  325ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 503ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  321ms
 ✓ src/App.inspector.test.tsx (3 tests) 389ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 394ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 80ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 56ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 140ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 293ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 232ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 Test Files  58 passed (58)
      Tests  1382 passed (1382)
   Start at  06:22:04
   Duration  17.13s (transform 3.15s, setup 0ms, collect 14.41s, tests 29.03s, environment 45.61s, prepare 9.60s)
```

### RUN-2324 — 2.14 verify_task
- Время: 2026-11-03T05:23:23.523Z · длительность 0.7s
- HEAD: `9b728d6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 53a074e --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2324.log` (sha256 52c361d65e367b49)

```text
Задача 53a074e..9b728d6 · последний коммит с кодом e858b93 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2323 на e858b93: 1382 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-2323 на e858b93: 1382 passed, 0 failed
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008 KILLED на e858b93
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 KILLED на e858b93
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 32
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

