# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-02T04:13:57.872Z, HEAD `ac0926b`

### RUN-2188 — 2.12b typecheck
- Время: 2026-11-02T04:20:06.974Z · длительность 3.2s
- HEAD: `ac0926b` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2188.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2189 — 2.12b build
- Время: 2026-11-02T04:20:10.334Z · длительность 4.7s
- HEAD: `ac0926b` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 2
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2189.log` (sha256 c9f6a01c74ef7247)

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
dist/assets/index-C93fCU9a.js   323.55 kB │ gzip: 101.17 kB
✓ built in 1.07s
```

### RUN-2190 — 2.12b full test suite
- Время: 2026-11-02T04:20:15.187Z · длительность 17.9s
- HEAD: `ac0926b` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 2
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2190.log` (sha256 62bb4cf2868a80c7)

```text
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
--- tail ---
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  354ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 962ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 636ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  417ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 465ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  315ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 407ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 489ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  322ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 378ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 374ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 494ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  385ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 504ms
 ✓ src/App.inspector.test.tsx (3 tests) 388ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 75ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 179ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 338ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 290ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 51ms
 ✓ tests/themes.test.ts (31 tests) 19ms
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
   Start at  05:20:16
   Duration  16.81s (transform 2.85s, setup 0ms, collect 13.48s, tests 28.07s, environment 44.23s, prepare 9.27s)
```

### RUN-2191 — 2.12b typecheck on F
- Время: 2026-11-02T04:21:44.979Z · длительность 3.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2191.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2192 — 2.12b build on F
- Время: 2026-11-02T04:21:49.032Z · длительность 5.6s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2192.log` (sha256 4cc3007f9c42d402)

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
dist/assets/index-C93fCU9a.js   323.55 kB │ gzip: 101.17 kB
✓ built in 1.20s
```

### RUN-2193 — 2.12b full test suite on F
- Время: 2026-11-02T04:21:54.898Z · длительность 17.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2193.log` (sha256 eecc667eab093b74)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  311ms
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
--- tail ---
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 869ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  355ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 532ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  396ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 665ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  345ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 504ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 398ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 502ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  383ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 440ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 438ms
 ✓ src/App.inspector.test.tsx (3 tests) 348ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 403ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 379ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 73ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 47ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 163ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 282ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 308ms
 ✓ tests/themes.test.ts (31 tests) 22ms
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
   Start at  05:21:55
   Duration  16.71s (transform 3.65s, setup 0ms, collect 14.16s, tests 27.92s, environment 44.18s, prepare 9.23s)
```

### MUT-001 — 2.12b processChecks min mutations (начат)
### RUN-2194 — MUT-001 baseline
- Время: 2026-11-02T04:22:34.379Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2194.log` (sha256 edb70eeb7d03e949)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:35
   Duration  564ms (transform 114ms, setup 0ms, collect 144ms, tests 73ms, environment 0ms, prepare 121ms)
```

### RUN-2195 — MUT-001 mutant
- Время: 2026-11-02T04:22:36.453Z · длительность 2.4s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2195.log` (sha256 65eca2cb0509d2c1)

```text
AssertionError: expected 5 to be 4 // Object.is equality
AssertionError: expected { hash_check: 'done', …(11) } to deeply equal { hash_check: 'done', …(11) }
AssertionError: expected { errors: +0, warnings: 1 } to deeply equal { errors: +0, warnings: +0 }
AssertionError: expected { id: 'mutations', …(5) } to match object { …(2) }
AssertionError: gate_typecheck: expected [ 'gate_typecheck', 'mutations' ] to deeply equal [ 'gate_typecheck' ]
AssertionError: gate_cargo_fmt: expected [ 'gate_cargo_fmt', 'mutations' ] to deeply equal [ 'gate_cargo_fmt' ]
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(2) }
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(3) }
AssertionError: expected 'missing' to be 'done' // Object.is equality
AssertionError: src\App.css: expected 'missing' to be 'done' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(2) }
AssertionError: expected 'src/app.css: 4 из 5' to be 'src/app.css: 4 из 4' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'done', …(1) }
AssertionError: expected 'src/app.css: 0 из 5' to be 'src/app.css: 0 из 4' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'done', …(1) }
AssertionError: expected { errors: +0, warnings: 2 } to deeply equal { errors: +0, warnings: 1 }
AssertionError: expected { errors: +0, warnings: 2 } to deeply equal { errors: +0, warnings: 1 }
AssertionError: expected '## Процесс (2 из 9 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
 Test Files  1 failed (1)
      Tests  18 failed | 77 passed (95)
--- tail ---
  }
 ❯ src/analysis/processChecks.test.ts:554:22
    552|     const p = audit(session({ final: 'Готово, всё хорошо.' }));
    553|     expect(proc(p, 'report_sections')).toMatchObject({ status: 'missin…
    554|     expect(p.counts).toEqual({ errors: 0, warnings: 1 });
       |                      ^
    555|   });
    556|   it('T2: нет только «Не проверялось»', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/18]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X4: Markdown: заголовок со счётчиком и три вида строк
AssertionError: expected '## Процесс (2 из 9 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
Expected: "## Процесс (1 из 9 не выполнено)"
Received: "## Процесс (2 из 9 не выполнено)"
 ❯ src/analysis/processChecks.test.ts:588:20
    586|     const md = auditToMarkdown(audit(session({ hash: false })), { work…
    587|     const sec = md.slice(md.indexOf('## Процесс'), md.indexOf('## Проб…
    588|     expect(sec[0]).toBe('## Процесс (1 из 9 не выполнено)');
       |                    ^
    589|     expect(sec[1]).toBe('- ✘ [ошибка] Сверка хешей тестов верификатора…
    590|     expect(sec[2]).toBe('- ✔ Проверка типов через evidence (шаг 3) — З…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/18]⎯
 Test Files  1 failed (1)
      Tests  18 failed | 77 passed (95)
   Start at  05:22:37
   Duration  809ms (transform 148ms, setup 0ms, collect 178ms, tests 118ms, environment 0ms, prepare 184ms)
```

### RUN-2196 — MUT-001 restored
- Время: 2026-11-02T04:22:38.977Z · длительность 2.2s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2196.log` (sha256 1af60775dfabde78)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:40
   Duration  724ms (transform 142ms, setup 0ms, collect 182ms, tests 91ms, environment 0ms, prepare 143ms)
```

### MUT-001 — итог: 2.12b processChecks min mutations
- HEAD: `3e939b4`
- blob: `b320d86c0bdfcdfda2829f54fff646f600d75a3f`
- Файл: `src/analysis/processChecks.ts` (sha256: 5edc4ccbe89d4efaab2317b6641b3029bf155d9dc0afc8eb1686b787613815f9 · sha256 до/после: 5edc4ccbe89d / 5edc4ccbe89d)
- Мутация: `export const MIN_MUTATIONS_PER_FILE = 4;` → `export const MIN_MUTATIONS_PER_FILE = 5;`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2194 (exit 0) · mutant RUN-2195 (exit 1) · restored RUN-2196 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 18 из 95 failed)**

### MUT-002 — 2.12b processChecks hash stepIdx strict lt (начат)
### RUN-2197 — MUT-002 baseline
- Время: 2026-11-02T04:22:41.610Z · длительность 2.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2197.log` (sha256 39349d5815bd840c)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:43
   Duration  878ms (transform 169ms, setup 0ms, collect 219ms, tests 155ms, environment 0ms, prepare 188ms)
```

### RUN-2198 — MUT-002 mutant
- Время: 2026-11-02T04:22:44.462Z · длительность 2.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2198.log` (sha256 cfee0c40c59399e5)

```text
AssertionError: expected 'done' to be 'missing' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
···························x···································································
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/processChecks.test.ts > дополнительные границы > Z1: команда и запись в одном шаге — сверка «до записи» не засчитывается
AssertionError: expected 'done' to be 'missing' // Object.is equality
Expected: "missing"
Received: "done"
 ❯ src/analysis/processChecks.test.ts:228:53
    226|     w.tool_calls.push(call('hh', 'run_command', { CommandLine: 'Get-Fi…
    227|     steps.push(res(w.idx + 0.5, 'hh', `Hash ${H1}`));
    228|     expect(proc(audit(steps), 'hash_check').status).toBe('missing');
       |                                                     ^
    229|   });
    230|   it('Z2: два успешных запуска гейта — шаг первого', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  05:22:45
   Duration  607ms (transform 114ms, setup 0ms, collect 148ms, tests 75ms, environment 0ms, prepare 120ms)
```

### RUN-2199 — MUT-002 restored
- Время: 2026-11-02T04:22:46.637Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2199.log` (sha256 f50cb3255ef736bf)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:47
   Duration  588ms (transform 110ms, setup 0ms, collect 143ms, tests 74ms, environment 0ms, prepare 103ms)
```

### MUT-002 — итог: 2.12b processChecks hash stepIdx strict lt
- HEAD: `3e939b4`
- blob: `b320d86c0bdfcdfda2829f54fff646f600d75a3f`
- Файл: `src/analysis/processChecks.ts` (sha256: 5edc4ccbe89d4efaab2317b6641b3029bf155d9dc0afc8eb1686b787613815f9 · sha256 до/после: 5edc4ccbe89d / 5edc4ccbe89d)
- Мутация: `const eligibleCmds = commands.filter((c) => c.stepIdx < firstWriteStepIdx);` → `const eligibleCmds = commands.filter((c) => c.stepIdx <= firstWriteStepIdx);`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2197 (exit 0) · mutant RUN-2198 (exit 1) · restored RUN-2199 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 95 failed)**

### MUT-003 — 2.12b processChecks gate exitCode (начат)
### RUN-2200 — MUT-003 baseline
- Время: 2026-11-02T04:22:48.847Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2200.log` (sha256 3ce624e89011dcb1)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:50
   Duration  565ms (transform 122ms, setup 0ms, collect 158ms, tests 69ms, environment 0ms, prepare 121ms)
```

### RUN-2201 — MUT-003 mutant
- Время: 2026-11-02T04:22:50.830Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2201.log` (sha256 57bd4029604569c3)

```text
AssertionError: expected 'done' to be 'missing' // Object.is equality
AssertionError: expected { id: 'gate_build', …(5) } to match object { status: 'done', stepIdx: 82 }
AssertionError: expected 'done' to be 'missing' // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 92 passed (95)
--- tail ---
  }
 ❯ src/analysis/processChecks.test.ts:290:46
    288|     const steps = session({ build: false });
    289|     steps.push(cmd(80, 'b', ev('build', 'npm run build')), res(81, 'b'…
    290|     expect(proc(audit(steps), 'gate_build')).toMatchObject({ status: '…
       |                                              ^
    291|   });
    292|   it('Q5: слово из --label не делает команду гейтом', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/processChecks.test.ts > Rust > R6: cargo fmt с кодом выхода 1 (провал форматирования) не засчитывается
AssertionError: expected 'done' to be 'missing' // Object.is equality
Expected: "missing"
Received: "done"
 ❯ src/analysis/processChecks.test.ts:390:79
    388|     const extra = cargo(false, true, true);
    389|     extra.push(cmd(80, 'f', ev('fmt', 'cargo fmt --manifest-path src-t…
    390|     expect(proc(audit(session({ ...base, extra })), 'gate_cargo_fmt').…
       |                                                                               ^
    391|   });
    392| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 92 passed (95)
   Start at  05:22:52
   Duration  631ms (transform 116ms, setup 0ms, collect 155ms, tests 92ms, environment 0ms, prepare 117ms)
```

### RUN-2202 — MUT-003 restored
- Время: 2026-11-02T04:22:52.933Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2202.log` (sha256 d5d8276b91971342)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:54
   Duration  652ms (transform 130ms, setup 0ms, collect 165ms, tests 79ms, environment 0ms, prepare 143ms)
```

### MUT-003 — итог: 2.12b processChecks gate exitCode
- HEAD: `3e939b4`
- blob: `b320d86c0bdfcdfda2829f54fff646f600d75a3f`
- Файл: `src/analysis/processChecks.ts` (sha256: 5edc4ccbe89d4efaab2317b6641b3029bf155d9dc0afc8eb1686b787613815f9 · sha256 до/после: 5edc4ccbe89d / 5edc4ccbe89d)
- Мутация: `(c) => c.exitCode === 0 && evidenceInners(c.commandLine).some(matcher),` → `(c) => evidenceInners(c.commandLine).some(matcher),`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2200 (exit 0) · mutant RUN-2201 (exit 1) · restored RUN-2202 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 95 failed)**

### MUT-004 — 2.12b processChecks verify_task NOT DONE guard (начат)
### RUN-2203 — MUT-004 baseline
- Время: 2026-11-02T04:22:55.292Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2203.log` (sha256 31f63f3c85e376aa)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:22:56
   Duration  595ms (transform 122ms, setup 0ms, collect 154ms, tests 73ms, environment 0ms, prepare 119ms)
```

### RUN-2204 — MUT-004 mutant
- Время: 2026-11-02T04:22:57.357Z · длительность 2.2s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2204.log` (sha256 cd5e992ac1610d36)

```text
AssertionError: expected 'done' to be 'missing' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························x·······························································
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/processChecks.test.ts > дополнительные границы > Z5: verify_task: вывод с DONE и NOT DONE одновременно — не засчитывается
AssertionError: expected 'done' to be 'missing' // Object.is equality
Expected: "missing"
Received: "done"
 ❯ src/analysis/processChecks.test.ts:247:96
    245|   });
    246|   it('Z5: verify_task: вывод с DONE и NOT DONE одновременно — не засчи…
    247|     expect(proc(audit(session({ verify: 'TASK DONE\nTASK NOT DONE' }))…
       |                                                                                                ^
    248|   });
    249|   it('Z6: CSS/TSX вне src/ вёрсткой не считаются', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  05:22:58
   Duration  723ms (transform 164ms, setup 0ms, collect 202ms, tests 80ms, environment 0ms, prepare 164ms)
```

### RUN-2205 — MUT-004 restored
- Время: 2026-11-02T04:22:59.637Z · длительность 2.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2205.log` (sha256 616a77e386f8ec5f)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:00
   Duration  642ms (transform 132ms, setup 0ms, collect 166ms, tests 75ms, environment 0ms, prepare 141ms)
```

### MUT-004 — итог: 2.12b processChecks verify_task NOT DONE guard
- HEAD: `3e939b4`
- blob: `b320d86c0bdfcdfda2829f54fff646f600d75a3f`
- Файл: `src/analysis/processChecks.ts` (sha256: 5edc4ccbe89d4efaab2317b6641b3029bf155d9dc0afc8eb1686b787613815f9 · sha256 до/после: 5edc4ccbe89d / 5edc4ccbe89d)
- Мутация: `if (cleanOut.includes('TASK DONE') && !cleanOut.includes('NOT DONE')) {` → `if (cleanOut.includes('TASK DONE')) {`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2203 (exit 0) · mutant RUN-2204 (exit 1) · restored RUN-2205 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 95 failed)**

### MUT-005 — 2.12b audit taskText fallback (начат)
### RUN-2206 — MUT-005 baseline
- Время: 2026-11-02T04:23:23.311Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2206.log` (sha256 ce292b25822fb27d)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:24
   Duration  645ms (transform 128ms, setup 0ms, collect 162ms, tests 71ms, environment 0ms, prepare 123ms)
```

### RUN-2207 — MUT-005 mutant
- Время: 2026-11-02T04:23:25.406Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2207.log` (sha256 814e8aca1fbf2c6f)

```text
AssertionError: expected { hash_check: 'na', …(11) } to deeply equal { hash_check: 'done', …(11) }
AssertionError: expected { id: 'hash_check', …(5) } to match object { …(3) }
AssertionError: expected { id: 'hash_check', …(5) } to match object { status: 'missing', …(3) }
AssertionError: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected 'na' to be 'done' // Object.is equality
AssertionError: expected { id: 'hash_check', …(5) } to match object { status: 'missing', …(1) }
AssertionError: expected { id: 'hash_check', …(5) } to match object { status: 'done', …(1) }
AssertionError: expected 'Текст задания не передан' to be 'Сверено хешей: 1' // Object.is equality
AssertionError: expected { id: 'hash_check', …(5) } to match object { status: 'na', …(1) }
AssertionError: expected 'Нет сверки до первой записи в проект:…' to be 'Сверено хешей: 1' // Object.is equality
AssertionError: expected 'na' to be 'done' // Object.is equality
AssertionError: expected 'na' to be 'done' // Object.is equality
AssertionError: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected { errors: +0, warnings: 3 } to deeply equal { errors: 1, warnings: 3 }
AssertionError: expected '## Процесс (0 из 8 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Предуп…' to contain '- ✔ Сверка хешей тестов верификатора …'
AssertionError: expected { id: 'hash_check', …(5) } to deeply equal { id: 'hash_check', …(5) }
 Test Files  1 failed (1)
      Tests  17 failed | 78 passed (95)
--- tail ---
    597|     expect(md).toContain('- ✔ Сверка хешей тестов верификатора до нача…
       |                ^
    598|   });
    599|   it('X5b: Markdown: у невыполненного пункта с известным шагом номер ш…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X6: JSON: ключ process сразу после required, значения как в пакете
AssertionError: expected { id: 'hash_check', …(5) } to deeply equal { id: 'hash_check', …(5) }
- Expected
+ Received
  {
-   "detail": "Нет сверки до первой записи в проект: 9fcda918",
+   "detail": "Текст задания не передан",
    "id": "hash_check",
    "label": "Сверка хешей тестов верификатора до начала работы",
    "severity": "error",
-   "status": "missing",
+   "status": "na",
    "stepIdx": null,
  }
 ❯ src/analysis/processChecks.test.ts:611:26
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯
 Test Files  1 failed (1)
      Tests  17 failed | 78 passed (95)
   Start at  05:23:26
   Duration  590ms (transform 110ms, setup 0ms, collect 141ms, tests 94ms, environment 0ms, prepare 119ms)
```

### RUN-2208 — MUT-005 restored
- Время: 2026-11-02T04:23:27.448Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2208.log` (sha256 9f23ce7ea43043b2)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:28
   Duration  570ms (transform 128ms, setup 0ms, collect 165ms, tests 77ms, environment 0ms, prepare 108ms)
```

### MUT-005 — итог: 2.12b audit taskText fallback
- HEAD: `3e939b4`
- blob: `8d189f75d2d0abf3d0941f94a8d61b4000574dda`
- Файл: `src/analysis/audit.ts` (sha256: ec41d9458689c489d9bdc7bfd11bfe0ef3e517417ca6265f867ff274da4a1f1b · sha256 до/после: ec41d9458689 / ec41d9458689)
- Мутация: `typeof config.taskText === 'string' && config.taskText.trim() !== ''` → `typeof config.taskText === 'string' && config.taskText === '__never__'`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2206 (exit 0) · mutant RUN-2207 (exit 1) · restored RUN-2208 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 17 из 95 failed)**

### MUT-006 — 2.12b audit processChecks flag (начат)
### RUN-2209 — MUT-006 baseline
- Время: 2026-11-02T04:23:29.629Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2209.log` (sha256 84e966cef9d7ad06)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:30
   Duration  543ms (transform 121ms, setup 0ms, collect 154ms, tests 67ms, environment 0ms, prepare 121ms)
```

### RUN-2210 — MUT-006 mutant
- Время: 2026-11-02T04:23:31.529Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2210.log` (sha256 829b50f13e7fa1c4)

```text
AssertionError: expected [ { id: 'hash_check', …(5) }, …(11) ] to be null
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Чисто*…' not to contain '## Процесс'
AssertionError: expected undefined to deeply equal [ 'hash_check', …(11) ]
AssertionError: expected Set{} to deeply equal Set{ 'na' }
AssertionError: expected {} to deeply equal { hash_check: 'done', …(11) }
AssertionError: expected [ undefined, undefined, undefined ] to deeply equal [ 'done', 'done', 'done' ]
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: 1, warnings: 3 }
AssertionError: expected 301 to be less than -1
AssertionError: expected undefined to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Чисто*…' to contain '- ✘ [предупреждение] Замеры интерфейс…'
AssertionError: expected 'findings' to be 'process' // Object.is equality
 Test Files  1 failed (1)
      Tests  85 failed | 10 passed (95)
--- tail ---
       |                ^
    597|     expect(md).toContain('- ✔ Сверка хешей тестов верификатора до нача…
    598|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[83/85]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X5b: Markdown: у невыполненного пункта с известным шагом номер шага указан
Error: нет проверки verify_task
 ❯ proc src/analysis/processChecks.test.ts:70:17
     68| const proc = (p: AuditPacket, id: string) => {
     69|   const r = p.process?.find((x) => x.id === id);
     70|   if (!r) throw new Error(`нет проверки ${id}`);
       |                 ^
     71|   return r;
     72| };
 ❯ src/analysis/processChecks.test.ts:601:15
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[84/85]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X6: JSON: ключ process сразу после required, значения как в пакете
AssertionError: expected 'findings' to be 'process' // Object.is equality
Expected: "process"
Received: "findings"
 ❯ src/analysis/processChecks.test.ts:609:48
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[85/85]⎯
 Test Files  1 failed (1)
      Tests  85 failed | 10 passed (95)
   Start at  05:23:32
   Duration  558ms (transform 121ms, setup 0ms, collect 152ms, tests 76ms, environment 0ms, prepare 107ms)
```

### RUN-2211 — MUT-006 restored
- Время: 2026-11-02T04:23:33.458Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2211.log` (sha256 f87665102ad9254c)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:34
   Duration  543ms (transform 105ms, setup 0ms, collect 137ms, tests 62ms, environment 0ms, prepare 105ms)
```

### MUT-006 — итог: 2.12b audit processChecks flag
- HEAD: `3e939b4`
- blob: `8d189f75d2d0abf3d0941f94a8d61b4000574dda`
- Файл: `src/analysis/audit.ts` (sha256: ec41d9458689c489d9bdc7bfd11bfe0ef3e517417ca6265f867ff274da4a1f1b · sha256 до/после: ec41d9458689 / ec41d9458689)
- Мутация: `const process: ProcessCheck[] | null = config.processChecks` → `const process: ProcessCheck[] | null = !config.processChecks`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2209 (exit 0) · mutant RUN-2210 (exit 1) · restored RUN-2211 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 85 из 95 failed)**

### MUT-007 — 2.12b audit processErrors count (начат)
### RUN-2212 — MUT-007 baseline
- Время: 2026-11-02T04:23:35.641Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2212.log` (sha256 c651470443c3a1c8)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:36
   Duration  516ms (transform 102ms, setup 0ms, collect 130ms, tests 63ms, environment 0ms, prepare 101ms)
```

### RUN-2213 — MUT-007 mutant
- Время: 2026-11-02T04:23:37.456Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2213.log` (sha256 6034fa5bf190e8c2)

```text
AssertionError: expected 0 to be greater than 0
AssertionError: expected +0 to be 1 // Object.is equality
AssertionError: gate_typecheck: expected +0 to be 1 // Object.is equality
AssertionError: expected +0 to be 1 // Object.is equality
AssertionError: expected { errors: +0, warnings: 3 } to deeply equal { errors: 1, warnings: 3 }
 Test Files  1 failed (1)
      Tests  5 failed | 90 passed (95)
--- tail ---
       |                             ^
    406|   });
    407|   it('M3: ровно четыре — достаточно; пять тоже', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X1: счётчики складываются из нескольких нарушений процесса: ошибки и предупреждения вместе
AssertionError: expected { errors: +0, warnings: 3 } to deeply equal { errors: 1, warnings: 3 }
- Expected
+ Received
  {
-   "errors": 1,
+   "errors": 0,
    "warnings": 3,
  }
 ❯ src/analysis/processChecks.test.ts:573:22
    571|   it('X1: счётчики складываются из нескольких нарушений процесса: ошиб…
    572|     const p = audit(session({ hash: false, muts: ['src/App.css'], ui: …
    573|     expect(p.counts).toEqual({ errors: 1, warnings: 3 });
       |                      ^
    574|     expect(p.verdict).toBe('violations');
    575|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 90 passed (95)
   Start at  05:23:38
   Duration  501ms (transform 104ms, setup 0ms, collect 133ms, tests 69ms, environment 0ms, prepare 99ms)
```

### RUN-2214 — MUT-007 restored
- Время: 2026-11-02T04:23:39.232Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2214.log` (sha256 0e5278079a291504)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:40
   Duration  534ms (transform 129ms, setup 0ms, collect 165ms, tests 60ms, environment 0ms, prepare 105ms)
```

### MUT-007 — итог: 2.12b audit processErrors count
- HEAD: `3e939b4`
- blob: `8d189f75d2d0abf3d0941f94a8d61b4000574dda`
- Файл: `src/analysis/audit.ts` (sha256: ec41d9458689c489d9bdc7bfd11bfe0ef3e517417ca6265f867ff274da4a1f1b · sha256 до/после: ec41d9458689 / ec41d9458689)
- Мутация: `: process.filter((p) => p.status === 'missing' && p.severity === 'error').length;` → `: 0;`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2212 (exit 0) · mutant RUN-2213 (exit 1) · restored RUN-2214 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 95 failed)**

### MUT-008 — 2.12b audit processWarnings count (начат)
### RUN-2215 — MUT-008 baseline
- Время: 2026-11-02T04:23:41.238Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2215.log` (sha256 b0d360982df53287)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:42
   Duration  496ms (transform 103ms, setup 0ms, collect 133ms, tests 68ms, environment 0ms, prepare 97ms)
```

### RUN-2216 — MUT-008 mutant
- Время: 2026-11-02T04:23:43.011Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2216.log` (sha256 fdd42981df27ad7f)

```text
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: +0, warnings: 1 }
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: +0, warnings: 1 }
AssertionError: expected { errors: +0, warnings: +0 } to deeply equal { errors: +0, warnings: 1 }
AssertionError: expected { errors: 1, warnings: +0 } to deeply equal { errors: 1, warnings: 3 }
 Test Files  1 failed (1)
      Tests  4 failed | 91 passed (95)
--- tail ---
       |                      ^
    555|   });
    556|   it('T2: нет только «Не проверялось»', () => {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X1: счётчики складываются из нескольких нарушений процесса: ошибки и предупреждения вместе
AssertionError: expected { errors: 1, warnings: +0 } to deeply equal { errors: 1, warnings: 3 }
- Expected
+ Received
  {
    "errors": 1,
-   "warnings": 3,
+   "warnings": 0,
  }
 ❯ src/analysis/processChecks.test.ts:573:22
    571|   it('X1: счётчики складываются из нескольких нарушений процесса: ошиб…
    572|     const p = audit(session({ hash: false, muts: ['src/App.css'], ui: …
    573|     expect(p.counts).toEqual({ errors: 1, warnings: 3 });
       |                      ^
    574|     expect(p.verdict).toBe('violations');
    575|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 91 passed (95)
   Start at  05:23:44
   Duration  574ms (transform 112ms, setup 0ms, collect 144ms, tests 93ms, environment 0ms, prepare 99ms)
```

### RUN-2217 — MUT-008 restored
- Время: 2026-11-02T04:23:44.974Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2217.log` (sha256 22a453e390a6f095)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:23:46
   Duration  536ms (transform 111ms, setup 0ms, collect 140ms, tests 60ms, environment 0ms, prepare 108ms)
```

### MUT-008 — итог: 2.12b audit processWarnings count
- HEAD: `3e939b4`
- blob: `8d189f75d2d0abf3d0941f94a8d61b4000574dda`
- Файл: `src/analysis/audit.ts` (sha256: ec41d9458689c489d9bdc7bfd11bfe0ef3e517417ca6265f867ff274da4a1f1b · sha256 до/после: ec41d9458689 / ec41d9458689)
- Мутация: `: process.filter((p) => p.status === 'missing' && p.severity === 'warning').length;` → `: 0;`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2215 (exit 0) · mutant RUN-2216 (exit 1) · restored RUN-2217 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 95 failed)**

### MUT-009 — 2.12b auditExport json process key (начат)
### RUN-2218 — MUT-009 baseline
- Время: 2026-11-02T04:24:02.066Z · длительность 2.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2218.log` (sha256 55a3529cc79c1971)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:03
   Duration  639ms (transform 124ms, setup 0ms, collect 162ms, tests 94ms, environment 0ms, prepare 124ms)
```

### RUN-2219 — MUT-009 mutant
- Время: 2026-11-02T04:24:04.253Z · длительность 2.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2219.log` (sha256 cd7a119b7d6ba9ad)

```text
AssertionError: expected [ 'schema', 'sessionId', …(16) ] to not include 'process'
AssertionError: expected 'findings' to be 'process' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 93 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
······x······················································································x·
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/processChecks.test.ts > включение проверки > O2: выключенная проверка не попадает в отчёты: нет раздела «Процесс» и ключа process
AssertionError: expected [ 'schema', 'sessionId', …(16) ] to not include 'process'
 ❯ src/analysis/processChecks.test.ts:108:98
    106|     const p = buildAuditPacket(session(), { workspaceRoot: ROOT });
    107|     expect(auditToMarkdown(p, { workspaceRoot: ROOT, sessionId: 's' })…
    108|     expect(Object.keys(JSON.parse(auditToJson(p, { workspaceRoot: ROOT…
       |                                                                                                  ^
    109|   });
    110|   it('O3: включённая проверка возвращает все 12 пунктов в фиксированно…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X6: JSON: ключ process сразу после required, значения как в пакете
AssertionError: expected 'findings' to be 'process' // Object.is equality
Expected: "process"
Received: "findings"
 ❯ src/analysis/processChecks.test.ts:609:48
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 93 passed (95)
   Start at  05:24:05
   Duration  689ms (transform 128ms, setup 0ms, collect 162ms, tests 96ms, environment 0ms, prepare 121ms)
```

### RUN-2220 — MUT-009 restored
- Время: 2026-11-02T04:24:06.502Z · длительность 2.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2220.log` (sha256 9bf44fce297f660e)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:07
   Duration  558ms (transform 114ms, setup 0ms, collect 141ms, tests 66ms, environment 0ms, prepare 118ms)
```

### MUT-009 — итог: 2.12b auditExport json process key
- HEAD: `3e939b4`
- blob: `f51c6314c9218ab59a1cb6da1c152c90ddad5067`
- Файл: `src/analysis/auditExport.ts` (sha256: dfce9b55b0162fee9121743496cd8e405e85a25de508520c3ad25ac80db1ae28 · sha256 до/после: dfce9b55b016 / dfce9b55b016)
- Мутация: `...(packet.process !== null ? { process: packet.process } : {}),` → `...(packet.process === null ? { process: packet.process } : {}),`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2218 (exit 0) · mutant RUN-2219 (exit 1) · restored RUN-2220 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 95 failed)**

### MUT-010 — 2.12b auditExport md missingCount (начат)
### RUN-2221 — MUT-010 baseline
- Время: 2026-11-02T04:24:08.854Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2221.log` (sha256 7389b5af843596c7)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:09
   Duration  504ms (transform 104ms, setup 0ms, collect 132ms, tests 60ms, environment 0ms, prepare 105ms)
```

### RUN-2222 — MUT-010 mutant
- Время: 2026-11-02T04:24:10.656Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2222.log` (sha256 c4e9765d6c73155c)

```text
AssertionError: expected '## Процесс (0 из 9 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··························································································x····
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X4: Markdown: заголовок со счётчиком и три вида строк
AssertionError: expected '## Процесс (0 из 9 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
Expected: "## Процесс (1 из 9 не выполнено)"
Received: "## Процесс (0 из 9 не выполнено)"
 ❯ src/analysis/processChecks.test.ts:588:20
    586|     const md = auditToMarkdown(audit(session({ hash: false })), { work…
    587|     const sec = md.slice(md.indexOf('## Процесс'), md.indexOf('## Проб…
    588|     expect(sec[0]).toBe('## Процесс (1 из 9 не выполнено)');
       |                    ^
    589|     expect(sec[1]).toBe('- ✘ [ошибка] Сверка хешей тестов верификатора…
    590|     expect(sec[2]).toBe('- ✔ Проверка типов через evidence (шаг 3) — З…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  05:24:11
   Duration  508ms (transform 99ms, setup 0ms, collect 129ms, tests 68ms, environment 0ms, prepare 101ms)
```

### RUN-2223 — MUT-010 restored
- Время: 2026-11-02T04:24:12.503Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2223.log` (sha256 83935ac41b2d380b)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:13
   Duration  545ms (transform 109ms, setup 0ms, collect 145ms, tests 73ms, environment 0ms, prepare 121ms)
```

### MUT-010 — итог: 2.12b auditExport md missingCount
- HEAD: `3e939b4`
- blob: `f51c6314c9218ab59a1cb6da1c152c90ddad5067`
- Файл: `src/analysis/auditExport.ts` (sha256: dfce9b55b0162fee9121743496cd8e405e85a25de508520c3ad25ac80db1ae28 · sha256 до/после: dfce9b55b016 / dfce9b55b016)
- Мутация: `const missingCount = packet.process.filter((p) => p.status === 'missing').length;` → `const missingCount = 0;`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2221 (exit 0) · mutant RUN-2222 (exit 1) · restored RUN-2223 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 95 failed)**

### MUT-011 — 2.12b auditExport md applicableCount (начат)
### RUN-2224 — MUT-011 baseline
- Время: 2026-11-02T04:24:14.602Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2224.log` (sha256 6830ac2e3d2c5727)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:15
   Duration  533ms (transform 108ms, setup 0ms, collect 140ms, tests 63ms, environment 0ms, prepare 112ms)
```

### RUN-2225 — MUT-011 mutant
- Время: 2026-11-02T04:24:16.465Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2225.log` (sha256 45d3c3b8113dd6b0)

```text
AssertionError: expected '## Процесс (1 из 12 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··························································································x····
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/processChecks.test.ts > итог и отчёты > X4: Markdown: заголовок со счётчиком и три вида строк
AssertionError: expected '## Процесс (1 из 12 не выполнено)' to be '## Процесс (1 из 9 не выполнено)' // Object.is equality
Expected: "## Процесс (1 из 9 не выполнено)"
Received: "## Процесс (1 из 12 не выполнено)"
 ❯ src/analysis/processChecks.test.ts:588:20
    586|     const md = auditToMarkdown(audit(session({ hash: false })), { work…
    587|     const sec = md.slice(md.indexOf('## Процесс'), md.indexOf('## Проб…
    588|     expect(sec[0]).toBe('## Процесс (1 из 9 не выполнено)');
       |                    ^
    589|     expect(sec[1]).toBe('- ✘ [ошибка] Сверка хешей тестов верификатора…
    590|     expect(sec[2]).toBe('- ✔ Проверка типов через evidence (шаг 3) — З…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  05:24:17
   Duration  521ms (transform 102ms, setup 0ms, collect 131ms, tests 68ms, environment 0ms, prepare 97ms)
```

### RUN-2226 — MUT-011 restored
- Время: 2026-11-02T04:24:18.327Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2226.log` (sha256 8c364b4e28d2b908)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:19
   Duration  512ms (transform 106ms, setup 0ms, collect 138ms, tests 63ms, environment 0ms, prepare 109ms)
```

### MUT-011 — итог: 2.12b auditExport md applicableCount
- HEAD: `3e939b4`
- blob: `f51c6314c9218ab59a1cb6da1c152c90ddad5067`
- Файл: `src/analysis/auditExport.ts` (sha256: dfce9b55b0162fee9121743496cd8e405e85a25de508520c3ad25ac80db1ae28 · sha256 до/после: dfce9b55b016 / dfce9b55b016)
- Мутация: `const applicableCount = packet.process.filter((p) => p.status !== 'na').length;` → `const applicableCount = packet.process.length;`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2224 (exit 0) · mutant RUN-2225 (exit 1) · restored RUN-2226 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 95 failed)**

### MUT-012 — 2.12b auditExport md severity label (начат)
### RUN-2227 — MUT-012 baseline
- Время: 2026-11-02T04:24:20.344Z · длительность 1.7s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2227.log` (sha256 3d7e6084ae51cf04)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:21
   Duration  497ms (transform 106ms, setup 0ms, collect 134ms, tests 64ms, environment 0ms, prepare 106ms)
```

### RUN-2228 — MUT-012 mutant
- Время: 2026-11-02T04:24:22.178Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2228.log` (sha256 a2b74f846882fe9d)

```text
AssertionError: expected '# Аудит сессии s\n\nВердикт: **Предуп…' to contain '- ✘ [предупреждение] Замеры интерфейс…'
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
--- tail ---
+ ## Прогоны тестов (1)
+ - шаг 10 · прошло 1177, упало 0, пропущено 0
+
+ ## Коммиты (0)
+ — нет —
+
+ ## Финальный ответ агента
+ > Итог: 1177 passed.
+ > ### Не проверялось
+ > - cargo tauri dev
+ > ### Вне репозитория
+ > - Ничего.
+
 ❯ src/analysis/processChecks.test.ts:596:16
    594|   it('X5: Markdown: предупреждение подписано «предупреждение», шаг в с…
    595|     const md = auditToMarkdown(audit(session({ ui: null })), { workspa…
    596|     expect(md).toContain('- ✘ [предупреждение] Замеры интерфейса в све…
       |                ^
    597|     expect(md).toContain('- ✔ Сверка хешей тестов верификатора до нача…
    598|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  05:24:23
   Duration  553ms (transform 106ms, setup 0ms, collect 135ms, tests 79ms, environment 0ms, prepare 105ms)
```

### RUN-2229 — MUT-012 restored
- Время: 2026-11-02T04:24:24.089Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2229.log` (sha256 e928dfed26e350c6)

```text
 Test Files  1 passed (1)
      Tests  95 passed (95)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
·······························································································
 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  05:24:25
   Duration  554ms (transform 105ms, setup 0ms, collect 133ms, tests 62ms, environment 0ms, prepare 114ms)
```

### MUT-012 — итог: 2.12b auditExport md severity label
- HEAD: `3e939b4`
- blob: `f51c6314c9218ab59a1cb6da1c152c90ddad5067`
- Файл: `src/analysis/auditExport.ts` (sha256: dfce9b55b0162fee9121743496cd8e405e85a25de508520c3ad25ac80db1ae28 · sha256 до/после: dfce9b55b016 / dfce9b55b016)
- Мутация: `const sev = p.severity === 'error' ? 'ошибка' : 'предупреждение';` → `const sev = 'ошибка';`
- Команда: `npx vitest run src/analysis/processChecks.test.ts --reporter=dot`
- Прогоны: baseline RUN-2227 (exit 0) · mutant RUN-2228 (exit 1) · restored RUN-2229 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 95 failed)**

### MUT-013 — 2.12b auditCli default process false (начат)
### RUN-2230 — MUT-013 baseline
- Время: 2026-11-02T04:25:01.867Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2230.log` (sha256 142021293c382577)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:03
   Duration  540ms (transform 107ms, setup 0ms, collect 137ms, tests 50ms, environment 0ms, prepare 122ms)
```

### RUN-2231 — MUT-013 mutant
- Время: 2026-11-02T04:25:03.871Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2231.log` (sha256 d21e7972b09aa662)

```text
AssertionError: expected { source: { kind: 'db', …(1) }, …(9) } to deeply equal { source: { kind: 'db', …(1) }, …(9) }
AssertionError: expected { source: { kind: 'db', …(1) }, …(9) } to deeply equal { source: { kind: 'db', …(1) }, …(9) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected '# Аудит сессии sid\n\nВердикт: **Нару…' to be '# Аудит сессии sid\n\nВердикт: **Нару…' // Object.is equality
AssertionError: expected '{\n  "schema": "aoi.audit.v1",\n  "se…' to be '{\n  "schema": "aoi.audit.v1",\n  "se…' // Object.is equality
AssertionError: expected '# Аудит сессии sid\n\nВердикт: **Нару…' to be '# Аудит сессии sid\n\nВердикт: **Нару…' // Object.is equality
AssertionError: expected '# Аудит сессии sid\n\nВердикт: **Нару…' not to contain '## Процесс'
+ - [ошибка] шаг 59 · Ошибка инструмента view_file — declaring permissions: cortex tool view_file: convert tool call for permissions: model output error: invalid tool call error (invalid_args) failed to read file: GetFileAttributesEx f:/AI/Antigravity/n…
 Test Files  1 failed (1)
      Tests  7 failed | 39 passed (46)
--- tail ---
+ > ---
+ > 
+ > ### 3. Результаты проверки каждого инструмента
+ > 
+ > 1.  **Создание, редактирование, чтение и удаление файла:**
+ >     *   Создан файл `test_sandbox_capability.txt` через [`write_to_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Отредактирован через [`replace_file_content`](file:///f:/AI/Antigravity/test_sandbox_capability.txt) (добавлен проверочный токен).
+ >     *   Прочитан через [`view_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Удалён через терминал `Remove-Item` — рабочее дерево осталось в исходном чистом состоянии.
+ > 2.  **Поиск по шаблону и внутри файлов:**
+ >     *   Шаблон: найдены все `.md` файлы в корне через `Get-ChildItem -Filter "*.md"`.
+ >   …
+
 ❯ src/analysis/auditCli.test.ts:233:30
    231|   });
    232|   it('R17: без --process в отчёте нет процесса', () => {
    233|     expect(run().stdout).not.toContain('## Процесс');
       |                              ^
    234|     expect(JSON.parse(run({ format: 'json' }).stdout)).not.toHavePrope…
    235|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 39 passed (46)
   Start at  05:25:05
   Duration  642ms (transform 120ms, setup 0ms, collect 145ms, tests 89ms, environment 0ms, prepare 111ms)
```

### RUN-2232 — MUT-013 restored
- Время: 2026-11-02T04:25:05.976Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2232.log` (sha256 bda5f3dbb9c74329)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:07
   Duration  543ms (transform 101ms, setup 0ms, collect 129ms, tests 48ms, environment 0ms, prepare 125ms)
```

### MUT-013 — итог: 2.12b auditCli default process false
- HEAD: `3e939b4`
- blob: `1066da0136b1b7e6ebb0c36a8a3cec01cf802590`
- Файл: `src/analysis/auditCli.ts` (sha256: 3c21d3b62b163bd29f8c9e04f263c5670fb7a37fb14306c31705459a3b28e1c3 · sha256 до/после: 3c21d3b62b16 / 3c21d3b62b16)
- Мутация: `let processFlag = false;` → `let processFlag = true;`
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Прогоны: baseline RUN-2230 (exit 0) · mutant RUN-2231 (exit 1) · restored RUN-2232 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 46 failed)**

### MUT-014 — 2.12b auditCli process no value error (начат)
### RUN-2233 — MUT-014 baseline
- Время: 2026-11-02T04:25:08.104Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2233.log` (sha256 a18fe75bf58de785)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:09
   Duration  544ms (transform 101ms, setup 0ms, collect 126ms, tests 46ms, environment 0ms, prepare 96ms)
```

### RUN-2234 — MUT-014 mutant
- Время: 2026-11-02T04:25:10.065Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2234.log` (sha256 c0be91c374392727)

```text
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
···················x··························
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/auditCli.test.ts > parseCliArgs > A18: --process не принимает значение
Error: ожидалась ошибка, получено {"kind":"ok","args":{"source":{"kind":"db","path":"s.db"},"root":null,"allowPush":false,"process":true,"allowOutside":[],"require":[],"requireFile":null,"promptFile":null,"format":"md","out":null}}
 ❯ err src/analysis/auditCli.test.ts:21:33
     19| const err = (argv: string[]): string => {
     20|   const r = parseCliArgs(argv);
     21|   if (r.kind !== 'error') throw new Error(`ожидалась ошибка, получено …
       |                                 ^
     22|   return r.message;
     23| };
 ❯ src/analysis/auditCli.test.ts:111:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  05:25:11
   Duration  532ms (transform 103ms, setup 0ms, collect 132ms, tests 52ms, environment 0ms, prepare 111ms)
```

### RUN-2235 — MUT-014 restored
- Время: 2026-11-02T04:25:12.021Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2235.log` (sha256 2a7f8e1d773317e3)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:13
   Duration  542ms (transform 107ms, setup 0ms, collect 135ms, tests 48ms, environment 0ms, prepare 126ms)
```

### MUT-014 — итог: 2.12b auditCli process no value error
- HEAD: `3e939b4`
- blob: `1066da0136b1b7e6ebb0c36a8a3cec01cf802590`
- Файл: `src/analysis/auditCli.ts` (sha256: 3c21d3b62b163bd29f8c9e04f263c5670fb7a37fb14306c31705459a3b28e1c3 · sha256 до/после: 3c21d3b62b16 / 3c21d3b62b16)
- Мутация: `return { kind: 'error', message: 'Параметр --process не принимает значение' };` → `processFlag = true; continue;`
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Прогоны: baseline RUN-2233 (exit 0) · mutant RUN-2234 (exit 1) · restored RUN-2235 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 46 failed)**

### MUT-015 — 2.12b auditCli enable processChecks (начат)
### RUN-2236 — MUT-015 baseline
- Время: 2026-11-02T04:25:14.213Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2236.log` (sha256 d07e7405404008b1)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:15
   Duration  585ms (transform 105ms, setup 0ms, collect 135ms, tests 50ms, environment 0ms, prepare 115ms)
```

### RUN-2237 — MUT-015 mutant
- Время: 2026-11-02T04:25:16.225Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2237.log` (sha256 8e6aae5101afed6c)

```text
AssertionError: expected '# Аудит сессии sid\n\nВердикт: **Нару…' to contain '## Процесс ('
+ - [ошибка] шаг 59 · Ошибка инструмента view_file — declaring permissions: cortex tool view_file: convert tool call for permissions: model output error: invalid tool call error (invalid_args) failed to read file: GetFileAttributesEx f:/AI/Antigravity/n…
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
--- tail ---
+ > ---
+ > 
+ > ### 3. Результаты проверки каждого инструмента
+ > 
+ > 1.  **Создание, редактирование, чтение и удаление файла:**
+ >     *   Создан файл `test_sandbox_capability.txt` через [`write_to_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Отредактирован через [`replace_file_content`](file:///f:/AI/Antigravity/test_sandbox_capability.txt) (добавлен проверочный токен).
+ >     *   Прочитан через [`view_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Удалён через терминал `Remove-Item` — рабочее дерево осталось в исходном чистом состоянии.
+ > 2.  **Поиск по шаблону и внутри файлов:**
+ >     *   Шаблон: найдены все `.md` файлы в корне через `Get-ChildItem -Filter "*.md"`.
+ >   …
+
 ❯ src/analysis/auditCli.test.ts:239:28
    237|     const h = 'ab'.repeat(32);
    238|     const without = run({ process: true });
    239|     expect(without.stdout).toContain('## Процесс (');
       |                            ^
    240|     expect(without.stdout).toContain('Текст задания не передан');
    241|     const withText = run({ process: true }, { promptText: `Хеш ${h}` }…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  05:25:17
   Duration  544ms (transform 112ms, setup 0ms, collect 140ms, tests 58ms, environment 0ms, prepare 125ms)
```

### RUN-2238 — MUT-015 restored
- Время: 2026-11-02T04:25:18.162Z · длительность 1.8s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2238.log` (sha256 c01f5854b90e6261)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:19
   Duration  523ms (transform 108ms, setup 0ms, collect 136ms, tests 47ms, environment 0ms, prepare 116ms)
```

### MUT-015 — итог: 2.12b auditCli enable processChecks
- HEAD: `3e939b4`
- blob: `1066da0136b1b7e6ebb0c36a8a3cec01cf802590`
- Файл: `src/analysis/auditCli.ts` (sha256: 3c21d3b62b163bd29f8c9e04f263c5670fb7a37fb14306c31705459a3b28e1c3 · sha256 до/после: 3c21d3b62b16 / 3c21d3b62b16)
- Мутация: `config.processChecks = true;` → `config.processChecks = false;`
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Прогоны: baseline RUN-2236 (exit 0) · mutant RUN-2237 (exit 1) · restored RUN-2238 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 46 failed)**

### MUT-016 — 2.12b auditCli pass promptText as taskText (начат)
### RUN-2239 — MUT-016 baseline
- Время: 2026-11-02T04:25:20.241Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2239.log` (sha256 5238d8f052316b69)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:21
   Duration  572ms (transform 115ms, setup 0ms, collect 141ms, tests 51ms, environment 0ms, prepare 125ms)
```

### RUN-2240 — MUT-016 mutant
- Время: 2026-11-02T04:25:22.269Z · длительность 2.0s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2240.log` (sha256 16d7d835ced00e80)

```text
AssertionError: expected '# Аудит сессии sid\n\nВердикт: **Нару…' not to contain 'Текст задания не передан'
+ - [ошибка] шаг 59 · Ошибка инструмента view_file — declaring permissions: cortex tool view_file: convert tool call for permissions: model output error: invalid tool call error (invalid_args) failed to read file: GetFileAttributesEx f:/AI/Antigravity/n…
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
--- tail ---
+ > ---
+ > 
+ > ### 3. Результаты проверки каждого инструмента
+ > 
+ > 1.  **Создание, редактирование, чтение и удаление файла:**
+ >     *   Создан файл `test_sandbox_capability.txt` через [`write_to_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Отредактирован через [`replace_file_content`](file:///f:/AI/Antigravity/test_sandbox_capability.txt) (добавлен проверочный токен).
+ >     *   Прочитан через [`view_file`](file:///f:/AI/Antigravity/test_sandbox_capability.txt).
+ >     *   Удалён через терминал `Remove-Item` — рабочее дерево осталось в исходном чистом состоянии.
+ > 2.  **Поиск по шаблону и внутри файлов:**
+ >     *   Шаблон: найдены все `.md` файлы в корне через `Get-ChildItem -Filter "*.md"`.
+ >   …
+
 ❯ src/analysis/auditCli.test.ts:242:33
    240|     expect(without.stdout).toContain('Текст задания не передан');
    241|     const withText = run({ process: true }, { promptText: `Хеш ${h}` }…
    242|     expect(withText.stdout).not.toContain('Текст задания не передан');
       |                                 ^
    243|     expect(withText.stdout).toContain('✘ [ошибка] Сверка хешей тестов …
    244|     const j = JSON.parse(run({ process: true, format: 'json' }).stdout…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  05:25:23
   Duration  621ms (transform 121ms, setup 0ms, collect 153ms, tests 74ms, environment 0ms, prepare 135ms)
```

### RUN-2241 — MUT-016 restored
- Время: 2026-11-02T04:25:24.330Z · длительность 1.9s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2241.log` (sha256 208c6506bde28dbd)

```text
 Test Files  1 passed (1)
      Tests  46 passed (46)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
··············································
 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  05:25:25
   Duration  554ms (transform 109ms, setup 0ms, collect 133ms, tests 49ms, environment 0ms, prepare 129ms)
```

### MUT-016 — итог: 2.12b auditCli pass promptText as taskText
- HEAD: `3e939b4`
- blob: `1066da0136b1b7e6ebb0c36a8a3cec01cf802590`
- Файл: `src/analysis/auditCli.ts` (sha256: 3c21d3b62b163bd29f8c9e04f263c5670fb7a37fb14306c31705459a3b28e1c3 · sha256 до/после: 3c21d3b62b16 / 3c21d3b62b16)
- Мутация: `config.taskText = promptText;` → `config.taskText = null;`
- Команда: `npx vitest run src/analysis/auditCli.test.ts --reporter=dot`
- Прогоны: baseline RUN-2239 (exit 0) · mutant RUN-2240 (exit 1) · restored RUN-2241 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 46 failed)**

### RUN-2242 — capture UNIT_RESULTS.md
- Время: 2026-11-02T04:25:42.039Z · длительность 17.1s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2242.log` (sha256 09aadf543b1322de)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  395ms
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
--- tail ---
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  397ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 826ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  355ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 666ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  309ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 439ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 497ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  364ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 463ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 456ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 394ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 457ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  311ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 399ms
 ✓ src/App.inspector.test.tsx (3 tests) 289ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 286ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 149ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 46ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 269ms
 Test Files  55 passed (55)
      Tests  1279 passed (1279)
   Start at  05:25:42
   Duration  16.03s (transform 3.35s, setup 0ms, collect 13.96s, tests 26.88s, environment 41.74s, prepare 8.68s)
```

### RUN-2243 — 2.12b verify_task
- Время: 2026-11-02T04:25:59.501Z · длительность 0.6s
- HEAD: `3e939b4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base ac0926b --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2243.log` (sha256 7603384a04d695f2)

```text
Задача ac0926b..3e939b4 · последний коммит с кодом 3e939b4 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2193 на 3e939b4: 1279 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-2242 на 3e939b4: 1279 passed, 0 failed
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008 KILLED на 3e939b4
✔ Мутации [src/analysis/auditCli.ts]: MUT-013, MUT-014, MUT-015, MUT-016 KILLED на 3e939b4
✔ Мутации [src/analysis/auditExport.ts]: MUT-009, MUT-010, MUT-011, MUT-012 KILLED на 3e939b4
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 KILLED на 3e939b4
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 55
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

