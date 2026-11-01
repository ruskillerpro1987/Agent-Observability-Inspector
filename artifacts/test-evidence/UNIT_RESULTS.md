Дата: 2026-11-01
Коммит: a0b061d  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1172 passed, 0 failed · exit 0 · RUN-2161


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/app_css.test.ts (52 tests) 22ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ src/analysis/findings.test.ts (55 tests) 30ms
 ✓ src/analysis/audit.test.ts (170 tests) 60ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 40ms
 ✓ src/analysis/auditCli.test.ts (42 tests) 85ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 15ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/sessions_contract.test.ts (8 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 12ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 10ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/aoi_audit_cli.test.ts (20 tests) 5587ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  309ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  442ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  528ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  598ms
 ✓ src/App.shell.test.tsx (34 tests) 1132ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  312ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1453ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  443ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1514ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1556ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  402ms
 ✓ src/App.test.tsx (17 tests) 1603ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  327ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2304ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  425ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 945ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 889ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 935ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 617ms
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

