# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-01T18:46:53.610Z, HEAD `038f260`

### RUN-2154 — baseline before fix
- Время: 2026-11-01T18:46:56.808Z · длительность 16.6s
- HEAD: `038f260` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2154.log` (sha256 fd42d33d09ed0677)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  305ms
   × AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions 226ms
   × AuditPanel: блок кнопок копирования > B3: класс audit-actions есть ровно у одного элемента страницы 26ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected  to have a length of 1 but got +0
 Test Files  1 failed | 52 passed (53)
      Tests  2 failed | 1170 passed (1172)
--- tail ---
     19|   it('B1: обе кнопки и строка состояния лежат в одном блоке с классом …
     20|     const b = box();
     21|     expect(b.classList.contains('audit-actions')).toBe(true);
       |                                                   ^
     22|     expect(screen.getByRole('button', { name: 'Скопировать JSON' }).pa…
     23|     expect(b.querySelector('[aria-live="polite"]')?.parentElement).toB…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/AuditPanel.actions.test.tsx > AuditPanel: блок кнопок копирования > B3: класс audit-actions есть ровно у одного элемента страницы
AssertionError: expected  to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ src/components/audit/AuditPanel.actions.test.tsx:36:57
     34|   it('B3: класс audit-actions есть ровно у одного элемента страницы', …
     35|     box();
     36|     expect(document.querySelectorAll('.audit-actions')).toHaveLength(1…
       |                                                         ^
     37|   });
     38| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 52 passed (53)
      Tests  2 failed | 1170 passed (1172)
   Start at  19:46:57
   Duration  15.59s (transform 2.54s, setup 0ms, collect 13.27s, tests 24.56s, environment 42.21s, prepare 8.95s)
```

### RUN-2155 — typecheck
- Время: 2026-11-01T18:47:26.136Z · длительность 3.0s
- HEAD: `038f260` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2155.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2156 — build
- Время: 2026-11-01T18:47:32.970Z · длительность 4.5s
- HEAD: `038f260` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2156.log` (sha256 9122e23a28c8a541)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 70 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-BKA9XJla.css    5.06 kB │ gzip:  1.39 kB
dist/assets/index-C0r-M-DC.js   314.03 kB │ gzip: 98.35 kB
✓ built in 1.01s
```

### RUN-2157 — full test suite
- Время: 2026-11-01T18:47:42.818Z · длительность 16.6s
- HEAD: `038f260` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2157.log` (sha256 83536b6959d8735b)

```text
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
--- tail ---
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 12ms
 ✓ src/components/shell/format.test.ts (32 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (20 tests) 4712ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  457ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  565ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
   Start at  19:47:43
   Duration  15.59s (transform 2.50s, setup 0ms, collect 12.73s, tests 23.58s, environment 43.10s, prepare 8.75s)
```

### MUT-001 — audit-actions class presence (начат)
### RUN-2158 — MUT-001 baseline
- Время: 2026-11-01T18:48:37.221Z · длительность 16.5s
- HEAD: `a0b061d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2158.log` (sha256 d31e30e8e5b324c5)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  309ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
--- tail ---
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 535ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  375ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 438ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 456ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 501ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  316ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 642ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  511ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 454ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  329ms
 ✓ src/App.inspector.test.tsx (3 tests) 416ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  324ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 502ms
   ✓ StepRow: размеры > R2: высота карточки задана жёстко (56px), с учётом рамки, лишнее скрыто — высота не зависит от содержимого  353ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 373ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 76ms
 ✓ tests/themes.test.ts (31 tests) 28ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 43ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 122ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 201ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 245ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
   Start at  19:48:38
   Duration  15.40s (transform 2.41s, setup 0ms, collect 13.08s, tests 25.36s, environment 43.00s, prepare 8.74s)
```

### RUN-2159 — MUT-001 mutant
- Время: 2026-11-01T18:48:53.843Z · длительность 16.4s
- HEAD: `a0b061d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2159.log` (sha256 5459ab1133ef2da7)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  343ms
   × AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions 353ms
   × AuditPanel: блок кнопок копирования > B3: класс audit-actions есть ровно у одного элемента страницы 72ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected  to have a length of 1 but got +0
 Test Files  1 failed | 52 passed (53)
      Tests  2 failed | 1170 passed (1172)
--- tail ---
     19|   it('B1: обе кнопки и строка состояния лежат в одном блоке с классом …
     20|     const b = box();
     21|     expect(b.classList.contains('audit-actions')).toBe(true);
       |                                                   ^
     22|     expect(screen.getByRole('button', { name: 'Скопировать JSON' }).pa…
     23|     expect(b.querySelector('[aria-live="polite"]')?.parentElement).toB…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/AuditPanel.actions.test.tsx > AuditPanel: блок кнопок копирования > B3: класс audit-actions есть ровно у одного элемента страницы
AssertionError: expected  to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ src/components/audit/AuditPanel.actions.test.tsx:36:57
     34|   it('B3: класс audit-actions есть ровно у одного элемента страницы', …
     35|     box();
     36|     expect(document.querySelectorAll('.audit-actions')).toHaveLength(1…
       |                                                         ^
     37|   });
     38| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 52 passed (53)
      Tests  2 failed | 1170 passed (1172)
   Start at  19:48:54
   Duration  15.37s (transform 2.95s, setup 0ms, collect 13.30s, tests 24.13s, environment 42.90s, prepare 8.50s)
```

### RUN-2160 — MUT-001 restored
- Время: 2026-11-01T18:49:10.384Z · длительность 16.6s
- HEAD: `a0b061d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2160.log` (sha256 b53bb7b56a91af27)

```text
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
--- tail ---
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 5ms
 ✓ tests/aoi_audit_cli.test.ts (20 tests) 4900ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  418ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  422ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  493ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  561ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
   Start at  19:49:11
   Duration  15.57s (transform 2.73s, setup 0ms, collect 12.83s, tests 22.78s, environment 43.03s, prepare 8.59s)
```

### MUT-001 — итог: audit-actions class presence
- HEAD: `a0b061d`
- blob: `fb31a99ab79617b0e488350118239ddb89c4163b`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 671d47c91ccb9fa36478eec06cb7209ade17b7c4611a72bc96c0531f0879284e · sha256 до/после: 671d47c91ccb / 671d47c91ccb)
- Мутация: `audit-actions` → `audit-actions-mutant`
- Команда: `npm test`
- Прогоны: baseline RUN-2158 (exit 0) · mutant RUN-2159 (exit 1) · restored RUN-2160 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 1172 failed)**

### RUN-2161 — capture UNIT_RESULTS.md
- Время: 2026-11-01T18:49:35.185Z · длительность 16.7s
- HEAD: `a0b061d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2161.log` (sha256 ddc84e02bb4478e7)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  402ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
--- tail ---
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  432ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 885ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  386ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 714ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  380ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 388ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 334ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 515ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  370ms
 ✓ src/App.inspector.test.tsx (3 tests) 401ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 450ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  304ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 548ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 403ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 370ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 88ms
 ✓ tests/themes.test.ts (31 tests) 35ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 292ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 46ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 160ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 230ms
 Test Files  53 passed (53)
      Tests  1172 passed (1172)
   Start at  19:49:36
   Duration  15.66s (transform 2.56s, setup 0ms, collect 13.01s, tests 24.86s, environment 42.59s, prepare 8.89s)
```

### RUN-2162 — AuditPanel actions verify
- Время: 2026-11-01T18:50:42.538Z · длительность 0.5s
- HEAD: `a0b061d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 038f260 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2162.log` (sha256 28522d693a28709d)

```text
Задача 038f260..a0b061d · последний коммит с кодом a0b061d · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2158 на a0b061d: 1172 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-2161 на a0b061d: 1172 passed, 0 failed
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-001 KILLED на a0b061d
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 8
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-2163 — AuditPanel actions verify final
- Время: 2026-11-01T18:51:15.449Z · длительность 0.6s
- HEAD: `7272f2b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 038f260 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2163.log` (sha256 382be2d6cdc134d7)

```text
Задача 038f260..7272f2b · последний коммит с кодом a0b061d · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2158 на a0b061d: 1172 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-2161 на a0b061d: 1172 passed, 0 failed
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-001 KILLED на a0b061d
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 9
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

