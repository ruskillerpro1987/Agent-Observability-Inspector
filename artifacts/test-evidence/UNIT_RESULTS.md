Дата: 2026-11-01
Коммит: ef8efac  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1169 passed, 0 failed · exit 0 · RUN-2143


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ tests/app_css.test.ts (52 tests) 21ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 41ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/audit.test.ts (170 tests) 50ms
 ✓ src/analysis/auditCli.test.ts (42 tests) 77ms
 ✓ src/analysis/paths.test.ts (88 tests) 17ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 18ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1612ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  407ms
 ✓ src/App.shell.test.tsx (34 tests) 1306ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  378ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1593ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1637ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  342ms
 ✓ tests/aoi_audit_cli.test.ts (20 tests) 6741ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  316ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  343ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  322ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S5: пустая сессия с --root → «Чисто», код 0  355ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  579ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  350ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  632ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  311ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  668ms
 ✓ src/App.test.tsx (17 tests) 1851ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  399ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2551ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  335ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 780ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  372ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 990ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  394ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1031ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1001ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1280ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 619ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  459ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 362ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 488ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  330ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 389ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 456ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 456ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 627ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  322ms
 ✓ src/App.inspector.test.tsx (3 tests) 412ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  302ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 300ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 76ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 189ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 43ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 292ms

 Test Files  52 passed (52)
      Tests  1169 passed (1169)
   Start at  16:28:26
   Duration  17.10s (transform 2.98s, setup 0ms, collect 13.61s, tests 27.54s, environment 45.63s, prepare 9.14s)

