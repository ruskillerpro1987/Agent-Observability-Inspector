Дата: 2026-10-30
Коммит: 9545877  (строго хэш целевого коммита Phase 1)
Команда: npm test
Итог: 522 passed, 0 failed · exit 0 · RUN-1890


> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest


 RUN  v3.2.7 F:/AI/Antigravity

 ✓ src/components/sidebar/SessionSidebar.open.test.tsx (23 tests) 1183ms
   ✓ SessionSidebar: кнопка «Открыть .db» > B1: кнопка есть всегда: и с готовым списком, и пока списка нет, и при ошибке списка  520ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 1135ms
 ✓ src/components/stream/StepCard.test.tsx (38 tests) 1331ms
   ✓ StepCard: заголовок и статус > C1: заголовок «Шаг N · тип · Статус», N берётся из idx шага  476ms
 ✓ src/components/session/SessionPane.stream.test.tsx (8 tests) 1483ms
   ✓ SessionPane: лента шагов > P1: после успешной загрузки лента показана внутри панели, под сведениями о сессии  666ms
   ✓ SessionPane: лента шагов > P2: показаны шаги именно этой сессии (реальные шаги 7363ff4a)  413ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 1565ms
   ✓ SubagentTree: структура > T1: корни в порядке root_ids, уровень 1, дети по умолчанию свёрнуты (не отрисованы)  508ms
 ✓ src/components/stream/StepStream.test.tsx (15 tests) 2144ms
   ✓ StepStream: виртуализация > S2: 5000 шагов — в DOM только окно вокруг видимой части, а не все  480ms
 ✓ src/App.test.tsx (17 tests) 2008ms
   ✓ App: каркас и запуск > A1: заголовок, подзаголовок, боковая панель и панель сессии на месте  653ms
 ✓ tests/ansi.test.ts (42 tests) 41ms
 ✓ src/components/stream/estimateStepHeight.test.ts (24 tests) 10ms
 ✓ tests/useLayoutStore.test.ts (24 tests) 111ms
 ✓ src/components/session/SessionPane.test.tsx (7 tests) 468ms
 ✓ tests/themes.test.ts (31 tests) 34ms
 ✓ src/components/sidebar/SessionSidebar.layout.test.tsx (5 tests) 465ms
 ✓ src/components/stream/StepCard.style.test.tsx (7 tests) 905ms
   ✓ StepCard: стили > Y1: каждый <pre> карточки переносит строки и ограничен по высоте с прокруткой (реальный шаг 12: промпт-код, аргументы, результат)  344ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 16ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/store/useSessionStore.open.test.ts (17 tests) 16ms
 ✓ src/App.shell.test.tsx (34 tests) 1163ms
   ✓ каркас > S1: main.container, один h1, подзаголовок, три области в порядке слева→центр→справа, статус-бар  349ms
 ✓ src/services/ipcClient.open.test.ts (10 tests) 10ms
 ✓ tests/dialog_setup.test.ts (7 tests) 11ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ src/services/ipcClient.status.test.ts (2 tests) 7ms
 ✓ tests/app_css.test.ts (9 tests) 7ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/components/shell/format.test.ts (32 tests) 11ms
 ✓ tests/app_layout.test.ts (3 tests) 4ms
 ✓ tests/stream_dependency.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ src/components/stream/StepCard.css.test.ts (2 tests) 4ms

 Test Files  32 passed (32)
      Tests  522 passed (522)
   Start at  06:28:49
   Duration  10.48s (transform 2.93s, setup 0ms, collect 9.83s, tests 14.19s, environment 28.20s, prepare 6.18s)

