Дата: 2026-10-31
Коммит: 4802f4c  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 680 passed, 0 failed · exit 0 · RUN-2016


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1135ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  311ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1420ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  315ms
 ✓ src/App.shell.test.tsx (34 tests) 1483ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  426ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1802ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  432ms
 ✓ src/components/stream/StepStream.rows.test.tsx (12 tests) 1837ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  479ms
 ✓ src/components/inspector/StepInspector.tabs.test.tsx (33 tests) 1883ms
   ✓ вкладки: структура > G2: при выбранном шаге — tablist «Разделы шага» из четырёх вкладок в порядке: Обзор, Размышления, Вызовы, Результат  359ms
 ✓ src/App.test.tsx (17 tests) 1892ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  452ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 841ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  341ms
 ✓ src/components/stream/StepRow.test.tsx (22 tests) 447ms
 ✓ src/components/stream/StepCard.style.test.tsx (5 tests) 573ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  395ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 991ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 902ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  561ms
 ✓ src/components/inspector/StepInspector.test.tsx (9 tests) 416ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 421ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 83ms
 ✓ src/components/session/SessionPane.layout.test.tsx (4 tests) 398ms
   ✓ SessionPane: структура для вёрстки > L1: заголовок, список сведений и лента — прямые дети секции (не в обёртках)  318ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 397ms
 ✓ src/components/stream/StepStream.layout.test.tsx (3 tests) 462ms
   ✓ StepStream: высота определяется контейнером > H2: inline-высота контейнера прокрутки — 100% (остаток задаёт flex в App.css), overflow: auto  410ms
 ✓ src/App.inspector.test.tsx (3 tests) 451ms
   ✓ App: инспектор справа > N1: без выбора — заголовок «Инспектор» и подсказка  360ms
 ✓ src/components/inspector/StepInspector.ansi.test.tsx (5 tests) 437ms
   ✓ вкладка «Результат»: цвет > V1: красный текст команды окрашен цветом палитры текущей темы, остальной — без цвета  304ms
 ✓ src/components/inspector/AnsiText.test.tsx (20 tests) 174ms
 ✓ tests/ansi.test.ts (42 tests) 40ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/app_css.test.ts (41 tests) 19ms
 ✓ src/store/useSessionStore.selection.test.ts (17 tests) 9ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/inspector/ansiColors.test.ts (16 tests) 14ms
 ✓ src/components/shell/format.test.ts (32 tests) 8ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ tests/themes.test.ts (31 tests) 33ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ src/theme/useResolvedTheme.test.tsx (8 tests) 54ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 6ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  43 passed (43)
      Tests  680 passed (680)
   Start at  15:57:52
   Duration  14.94s (transform 3.53s, setup 0ms, collect 14.35s, tests 18.75s, environment 43.74s, prepare 7.80s)

