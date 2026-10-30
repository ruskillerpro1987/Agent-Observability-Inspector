Дата: 2026-10-30
Коммит: 12bb2fe  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 528 passed, 0 failed · exit 0 · RUN-1914


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 880ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  360ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1040ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  458ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1068ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1099ms
 ✓ src/App.shell.test.tsx (34 tests) 1094ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  322ms
 ✓ src/App.test.tsx (17 tests) 1661ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  383ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 1770ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  428ms
 ✓ tests/ansi.test.ts (42 tests) 38ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 75ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 15ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 386ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 375ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 13ms
 ✓ tests/themes.test.ts (31 tests) 31ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 819ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  401ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 783ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ src/components/shell/format.test.ts (32 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 9ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 13ms
 ✓ tests/app_css.test.ts (15 tests) 10ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/app_layout.test.ts (3 tests) 5ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ tests/stream_dependency.test.ts (3 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms

 Test Files  32 passed (32)
      Tests  528 passed (528)
   Start at  10:00:27
   Duration  8.11s (transform 1.92s, setup 0ms, collect 7.57s, tests 11.27s, environment 21.19s, prepare 5.23s)

