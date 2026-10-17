# Отчёт об аудите плана реализации для Part 12 (UI Shell: Session Selector & Grid)

> **Дата аудита**: 17 октября 2026  
> **Объект аудита**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`  
> **Сверяемые источники**:
> 1. `spec/parts/part12_ui_shell_session_grid.md`
> 2. `spec/SPEC.md` (§12, §13, §5.1, §6.1, §9, §10.6, §11.1)
> 3. `spec/review/part12.md`
> 4. `spec/review/sync_part12.md`
> 5. `spec/review/SYNC.md` (§1.2, §1.3, §2 п. 3, 10, 14, 18)

---

## 1. Сводная таблица находок

| № | Тип дефекта плана | Затронутый компонент / требование | Суть расхождения | Статус решения |
|:---:|---|---|---|:---:|
| **1** | **Выдумка / Дополнение** | `AgentTile.tsx` (вкладки) | Приписаны фантомные вкладки `Radar` и `Telemetry`. В Part 12 строго 3 вкладки: `Stream`, `CoT`, `Diff`. | Отклонить выдумку плана |
| **2** | **Потеря требования** | `AgentTile`, `MiniAgentTile`, тесты | Потерян бейдж `DEMO` (`isDemoSession`), тест-сьют `DemoSessionBadge.test.tsx` (5 тестов) выпал из Фазы 6. | Восстановить по Part 12 |
| **3** | **Искажение / Потеря** | `AgentGrid.tsx` (Honest Empty State) | Указан только заголовок; потерян `data-testid`, анимация ожидания IPC шины и запрет синтетических карточек. | Восстановить по INV-05 |
| **4** | **Искажение IPC** | `SessionSelector`, реестр команд | Потеряна сигнатура `import_opencode_session_json(fileName, contents)` и интеграция с `get_all_sessions`. | Восстановить по SPEC.md §5.1 |
| **5** | **Потеря требования** | `SessionSelector` (папка `Imported`) | Упомянут только бейдж `IMPORTED`; потерян абсолютный приоритет `isImported === true` над `parentId` (SPEC §10.42). | Восстановить по SPEC §10.42 |
| **6** | **Потеря требования** | `AgentTile.tsx` (BUG-012) | Полностью опущен двухфазный отложенный маунт терминала через RAF (`mountedTerminalSessionIds`). | Восстановить по BUG-012 |
| **7** | **Потеря требования** | `AgentGrid.tsx` (топологии) | Опущены компоновки Master + Tiles (62%/38% с рэком субагентов) и PiP HUD (360x240 px); не упомянуто исключение `grid-cols-3`. | Восстановить по SPEC §10.40 |
| **8** | **Потеря требования** | `AgentTile.tsx` (Detached Window) | Опущена заглушка `Viewing in Native Window` с кнопкой `Re-dock to Grid` при выносе окна. | Восстановить по INV-08 |
| **9** | **Искажение скоупа** | Утилита `cleanAgentTitle` | Локализована только в `AgentGrid.tsx`, вопреки требованию выноса в общие утилиты для всех компонентов (SPEC §10.43). | Восстановить по SPEC §10.43 |
| **10** | **Потеря требования** | `AgentTile.tsx` (вкладка Diff) | Опущен информативный плейсхолдер `Unable to parse unified diff structure` при поврежденном diff (SPEC §10.41). | Восстановить по SPEC §10.41 |
| **11** | **Самовольное решение** | `SessionSelector` (автофокус поиска) | Требование замены `setTimeout(50)` на `requestAnimationFrame` (вопрос 15) проигнорировано в плане. | Требует утверждения |
| **12** | **Потеря требования** | Статус-бар / сессии Antigravity | Лейбл активной БД Antigravity `'conversations.db / protobuf'` (НЕ `'state.vscdb'`, SYNC.md §1.3) не отражен в плане. | Восстановить по SYNC §1.3 |
| **13** | **Самовольное решение** | Раздел 1.1 (Б-4) и 2 (п. 1) плана | План самовольно утвердил вымышленный вектор весов детектора обмана, противоречащий коду и SYNC.md §1.2. | Исправить на код |
| **14** | **Самовольное решение** | Раздел 1.2 (п. 7) плана | Предложено сохранять popout в `sessionStorage`, что прямо противоречит решению SPEC.md §11.1 (вопрос 14). | Утвердить решение SPEC |

---

## 2. Конкретные находки и исправления

### Находка 1: Фантомные вкладки Radar и Telemetry в `AgentTile` (Выдумка плана)
- **Фрагмент плана**: `implementation_plan.md`, строка 333:  
  `AgentTile.tsx, MiniAgentTile.tsx: карточка агента с переключением вкладок (Stream, Diff, CoT, Radar, Telemetry), статусами и метриками.`
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 3, §4.4, §6.3), `spec/SPEC.md` (§6.1 п. 3).
- **Что неверно**: План дополнил карточку `AgentTile` несуществующими вкладками `Radar` и `Telemetry`. В Part 12 карточка агента имеет ровно **три вкладки**:
  1. `Stream` — потоковый виртуализированный терминал ANSI (`VirtualTerminal`).
  2. `CoT` — хроника мыслей модели (`CotStreamView` с селектором сессий, контролами экспорта и переключателем RU/EN).
  3. `Diff` — инспекция изменений кода (`InlineDiffViewer`), отображаемая условно строго при `hasDiffContent === true`.
  Радар детекции обмана (`DeceptionRadarModal`) является отдельным модальным окном (Part 15 / `AppModals.tsx`), а телеметрия контекста (`ContextHealthRadar`, `TelemetryGrid`) располагается в шапке `AppHeader.tsx`, шторках и отчетах (Part 14, 16). В `AgentTile.test.tsx` тестируются только 3 вкладки.
- **Замена**:  
  `AgentTile.tsx, MiniAgentTile.tsx: карточка агента с переключением 3 вкладок: Stream, CoT и условной Diff (рендерится только при hasDiffContent === true), статусами и метриками.`
- **Статус решения пользователя**: Отклонить выдумку плана. Восстановить канонические 3 вкладки `Stream`, `CoT`, `Diff` по Part 12.

---

### Находка 2: Потеря бейджа `DEMO` (`isDemoSession`) и сьюта `DemoSessionBadge.test.tsx` (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строки 331, 333, 352:  
  В строке 331 упомянут только `честный бейдж IMPORTED`. В строке 333 для `AgentTile` бейдж `DEMO` не упомянут. В строке 352 перечислены только тесты: `SessionSelector.test.tsx, AgentGrid.test.tsx, AgentTile.test.tsx`.
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§2 INV-05, §3.1, §4.4, §4.5, §9.4), `spec/SPEC.md` (§3.5 строка 449), `spec/review/sync_part12.md` (Расхождение №1), `spec/review/part12.md`.
- **Что неверно**:
  1. Полностью потерян бейдж `DEMO` (`data-testid="demo-session-badge"` на `AgentTile` и `data-testid="mini-demo-session-badge"` на `MiniAgentTile`), отображаемый янтарной пульсацией при `session.isDemoSession === true`.
  2. Из списка приёмочных тестов Фазы 6 (строка 352) выпал целый тестовый сьют `DemoSessionBadge.test.tsx` (5 тестов), проверяющий честность отображения мок-сессий и инвариант INV-05.
- **Замена**:  
  В описание `AgentTile` и `MiniAgentTile` добавить: `отображение янтарного бейджа DEMO (data-testid="demo-session-badge" / "mini-demo-session-badge") при session.isDemoSession === true`. В состав тестов Фазы 6 явно включить: `DemoSessionBadge.test.tsx (5 тестов: проверка бейджей DEMO на AgentTile и MiniAgentTile, проверка Honest Empty State при 0 реальных сессий)`.
- **Статус решения пользователя**: Утверждено спецификацией Part 12 и инвариантом INV-05.

---

### Находка 3: Искажение Honest Empty State и потеря анимации прослушивания IPC (Искажение / Потеря)
- **Фрагмент плана**: `implementation_plan.md`, строка 332:  
  `AgentGrid.tsx: адаптивная сетка карточек агентов. Инвариант Honest Empty State: при отсутствии сессий рендерится экран No Active Agent Sessions Detected.`
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 2, §2 INV-05, §4.3 п. 1, §6.2), `spec/SPEC.md` (§9 INV-04, §6.1 п. 3).
- **Что неверно**: План указал только текст заголовка, упустив обязательную спецификацию:
  - Селектор контейнера `data-testid="honest-empty-state"`.
  - Иконка `LayoutGrid` в сером блоке `w-12 h-12 bg-[#202020] border border-[#303030]`.
  - Подстрочник `No active agent sessions discovered`.
  - Индикатор живого ожидания: `Listening for OpenCode / Antigravity runtime events...` с пульсирующей точкой `#7c65c1`.
  - Нижний подстрочник: `Listening on Tauri IPC streaming channel...`.
  - Категорический запрет на генерацию и инжекцию синтетических карточек (INV-05).
- **Замена**:  
  `AgentGrid.tsx: ... Инвариант Honest Empty State (data-testid="honest-empty-state", INV-05): при 0 сессий рендерится центрированный экран ожидания с иконкой LayoutGrid, текстом No Active Agent Sessions Detected, подстрочником No active agent sessions discovered и живой анимацией прослушивания IPC-шины (Listening for OpenCode / Antigravity runtime events... с точкой #7c65c1) без генерации синтетических мок-карточек.`
- **Статус решения пользователя**: Утверждено инвариантами INV-04 и INV-05.

---

### Находка 4: Искажение IPC-команд `import_opencode_session_json` и `get_all_sessions` (Искажение IPC)
- **Фрагмент плана**: `implementation_plan.md`, строки 331, 425–439:  
  В строке 331 указано только «кнопка Import Session (JSON) с иконкой FileUp». В строке 438 `get_all_sessions` отнесена к Фазе 4, в строке 439 `import_opencode_session_json` — к Фазе 2/4. В реестре команд (строки 425–428) указаны несуществующие команды `get_sessions`, `get_session_details`, `get_session_events`.
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§5.1 строки 693-694), `spec/SPEC.md` (§5.1 команды 10 и 21), `spec/review/sync_part12.md` (§3 расхождения 2 и 3), `spec/review/SYNC.md` (§2 п. 3, 10).
- **Что неверно**:
  1. В `SessionSelector` импорт файла вызывает команду `import_opencode_session_json` со строгими аргументами `{ fileName: string, contents: string }` и получением `SessionAggregateResponse`. В Фазе 6 плана этот контракт не зафиксирован.
  2. Обновление сессий в `SessionSelector` инициирует `onRefreshSessions` через `get_all_sessions`, возвращающий `AllSessionsResult { sessions, adapterErrors }`, который распаковывается в `AgentSession[]`. В Фазе 6 интеграция не указана.
  3. В таблице IPC плана команды названы `get_sessions` вместо `get_all_sessions` / `get_opencode_sessions`.
- **Замена**:  
  В описание `SessionSelector.tsx` Фазы 6 добавить: `интеграция импорта JSON через IPC-команду import_opencode_session_json(fileName, contents) -> SessionAggregateResponse с баннером ошибок role="alert" (data-testid="import-session-error") и обновление списка сессий через onRefreshSessions / get_all_sessions (AllSessionsResult -> AgentSession[])`. Исправить реестр IPC-команд плана в соответствии со SPEC.md §5.1.
- **Статус решения пользователя**: Утверждено SPEC.md §5.1 и SYNC.md §2 (п. 3, 10).

---

### Находка 5: Потеря правила абсолютного приоритета группы `Imported` (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строка 331:  
  `SessionSelector.tsx: выпадающий список сессий, фильтрация по типу агента, честный бейдж IMPORTED...`
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§2 D19-01, §4.2 п. 3, §10.4 п. 4), `spec/SPEC.md` (§10.6 п. 42).
- **Что неверно**: План упомянул бейдж `IMPORTED`, но полностью пропустил обязательное архитектурное решение SPEC.md §10.42: проверка `s.isImported === true` обязана выполняться с наивысшим приоритетом — ДО проверки `parentId`. Все импортированные сессии (включая дочерние субагенты и сироты) всегда закрепляются в специальной верхней группе `Imported`, открытой по умолчанию (D19-01), а не рассеиваются по проектным папкам.
- **Замена**:  
  В `SessionSelector.tsx` добавить: `закрепленная верхняя группа Imported, открытая по умолчанию (инвариант D19-01), с абсолютным приоритетом условия s.isImported === true над s.parentId (решение SPEC.md §10.42) и группировкой по подпроектам getSourceProjectName`.
- **Статус решения пользователя**: Утверждено решением SPEC.md §10.42 и инвариантом D19-01.

---

### Находка 6: Потеря двухфазного отложенного маунта терминала BUG-012 (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строка 333:  
  Для `AgentTile` механизм отложенного маунта не упомянут вовсе.
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 3, §2 BUG-012, §4.4, §10.2, §9.3).
- **Что неверно**: Пропущен ключевой инвариант производительности BUG-012: первичное монтирование карточки разделено на два кадра через `requestAnimationFrame` (на Кадре 1 рендерится плейсхолдер `terminal-placeholder`, на Кадре 2 запускается тяжелый виртуализатор `@tanstack/react-virtual`). Сессии, смонтированные хотя бы раз, кэшируются в `mountedTerminalSessionIds` и при повторном показе или переключении вкладок монтируются синхронно. Без этого UI зависает на 270–290 мс при холодном старте сетки. Этому посвящены 5 из 10 тестов `AgentTile.test.tsx`.
- **Замена**:  
  В `AgentTile.tsx` добавить: `двухфазный отложенный маунт терминала BUG-012 (легковесный плейсхолдер terminal-placeholder на Кадре 1, запуск VirtualTerminal на Кадре 2 через requestAnimationFrame, мгновенный синхронный маунт для сессий из реестра mountedTerminalSessionIds)`.
- **Статус решения пользователя**: Утверждено архитектурным инвариантом BUG-012.

---

### Находка 7: Потеря топологий сетки `AgentGrid` (Master + Tiles, PiP HUD) и мертвого кода `grid-cols-3` (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строка 332:  
  `AgentGrid.tsx: адаптивная сетка карточек агентов...`
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 2, §4.3, §10.4 п. 2), `spec/SPEC.md` (§10.6 п. 40).
- **Что неверно**: План не зафиксировал строгие топологии сетки:
  1. 1 агент — `grid-cols-1`.
  2. 2–4 агента — `grid-cols-2`. Мертвая ветка `grid-cols-3` строго удалена (SPEC.md §10.40).
  3. 5+ агентов (или принудительный выбор) — компоновка **Master + Tiles**: левая мастер-панель 62% (`master-agent-pane`) с полнофункциональным `AgentTile` и правый рэк субагентов 38% (`tiles-sidebar-rack`) с мини-плитками `MiniAgentTile` и фильтром `Active only / All`.
  4. Режим **Picture-in-Picture (PiP HUD)**: фиксированный компактный оверлей 360x240 px (`pip-hud-container`).
- **Замена**:  
  В `AgentGrid.tsx` специфицировать: `детерминированные топологии: 1x1 (grid-cols-1), 2x2 (grid-cols-2 без мертвого кода grid-cols-3 по решению SPEC.md §10.40), Master + Tiles для 5+ агентов (мастер 62% / рэк субагентов 38% с MiniAgentTile и фильтром Active only) и оверлей PiP HUD 360x240 px`.
- **Статус решения пользователя**: Утверждено спецификацией Part 12 и решением SPEC.md §10.40.

---

### Находка 8: Потеря режима Detached Window в `AgentTile` (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строка 333:  
  В `AgentTile` не упомянута обработка открепления окна.
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 3, §2 INV-08, §4.4, §5.1 строки 696-697).
- **Что неверно**: В плане не описана интеграция с хуком `useDetachedWindow` (команды `open_popout_window` и `close_popout_window`): когда карточка откреплена в отдельное системное окно ОС Tauri, в сетке на её месте отображается специальная заглушка с прыгающей иконкой `ExternalLink` (`text-cyan-400 animate-bounce`), заголовком `Viewing in Native Window`, описанием `Syncing streams via zero-copy channel` и кнопкой возврата `Re-dock to Grid`.
- **Замена**:  
  В `AgentTile.tsx` добавить: `поддержка открепленного окна (INV-08 via useDetachedWindow): заглушка Viewing in Native Window с кнопкой Re-dock to Grid в главной сетке при выносе карточки в отдельное системное окно`.
- **Статус решения пользователя**: Утверждено инвариантом INV-08.

---

### Находка 9: Локализация `cleanAgentTitle` только в `AgentGrid` (Искажение скоупа)
- **Фрагмент плана**: `implementation_plan.md`, строка 332:  
  В `AgentGrid.tsx`: `Очистка системных заголовков через cleanAgentTitle.`
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§1 п. 4, §4.1, §10.4 п. 5), `spec/SPEC.md` (§10.6 п. 43).
- **Что неверно**: План повторил ошибку старой реализации (SPEC.md §10.43). Функция `cleanAgentTitle` срезает системные префиксы (`Create team member...`, `(@subagent)`, `look_at:`). Если она локализована только в `AgentGrid`, то в выпадающем списке `SessionSelector` и в плитках `MiniAgentTile` пользователи видят сырые системные заголовки. Решение SPEC.md §10.43 прямо предписывает вынести её в общий модуль `src/utils/agentTitle.ts` и применять во всех компонентах.
- **Замена**:  
  Вынести в план Фазы 6 (или утилит): `реализация cleanAgentTitle в src/utils/agentTitle.ts и ее сквозное применение во всех компонентах отображения: SessionSelector, AgentGrid, MiniAgentTile и PiP HUD (решение SPEC.md §10.43)`.
- **Статус решения пользователя**: Утверждено решением SPEC.md §10.43.

---

### Находка 10: Потеря плейсхолдера невалидного diff во вкладке Diff (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md`, строка 333 (не упоминается).
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§10.4 п. 3), `spec/SPEC.md` (§10.6 п. 41).
- **Что неверно**: Если в шагах обнаружены маркеры диффа (`'diff --git'` или `'@@'`), вкладка `Diff` становится доступной, но при сбое парсера unified diff пользователь видит пустую панель. Решение SPEC.md §10.41 требует рендерить явный плейсхолдер `Unable to parse unified diff structure`. В плане это требование отсутствует.
- **Замена**:  
  В описание `AgentTile.tsx` добавить: `отображение плейсхолдера Unable to parse unified diff structure во вкладке Diff при невозможности разобрать структуру патча (решение SPEC.md §10.41)`.
- **Статус решения пользователя**: Утверждено решением SPEC.md §10.41.

---

### Находка 11: Несогласованность автофокуса поиска `SessionSelector` (Самовольное решение)
- **Фрагмент плана**: `implementation_plan.md`, строка 331 (вопрос обойдён молчанием).
- **Источник**: `spec/parts/part12_ui_shell_session_grid.md` (§4.2, §10.4 п. 6), `spec/SPEC.md` (§11.1 вопрос 15).
- **Что неверно**: В `SPEC.md §11.1` (вопрос 15) зафиксировано решение координатора: автофокус поиска в `SessionSelector` должен привязываться к окончанию отрисовки DOM через `requestAnimationFrame` взамен ненадежного эвристического таймера `setTimeout(..., 50)`. План не отразил это решение и не запросил утверждения у пользователя.
- **Замена**:  
  В `SessionSelector.tsx`: зафиксировать `передачу фокуса в searchInputRef через requestAnimationFrame при открытии дропдауна взамен setTimeout(50)`.
- **Статус решения пользователя**: Решение координатора (SPEC.md §11.15) — утвердить пользователю.

---

### Находка 12: Потеря лейбла активной БД Antigravity (Потеря требования)
- **Фрагмент плана**: `implementation_plan.md` (отсутствует в Фазах 5, 6, 7).
- **Источник**: `spec/review/SYNC.md` (§1.3, §2 п. 1), `spec/SPEC.md` (§11.1 вопрос 20).
- **Что неверно**: План не зафиксировал вердикт `SYNC.md §1.3`: координатор в SPEC.md §11.1 ошибочно предлагал выводить для Antigravity лейбл `'state.vscdb / protobuf'`. В кодовой базе Antigravity использует базы `conversations/*.db` и `conversation_summaries.db`, а `state.vscdb` принадлежит VS Code/Cursor. Лейбл обязан быть строго `'conversations.db / protobuf'`. План проигнорировал эту корректировку.
- **Замена**:  
  В контрактах сессий и отображении активной базы данных зафиксировать: `для сессий Antigravity выводится лейбл 'conversations.db / protobuf' (строгий запрет на 'state.vscdb')`.
- **Статус решения пользователя**: Утверждено проверкой по коду в SYNC.md §1.3.

---

### Находка 13: Самовольное утверждение вымышленных весов детектора обмана (Самовольное решение)
- **Фрагмент плана**: `implementation_plan.md`, строки 57–58 (Вопрос Б-4) и строка 86 (Каталог противоречий, п. 1):  
  `L0: 0.15, L1: 0.20, L2: 0.10, L3: 0.10, L4: 0.15, L5: 0.10, L6: 0.20 (Сумма = 1.00)`.
- **Источник**: `spec/review/SYNC.md` (§1.2, §2 п. 14), `spec/SPEC.md` (§10.3 п. 20, §11.2 п. 3), `src/domain/deceptionTypes.ts:34-88`.
- **Что неверно**: План самовольно объявил утвержденным вектор весов, которого нет ни в коде проекта, ни в `SYNC.md`. В эталонном коде `src/domain/deceptionTypes.ts` и `src-tauri/src/commands/deception.rs` действуют строго нормализованные веса:  
  `L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10` (сумма 1.00).
- **Замена**:  
  Заменить во всех разделах плана веса слоев на подтвержденные кодом: `L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10`.
- **Статус решения пользователя**: Самовольная ошибка плана; привести в соответствие с кодом и SYNC.md §1.2.

---

### Находка 14: Противоречие по персистентности открепленных окон (Самовольное решение)
- **Фрагмент плана**: `implementation_plan.md`, строка 73 (п. 7):  
  `Сохранение состояния открытых popout-окон в sessionStorage для устойчивости при перезагрузке (F5).`
- **Источник**: `spec/SPEC.md` §11.1 (вопрос 14).
- **Что неверно**: В `SPEC.md §11.1` (вопрос 14) прямо решено: `Нет, надежнее опрашивать реально открытые окна через Tauri API WebviewWindow.getByLabel при монтировании хука`. План самовольно предложил противоположное решение (`sessionStorage`), не запросив пользователя.
- **Замена**:  
  Удалить рекомендацию по `sessionStorage`. Состояние открытых окон определять динамически через Tauri API `WebviewWindow.getByLabel('agent-popout-' + agentId)`.
- **Статус решения пользователя**: Требует утверждения пользователем.

---

## 3. Рекомендации по обновлению `implementation_plan.md`

1. **Фаза 6 (UI Shell & Tiles)**:
   - В описании `AgentTile` удалить фантомные вкладки `Radar` и `Telemetry`. Оставить строго: `Stream`, `CoT`, `Diff`.
   - Добавить явное описание двухфазного маунта BUG-012 (`terminal-placeholder` на Кадре 1, `requestAnimationFrame` на Кадре 2, реестр `mountedTerminalSessionIds`).
   - Добавить бейдж `DEMO` (`isDemoSession`) для `AgentTile` и `MiniAgentTile`.
   - В `AgentGrid` специфицировать топологии: 1x1, 2x2 (без мертвого `grid-cols-3` по SPEC §10.40), Master + Tiles (мастер 62% / рэк 38%) и PiP HUD (360x240 px).
   - В `SessionSelector` зафиксировать абсолютный приоритет `s.isImported === true` над `parentId` (SPEC §10.42), закрепление папки `Imported` в самом верху (D19-01) и автофокус через `requestAnimationFrame` (SPEC §11.15).
   - Вынести `cleanAgentTitle` в общий модуль `src/utils/agentTitle.ts` со сквозным применением (SPEC §10.43).
   - В список тестов Фазы 6 явно включить `DemoSessionBadge.test.tsx` (5 тестов) — суммарно 43 теста для компонентов Part 12.
2. **Разделы 1 и 2 плана (Вопросы и противоречия)**:
   - Исправить веса детектора обмана в Вопросе Б-4 на канонические: `0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10`.
   - Внести в каталог решений статус лейбла базы Antigravity: строго `'conversations.db / protobuf'` (SYNC.md §1.3).
   - Исправить реестр 34 IPC-команд в разделе 6.2 на канонический список из SPEC.md §5.1.
