# Аудит и рецензия спецификации Part 12: UI Shell & Session Ingestion

> **Дата аудита**: 2026-10-11  
> **Объект аудита**: `spec/parts/part12_ui_shell_session_grid.md`  
> **Сверяемые файлы кодовой базы**:
> - `src/components/session/SessionSelector.tsx` (1000 строк)
> - `src/components/session/SessionSelector.test.tsx` (634 строки, 23 теста)
> - `src/components/grid/index.ts` (3 строки)
> - `src/components/grid/AgentGrid.tsx` (241 строка)
> - `src/components/grid/AgentGrid.test.tsx` (167 строк, 5 тестов)
> - `src/components/grid/AgentTile.tsx` (414 строк)
> - `src/components/grid/AgentTile.test.tsx` (374 строки, 10 тестов)
> - `src/components/grid/MiniAgentTile.tsx` (88 строк)
> - `src/components/grid/DemoSessionBadge.test.tsx` (137 строк, 5 тестов)

---

## 1. Число находок по категориям

| Пункт | Категория находок | Количество |
|---|---|:---:|
| 1 | **Пропуски** (функции, поля, константы, элементы UI, тесты) | **14** |
| 2 | **Выдумки** (несуществующие IPC-команды, параметры, разметка) | **4** |
| 3 | **Неточности** (расхождения в числах тестов, строках кода, условиях рендера) | **4** |
| 4 | **Расплывчатость** (абстрактные формулировки, отсутствие селекторов) | **4** |
| 5 | **Заглушки** (фиктивный или пустой код в продакшене) | **0** |
| 6 | **Подозрения на ошибки в коде** | **5** |
| 7 | **Утверждения о статусе старого кода** (устранено из спецификации) | **4 блока** |

---

## 2. Список исправлений (что было → что стало)

### 2.1. Исправление выдумок (Категория 2)
1. **IPC-команды выноса окна**:
   - *Было*: указано `plugin:window|create` с параметрами `{ label: "subagent-{id}", title: "{agentTitle}", url: "/?detached=true&sessionId={id}" }` и `plugin:window|close` с `{ label: "subagent-{id}" }`.
   - *Стало*: исправлено на реальные команды Tauri v2: `open_popout_window` с `{ agentId, sessionId }` и `close_popout_window` с `{ agentId }`. Лейбл окна — `agent-popout-${agentId}`.
2. **Параметры IPC-команды импорта JSON**:
   - *Было*: `{ filename: string, raw_json: string }`.
   - *Стало*: `{ fileName: string, contents: string }` (соответствует вызову `importOpenCodeSessionJson` в `opencodeIpc.ts`).
3. **Очистка заголовка в `AgentTile`**:
   - *Было*: заявлено, что заголовок внутри карточки `AgentTile` очищается вызовом `cleanAgentTitle`.
   - *Стало*: уточнено, что `cleanAgentTitle` определена в `AgentGrid.tsx` и вызывается на уровне сетки `AgentGrid`, а `AgentTile` рендерит `{session.title}` напрямую.
4. **Обозначение счетчика подзадач**:
   - *Было*: текстовый символ `▸ N sub-tasks`.
   - *Стало*: интерактивная кнопка `{subtaskCount} sub-tasks` с переключаемыми иконками `<ChevronRight />` / `<ChevronDown />` и `<Layers />`.

### 2.2. Исправление неточностей (Категория 3)
1. **Количество тестов в тест-сьютах**:
   - *Было*: `SessionSelector.test.tsx` (13 тестов), `AgentTile.test.tsx` (5 тестов), `DemoSessionBadge.test.tsx` (4 теста) — сумма 27 тестов.
   - *Стало*: `SessionSelector.test.tsx` (**23 теста** — 14 базовых + 9 D19), `AgentTile.test.tsx` (**10 тестов** — 5 реактивности + 5 двухфазного маунта BUG-012), `DemoSessionBadge.test.tsx` (**5 тестов**), `AgentGrid.test.tsx` (5 тестов) — суммарно **43 теста**.
2. **Метрики LOC файлов**:
   - *Было*: `SessionSelector.tsx` (935 LOC), `AgentTile.tsx` (375 LOC), `AgentGrid.tsx` (223 LOC), `MiniAgentTile.tsx` (78 LOC).
   - *Стало*: обновлены реальные физические размеры на диске (1000, 414, 241, 88 строк соответственно).
3. **Счетчик файлов вкладки Diff**:
   - *Было*: заявлено безусловное отображение `Diff (N)`.
   - *Стало*: при 1 измененном файле отображается `Diff`, при $>1$ файле — `Diff (${length})`.
4. **Определение активности в `MiniAgentTile`**:
   - *Было*: предполагалось идентичное `AgentTile` сканирование массива шагов.
   - *Стало*: зафиксировано, что `MiniAgentTile` не имеет доступа к шагам и проверяет строго `tokensPerSec > 0`.

### 2.3. Дополнение пропусков (Категория 1)
1. Добавлены 4 пропущенных поля в интерфейс `StepCard`: `tokenDelta?: TokenUsage`, `costDeltaUsd?: number`, `humanThoughtRu?: string`, `intentActionRu?: string`.
2. Добавлено описание экспорта `src/components/grid/index.ts` (экспортирует только `AgentGrid` и `AgentTile`, `MiniAgentTile` не экспортируется).
3. Добавлены внутренние рефы и обработчики `SessionSelector`: `searchInputRef` с 50 мс задержкой автофокуса, `dropdownRef` с обработчиком клика вне элемента (`mousedown`), `fileInputRef` со сбросом значения в `finally`.
4. Добавлены тумблеры тулбара `SessionSelector`: `Expand All / Collapse All` (`<FolderOpen />`), `Subtasks: Open / Collapsed` (`<Layers />`).
5. Добавлена функция разбиения закрепленной группы импорта по проектам `getSourceProjectName(s)`.
6. Добавлен атрибут `data-tauri-no-drag` на корневой блок селектора для исключения блокировки кликов системным окном.
7. Добавлена кнопка фильтрации `Active only / All` (иконка `Filter`) в рэке субагентов `AgentGrid` с форматом счетчика `{displayedAgents.length} {showActiveOnly ? 'Active' : 'Total'}`.
8. Добавлена подробная спецификация разметки и токенов в `MiniAgentTile` (`${(tokens.total / 1000).toFixed(1)}k tok` и `${tokensPerSec.toFixed(0)} t/s`).
9. Добавлены диагностические логи `[DIAG]` в `scheduleNextFrame` (`AgentTile`).
10. Добавлено свойство `emptyMessage` при рендеринге `VirtualTerminal`.
11. Добавлено подробное описание поведения detached-заглушки (`ExternalLink`, анимация `bounce`, кнопка `Re-dock to Grid`).
12. Добавлен формат элементов CoT-селектора: `${s.title} (${s.lifecycle === 'active' ? '● Live' : 'Архив'})`.
13. Добавлено разделение проверок `hasDiffContent` (быстрая проверка `steps.some`) и обратного сканирования `effectiveDiffPatch` с валидатором `hasValidUnifiedDiffStructure`.
14. Добавлены сценарии всех 16 ранее пропущенных тестов Vitest.

### 2.4. Устранение расплывчатости (Категория 4)
1. Разметка `Honest Empty State`: переписана с указанием точных тегов, селектора `data-testid="honest-empty-state"`, классов Tailwind, иконки `LayoutGrid` и текстов статусов.
2. Габариты и стили `PiP HUD`: зафиксированы точные размеры `360x240 px`, рамка `#7c65c1/50` и класс `text-emerald-400 font-bold uppercase` для статуса.
3. Баннер ошибок импорта: указана фиксация `right-0 top-full mt-1.5`, `max-w-[420px]`, `role="alert"`, кнопка `Dismiss` с `<X />`.
4. Интеграция `useDetachedWindow`: специфицирован канал `BroadcastChannel('agent-stream-${agentId}')` и события `popout_closed`, `popout_redock_requested`.

### 2.5. Удаление утверждений о статусе старого кода (Категория 7)
- Удалена плашка «Статус подсистемы: Реализовано и верифицировано...».
- Раздел 10 переименован из «Статус реализации и соответствие проектному замыслу» в «Архитектурные решения, ликвидация узких мест и проектный замысел». Убраны отчеты об аудите старого кода («Заглушки отсутствуют», «все тесты зеленые»).
- Раздел 11 переписан в виде практического руководства по чистой реализации (Clean-Room Implementation Guide) взамен заявления «подсистема полностью спроектирована и протестирована».

---

## 3. Подозрения на ошибки в коде

1. ⚠️ **Отсутствие проброса `isLiveStream` через `AgentGrid` в `AgentTile`**:
   - *Файл*: `src/components/grid/AgentGrid.tsx`
   - *Суть*: `AgentGridProps` не содержит `isLiveStream`. При рендеринге карточек агентов проп `isLiveStream` не передается. Карточки агентов, чье состояние в локальной БД сохранено как `archived`, при активном стриминге ошибочно вычисляют статус `effectiveLifecycle = 'ARCHIVED'` вместо `IDLE`.
   - *Как должно быть*: `AgentGridProps` должен принимать `isLiveStream?: boolean` и транслировать его во все дочерние `AgentTile` и `MiniAgentTile`.

2. ⚠️ **Недостижимая ветка `grid-cols-3` в `AgentGrid.tsx`**:
   - *Файл*: `src/components/grid/AgentGrid.tsx`, строка 210
   - *Суть*: Выражение `count <= 4 ? 'grid-cols-2' : 'grid-cols-3'` недостижимо для ветки `grid-cols-3`, так как при `count >= 5` компонент на строке 56 безусловно переключается в режим `master-tiles` и завершает выполнение до этой строки.
   - *Как должно быть*: Либо зафиксировать максимальное число колонок как 2, либо поддержать явный режим 3 колонок при отключенном `master-tiles`.

3. ⚠️ **Пустой рендер вкладки Diff при `hasDiffContent === true`**:
   - *Файл*: `src/components/grid/AgentTile.tsx`, строки 302, 398
   - *Суть*: Кнопка вкладки `Diff` активируется по легковесному предикату `hasDiffContent` (наличие подстроки `'diff --git'` в шагах). Однако компонент `InlineDiffViewer` монтируется только если `effectiveDiffPatch` или `effectiveDiffHistory` не пусты. Если патч содержит поврежденную структуру unified diff, кнопка активна, но клик по ней открывает пустую панель без поясняющего сообщения.
   - *Как должно быть*: При отсутствии валидных распарсенных патчей отображать плейсхолдер с сообщением `Unable to parse unified diff structure`.

4. ⚠️ **Импортированные субагенты-сироты теряют закрепление в папке `Imported`**:
   - *Файл*: `src/components/session/SessionSelector.tsx`, строки 265–276
   - *Суть*: Проверка `s.parentId` выполняется раньше проверки `s.isImported`. Если импортированная сессия имеет `parentId`, но родительская сессия не была импортирована или отсутствует в списке, сессия попадает в `orphanSubagents` и распределяется в обычную папку проекта вместо закрепленной папки `Imported`.
   - *Как должно быть*: Проверка `s.isImported` должна иметь приоритет над распределением субагентов по родителям для импортированных архивов, либо импортированные сироты должны помещаться в группу `Imported`.

5. ⚠️ **Несогласованность нормализации заголовков (`cleanAgentTitle`)**:
   - *Файлы*: `src/components/session/SessionSelector.tsx`, `src/components/grid/MiniAgentTile.tsx`
   - *Суть*: Функция `cleanAgentTitle` определена в `AgentGrid.tsx` и вызывается только для плиток сетки. В выпадающем списке `SessionSelector` и в компактных плитках `MiniAgentTile` отображаются сырые системные названия оркестраторов (`Create team member swarm/Systems Architect`, `(@backend-worker subagent)`), что нарушает единообразие UI.
   - *Как должно быть*: Вынести `cleanAgentTitle` в общие утилиты и применять её везде, где отображаются названия задач сессий.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Таймаут автофокуса в `SessionSelector`**:
   В `SessionSelector` используется `setTimeout(() => searchInputRef.current?.focus(), 50)`. Неясно, является ли фиксированная задержка в 50 мс достаточной для медленных окружений WebView2 при холодном старте. Рекомендуется связать фокус с завершением анимации монтирования или `requestAnimationFrame`.
2. **Связь с Part 14 (`InlineDiffViewer`)**:
   Компонент `AgentTile` передает в `InlineDiffViewer` проп `fileName={session.title}`. В случае многофайлового патча заголовок сессии подставляется вместо реального имени модифицированного файла в шапку диффа. Требуется уточнить контракт Part 14 относительно отображения имени файла.
3. **Разделение прав Tauri capabilities**:
   Команды выноса окна `open_popout_window` и `close_popout_window` требуют права `core:window:allow-create` и `core:webview:allow-create` в `capabilities/default.json` (Part 08). Необходима проверка наличия этих разрешений в манифесте прав.
