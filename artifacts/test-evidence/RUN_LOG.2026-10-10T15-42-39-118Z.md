# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

### RUN-001 — smoke
- Время: 2026-10-10T10:18:06.821Z · длительность 4.7s
- HEAD: `6cd090d` · изменённых отслеживаемых файлов: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-001.log` (sha256 e0c8ac03e6e73e1d)

```text
ok 1 - sum
# pass 1
# fail 0
--- tail ---
> test
> node --test tests/*.test.mjs
TAP version 13
# Subtest: sum
ok 1 - sum
  ---
  duration_ms: 0.7063
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1142.5408
```

### MUT-001 — src/sum.mjs (начат)
### RUN-002 — MUT-001 baseline
- Время: 2026-10-10T10:18:25.574Z · длительность 4.6s
- HEAD: `6cd090d` · изменённых отслеживаемых файлов: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-002.log` (sha256 5467a43ee7a9ac00)

```text
ok 1 - sum
# pass 1
# fail 0
--- tail ---
> test
> node --test tests/*.test.mjs
TAP version 13
# Subtest: sum
ok 1 - sum
  ---
  duration_ms: 0.7377
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1124.4007
```

### RUN-003 — MUT-001 mutant
- Время: 2026-10-10T10:18:30.247Z · длительность 4.6s
- HEAD: `6cd090d` · изменённых отслеживаемых файлов: 1
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-003.log` (sha256 a7e558a93cbf9e3f)

```text
not ok 1 - sum
  error: '-1 == 5'
  name: 'AssertionError'
# pass 0
# fail 1
--- tail ---
  duration_ms: 1.213
  location: 'F:\\AI\\.sample_project\\tests\\sum.test.mjs:5:1'
  failureType: 'testCodeFailure'
  error: '-1 == 5'
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected: 5
  actual: -1
  operator: '=='
  stack: |-
    TestContext.<anonymous> (file:///F:/AI/.sample_project/tests/sum.test.mjs:5:26)
    Test.runInAsyncScope (node:async_hooks:211:14)
    Test.run (node:internal/test_runner/test:979:25)
    Test.start (node:internal/test_runner/test:877:17)
    startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
  ...
1..1
# tests 1
# suites 0
# pass 0
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1086.7588
```

### RUN-004 — MUT-001 restored
- Время: 2026-10-10T10:18:34.959Z · длительность 4.9s
- HEAD: `6cd090d` · изменённых отслеживаемых файлов: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-004.log` (sha256 13c847e23b777740)

```text
ok 1 - sum
# pass 1
# fail 0
--- tail ---
> test
> node --test tests/*.test.mjs
TAP version 13
# Subtest: sum
ok 1 - sum
  ---
  duration_ms: 0.7104
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1119.3817
```

### MUT-001 — итог
- Файл: `src/sum.mjs` (sha256 до/после: c01a4dda8409 / c01a4dda8409)
- Мутация: `a + b` → `a - b`
- Команда: `npm test`
- Прогоны: baseline RUN-002 (exit 0) · mutant RUN-003 (exit 1) · restored RUN-004 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 1 failed)**

### RUN-005 — capture UNIT_RESULTS.md
- Время: 2026-10-10T13:27:22.527Z · длительность 4.4s
- HEAD: `6cd090d` · изменённых отслеживаемых файлов: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-005.log` (sha256 50593a8111f19426)

```text
ok 1 - sum
# pass 1
# fail 0
--- tail ---
> test
> node --test tests/*.test.mjs
TAP version 13
# Subtest: sum
ok 1 - sum
  ---
  duration_ms: 0.8816
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 891.4566
```

