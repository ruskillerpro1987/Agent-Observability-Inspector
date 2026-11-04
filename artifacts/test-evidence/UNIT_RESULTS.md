Дата: 2026-11-04
Коммит: b71f4ec  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 1430 passed, 0 failed · exit 0 · RUN-2415


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/analysis/auditExport.test.ts (38 tests) 62ms
 ✓ src/analysis/audit214.test.ts (73 tests) 101ms
 ✓ src/analysis/audit.test.ts (170 tests) 84ms
 ✓ src/analysis/audit216.test.ts (35 tests) 53ms
 ✓ src/analysis/auditCli.test.ts (47 tests) 138ms
 ✓ src/analysis/processChecks.test.ts (95 tests) 273ms
 ✓ src/analysis/auditRealData.test.ts (22 tests) 35ms
 ✓ tests/ansi.test.ts (42 tests) 44ms
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/audit217.test.ts (13 tests) 27ms
 ✓ tests/app_css.test.ts (52 tests) 23ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 17ms
 ✓ src/analysis/paths.test.ts (88 tests) 15ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 12ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 10ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css_audit_actions.test.ts (5 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 7ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/verifier_guide.test.ts (6 tests) 6ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ src/App.shell.test.tsx (34 tests) 1310ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  365ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1481ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  350ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1562ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  375ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1666ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  310ms
 ✓ src/App.test.tsx (17 tests) 1783ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  381ms
 ✓ src/components/audit/AuditPanel.test.tsx (34 tests) 2627ms
   ✓ AuditPanel: корень и итог > A1: корень проекта определён по данным сессии и подставлен в поле  451ms
 ✓ tests/aoi_audit_cli.test.ts (23 tests) 8677ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S3: ответ программы {cascade_id, steps}: идентификатор сессии в заголовке  310ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S4: --allow-outside убирает ошибку: код 1  332ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S6: --require и --require-file работают вместе  314ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S7: --prompt-file подставляет задание  333ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S11: по умолчанию раздел «Процесс» есть; с --no-process его нет  594ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S12: --process на реальной сессии: 12 пунктов, всё «не применимо», кроме отсутствующих разделов отчёта  608ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S13: --process --prompt-file с хешем: сверка не найдена → ошибка, код 2  348ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S8: --out пишет отчёт в файл, stdout пуст, код выхода по вердикту  657ms
   ✓ aoi_audit.mjs: отчёт и код выхода > S10: вывод детерминирован: два запуска дают одинаковый отчёт  627ms
   ✓ aoi_audit.mjs: ошибки > E3: неизвестный параметр: код 64  321ms
   ✓ aoi_audit.mjs: ошибки > E4: нет корня и угадать нечем: код 64  466ms
   ✓ aoi_audit.mjs: ошибки > E5: плохое обязательное действие: код 64, строка названа  347ms
   ✓ aoi_audit.mjs: ошибки > E6: нет файла шагов: код 66  341ms
   ✓ aoi_audit.mjs: ошибки > E9: нет файла --prompt-file или --require-file: код 66  585ms
   ✓ aoi_audit.mjs: ошибки > E10: несуществующий .db: код 66 и понятное сообщение (без запуска Rust)  320ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 866ms
 ✓ src/components/session/SessionPane.audit.test.tsx (11 tests) 555ms
   ✓ SessionPane: переключатель вида > V1: по умолчанию «Лента» нажата, «Аудит» нет; видна лента, аудита нет  300ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1041ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 786ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  341ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 757ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 733ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  388ms
 ✓ src/App.inspector.test.tsx (3 tests) 412ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  319ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 356ms
 ✓ src/components/audit/AuditPanel.actions.test.tsx (3 tests) 598ms
   ✓ AuditPanel: блок кнопок копирования > B1: обе кнопки и строка состояния лежат в одном блоке с классом audit-actions  429ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 464ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  332ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 589ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  439ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 403ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 401ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 372ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 82ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 283ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 335ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  303ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 204ms
 ✓ tests/themes.test.ts (31 tests) 32ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 52ms

 Test Files  60 passed (60)
      Tests  1430 passed (1430)
   Start at  06:05:33
   Duration  18.74s (transform 3.54s, setup 0ms, collect 15.55s, tests 29.48s, environment 49.73s, prepare 10.43s)

