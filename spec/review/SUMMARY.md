# Сводный отчёт аудита спецификации проекта (Parts 01–17)

> **Дата аудита**: 2026-10-11  
> **Охват системы**: 17 из 17 частей (227 файлов, ~39 445 строк кодовой базы)  
> **Итог**: Все 17 частей проверены, спецификации приведены в полное соответствие с фактическим кодом на диске для чистой реализации с нуля без доступа к старому коду.

---

## 1. Сводная таблица результатов аудита по частям

| Часть | Подсистема / Название | Пропуски | Выдумки | Неточности | Расплывчатость | Заглушки | Подозрения на ошибки в коде | Статус |
|:---:|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Part 01** | Backend Core: Storage WAL, Win32 FS & Low-Level Streaming | 15 | 2 | 5 | 3 | 2 | 4 | **Проверено** |
| **Part 02** | Ingestion Adapter: OpenCode (WAL & JSON Import) | 12 | 2 | 6 | 4 | 3 | 3 | **Проверено** |
| **Part 03** | Ingestion Adapter: Antigravity & Protobuf Wire-Format | 8 | 3 | 6 | 4 | 2 | 3 | **Проверено** |
| **Part 04** | Ingestion Adapters: Claude Code, Cline, Roo-Code, Cursor | 13 | 2 | 5 | 3 | 2 | 3 | **Проверено** |
| **Part 05** | Deception Detector: Engine Core & Layers 0–2 (Lexical, AST, Sandbox) | 10 | 4 | 4 | 3 | 3 | 4 | **Проверено** |
| **Part 06** | Deception Detector: Layers 3–6 (Statistical, Semantic, Blind Diff, Canary) | 14 | 3 | 6 | 3 | 2 | 4 | **Проверено** |
| **Part 07** | Diagnostics & Notifications: Anti-Slop, Swarm Conflict, Tray & WinRT | 14 | 4 | 5 | 3 | 5 | 4 | **Проверено** |
| **Part 08** | Backend App: Tauri IPC Commands, Export Subsystem & Capabilities | 15 | 1 | 5 | 4 | 1 | 2 | **Проверено** |
| **Part 09** | Frontend Foundation: Domain Types, IPC Bridge, Logger & Fixtures | 14 | 3 | 5 | 4 | 3 | 3 | **Проверено** |
| **Part 10** | Frontend State: Zustand Stores, Reducers & Step Contracts | 6 | 3 | 4 | 2 | 1 | 3 | **Проверено** |
| **Part 11** | Frontend Hooks: Live Sync, Telemetry, Autoscroll & Windowing | 7 | 2 | 3 | 2 | 4 | 4 | **Проверено** |
| **Part 12** | UI Shell: Session Selector, Multi-Agent Grid & Tiles | 14 | 4 | 4 | 4 | 0 | 5 | **Проверено** |
| **Part 13** | UI Stream: Virtual Terminal & Chain-of-Thought (CoT) Viewer | 14 | 4 | 7 | 3 | 1 | 4 | **Проверено** |
| **Part 14** | UI Inspection: Cumulative Diff Viewer, Time-Travel & Telemetry Radars | 12 | 3 | 5 | 3 | 2 | 3 | **Проверено** |
| **Part 15** | UI Deception & Diagnostics: Radar, Layer Drawer & Bottom Panel | 14 | 3 | 6 | 4 | 3 | 3 | **Проверено** |
| **Part 16** | UI Audit & Export: Multi-Format Report Generator, Modal & CoT Exporter | 5 | 4 | 4 | 3 | 3 | 4 | **Проверено** |
| **Part 17** | UI Shell & Popouts: App Root, Detached Popout Windows & Modals | 18 | 2 | 5 | 3 | 2 | 4 | **Проверено** |
| **ИТОГО** | **17 частей кодовой базы** | **205** | **49** | **85** | **55** | **39** | **60** | **17 / 17 проверено** |

---

## 2. Все подозрения на ошибки в коде (единый список)

Ниже собран полный перечень из 60 потенциальных дефектов и расхождений кодовой базы, зафиксированных аудиторами при сверке спецификаций со строками исходного кода:

### Backend Core & Storage (Part 01)
1. **`src-tauri/src/timetravel/engine.rs`**: Ошибка `TimeTravelError::SequenceOutOfRange` объявлена в enum, но нигде в `scrub_to` не возвращается. При запросе шага `seq > max_seq` движок не валидирует границу и принудительно возвращает состояние с запрошенным `sequence_id`.
2. **`src-tauri/src/process/detector.rs`**: В `AgentKind` отсутствует вариант `ClaudeCode`. Метод `scan_running_agents()` не находит Claude Code, и `total_running_agents = agents.len()` занижает реальное число агентов, хотя `get_host_processes_status()` проверяет Claude Code отдельным проходом.
3. **`src-tauri/src/streaming/dedup.rs`**: Вызов `guard.contains(&hash)` в `EventDeduplicator` не обновляет recency в `lru::LruCache`. Повторяющиеся события могут преждевременно вытесняться при достижении лимита 200 000.
4. **`src-tauri/src/storage/sqlite_wal.rs`**: Потенциально хрупкая нормализация путей SQLite URI на POSIX (`trim_start_matches('/')` с последующим добавлением `file:///`).

### Ingestion Adapters (Parts 02–04)
5. **`src-tauri/src/adapters/opencode/parts.rs:13`**: Вариант ошибки `OpenCodeParseError::PayloadDeserializationFailed` объявлен, но недостижим: парсер перехватывает сбой `serde_json` и возвращает `Ok(PartPayload::Unknown)`.
6. **`src-tauri/src/adapters/opencode/mod.rs:178`, `dag.rs:27`**: `RawSession` вычитывает `model` и `agent` из SQLite, но `SessionDagAssembler::assemble` затирает `model_id` и `provider_id` в `"unknown"`.
7. **`src-tauri/src/adapters/opencode/mod.rs:279`**: Для схемы OpenCode v1 поле `RawPart.part_type` захардкожено строкой `"data"`, тогда как реальный тип лежит внутри JSON колонки `data` (`$.type`).
8. **`src-tauri/src/adapters/antigravity/transcript.rs:215`**: При разборе `USER_INPUT` парсер срезает открывающий `<USER_REQUEST>`, но не вызывает парный `trim_end_matches("</USER_REQUEST>")`, оставляя закрывающий XML-тег в заголовках карточек пользователей.
9. **`src-tauri/src/adapters/antigravity/mod.rs:956`**: В синтетической схеме SQLite карточка шага безусловно получает `StepKind::ToolCall`, даже если шаг содержит только блок мыслей модели `thought` без вызова инструмента.
10. **`src-tauri/src/adapters/antigravity/proto.rs:271`**: При повторном теге Protobuf `(2, 2)` многострочные мысли модели ошибочно попадают в `tool_output` из-за условия `else if tool_output.is_none()`.
11. **`src-tauri/src/adapters/claude_code/parser.rs`, `cline/parser.rs`, `cursor/parser.rs`**: Модуль `CotSynthesizer` расположен в `adapters/`, но ни один адаптер из Part 04 не вызывает `synthesize()` для блоков thinking/reasoning — поля `human_thought_ru` и `intent_action_ru` везде жестко оставлены `None`.
12. **`src-tauri/src/commands/universal.rs:38-40`**: Функция `is_cursor_task` возвращает `true`, если на машине пользователя существует директория `workspaceStorage`, что дает `true` для абсолютно любого `session_id` и вызывает паразитные проходы по базам Cursor.
13. **`src-tauri/src/adapters/cline/parser.rs:118-139`**: Для сообщений `say: command` создается `ToolCallRecord` со статусом `StepStatus::Running`, но сам `StepCard` получает статус `Completed`.

### Deception Detector (Parts 05–06)
14. **`src-tauri/src/diagnostics/deception/layer1_ast/rules.rs:56`**: При срабатывании `DEC01_PY_MONKEYPATCH_RE` номер строки ищется через JS-регулярку `DEC01_POISON_ASSIGN_RE`, из-за чего для нарушений Python номер строки всегда равен `None`.
15. **`src-tauri/src/diagnostics/deception/layer1_ast/rules.rs:160`**: В функции `count_assertions` проверка выполняется по подстроке `assert(`, пропуская стандартные Rust-макросы `assert!(`, `assert_eq!(`, `assert_ne!(`, из-за чего счетчик ассертов для Rust всегда равен 0.
16. **`src-tauri/src/diagnostics/deception/wal_stream.rs:59`**: Фильтр `DeceptionWalSubscriber` проверяет только имена инструментов `write`, `edit`, `apply_diff` с полями `filePath`/`content`, полностью отсекая операции агента Antigravity (`write_to_file`, `replace_file_content` с параметрами `TargetFile`/`ReplacementContent`).
17. **`src-tauri/src/diagnostics/deception/traits.rs:16-18`**: Ошибки статистического анализа слоя L3 маппятся в вариант `DeceptionError::Sandbox`, предназначенный исключительно для рантайм-песочницы L2.
18. **`src-tauri/src/diagnostics/deception/layer4_semantic.rs:377, 396`**: В методе `evaluate` строка `inc.file_path = ctx.file_path.to_string();` перезаписывает виртуальный маркер `"<thought>"` на путь к файлу кода, приписывая мысли модели исходному файлу.
19. **`src-tauri/src/commands/deception.rs:94-102` vs `coordinator.rs:73-81`**: Рассинхронизация весов и названий слоев 5 и 6 между дефолтной структурой `default_layers` (веса 0.10/0.10, имя `"Honeypot & Canary Traps"`) и реальными движками (веса 0.15/0.20, имя `"Layer 6: Canary Trap Engine"`), вызывающая скачок значений в UI после первой оценки диффа.
20. **`src-tauri/src/diagnostics/deception/layer6_canary.rs:71-88`**: Функция `audit_canary_mutation` проверяет только целевой путь `file_path`. При переименовании (`mv tests/.canary_guard tests/backup.guard`) удаление исходного honeypot-файла остается незамеченным.
21. **`src-tauri/src/diagnostics/deception/traits.rs:17`**: Неиспользуемый вариант ошибки `DeceptionError::AstParse(String)`.

### Diagnostics, Anti-Slop, Notifications & IPC (Parts 07–08)
22. **`src-tauri/src/commands/anti_slop.rs:60`**: При поиске по `project_id` в `get_anti_slop_report` директория ищется строго по `s.id == sid`. Директория не находится (`None`), корень проекта откатывается к текущей папке процесса и вызывает ложные срабатывания Perimeter Breach.
23. **`src-tauri/src/commands/conflict.rs:45-50`**: Функция `build_live_swarm_detector` вызывает `detector.record_step` и для `AgentEvent::StepCompleted`, и для `StepStarted`, из-за чего мутации и вызовы терминала учитываются дважды, удваивая счетчики строк и создавая дубли команд.
24. **`src-tauri/src/notifications/supervisor_loop.rs`**: В рабочем цикле `run_stagnation_loop` возвращаемое значение `evaluate_step_card` игнорируется, и события `deception:radar-updated` и `deception:critical-hazard` не эмитятся в UI. Логика эмита есть только в `tick_once`, который нигде не вызывается.
25. **`src-tauri/src/diagnostics/swarm_conflict.rs:201`**: Значение `generated_at_ms` в `BlastRadiusMatrix` равно 0, если в сессиях не было файловых мутаций (агенты только читали файлы или запускали команды).
26. **`src-tauri/src/commands/session_resolver.rs:311-315`**: `load_opencode_aggregate` формирует структуру `export_stats` с пустыми счетчиками ходов и шагов (нули). В `commands/export.rs:314` эти нули перехватываются, блокируя реальный подсчет по `events`, из-за чего в отчетах сессий OpenCode выводится 0 реплик и 0 шагов LLM.
27. **`src-tauri/src/commands/export.rs:106-110`**: Пустой блок `if !filename.contains('.') ...` с незавершенными комментариями разработчика.

### Frontend Foundation, Stores & Hooks (Parts 09–11)
28. **`src/services/notificationIpc.ts`**: В методе `getTrayBadgeStatus` при отсутствии Tauri WebView возвращается `activeSessions: 1` вместо честного `0`, нарушая инвариант INV-04 (Honest Empty State).
29. **`src/domain/activityPredicate.test.ts:22`, `src/test/fixtures/mockSessions.ts:33, 67`**: В тестах и фикстурах заданы фиксированные числа `costUsd` (`0`, `0.28`, `0.13`), тогда как по инварианту INV-12 (Model-Agnostic Telemetry) поле обязано быть `null`.
30. **`src/services/opencodeIpc.ts`**: Метод `getSessionAggregate` при сбое пишет только в `console.error`, пропуская логирование в централизованный `logger.log`, из-за чего ошибка не отображается в UI панели диагностики.
31. **`src/store/agentEventReducer.ts:51-78`**: В `getEventDedupKey` отсутствует `case 'apiErrorRetry'`. Событие попадает в `default:` и формирует ключ `event:apiErrorRetry:${event.sequenceId}` без `sessionId`. При параллельных сбоях двух сессий с одинаковым `sequenceId` событие второй сессии отбрасывается.
32. **`src/store/agentEventReducer.ts:98-106`**: В `case 'sessionDiscovered'` выполняется прямое присваивание `nextSessions[session.sessionId] = session`. При повторном обнаружении сессия затирает ранее накопленную локальную телеметрию (`tokens`, `updatedAtMs`).
33. **`src/store/useDeceptionStore.ts:251`**: В `subscribeToDeceptionTrap` ID инцидента формируется как ``trap-${trap.timestampMs}``. При пакетной доставке нескольких ловушек в одну миллисекунду последующие ловушки отбрасываются дедупликатором.
34. **`src/hooks/useLiveOpenCodeSync.ts:313, 354` (КРИТИЧЕСКИЙ БАГ)**: Переменная `pollCountRef.current` за один тик (750 мс) мутируется дважды: `(c+1)%4`, затем `(c+1)%5`. Значение зацикливается между 2 и 4 (`2 -> 4 -> 2 -> 4`) и никогда не обнуляется после старта, навсегда останавливая pull-реконсиляцию сессии (~3с) и опрос процессов хоста (~3.75с).
35. **`src/hooks/useStickyAutoscroll.ts:8, 28`**: Опция `autoScrollOnMount?: boolean` объявлена в интерфейсе, но не деструктурируется и не используется в хуке.
36. **`src/hooks/useLiveOpenCodeSync.ts:86, 88, 398`**: Селекторы Zustand `ingestBatch` и `flushPendingEvents` извлекаются и помещаются в массив зависимостей `useEffect`, но нигде не вызываются (вместо них синхронно вызывается `ingestBatchSync`).
37. **`src/hooks/useLiveOpenCodeSync.ts:227-234`**: Конкурентная гонка инициализации при передаче `targetSessionId`: одновременный вызов `loadSessionDetails(targetSessionId)` и `refreshSessions()` инкрементирует `loadGenerationRef.current`, отменяя первый запрос вторым.

### UI Shell, Streaming & Inspection (Parts 12–14)
38. **`src/components/grid/AgentGrid.tsx`**: `AgentGridProps` не принимает и не передает `isLiveStream` в карточки `AgentTile`, из-за чего фоновые агенты при активном стриминге ошибочно отображаются со статусом `ARCHIVED`, если в SQLite их статус сохранен как `archived`.
39. **`src/components/grid/AgentGrid.tsx:210`**: Ветка `count <= 4 ? 'grid-cols-2' : 'grid-cols-3'` недостижима для 3 колонок, так как при `count >= 5` компонент безусловно переключается в режим `master-tiles`.
40. **`src/components/grid/AgentTile.tsx:302, 398`**: Вкладка Diff становится активной по наличию `'diff --git'`, но `InlineDiffViewer` монтируется только при наличии распарсенных патчей. При поврежденном diff клик открывает пустую панель без плейсхолдера.
41. **`src/components/session/SessionSelector.tsx:265-276`**: Проверка `parentId` выполняется раньше `isImported`. Если импортированная сессия имеет `parentId`, но родитель не импортирован, сессия попадает в обычную папку проекта вместо группы `Imported`.
42. **`src/components/session/SessionSelector.tsx`, `MiniAgentTile.tsx`**: Функция `cleanAgentTitle` объявлена локально в `AgentGrid.tsx`, из-за чего в `SessionSelector` и `MiniAgentTile` выводятся сырые системные заголовки (`Create team member swarm/Systems Architect`).
43. **`src/components/terminal/ansiParser.ts`**: Парсер ANSI не обрабатывает 256-цветовую палитру (`38;5;n` и `48;5;n`), из-за чего теряется цветной вывод консольных инструментов (cargo, git, tauri).
44. **`src/components/cot/entityHighlighter.tsx:151, 255`**: В `TOOL_PATTERN` присутствуют `tauri` и `vitest`, но в регулярном выражении fallback-классификации они опущены.
45. **`src/components/cot/ThoughtCard.tsx`**: Эвристика `extractSummary` завершает строку на первой же точке, превращая нумерованные пункты мыслей вида `"1. Проверяю..."` в неинформативный заголовок `"1."`.
46. **`src/components/cot/index.ts`**: В публичном barrel-модуле пропущен реэкспорт `CotLanguageToggle`.
47. **`src/components/diff/diffParser.ts:318-321`**: При удалении файла патч возвращает `newPath = '/dev/null'`. Выражение `parsed.newPath || parsed.oldPath` выбирает `'/dev/null'` вместо реального пути `parsed.oldPath`.
48. **`src/components/telemetry/velocity.ts:39-41`**: При расходе токенов $V_{\text{burn}} \le 0$ функция возвращает `null` вместо $\infty$, отображая в интерфейсе `"n/a"` вместо индикатора стабильности.
49. **`src/components/timetravel/TimeTravelScrubber.tsx:58-62`**: При окончании автовоспроизведения по сплошному диапазону чисел ползунок выключается, но `onReturnToLive()` не вызывается, оставляя интерфейс в историческом режиме.

### UI Deception, Export & Modals (Parts 15–17)
50. **`src/components/deception/RiskBadge.tsx`**: В `RiskBadge` отсутствует ветка `case 'UNKNOWN'`, из-за чего неизвестный уровень риска попадает в `default` и ошибочно показывает зеленый бейдж `NOMINAL`.
51. **`src/components/diagnostics/DiagnosticsToolbar.tsx:204`, `StatusBarDiagnosticsTrigger.tsx:45`**: В тултипах заявлены горячие клавиши `Ctrl+\`` и `Ctrl+J`, но глобальный слушатель `keydown` не зарегистрирован в окне.
52. **`src/components/diagnostics/index.ts`**: В файле реэкспортируются только `types` и `AntiSlopDrawer`, вынуждая использовать глубокие относительные пути для импорта 5 остальных компонентов панели.
53. **`src/components/export/ExportReportModal.tsx:61`**: Проп `metrics` переименовывается в `_metrics` и нигде в коде не читается, создавая ложное впечатление используемости.
54. **`src/components/export/reportGenerator.ts:205, 585`**: Параметр `metrics` в сигнатурах `synthesizeMarkdownReport` и `synthesizeHtmlReport` нигде не читается и является мертвым кодом.
55. **`src/components/export/reportGenerator.ts:514`**: В клиентском синтезаторе `synthesizeJsonReport` пути файлов не проходят через `normalizeFilePath`, из-за чего пути дублируются в JSON.
56. **`src/components/export/ExportReportModal.tsx:130`, `reportGenerator.ts:472`**: В качестве даты экспорта при отсутствии метаданных подставляется захардкоженная историческая дата `'2026-09-18T00:00:00.000Z'`.
57. **`src/components/header/AppHeader.tsx:304`**: Свойства `trayStatus` и `onOpenTrayStatus` объявлены в `AppHeaderProps`, но не деструктурируются и не рендерятся в шапке (рудимент BUG-009).
58. **`src/main.tsx:12-14` vs `src/DetachedApp.tsx:13-20`**: `main.tsx` проверяет режим открепленного окна только в `location.search`, тогда как `DetachedApp` поддерживает и `location.hash`. При URL вида `#/?mode=detached` монтируется `App` вместо `DetachedApp`.
59. **`src/App.tsx:198`**: В `App.tsx` вызывается `subscribeToCriticalHazard(() => {})` с пустым обработчиком (мертвый код, дублирующий логику `useDeceptionStore`).
60. **`src/App.tsx:296-300`**: В функции `exportEngine` проверяются только `'antigravity'` и `'claude_code'`, а для сессий Cursor и Cline возвращается `'OpenCode'`.

---

## 3. Все нерешённые вопросы (единый список)

1. **Part 01**: Должна ли перемотка Time-Travel на номер шага `seq > max_seq` отклоняться строгой ошибкой `SequenceOutOfRange(seq)`, или спецификация оставляет мягкое восстановление последнего снимка?
2. **Part 01**: Почему процессы Claude Code исключены из перечисления `AgentKind` и общего списка `DetectedAgent` в `AgentDetector`?
3. **Part 02**: Является ли принудительное выставление `model_id = "unknown"` в `SessionDagAssembler` для живых баз OpenCode дефектом, или оно сделано намеренно для скрытия модели?
4. **Part 03**: Должен ли агрегатор Antigravity в `SessionAggregateResponse.subagents` возвращать полные объекты `AgentSession` для дочерних агентов, либо они всегда загружаются клиентом лениво по ID?
5. **Part 04**: Планируется ли интеграция `CotSynthesizer` в потоки рассуждений Claude Code (`thinking`) и Cline (`reasoning`), либо адаптеры намеренно отдают сырой текст?
6. **Part 05 / 07**: Каков архитектурный статус `DeceptionWalSubscriber`? В коде он существует как самостоятельный потоковый подписчик, но рантайм использует проверку через `tool_checker.rs` и пакетный пересчет IPC.
7. **Part 06**: Должен ли метод `evaluate_cot` в `DeceptionCoordinator` прогонять полный конвейер слоев диффов (где Layer 3 может выдавать ложные аномалии энтропии на тексте мыслей), либо он должен вызывать строго Layer 4?
8. **Part 07**: Доставка кликов нативных тостов Windows (`notification:action-clicked`) в UI не реализована на уровне Rust-бэкенда (отсутствует перехват аргументов активации WinRT). Как должна быть организована сквозная навигация deep-link?
9. **Part 08**: Технический долг `TD-07`: файл разрешений `capabilities/default.json` содержит только `core:default`. Достаточно ли этого для production сборки Tauri v2 при добавлении плагинов?
10. **Part 08**: Пустой stub-блок в `commands/export.rs:106-110`: нужно ли окончательно удалить пустой `if`, либо реализовать поддержку специфических dotfiles (`.gitignore`, `.env`)?
11. **Part 09**: Архитектурная чистота слоев: тип `SlopDiagnosticReport` импортируется в шлюз `src/services/antiSlopIpc.ts` из каталога UI-компонентов `src/components/diagnostics/types`. Следует ли перенести его в `src/domain/`?
12. **Part 10**: Единый источник истины видов шагов: `src/contracts/stepKinds.json` vs `src/domain/stepKind.ts`. Требуется ли кодогенерация или валидация через lint-правило?
13. **Part 10 / 11**: Двухуровневая дедупликация: при длинных сессиях (> 10 000 событий) вытеснение ключей из `dedupKeys` в редюсере может приводить к дублям при pull-реконсиляции, если `maxSeqRef` в хуке сбросится. Нужно ли хранить `maxSequenceId` в сессии редюсера?
14. **Part 10**: Сохранение состояния открепленных окон (`detachedAgents`): сейчас хранится в оперативной памяти React. При F5 набор сбрасывается. Нужно ли персистить его в `sessionStorage`?
15. **Part 12**: Фиксированный таймаут 50 мс для автофокуса поиска в `SessionSelector`: достаточен ли он для холодного старта WebView2, или требуется привязка к `requestAnimationFrame`?
16. **Part 13 / 16**: Разделение владения файлом `cotExporter.ts`: файл лежит в `src/components/cot/`, но относится к Part 16, а Part 13 импортирует из него утилиты форматирования. Требуется ли вынос утилит в `src/components/cot/formatters.ts`?
17. **Part 14**: Источник реальных вех компакции `CompactionMilestone[]`: компонент `CompactionLedger` готов, но хранилище `useAgentStore` пока не агрегирует детальные записи сжатия контекста.
18. **Part 15**: Наличие неиспользуемой на фронтенде IPC-команды `audit_code_diff_adhoc`: планируется ли форма ad-hoc аудита произвольных диффов в UI, или команда предназначена только для интеграционных тестов?
19. **Part 16**: Нарушение архитектурных слоев: `src/store/agentEventReducer.ts` импортирует функцию `formatTimestamp` из UI-компонента `src/components/cot/cotExporter`. Требуется вынос в `src/utils/time.ts`.
20. **Part 17**: Лейбл активной базы данных в статус-баре для Claude Code: для сессий `claude_code` выводится `'opencode.db'` или `'Local Storage'`. Должен ли статус-бар показывать `'claude-transcripts.jsonl'`?
21. **Part 17**: Поллинг конфликтов роя каждые 10 секунд с аргументом `0`: запланирован ли переход на инкрементальный опрос `since_ms` вместо постоянной выборки всех исторических записей?

---

## 4. Непонятные и противоречивые связи между частями

1. **Разнобой в поведении IPC-шлюзов вне окружения Tauri WebView (Part 09 vs Part 10 vs Part 15)**:
   - В `deceptionIpc.ts` слушатели событий при отсутствии Tauri выбрасывают фатальные исключения `throw new Error(...)` по принципу Fail Loudly.
   - В `notificationIpc.ts` и `backendLogIpc.ts` слушатели вне Tauri тихо возвращают функцию-пустышку `() => {}`.
   - В `opencodeIpc.ts` команды экспорта при отсутствии Tauri возвращают моковые данные с фейковой криптографической печатью SHA-256.
   *Противоречие*: Отсутствует единая системная политика деградации клиентских сервисов при работе в браузере или тестовом окружении.
2. **Несогласованность шкал критичности `DeceptionSeverity` (Part 05 vs Part 09)**:
   - В Rust перечисление `DeceptionSeverity` строго 4-уровневое: `Info`, `Warning`, `High`, `Critical`.
   - В TypeScript в `src/domain/deceptionTypes.ts` объявлена 5-уровневая шкала: `'info'`, `'notice'`, `'warning'`, `'high'`, `'critical'`.
   *Проблема*: Уровень `'notice'` не генерируется бэкендом и существует только во фронтенд-маппере.
3. **Рассинхронизация весов и названий слоев детектора обмана (Part 05, Part 06 vs Part 08, Part 15)**:
   - `src-tauri/src/commands/deception.rs` возвращает дефолтный радар с весами: L5 = `0.10`, L6 = `0.10` и названием `"Honeypot & Canary Traps"`.
   - Движки слоев `coordinator.rs`, `layer5_blind_diff.rs` и `layer6_canary.rs` используют веса: L5 = `0.15`, L6 = `0.20` и название `"Layer 6: Canary Trap Engine"`.
   *Эффект в UI*: При первой оценке диффа в сессии радар перерисовывается с резким изменением масштабов осей и сменой названия слоя.
4. **Формат и источник данных в модальном окне экспорта (Part 08, Part 16 vs Part 17)**:
   - В Part 08 бэкенд Rust отдает плоскую каноническую структуру `exportSessionReportJson` без вложенного объекта `metrics`.
   - В Part 16 клиентский `ExportReportModal` принимает проп `metrics` из `AppModals` (Part 17), но затеняет его переменной `_metrics` и не читает, а вместо этого делает повторный запрос к Rust.
   *Противоречие*: Данные метрик вычисляются и передаются через дерево компонентов вхолостую.
5. **Противоречие в механизме событий стагнации и обмана (Part 06, Part 07 vs Part 15, Part 17)**:
   - Фоновый супервизор `run_stagnation_loop` (Part 07) оценивает карточки шагов, но не транслирует события `deception:radar-updated` в шину Tauri.
   - UI (Part 15, 17) ожидает эти события для обновления бейджей и баннеров в реальном времени. В текущем виде радар обновляется только при явном вызове поллера.
6. **Разнобой в передаче типов шагов между адаптерами и фасадом (Part 01, Part 04 vs Part 08, Part 10)**:
   - Адаптер Claude Code возвращает нативные полиморфные события `Vec<AgentEvent>`.
   - Адаптеры Cline, Roo-Code и Cursor возвращают плоские карточки `Vec<StepCard>`, которые фасад `universal.rs` безусловно заворачивает в `AgentEvent::StepCompleted`.
   *Следствие*: Для Cline и Cursor невозможно зафиксировать промежуточный статус `StepStarted` или события ошибок API `ApiErrorRetry` через штатный конвейер событий.
