Дата: 2026-11-03
Коммит: e858b93  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1382 passed, 0 failed · exit 0 · RUN-2323


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/analysis/auditExport.test.ts (38 tests) 54ms
 ✓ src/analysis/audit.test.ts (170 tests) 84ms
 ✓ src/analysis/audit214.test.ts (73 tests) 115ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 153ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 299ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 34ms
 ✓ src/analysis/findings.test.ts (55 tests) 26ms
 ✓ tests/app_css.test.ts (52 tests) 29ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 19ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 6ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 7ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.shell.test.tsx (34 tests) 1271ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  356ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1573ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  372ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1626ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  304ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1594ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  338ms
 ✓ src/App.test.tsx (17 tests) 1708ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  473ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2706ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  410ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8091ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S1: --steps-json: Markdown в stdout, код 2 («Нарушения»), stderr пуст  378ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S2: --format json: валидный JSON схемы aoi.audit.v1, те же счётчики  320ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  301ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  304ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  543ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  552ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  308ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  613ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S9: путь с пробелами и кириллицей  307ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  593ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  304ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  367ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  625ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  343ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 896ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 908ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1105ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 645ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  331ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 855ms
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

