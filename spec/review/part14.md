# Отчёт ревью спецификации Part 14: UI Inspection & Replay — Cumulative Diff Viewer, Time-Travel & Telemetry Radars

> **Файл спецификации**: `spec/parts/part14_ui_inspection_replay.md`  
> **Дата проверки**: 2026-10-11  
> **Статус проверки**: Проверено и исправлено

---

## 1. Число находок по категориям

| Категория | Количество | Краткое описание |
|---|:---:|---|
| **1. Пропуски** | 12 | Отсутствовали интерфейсы `DiffLineRowProps`, `SplitDiffViewProps`, `SplitRow`, `SwarmConflictRadarProps`, `ContextHealthRadarProps`, `ContextGaugeSvgProps`, `CompactionLedgerProps`; функция `getZoneColor`; полная сигнатура шага в `extractDiffHistoryFromSteps` с фолбэками таймштампа; форма прямого ввода шага в `TimeTravelScrubber`; алгоритм группировки контекстных строк; атрибуты ARIA и data-testid. |
| **2. Выдумки** | 3 | Выдуманный вызов IPC-команды `get_swarm_conflicts` в `SwarmConflictRadar.tsx` (в коде вызывается только `get_blast_radius_matrix`); неверное количество тест-сьютов (4 вместо 5) и тестов (34 вместо 42); ретроспективное утверждение о статусе "Реализовано и верифицировано" в шапке. |
| **3. Неточности** | 5 | Ошибочный синтаксис префиксов строк Markdown в `formatDiffMarkdown`; формат лейбла ревизии в `diff-revision-select` (`slice(0, 7)` и `rev / revs`); отсутствие intra-line подсветки в `SplitDiffView`; утверждение о монтировании `TimeTravelScrubber` в `AgentTile`; расхождение `Math.round` и `toFixed(1)` при обработке `saturationPct`. |
| **4. Расплывчатость** | 3 | Общие формулировки связей со store (Part 10) без указания ключей и редукторов; неполное описание механизма копирования в буфер обмена; расплывчатое описание полей карточки коллизии роя. |
| **5. Заглушки** | 2 | Проп `compactions` в модальном окне `AppModals.tsx` не передается в `ContextHealthRadar` (всегда пустой массив `[]`, заглушка передачи данных); компонент `TimeTravelScrubber` полностью функционален, но не смонтирован ни в один верхнеуровневый экран UI (автономная готовность). |
| **6. Подозрения на ошибки в коде** | 3 | В `diffParser.ts` при удалении файла (`newPath = '/dev/null'`) `rawPath` выбирает `'/dev/null'` вместо `oldPath`; в `velocity.ts` при $V_{\text{burn}} \le 0$ возвращается `null` ("n/a") вместо $\infty$; в `TimeTravelScrubber.tsx` при окончании автовоспроизведения без `availableSequences` не вызывается `onReturnToLive()`. |

---

## 2. Список исправлений (что было → что стало)

1. **Статус подсистемы в шапке**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (20 файлов, 2 586 LOC TypeScript/React, 4 тест-сьюта...)`
   - *Стало*: Спецификационное описание назначения документа для реализации системы с нуля, без ретроспективных оценок старого кода.
2. **Интерфейс `DiffLineRowProps`**:
   - *Было*: Компонент строки описан только текстом без интерфейса свойств.
   - *Стало*: Добавлен интерфейс `export interface DiffLineRowProps { line: DiffLine; }`.
3. **Интерфейсы `SplitDiffViewProps` и `SplitRow`**:
   - *Было*: Свойства компонента не специфицированы, логика разбиения на пары описана абстрактно.
   - *Стало*: Зафиксирован интерфейс `SplitDiffViewProps { hunks: DiffHunk[]; }`, внутреннее представление `SplitRow` и парсинг смежных delete/add ($i += 2$). Указано, что в режиме Split внутристрочная подсветка символов намеренно не рендерится.
4. **Экспортируемая функция `getZoneColor` в `velocity.ts`**:
   - *Было*: Функция упоминалась только косвенно в `ContextGaugeSvg`.
   - *Стало*: В раздел 4.8 добавлена полная спецификация функции `getZoneColor(zone: ContextZone): string` со всеми пятью hex-цветами (unknown: `#71717a`, nominal: `#10b981`, caution: `#f59e0b`, imminent: `#f97316`, critical: `#ef4444`).
5. **Вызов IPC в `SwarmConflictRadar.tsx`**:
   - *Было*: Утверждалось, что компонент вызывает две IPC-команды: `get_blast_radius_matrix` и `get_swarm_conflicts`.
   - *Стало*: Исправлено на единственный вызов `getBlastRadiusMatrix()`. Уточнено, что список коллизий инкапсулирован внутри `BlastRadiusMatrixDto.conflicts`.
6. **Полная сигнатура шага и таймштамп в `extractDiffHistoryFromSteps`**:
   - *Было*: Типизация `steps` не была формализована; отсутствовало описание вычисления времени шага.
   - *Стало*: Зафиксирован тип входного массива шагов с полями `startMs`, `endMs`, `toolCall` и цепочка фолбэка: `timestamp = step.endMs ?? step.startMs ?? Date.now()`.
7. **Форматирование строк Markdown в `formatDiffMarkdown`**:
   - *Было*: Зафиксирован псевдокод `- L<oldLineNumber> <content>`.
   - *Стало*: Описан точный алгоритм: строки `hunk_header` пропускаются внутри тела hunk; префикс контекста формируется как `  L<old>->L<new> <content>`, `  L<old> <content>` или `  ->L<new> <content>`.
8. **Формат лейблов ревизий в `InlineDiffViewer`**:
   - *Было*: `Rev #N (Seq <sequenceId> | <stepId[0..7]>)` и `Cumulative Diff (X revs)`.
   - *Стало*: Точный синтаксис: `Rev #${idx + 1} (Seq ${entry.sequenceId} | ${entry.stepId.slice(0, 7)})` и `Cumulative Diff (${fileEntries.length} ${fileEntries.length === 1 ? 'rev' : 'revs'})`.
9. **Форма ручного ввода шага в `TimeTravelScrubber`**:
   - *Было*: Упоминался только абстрактный клик по счетчику.
   - *Стало*: Описана форма `<form onSubmit={handleStepSubmit}><input autoFocus type="number" .../></form>`, переход в режим редактирования по клику на `scrubber-counter` и нахождение ближайшего дискретного шага при submit или blur.
10. **Реестр тестов и тест-сьютов (Section 8.2)**:
    - *Было*: Заявлено 4 тест-сьюта и 34 теста (с пропуском тестов Fixture B и ContextHealthRadar).
    - *Стало*: Зафиксировано ровно 5 тест-сьютов и 42 теста Vitest (5 в readonly, 4 в opencodeExport, 14 в InlineDiffViewer, 6 в TimeTravelScrubber, 13 в ContextHealthRadar).
11. **Связи с карточкой агента `AgentTile.tsx`**:
    - *Было*: Утверждалось, что `TimeTravelScrubber` интегрирован во вкладки `AgentTile`.
    - *Стало*: Исправлено: во вкладку `Diff` интегрирован только `InlineDiffViewer`, а `TimeTravelScrubber` является автономным компонентом, подготовленным для перемотки.
12. **Механизм буфера обмена Clipboard API**:
    - *Было*: «копирует активный дифф в системный буфер».
    - *Стало*: Описан асинхронный вызов `navigator.clipboard.writeText` с резервным fallback через скрытый DOM-элемент `textarea` (`position: fixed; left: -999999px`), а также таймер очистки обратной связи `"Copied!"` (2000 мс).

---

## 3. Подозрения на ошибки в коде

1. **⚠️ Путь к файлу при удалении (`diffParser.ts:318-321`)**:
   - *Проблема*: При удалении файла патч Git имеет вид `--- a/src/app.ts\n+++ /dev/null`. Функция `parseUnifiedDiff` парсит `newPath = '/dev/null'`. В строке 318 выбор пути реализован как:
     ```typescript
     const rawPath = parsed.newPath || parsed.oldPath || argTarget;
     ```
     Так как строка `'/dev/null'` истинна (`truthy`), `rawPath` принимает значение `'/dev/null'`. В результате в истории сессии файл регистрируется под именем `/dev/null`, а не под своим настоящим путем `parsed.oldPath`.
   - *Как должно быть по замыслу*: Если `parsed.newPath === '/dev/null'` или пуст, приоритет выбора обязан отдаваться `parsed.oldPath || argTarget`.
2. **⚠️ Возврат `null` ("n/a") при нулевой скорости расхода токенов (`velocity.ts:39-41`)**:
   - *Проблема*: В функции `calculateProjectedSafeSeconds`:
     ```typescript
     if (burnVelocity <= 0) {
       return null;
     }
     ```
     Если лимит модели `maxTokens` известен и текущее количество токенов не превышает 85%, но агент временно простаивает ($V_{\text{burn}} = 0$), функция возвращает `null`, что в интерфейсе выводится как `"n/a"`. Это вводит пользователя в заблуждение, будто лимит модели или телеметрия неизвестны.
   - *Как должно быть по замыслу*: При $V_{\text{burn}} \le 0$ безопасное время теоретически бесконечно ($\infty$). Либо должен возвращаться специальный маркер бесконечности, либо в UI должно отображаться `"∞"` вместо `"n/a"`, резервируя `"n/a"` только для `maxTokens === null`.
3. **⚠️ Застревание в историческом режиме при окончании воспроизведения (`TimeTravelScrubber.tsx:58-62`)**:
   - *Проблема*: В таймере автовоспроизведения, если массив `availableSequences` пуст (перемотка по сплошному диапазону чисел):
     ```typescript
     } else if (currentSequence < maxSequence) {
       onScrub(currentSequence + 1);
     } else {
       setIsPlaying(false);
     }
     ```
     Когда ползунок доходит до `maxSequence`, таймер просто выключается (`setIsPlaying(false)`), но `onReturnToLive()` не вызывается (в отличие от ветки с `availableSequences`, где `onReturnToLive()` вызывается). Из-за этого баннер исторического режима может остаться активным на последнем шаге до ручного нажатия кнопки.
   - *Как должно быть по замыслу*: В ветке `else` необходимо вызывать `onReturnToLive()`, чтобы при достижении конца воспроизведения интерфейс автоматически возвращался в живой режим.

---

## 4. Заглушки в коде

1. **Проброс истории сжатий в `AppModals.tsx`**:
   - *Замысел*: Компонент `CompactionLedger` полностью реализован для отображения сокращения токенов, дельт и вытесненных ключей. Однако в `AppModals.tsx:99` компонент `ContextHealthRadar` вызывается без пропа `compactions`:
     ```tsx
     <ContextHealthRadar snapshot={contextSnapshot} />
     ```
     Поэтому проп `compactions` всегда принимает значение по умолчанию `[]`, и в боевом приложении модальное окно телеметрии всегда показывает empty state `No compaction events logged yet.`.
   - *Статус*: Помечено в спецификации как `(в коде заглушка/не подключено к store)`.
2. **Монтирование `TimeTravelScrubber` в интерфейсе**:
   - *Замысел*: Компонент `TimeTravelScrubber` разработан как интерактивный плеер истории с пинами вех и таймером воспроизведения. Он полностью протестирован (6 тестов), но в настоящее время не вмонтирован ни в `AgentTile`, ни в `AppModals`, ни в `StatusBar`.
   - *Статус*: Помечено в спецификации как `(компонент автономной готовности / в коде заглушка по интеграции в layout)`.

---

## 5. Нерешённые вопросы и связи с другими частями

1. **Источник реальных вех компакции `CompactionMilestone[]`**:
   - Функция `createContextSnapshot` (`src/hooks/useAppTelemetrySnapshot.ts`) умеет подсчитывать `compactionCount` по шагам `kind === 'compaction_boundary'`.
   - Однако детальные объекты `CompactionMilestone` (с полями `preTokens`, `postTokens`, `reductionPercentage`, `summaryText`, `evictedKeys`) в `useAgentStore` сейчас не агрегируются.
   - *Вопрос*: Следует ли в `agentEventReducer.ts` (Part 10) добавить парсер событий компакции из адаптеров OpenCode/Antigravity для наполнения реестра `compactions: CompactionMilestone[]`?
2. **Интеграция `TimeTravelScrubber` с карточкой агента `AgentTile`**:
   - В `AgentTile.tsx` передаются пропсы `currentScrubSequence` и `onScrubSequence` в компонент `CotStreamView`, но сам скруббер скрыт.
   - *Вопрос*: Планируется ли размещение `TimeTravelScrubber` в футере карточки агента или в отдельной панели инспектора истории?
