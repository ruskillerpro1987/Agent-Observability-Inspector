Дата: 2026-11-01
Коммит: a3ffa1a  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1177 passed, 0 failed · exit 0 · RUN-2184


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/analysis/findings.test.ts (55 tests) 25ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 39ms
 ✓ src/analysis/audit.test.ts (170 tests) 53ms
 ✓ src/analysis/auditCli.test.ts (42 tests) 73ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 13ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 6ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (20 tests) 6853ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  342ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  576ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  611ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  331ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  646ms
   ✓ aoi_audit.mjs: ошибки > E8: JSON без шагов: код 66  390ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  515ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1493ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  376ms
 ✓ src/App.shell.test.tsx (34 tests) 1285ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  389ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1655ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  491ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1529ms
 ✓ src/App.test.tsx (17 tests) 1641ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  356ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2467ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  367ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 474ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 945ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  400ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 923ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1289ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  338ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 994ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 755ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  414ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 417ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 547ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  334ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 521ms
   ✓ StepInspector > I3: выбранный шаг показан полной карточкой «Шаг N» (реальный шаг 12: пять вызовов инструментов)  301ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 468ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  342ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 499ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  371ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 436ms
   ✓ SessionSidebar: секция «Открытый файл» не слипается > L1: имя файла, короткий id и «шагов: N» лежат в трёх разных блоках (p/div), а не подряд в одной строке  321ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 439ms
 ✓ src/App.inspector.test.tsx (3 tests) 373ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 74ms
 ✓ tests/themes.test.ts (31 tests) 30ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 43ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 250ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 178ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 315ms

 Test Files  54 passed (54)
      Tests  1177 passed (1177)
   Start at  20:08:17
   Duration  17.05s (transform 3.75s, setup 0ms, collect 14.88s, tests 27.31s, environment 46.16s, prepare 9.50s)

