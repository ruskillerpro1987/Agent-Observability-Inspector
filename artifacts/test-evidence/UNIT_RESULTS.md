Дата: 2026-11-02
Коммит: 3e939b4  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1279 passed, 0 failed · exit 0 · RUN-2242


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 36ms
 ✓ src/analysis/findings.test.ts (55 tests) 23ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 44ms
 ✓ src/analysis/audit.test.ts (170 tests) 52ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 149ms
 ✓ src/analysis/auditCli.test.ts (46 tests) 95ms
 ✓ tests/app_css.test.ts (52 tests) 24ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/analysis/paths.test.ts (88 tests) 14ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 17ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 11ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1161ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  334ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1591ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  395ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1599ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  448ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1529ms
 ✓ src/App.test.tsx (17 tests) 1666ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  396ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 7040ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  445ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  552ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  519ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  530ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  314ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  498ms
 ✓ src/components/audit/AuditPanel.test.tsx (33 tests) 2504ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  443ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 892ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 880ms
 ✓ src/App.shell.test.tsx (34 tests) 1088ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  310ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 586ms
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

