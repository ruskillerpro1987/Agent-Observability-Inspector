Дата: 2026-10-30
Коммит: 8d4a1e3  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 522 passed, 0 failed · exit 0 · RUN-1834


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1320ms
   ✓ SessionSidebar: загрузка списка > S4: пока списка нет (idle/loading): role="status" «Загрузка сессий…», дерева и alert нет  360ms
 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1415ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  518ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1424ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  370ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1481ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  513ms
   ✓ SessionPane: лента шагов > P2: показаны шаги именно этой сессии (реальные шаги 7363ff4a)  395ms
   ✓ SessionPane: лента шагов > P5: переключение на другую сессию начинает ленту с начала, а не с прежней позиции прокрутки  350ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1802ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  474ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2242ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  447ms
   ✓ StepStream: виртуализация > S4: у ленты роль list и имя «Лента шагов», каждая карточка в listitem с data-index  411ms
 ✓ src/App.test.tsx (17 tests) 2192ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  462ms
 ✓ tests/ansi.test.ts (42 tests) 35ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 93ms
 ✓ tests/themes.test.ts (31 tests) 35ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 464ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 512ms
   ✓ SessionPane: состояния > C1: пока ничего не выбрано (idle): подсказка, без status/alert/списка  359ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 841ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  396ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/App.shell.test.tsx (34 tests) 1165ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  400ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 12ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 11ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/app_css.test.ts (9 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 9ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms

 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  05:37:52
   Duration  11.36s (transform 4.03s, setup 0ms, collect 12.03s, tests 15.17s, environment 26.96s, prepare 6.79s)

