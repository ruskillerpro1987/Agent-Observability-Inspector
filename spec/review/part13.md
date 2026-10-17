# Отчёт ревью спецификации Part 13: UI Streaming & Observation — Virtual Terminal & CoT Viewer

> **Файл спецификации**: `spec/parts/part13_ui_stream_terminal_cot.md`  
> **Дата проверки**: 2026-10-11  
> **Статус проверки**: Проверено и исправлено

---

## 1. Число находок по категориям

| Категория | Количество | Краткое описание |
|---|:---:|---|
| **1. Пропуски** | 14 | Отсутствовали интерфейсы `TerminalLineProps`, `TerminalCoTBlockProps`, функция `formatDuration`, параметры `observeElementRect`, ре-измерение строк `measureElement` при сворачивании CoT, клавиатурная доступность, детекция строк по смещению виртуализатора, 15-й тест в `VirtualTerminal.test.tsx`, функции-зависимости из `cotExporter.ts`, атрибут `data-sequence-id`, формула номера шага, очистка таймеров/кэша. |
| **2. Выдумки** | 4 | Заявление о поддержке 256 цветов ANSI в `ansiParser.ts`, процентная метрика "снижение промахов useMemo на 86–92%", утверждение об экспорте `CotLanguageToggle` из `index.ts`, утверждение о статусе "Реализовано и верифицировано". |
| **3. Неточности** | 7 | Ошибочный счёт тестов (41 вместо 42, 14 вместо 15 в терминале), несоответствие `overscan: 30` с историческими заметками BUG-007, условие подавления скролла в TERM-06, состав реэкспортов `src/components/cot/index.ts`, язык текста плавающей кнопки, граница парсинга TrueColor, дефолт `emptyMessage`. |
| **4. Расплывчатость** | 3 | Неконкретные описания: алгоритм извлечения строк при событии `copy`, логика выбора языка и нормализации текста в `ThoughtCard`, формирование ключа `streamKey` и триггеры автоскролла в `CotStreamView`. |
| **5. Заглушки** | 1 | Пропсы `currentScrubSequence` и `onScrubSequence` в `CotStreamViewProps` объявлены для совместимости, но не используются внутри `CotStreamView` (лента рассуждений намеренно не фильтруется по скрубберу). |
| **6. Подозрения на ошибки в коде** | 4 | Отсутствие 256 цветов ANSI в `ansiParser.ts`, пропуск `tauri` и `vitest` в fallback-списке инструментов `entityHighlighter.tsx`, обрезка сводки `extractSummary` на цифрах с точкой в `ThoughtCard.tsx`, забытый реэкспорт `CotLanguageToggle` в `src/components/cot/index.ts`. |

---

## 2. Список исправлений (что было → что стало)

1. **Статус подсистемы в шапке**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (18 файлов, 2 805 LOC TypeScript/React, 41 unit-тест Vitest...)`
   - *Стало*: Очищенное техническое описание назначения документа без ретроспективных утверждений о статусе старого кода.
2. **Инвариант TERM-04 (метрика useMemo)**:
   - *Было*: `...снижение промахов useMemo на 86–92%`
   - *Стало*: Точное описание алгоритма инкрементального кэширования `itemsCacheRef` с проверкой append-only и откатом `slice(0, -1)` к `startLine` без выдуманных процентных метрик.
3. **Инвариант TERM-06 (условия автоскролла)**:
   - *Было*: указана только проверка `isUserSelecting()`
   - *Стало*: зафиксированы обе проверки: `isMouseDownRef.current || isUserSelecting()`.
4. **Интерфейсы компонентов терминала в Section 3**:
   - *Было*: описан только `VirtualTerminalProps`.
   - *Стало*: добавлены полные интерфейсы `TerminalLineProps` и `TerminalCoTBlockProps`.
5. **Экспортируемая функция `formatDuration`**:
   - *Было*: только словесное описание логики форматирования.
   - *Стало*: зафиксирована экспортируемая сигнатура `formatDuration(ms: number): string` и её использование в `DurationTimer`.
6. **Поддержка цветов в `ansiParser.ts`**:
   - *Было*: заявлена поддержка "16/256 цветов, TrueColor 24-bit".
   - *Стало*: исправлено на 16 стандартных/ярких цветов + TrueColor 24-bit (`38;2;R;G;B` и `48;2;R;G;B`), а отсутствие 256-цветовой палитры помечено как подозрение на ошибку в коде.
7. **Количество тестов и реестр в Section 8**:
   - *Было*: 41 тест Vitest суммарно, 14 тестов в `VirtualTerminal.test.tsx`.
   - *Стало*: 42 теста Vitest суммарно, 15 тестов в `VirtualTerminal.test.tsx` (добавлен пропущенный тест `handles streaming line appends stably with batched autoscroll and stable keys`).
8. **Реэкспорт `src/components/cot/index.ts`**:
   - *Было*: ошибочно заявлялось, что экспортируется `CotLanguageToggle`.
   - *Стало*: зафиксирован фактический состав экспортов (`ThoughtCard`, `DurationTimer`, `types`, `entityHighlighter`, `cotHumanizer`, `CotStreamView`, `cotExporter`, `CotHeaderControls`), а отсутствие `CotLanguageToggle` отмечено как подозрение на ошибку.
9. **Входные зависимости от `cotExporter.ts` (Part 16)**:
   - *Было*: указаны только функции скачивания файлов.
   - *Стало*: добавлены функции форматирования и фильтрации: `formatTimestamp`, `getStepThoughtText`, `getStepCategoryTitle`, `getReasoningSteps`, `sanitizeCategoryTitle`.
10. **Алгоритм работы со строками в `VirtualTerminal`**:
    - *Было*: поверхностное описание скролла и выделения.
    - *Стало*: описана функция `observeElementRect` (дефолты 800x600), вычисление строки клика при `mousedown` через `closest('[data-index]')` и `virtualizer.getVirtualItemForOffset`, ре-измерение строк `virtualizer.measureElement` при клике `onToggle`, очистка `pinnedSelectionRangeRef` по событию `selectionchange`.
11. **Текст плавающей кнопки в `CotStreamView`**:
    - *Было*: `К последнему шагу ↓` / `Resume Scroll ↓` без пояснения условия.
    - *Стало*: явное условие `language === 'ru' ? 'К последнему шагу ↓' : 'Resume Scroll ↓'`.
12. **Рендеринг тегов кода в `renderThoughtContent`**:
    - *Было*: описаны только бэктики.
    - *Стало*: поддержан разбор обоих форматов: бэктики `` `code` `` и теги `<code>...</code>` с извлечением содержимого `slice(6, -7)`.
13. **Атрибут `data-sequence-id` и вычисление номера шага в `CotStreamView`**:
    - *Было*: не описано, откуда берется номер шага.
    - *Стало*: добавлена формула `stepNumber = step.sequenceId > 0 ? step.sequenceId : step.stepIndex !== undefined ? step.stepIndex + 1 : idx + 1` и атрибут `data-sequence-id`.

---

## 3. Подозрения на ошибки в коде

1. **⚠️ Отсутствие поддержки 256-цветовой палитры ANSI (`ansiParser.ts`)**:
   - *Проблема*: коды `\x1b[38;5;Nm` и `\x1b[48;5;Nm` не обрабатываются, что приводит к потере подсветки при выводе команд сборки и инструментов (cargo, git, tauri).
   - *Как должно быть*: парсер должен распознавать `code === 38 && codes[i+1] === 5` и маппить индекс цвета 0–255 в CSS hex-код.
2. **⚠️ Рассинхронизация списка инструментов в `entityHighlighter.tsx`**:
   - *Проблема*: в `TOOL_PATTERN` присутствуют `tauri` и `vitest`, но в регулярном выражении fallback-классификации `structured.entities` (строки 151 и 255) они опущены (`/\b(read|write|edit|bash|glob|grep|cargo|npm|git)\b/i`).
   - *Как должно быть*: оба паттерна должны использовать единый полный список поддерживаемых инструментов разработки.
3. **⚠️ Эвристика `extractSummary` в `ThoughtCard.tsx` режет нумерацию**:
   - *Проблема*: регулярное выражение `/^([^.!?\n]+[.!?]?)/` завершает сводку на первой же точке. Если текст рассуждения начинается с нумерованного пункта (например, `"1. Проверяю WAL..."`), функция вернет `"1."`.
   - *Как должно быть*: перед точкой-терминатором должна проверяться не-цифровая граница слова либо минимальная длина фразы.
4. **⚠️ Отсутствие реэкспорта `CotLanguageToggle` в `src/components/cot/index.ts`**:
   - *Проблема*: файл существует в директории `src/components/cot/`, но отсутствует в `index.ts`. Компоненты-потребители (например, `AgentTile.tsx`) не могут импортировать его из публичного barrel-модуля.
   - *Как должно быть*: добавить `export * from './CotLanguageToggle';` в `src/components/cot/index.ts`.

---

## 4. Заглушки в коде

1. **Пропсы `currentScrubSequence` и `onScrubSequence` в `CotStreamViewProps`**:
   - *Замысел*: изначально предполагалась интерактивная синхронизация ленты CoT со скруббером таймлайна (перемотка истории). Однако согласно архитектурному решению Part 13 лента рассуждений должна отображать полный непрерывный лог (тест: `always renders the full continuous stream without historical filtering`). Пропсы сохранены в TypeScript-интерфейсе для совместимости с внешними вызовами, но компонент их игнорирует.
   - *Статус*: помечено в спецификации как `(в коде заглушка/не используются)`.

---

## 5. Нерешённые вопросы и связи с другими частями

1. **Разделение владения файлами `cotExporter.ts` / `cotExporter.test.ts`**:
   - Файлы физически лежат в каталоге `src/components/cot/`, но в `spec/MAP.md` отнесены к **Part 16 (UI Audit & Export)**.
   - Компоненты Part 13 (`CotHeaderControls`, `CotStreamView`, `ThoughtCard`) критически зависят от чистых утилит из этого файла (`formatTimestamp`, `getStepThoughtText`, `getStepCategoryTitle`, `getReasoningSteps`, `sanitizeCategoryTitle`).
   - *Вопрос*: следует ли в будущем вынести общие функции форматирования в отдельный хелпер внутри `src/components/cot/formatters.ts`, чтобы исключить циклическую межмодульную связанность с Part 16?
2. **Экспорт `CotLanguageToggle`**:
   - Следует ли централизованно добавить реэкспорт `CotLanguageToggle` в `src/components/cot/index.ts` в рамках следующего рефакторинга UI-компонентов?
