# Спецификация Part 13: UI Streaming & Observation — Virtual Terminal & Chain-of-Thought (CoT) Viewer

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля подсистемы высокопроизводительного терминального стриминга и визуализации цепочки рассуждений (Chain-of-Thought) в десктопном приложении Agent Observability Inspector. Подсистема обеспечивает визуализацию низкоуровневых консольных логов и высокоуровневых рассуждений автономных агентов в реальном времени.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 13 (UI Streaming & Observation)** отвечает за отображение в реальном времени низкоуровневого терминального вывода (stdout/stderr) и высокоуровневой цепочки рассуждений (Chain-of-Thought / CoT) взаимодействующих AI-агентов. Подсистема визуализирует внутреннюю работу автономных агентов (OpenCode, Antigravity, Claude Code, Cline, Cursor), позволяя оператору наблюдать за ходом мыслей модели, выполнением шелл-команд, работой с файловой системой и вызовами инструментов MCP.

### Ключевые зоны ответственности:
1. **Виртуализированный терминал реального времени (`VirtualTerminal`)**:
   - Высокопроизводительный рендеринг бесконечных потоков консольных строк на базе `@tanstack/react-virtual`.
   - Поддержка стабильных 60 FPS при интенсивном поступлении логов (>500 строк/сек) и оконном драге Win32 (решение проблемы каскадных перерисовок BUG-007).
   - Интеллектуальный "липкий" автоскролл (`sticky autoscroll`) с обнаружением ручного скролла пользователя, счетчиком непрочитанных строк (`+{unreadCount}`) и плавающей кнопкой быстрого возврата `Resume Scroll ↓`.
   - Динамическое удержание строк в DOM (`rangeExtractor`) при протягивании мыши во избежание сброса выделения браузера.
2. **Высокопроизводительный парсер ANSI escape-кодов (`ansiParser`)**:
   - Преобразование управляющих последовательностей ANSI SGR (Select Graphic Rendition) в React-стили (`React.CSSProperties`).
   - Поддержка стандартной 16-цветовой палитры (FG: 30–37, 90–97; BG: 40–47, 100–107) и полноцветного режима TrueColor 24-bit (`38;2;R;G;B` и `48;2;R;G;B`).
   - Встроенный LRU-кэш строк с лимитом 5 000 записей и быстрый предикат `!rawText.includes('\x1b')` для мгновенной обработки неформатированного текста.
   - Поддержка 256-цветовой палитры ANSI (`38;5;N` и `48;5;N`) со стандартной таблицей конвертации индексов (решение SPEC.md §10.44), гарантирующая корректное отображение стилей CLI-утилит (cargo, git, vitest).
3. **Сворачиваемые CoT-блоки внутри терминала (`TerminalCoTBlock`, `TerminalLine`)**:
   - Автоматическое распознавание служебных маркеров мыслей `[МЫСЛЬ АГЕНТА]` / `[THINKING]` и продолжений строк `│` в терминальном потоке.
   - Инкрементальная группировка последовательностей строк в единые сворачиваемые интерактивные блоки с сохранением целостности при чанковом стриминге.
   - Динамический пересчет высоты строки виртуализатора (`virtualizer.measureElement`) при клике на сворачивание/разворачивание.
4. **Непрерывная лента рассуждений CoT (`CotStreamView`)**:
   - Отображение полного хронологического хода мыслей модели в виде единого потока.
   - Поддержка мягкой изумрудной палитры для инлайн-токенов кода (бэктики `` `code` `` и теги `<code>...</code>`), исключающей визуальный шум.
   - Оптимизация нативных стилей CSS `[content-visibility: auto]` и `[contain-intrinsic-size: auto 100px]` для минимизации нагрузки на GPU/DOM при длинных сессиях.
   - Полное сохранение непрерывного лога без исторической фильтрации (в коде пропсы `currentScrubSequence` и `onScrubSequence` объявлены в интерфейсе для совместимости, но не фильтруют ленту — (в коде заглушка/не используются)).
5. **Атомарная карточка хода мысли (`ThoughtCard`)**:
   - Минималистичный дизайн в концепции *"Pure Terminal Output"* (нулевые рамки, чистый текстовый поток без отвлекающих плашек).
   - Автоматическое определение языка (RU/EN), извлечение лаконичной сводки первого предложения (`extractSummary`) с исключением цифр перед точкой `(?<!\b\d)\.` (решение SPEC.md §10.46) и замер времени генерации шага (`DurationTimer`).
   - Поддержка клавиатурной доступности (`role="button"`, Enter/Space для раскрытия).
6. **Семантическое выделение сущностей (`entityHighlighter`)**:
   - Распознавание в тексте мыслей файлов (`.ts`, `.rs`, `.json` и др.), директорий, шелл-инструментов (`git`, `cargo`, `vitest`, `npm`, `bash`, `tauri`), MCP-команд (`codegraph_*`, `mcp__*`, `context7_*`, `team_*`) и целей агента.
   - Приоритетное использование структурированного контекста (`StructuredContext`) перед регулярными выражениями.
   - Синхронизация списка инструментов в fallback `structured.entities` с `TOOL_PATTERN` с обязательным включением `tauri` и `vitest` (решение SPEC.md §10.45).
7. **Нормализация, дедупликация и синтез мыслей CoT (`cotHumanizer.ts` / канонический `CotSynthesizer`)**:
   - Устранение артефактов склейки текста (дублирование $A+A$ при сбоях буфера стриминга).
   - Защита токенов в бэктиках от искажений и аккуратное разделение склеенных путей файлов и предложений (`plan.mdThe` $\to$ `plan.md: The`).
8. **Элементы управления экспортом и языком (`CotHeaderControls`, `CotLanguageToggle`)**:
   - Быстрое копирование всех рассуждений сессии в буфер обмена в формате Markdown.
   - Экспорт мыслей в структурированные файлы Markdown (`.md`), чистый текст (`.txt`) и JSON (`.json`) с таймстемпами.
   - Публичный реэкспорт компонента `CotLanguageToggle.tsx` в `src/components/cot/index.ts` (решение SPEC.md §10.47).

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие обязательные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 13 |
|---|---|---|---|
| **TERM-01** | Stable Virtualizer Keys | Каждый виртуализированный элемент обязан иметь детерминированный стабильный строковый ключ. Использование индекса массива в качестве ключа виртуализатора запрещено во избежание полной перерисовки DOM при добавлении новых строк. | `getItemKey` в `VirtualTerminal.tsx`: `item.type === 'cotBlock' ? item.id : 'line-' + item.lineIndex` |
| **TERM-02** | AnimationFrame Layout Decoupling | Измерения размеров контейнера терминала не должны инициировать синхронный каскад ResizeObserver в том же кадре. Использовать `useAnimationFrameWithResizeObserver: true` и `useFlushSync: false`. Запрещено вызывать `queueMicrotask` вокруг скролла. | Конфигурация `useVirtualizer` в `VirtualTerminal.tsx`, `overscan: 30`, `estimateSize: () => 20` |
| **TERM-03** | Dynamic Selection Pinning | Строки терминала, находящиеся внутри диапазона активного выделения курсором мыши пользователя (`window.getSelection()`), обязаны принудительно удерживаться в DOM (`rangeExtractor`) при скролле. Виртуализатор не имеет права размонтировать выделенные строки во время протягивания мыши. | `rangeExtractor` и `pinnedSelectionRangeRef` в `VirtualTerminal.tsx` |
| **TERM-04** | Incremental CoT Parsing | Группировка потоковых строк в CoT-блоки обязана выполняться инкрементально через кэш `itemsCacheRef`. При добавлении чанка пересчитывается только последний незавершенный CoT-блок (откат на 1 элемент), а не весь массив истории с нулевой строки. | `itemsCacheRef` в `VirtualTerminal.tsx` с проверкой append-only и откатом `slice(0, -1)` к `startLine` |
| **TERM-05** | Lossless Text Copying | Перехват `Ctrl+A` / `Cmd+A` и события `copy` обязан извлекать чистый текст без служебных ANSI-кодов (`\x1b[...]`), номеров строк и внутренних DOM-тегов. Копирование доступно при наведении курсора (`isHoveredRef`) без необходимости предварительного клика для фокусировки. | `handleGlobalKeyDown` и `handleGlobalCopy` в `VirtualTerminal.tsx` и `CotStreamView.tsx` |
| **SCROLL-01** / **TERM-06** | Selection Autoscroll Suppression | Программный автоскролл к нижней границе обязан мгновенно подавляться, если пользователь зажал левую кнопку мыши (`isMouseDownRef.current`) или удерживает активное текстовое выделение (`isUserSelecting()`). Автоскролл не должен срывать выделение текста оператором (инвариант SPEC.md §9 SCROLL-01). | `useStickyAutoscroll.ts`, проверка в `VirtualTerminal.tsx` и `CotStreamView.tsx` |
| **TERM-07** | Dual-Language Fidelity | Переключение языка CoT (RU / EN) обязано сохранять оригинальный ход рассуждений. Запрещены фальшивые эвристические псевдо-переводы через regex-замену отдельных слов. Если русского текста нет, отображается нормализованный оригинал с выделенными сущностями. | `cotHumanizer.ts` (канонический CotSynthesizer), `ThoughtCard.tsx`, `CotStreamView.tsx` |
| **TERM-08** | CSS Containment & Virtual DOM Relief | Карточки рассуждений в непрерывной ленте используют CSS-свойства `[content-visibility: auto]` и `[contain-intrinsic-size: auto 100px]`, позволяя браузеру пропускать рендеринг за пределами экрана без накладных расходов виртуализатора. | `CotStreamView.tsx` |
| **TERM-09** | Deferred Two-Frame Mount Support | Для предотвращения пикового дропа FPS при стартовой загрузке сессии компонент поддерживает двухкадровый монтаж: легкий плейсхолдер на первом кадре, полная инициализация виртуализатора на втором кадре через RAF. | Контракт сопряжения с `AgentTile.tsx` (`isTerminalMounted`) |
| **TERM-10** | Honest Empty State | При отсутствии логов или рассуждений отображается честное пустое состояние с поясняющим сообщением. Запрещена генерация синтетических демо-логов при пустом входе. | `lines.length === 0` в `VirtualTerminal`, `reasoningSteps.length === 0` в `CotStreamView` |
| **TIME-01** | Independent Time Formatting Utility | Общие функции форматирования временных меток (`formatTimestamp`) выносятся в независимый утилитный модуль `src/utils/time.ts` (решение SPEC.md §11.16). Компоненты рассуждений не зависят от UI-экспортера отчетов ради форматирования времени. | `src/utils/time.ts`, импорт в `CotStreamView.tsx`, `ThoughtCard.tsx`, `agentEventReducer.ts` |

---

## 3. Модели данных, типы и интерфейсы (TypeScript DTOs)

### 3.1. Базовые перечисления и типы идентификаторов

```typescript
// Язык отображения цепочки рассуждений
export type CoTLanguage = 'ru' | 'en';

// Жизненный цикл выполнения шага рассуждения
export type CoTStatus = 'pending' | 'running' | 'completed' | 'failed';

// Категории распознаваемых сущностей в тексте мыслей
export type EntityType = 'file' | 'directory' | 'tool' | 'mcp' | 'goal';
```

### 3.2. Парсинг ANSI-последовательностей (`ansiParser.ts`)

```typescript
export interface AnsiSpan {
  text: string;
  style: React.CSSProperties;
}

export function parseAnsi(rawText: string): AnsiSpan[];
export function clearAnsiCache(): void;
```

- `text`: текстовый фрагмент без управляющих ESC-последовательностей.
- `style`: инлайн-стили React (цвет текста `color`, фон `backgroundColor`, жирность `fontWeight`, курсив `fontStyle`, подчеркивание `textDecoration`, прозрачность `opacity`).

### 3.3. Элементы виртуализированного терминала (`VirtualTerminal.tsx`, `TerminalLine.tsx`, `TerminalCoTBlock.tsx`)

```typescript
export type TerminalItem =
  | {
      type: 'line';
      lineIndex: number;
      text: string;
    }
  | {
      type: 'cotBlock';
      id: string;
      headerText: string;
      bodyLines: string[];
      startLineIndex: number;
    };

export interface VirtualTerminalProps {
  lines: string[];
  emptyMessage?: string;
  showLineNumbers?: boolean;
  groupCoTBlocks?: boolean;
  initialCollapseCoT?: boolean;
}

export interface TerminalLineProps {
  text: string;
  lineNumber?: number;
  showLineNumbers?: boolean;
}

export interface TerminalCoTBlockProps {
  headerText: string;
  bodyLines: string[];
  startLineNumber?: number;
  showLineNumbers?: boolean;
  initialCollapsed?: boolean;
  onToggle?: (isCollapsed: boolean) => void;
}
```

- `TerminalItem`: размеченное объединение строки терминала (`line`) и сгруппированного блока рассуждений (`cotBlock`).
- `id`: уникальный ключ CoT-блока вида `thought-block-${startLineIndex}` для стабильности виртуализатора.
- `headerText`: строка заголовка, содержащая маркер `[МЫСЛЬ АГЕНТА]` или `[THINKING]`.
- `bodyLines`: строки тела рассуждений, начинающиеся с символа `│`.
- `startLineIndex`: абсолютный индекс начальной строки блока в исходном массиве `lines`.

### 3.4. Структурированный контекст и сущности (`types.ts`, `entityHighlighter.tsx`)

```typescript
export interface EntityMatch {
  type: EntityType;
  text: string;
  start: number;
  end: number;
  metadata?: Record<string, string>;
}

export interface StructuredContext {
  files?: string[];
  tools?: string[];
  directories?: string[];
  mcp_commands?: string[];
  goals?: string[];
  entities?: string[];
  intent?: string;
  tool?: string | null;
  motivation?: string | null;
}
```

- `StructuredContext`: типизированный контекст шага, приходящий из доменной модели `StepCard` бэкенда (Part 01 / Part 09). Поддерживает алиасы в `camelCase` (`structuredContext`) и `snake_case` (`structured_context`).

### 3.5. Интерфейсы компонентов рассуждений CoT

```typescript
export interface ThoughtCardProps {
  thought: string;
  thoughtRu?: string;
  human_thought_ru?: string;       // Доменный алиас StepCard
  title?: string;
  intentActionRu?: string;
  intent_action_ru?: string;       // Доменный алиас StepCard
  summary?: string;
  status?: CoTStatus;
  startMs: number;
  endMs?: number;
  initialExpanded?: boolean;
  structuredContext?: StructuredContext;
  structured_context?: StructuredContext; // Доменный алиас StepCard
  defaultLanguage?: CoTLanguage;
  className?: string;
  onToggleExpand?: (expanded: boolean) => void;
}

export interface CotStreamViewProps {
  steps: StepCard[];
  language?: CoTLanguage;
  currentScrubSequence?: number | null; // В коде заглушка: объявлен для совместимости, не фильтрует ленту
  onScrubSequence?: (sequenceId: number | null) => void; // В коде заглушка: не вызывается при клике
  className?: string;
}

export interface CotHeaderControlsProps {
  steps: StepCard[];
  language?: CoTLanguage;
  sessionId?: string;
  sessionTitle?: string;
  className?: string;
}

export interface CotLanguageToggleProps {
  language: CoTLanguage;
  onToggle: (lang: CoTLanguage) => void;
}

export interface DurationTimerProps {
  startMs: number;
  endMs?: number;
  isRunning?: boolean;
}

export interface EntityBadgeProps {
  type: EntityType;
  label: string;
  className?: string;
  onClick?: () => void;
}
```

---

## 4. Функции, алгоритмы и правила реализации (модуль за модулем)

### 4.1. Модуль парсинга ANSI-кодов (`src/components/terminal/ansiParser.ts`)

Модуль выполняет потоковый разбор управляющих escape-последовательностей терминала, формируя массив объектов `AnsiSpan` с инлайн-стилями React.

#### Цветовые палитры:
- `ANSI_STANDARD_FG`:
  - Стандартные (30–37): 30 (`#000000`), 31 (`#ef4444`), 32 (`#10b981`), 33 (`#f59e0b`), 34 (`#3b82f6`), 35 (`#a855f7`), 36 (`#06b6d4`), 37 (`#e2e8f0`).
  - Яркие (90–97): 90 (`#64748b`), 91 (`#f87171`), 92 (`#34d399`), 93 (`#fbbf24`), 94 (`#60a5fa`), 95 (`#c084fc`), 96 (`#22d3ee`), 97 (`#ffffff`).
- `ANSI_STANDARD_BG`:
  - Стандартные (40–47): 40 (`#000000`), 41 (`#7f1d1d`), 42 (`#064e3b`), 43 (`#78350f`), 44 (`#1e3a8a`), 45 (`#581c87`), 46 (`#164e63`), 47 (`#334155`).
  - Яркие (100–107): 100 (`#1e293b`), 101 (`#991b1b`), 102 (`#065f46`), 103 (`#92400e`), 104 (`#1e40af`), 105 (`#6b21a8`), 106 (`#155e75`), 107 (`#475569`).

#### Управление кэшем:
- Константа `MAX_ANSI_CACHE = 5000`.
- При превышении лимита удаляются первые 1 000 ключей через `ANSI_CACHE.delete(key)` по принципу FIFO.
- Экспортируемая функция `clearAnsiCache()` сбрасывает кэш целиком (используется при изоляции тестов и очистке сессии).

#### Алгоритм функции `parseAnsi(rawText: string): AnsiSpan[]`:
1. **Проверка пустой строки**: если `!rawText`, возвращается `[{ text: '', style: {} }]`.
2. **Поиск в кэше**: если строка присутствует в `ANSI_CACHE`, возвращается готовый закэшированный массив `AnsiSpan[]`.
3. **Быстрый путь (Fast path)**: если `!rawText.includes('\x1b')`:
   - Формируется спан `[{ text: rawText, style: {} }]`.
   - Проверяется лимит кэша; при необходимости вытесняются 1 000 старых записей.
   - Спан сохраняется в кэш и возвращается.
4. **Разбор регулярным выражением**: используется regex `/\x1b\[([0-9;]*)m/g`.
   - Инициализируются `currentStyle: React.CSSProperties = {}`, `lastIndex = 0`, `spans = []`.
   - В цикле по совпадениям:
     - Текстовый фрагмент до совпадения `rawText.substring(lastIndex, match.index)` добавляется в `spans` с копией `currentStyle`.
     - Набор кодов извлекается через `match[1].split(';').map(c => parseInt(c, 10) || 0)`.
     - Пошаговая обработка кодов:
       - `0`: полный сброс `currentStyle = {}`.
       - `1`: `currentStyle.fontWeight = 'bold'`.
       - `2`: `currentStyle.opacity = 0.65` (dim).
       - `3`: `currentStyle.fontStyle = 'italic'`.
       - `4`: `currentStyle.textDecoration = 'underline'`.
       - `30..37` / `90..97`: цвет текста из `ANSI_STANDARD_FG`.
       - `39`: сброс цвета текста (`delete currentStyle.color`).
       - `40..47` / `100..107`: цвет фона из `ANSI_STANDARD_BG`.
       - `49`: сброс цвета фона (`delete currentStyle.backgroundColor`).
       - `38;2;R;G;B` (TrueColor текст): если `code === 38 && codes[i+1] === 2 && i+4 < codes.length`, устанавливается `currentStyle.color = rgb(codes[i+2], codes[i+3], codes[i+4])`, указатель сдвигается на 4 (`i += 4`).
       - `48;2;R;G;B` (TrueColor фон): если `code === 48 && codes[i+1] === 2 && i+4 < codes.length`, устанавливается `currentStyle.backgroundColor = rgb(codes[i+2], codes[i+3], codes[i+4])`, указатель сдвигается на 4 (`i += 4`).
   - Хвостовой фрагмент строки после последнего совпадения `rawText.substring(lastIndex)` добавляется в `spans`.
5. Результат сохраняется в `ANSI_CACHE` и возвращается.

> **Требование к реализации (решение SPEC.md §10.44)**: функция `parseAnsi` обязана обрабатывать 256-цветовую палитру ANSI `\x1b[38;5;Nm` (цвет текста) и `\x1b[48;5;Nm` (цвет фона) со стандартной таблицей конвертации 256 цветов (0–15: системные ANSI; 16–231: куб 6x6x6; 232–255: градации серого) в hex-коды. CLI-утилиты (cargo, rustc, git, vitest) должны отображаться с полной цветовой гаммой без потери стилей.

---

### 4.2. Рендерер строки терминала (`src/components/terminal/TerminalLine.tsx`)

Мемоизированный функциональный компонент `React.memo(TerminalLine)` для отрисовки отдельной строки консоли.

#### Правила рендеринга и классификации:
1. **Мемоизация спанов**:
   - `spans = useMemo(() => parseAnsi(text), [text])`.
   - `plain = useMemo(() => text.includes('\x1b') ? text.replace(/\x1b\[[0-9;]*m/g, '') : text, [text])`.
2. **Строка заголовка мысли агента**:
   - Предикат: `/\[(?:МЫСЛЬ АГЕНТА|THINKING)\]/i.test(plain)`.
   - Оформление: фиолетовый акцентный контейнер `bg-purple-950/25 hover:bg-purple-900/30 border-l-2 border-purple-400 text-purple-200`.
   - Индикация: пульсирующая иконка `Brain` (`w-3.5 h-3.5 text-purple-400 animate-pulse`), бейдж с иконкой `Sparkles` (`w-2.5 h-2.5 text-cyan-300`) и надписью `МЫСЛЬ АГЕНТА` (если в строке есть кириллица) или `THINKING`.
3. **Строка продолжения мысли агента**:
   - Предикат: `/^\s*│/.test(plain)`.
   - Оформление: отступ `ml-2`, полупрозрачная левая граница `border-l-2 border-purple-500/30`, приглушенный цвет `text-indigo-200/85 hover:bg-purple-950/20`.
4. **Стандартная строка вывода**:
   - Оформление: моноширинный текст `font-mono text-[11px] leading-[18px] text-slate-300 hover:bg-slate-800/30 px-2 select-text whitespace-pre-wrap break-all`.
5. **Номера строк**: при `showLineNumbers && lineNumber !== undefined` выводится колонка фиксированной ширины `w-8 shrink-0 text-right pr-2 text-slate-600 font-mono text-[10px] select-none`.

---

### 4.3. Сворачиваемый CoT-блок терминала (`src/components/terminal/TerminalCoTBlock.tsx`)

Интерактивный сворачиваемый блок, группирующий заголовок рассуждения и строки тела `│` в единый контейнер.

#### Поведение и структура:
1. **Состояние сворачивания**:
   - `const [isCollapsed, setIsCollapsed] = useState(initialCollapsed)`.
   - Переключение по клику на шапку или кнопку: `setIsCollapsed(!isCollapsed)`, вызывается опциональный колбэк `onToggle(!isCollapsed)`.
2. **Очистка заголовка от дублирования**:
   - Регулярное выражение: `headerText.replace(/\[(?:МЫСЛЬ АГЕНТА|THINKING)\]\s*/gi, '')`.
   - Закэшированные спаны: `cleanedHeaderSpans = useMemo(() => parseAnsi(stripped), [headerText])`.
3. **Кэширование строк тела**:
   - `parsedBodyLines = useMemo(() => bodyLines.map((line) => parseAnsi(line)), [bodyLines])`. Исключает повторный вызов парсера при перерисовках.
4. **Интерфейс шапки**:
   - Тестировочный идентификатор: `data-testid="terminal-cot-header"`.
   - Левая часть: квадратный бейдж с иконкой `Brain` (`w-3 h-3 text-[#7c65c1] animate-pulse`), бейдж `Sparkles` (`МЫСЛЬ АГЕНТА` / `THINKING`), усеченный очищенный текст заголовка `font-medium text-[#d4d4d8]`.
   - Правая часть: бейдж количества строк `N строк` / `N lines` и кнопка `terminal-cot-toggle-btn` с иконкой `ChevronDown` (Свернуть / Collapse) или `ChevronRight` (Развернуть / Expand).
5. **Тело блока (`terminal-cot-body`)**:
   - Рендерится только когда `!isCollapsed && bodyLines.length > 0`.
   - Темный фон `#161616`, левая полоса `#7c65c1/50`, вертикальные разделители строк `divide-y divide-[#202020]`.
   - Каждая строка рендерится с поддержкой индивидуальных номеров строк (`startLineNumber + idx + 1`).

---

### 4.4. Виртуализированный терминал (`src/components/terminal/VirtualTerminal.tsx`)

Центральный компонент подсистемы терминального вывода, обеспечивающий отображение десятков тысяч строк без просадки частоты кадров.

#### 1. Инкрементальная группировка строк (`items: TerminalItem[]`):
- Для избежания полного пересчета O(N) при каждом поступлении стрим-дельта используется `itemsCacheRef`:
  ```typescript
  const cached = itemsCacheRef.current;
  // Проверка append-only: длины больше или равны, первый элемент совпадает
  if (
    cached &&
    cached.groupCoTBlocks === groupCoTBlocks &&
    lines.length >= cached.lines.length &&
    (cached.lines.length === 0 || lines[0] === cached.lines[0])
  ) {
    if (lines === cached.lines) return cached.items;
    if (cached.items.length > 0) {
      // Откат на 1 элемент назад: последний элемент мог быть незавершенным CoT-блоком
      const lastItem = cached.items[cached.items.length - 1];
      const startLine = lastItem.type === 'cotBlock' ? lastItem.startLineIndex : lastItem.lineIndex;
      result = cached.items.slice(0, -1);
      i = startLine;
    }
  }
  ```
- Сканирование строк:
  - Если строка содержит `[МЫСЛЬ АГЕНТА]` или `[THINKING]`, сканируются последующие строки на соответствие предикату `^\s*│`.
  - Все найденные строки собираются в `bodyLines`. Если `bodyLines.length > 0`, создается элемент `cotBlock` с ключом `id: thought-block-${i}`.
  - Иначе создается стандартный элемент `line`.

#### 2. Динамическое удержание строк при выделении (`rangeExtractor`):
- Функция `rangeExtractor(range: Range)` переопределяет стандартный диапазон TanStack Virtualizer:
  1. Вычисляет стандартный набор индексов `defaultRangeExtractor(range)`.
  2. Во время удержания левой кнопки мыши (`isMouseDownRef.current && selectionStartIndexRef.current !== null`): вычисляет диапазон `[min(startIndex, range.startIndex), max(startIndex, range.endIndex)]` и принудительно добавляет все индексы в `Set`.
  3. После отпускания мыши при сохранении активного выделения (`pinnedSelectionRangeRef.current`): принудительно удерживает диапазон выделенных строк в DOM.
- Обнаружение начальной строки выделения:
  - При `mousedown`: ищет ближайший элемент с `[data-index]` через `(e.target as Element).closest?.('[data-index]')`. Если клик пришелся мимо текста строки — вычисляет виртуальный индекс по смещению скролла: `virtualizer.getVirtualItemForOffset(e.clientY - rect.top + parentRef.current.scrollTop)`.
  - При `mouseup`: проверяет пересечение выделения `window.getSelection()` с контейнером терминала, извлекает граничные индексы строк и сохраняет `pinnedSelectionRangeRef.current = [min, max]`.
  - По событию `selectionchange`: если выделение снято или схлопнуто (`sel.isCollapsed`), сбрасывает `pinnedSelectionRangeRef.current = null`.

#### 3. Конфигурация `@tanstack/react-virtual`:
- `count: items.length`.
- `estimateSize: () => 20` (высота строки терминала 20px).
- `overscan: 30` (запас строк сверху и снизу для плавности скролла).
- `getItemKey: (index) => item.type === 'cotBlock' ? item.id : 'line-' + item.lineIndex` — детерминированные строковые ключи.
- `useFlushSync: false`, `useAnimationFrameWithResizeObserver: true` — разрыв синхронной цепочки ResizeObserver через AnimationFrame.
- `observeElementRect`: кастомная функция измерения с резервными размерами 800x600 и отключением наблюдателя при размонтировании.
- Динамический пересчет высоты при сворачивании CoT:
  ```typescript
  onToggle={() => {
    const el = parentRef.current?.querySelector(`[data-index="${virtualRow.index}"]`) as HTMLElement;
    if (el) virtualizer.measureElement(el);
  }}
  ```

#### 4. Глобальный перехват Ctrl+A и Copy:
- При нажатии `Ctrl+A` / `Cmd+A`:
  - Проверяется целевой фокус: `isHoveredRef.current || (parentRef.current && (parentRef.current.contains(document.activeElement) || isUserSelecting()))`.
  - Вызывается `triggerCopyAll()`: предотвращается действие по умолчанию, все строки очищаются от ANSI `lines.map(l => l.replace(/\x1b\[[0-9;]*m/g, '')).join('\n')` и копируются в буфер.
  - Показывается всплывающий тост `copiedToast`: *"Скопировано N строк в буфер обмена"* (таймаут 2 000 мс).
- При системном событии `copy`:
  - Если выделена часть строки внутри одной ноды без переносов — в буфер отдается сырой `selection.toString()`.
  - Если выделен многострочный диапазон — определяются индексы граничных строк `minIdx` и `maxIdx`. Элементы от `minIdx` до `maxIdx` форматируются в текст (строки и CoT-блоки разворачиваются) без ANSI-кодов и без номеров строк.

#### 5. Логика автоскролла и Resume Scroll:
- При `isSticky && items.length > 0`:
  - Проверяется отсутствие активного выделения: `if (isMouseDownRef.current || isUserSelecting()) return;`.
  - Выполняется скролл контейнера: `parentRef.current.scrollTo({ top: scrollHeight, behavior: 'auto' })` и `virtualizer.scrollToIndex(items.length - 1, { align: 'end', behavior: 'auto' })`.
- При `!isSticky`:
  - При поступлении новых строк счетчик `unreadCount` инкрементируется через `notifyItemAdded(currentCount - prevCount)`.
  - В правом нижнем углу рендерится кнопка `Resume Scroll ↓` с бейджем `+{unreadCount}`.
  - Клик по кнопке вызывает `resumeScroll`: скроллит к концу с анимацией `smooth` и восстанавливает статус `isSticky = true`.
- Значение по умолчанию для `emptyMessage`: `'No logs available'`.

---

### 4.5. Нормализатор и синтезатор мыслей CoT (Tier-1 CotSynthesizer) (`src/components/cot/cotHumanizer.ts`)

#### Функции:
1. `hasCyrillic(str: string): boolean`:
   - Возвращает `true`, если строка содержит хотя бы одну букву кириллицы `/[а-яА-ЯёЁ]/`.
2. `isPredominantlyCyrillic(str: string): boolean`:
   - Считает совпадения `cyrillic = (str.match(/[а-яА-ЯёЁ]/g) || []).length` и `latin = (str.match(/[a-zA-Z]/g) || []).length`.
   - Возвращает `true`, если `cyrillic > 10 && cyrillic >= latin`.
3. `deduplicateContent(text: string): string`:
   - Если длина строки $< 10$, возвращает исходный текст.
   - **Точное удвоение ($A+A$)**: если `len % 2 === 0` и `trimmed.slice(0, half) === trimmed.slice(half)`, возвращается `trimmed.slice(0, half)`.
   - **Повторяющиеся абзацы**: берется сэмпл первых символов `sampleLen = min(60, floor(len / 3))`. Выполняется поиск второго вхождения начиная с `floor(len / 4)`. Если текст разбивается на две одинаковые части `firstPart === secondPart`, возвращается `firstPart`.
4. `humanizeCotToRussian(text: string): string`:
   - Шаг 1: экранирование кодовых фрагментов в бэктиках `` `...` `` плейсхолдерами `__CODE_SPAN_${idx}__`.
   - Шаг 2: разделение слипшихся путей файлов и предложений через замену `([a-zA-Z0-9_.-]+\.(?:md|rs|ts|tsx|json|toml))([A-ZА-Я])` на `$1: $2`.
   - Шаг 3: восстановление кодовых токенов из массива плейсхолдеров.

---

### 4.6. Семантический подсветчик сущностей (`src/components/cot/entityHighlighter.tsx`)

#### Регулярные выражения для распознавания сущностей:
- `FILE_PATTERN`: `/(?:(?:\.{1,2}\/)?(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+\.(?:tsx?|jsx?|rs|json|toml|md|css|html|sql|py|sh|ya?ml|lock))\b/gi`
- `DIR_PATTERN`: `/(?:(?:\.{1,2}\/)?(?:[a-zA-Z0-9_.-]+\/)+)(?![a-zA-Z0-9_.-]+\.\w+)/gi`
- `TOOL_PATTERN`: `/\b(read|write|edit|bash|glob|grep|cargo|npm|vitest|git|tauri)\b/gi`
- `MCP_PATTERN`: `/\b(?:mcp__[a-zA-Z0-9_-]+|codegraph_[a-zA-Z0-9_-]+|context7_[a-zA-Z0-9_-]+|team_[a-zA-Z0-9_-]+)\b/gi`
- `GOAL_PATTERN`: `/(?:\[(?:ЦЕЛЬ|ПЛАН|РЕЗУЛЬТАТ)\]|(?:Goal|Intent|Цель|План):)(?:\s*[^/\\.,;\n]{1,40})?/gi`

#### Компоненты и алгоритмы:
1. `EntityBadge`:
   - Рендерит бейдж со стилями:
     - `file`: иконка `FileCode`, фон `#242424`, текст `#d4d4d8`, граница `#303030`. Тест-ид `entity-badge-file`.
     - `directory`: иконка `Folder`, фон `#242424`, текст `#d4d4d8`. Тест-ид `entity-badge-directory`.
     - `tool`: иконка `Wrench`, фон `#242424`, текст `#d4d4d8`. Тест-ид `entity-badge-tool`.
     - `mcp`: иконка `Cpu`, фон `#242424`, текст `#d4d4d8`. Тест-ид `entity-badge-mcp`.
     - `goal`: иконка `Target`, изумрудный фон `#52a677/15`, текст `#52a677`, граница `#52a677/30`. Тест-ид `entity-badge-goal`.
   - Текст метки усекается до `max-w-[240px] truncate`, всплывающая подсказка `title={`${type.toUpperCase()}: ${label}`}`.
2. `parseEntities(text, structured?)`:
   - Сначала сопоставляет сущности из структурированного контекста `StructuredContext` (`goals`, `mcp_commands`, `files`, `directories`, `tools`, `entities`).
   - Для списка `structured.entities` тип определяется эвристически:
     - префиксы `mcp__`, `codegraph_`, `context7_`, `team_` $\to$ `mcp`;
     - ключевые слова инструментов `read|write|edit|bash|glob|grep|cargo|npm|git` $\to$ `tool`;
     - слеш на конце `/` $\to$ `directory`;
     - расширение файла `\.\w+$` $\to$ `file`;
     - ключевые слова цели `цель|goal|plan|intent` $\to$ `goal`;
     - по умолчанию $\to$ `file`.
   - Затем выполняет сопоставление по регулярным выражениям (`MCP_PATTERN`, `FILE_PATTERN`, `DIR_PATTERN`, `TOOL_PATTERN`, `GOAL_PATTERN`) с контролем отсутствия пересечений диапазонов (`overlaps`).
   - Сортирует найденные совпадения по начальной позиции `start` и разбивает текст на массив объектов `{ type: 'text' | 'entity'; content: string; entityType?: EntityType }`.
3. `HighlightText`:
   - Отображает текстовые фрагменты как обычный текст, а сущности — в виде бейджей `EntityBadge`.
4. `EntityBadgeBar`:
   - Верхняя панель со всеми найденными сущностями шага (`data-testid="entity-badge-bar"`), отображаемая над текстом рассуждения. Если сущностей нет — возвращает `null`.

> **Требование к реализации (решение SPEC.md §10.45)**: в функции `parseEntities` и в `EntityBadgeBar` регулярное выражение классификации `entities` обязано быть строго синхронизировано с `TOOL_PATTERN` и включать `tauri` и `vitest`: `/\b(read|write|edit|bash|glob|grep|cargo|npm|git|tauri|vitest)\b/i`.

---

### 4.7. Атомарная карточка хода мысли (`src/components/cot/ThoughtCard.tsx`)

#### Алгоритм извлечения сводки `extractSummary(text: string): string`:
1. Если строка пустая, возвращается дефолт `'Рассуждение модели'`.
2. Если первая строка начинается с `[Step` или `### Step`, она отбрасывается как технический заголовок.
3. Выполняется поиск первого завершенного предложения по регулярному выражению `/^([^.!?\n]+[.!?]?)/`.
4. Если найдено непустое предложение — возвращается оно.
5. Иначе возвращаются первые 80 символов с добавлением многоточия при превышении длины.

> **Требование к реализации (решение SPEC.md §10.46)**: регулярное выражение извлечения сводки `extractSummary` обязано исключать цифры перед точкой через негативный просмотр назад `(?<!\b\d)\.`. Это предотвращает превращение нумерованных списков вида `"1. Анализирую структуру..."` в усеченный заголовок `"1."` и сохраняет полное первое смысловое предложение.

#### Логика рендеринга и состояний:
- Выбор языка по умолчанию: если задан `defaultLanguage` — используется он. Иначе проверяется наличие кириллицы в `thoughtRu`, `human_thought_ru`, `intentActionRu` или `thought`. При наличии кириллицы выбирается `'ru'`, иначе `'en'`.
- Очистка текста: `cleanThought = useMemo(() => deduplicateContent(thought), [thought])`.
- Формирование русского текста: если задан `rawRuText` и он преимущественно на кириллице — выполняется дедупликация. Иначе текст пропускается через `humanizeCotToRussian`.
- Заголовок категории `activeTitle`: нормализуется через `sanitizeCategoryTitle(title, fallback)`. Если язык `'ru'`, возвращается `ruIntent || (cleanTitle === 'Reasoning' ? 'Рассуждение модели' : cleanTitle)`.
- Сводка `displaySummary`: при русском языке и наличии `ruIntent` возвращается `ruIntent`. Если передан явный `summary` — возвращается он. Иначе `extractSummary(activeThought)`.
- Шапка шага (`thought-toggle`):
  - Точка и заголовок категории: `• {activeTitle}` в цвете `#7c65c1` font-mono.
  - Состояние `running`: индикатор `РАЗМЫШЛЕНИЕ` / `THINKING` с пульсирующей иконкой `Sparkles`.
  - Состояние `failed`: индикатор `ОШИБКА` / `FAILED` с иконкой `AlertCircle` в розовом цвете `text-rose-400`.
  - Состояние `completed`: однострочная сводка `— {displaySummary}` в цвете `#666666`.
  - Правая часть: переключатель языков `bilingual-toggle` (RU / EN) и таймер длительности `DurationTimer`.
  - Доступность: атрибуты `role="button"`, `tabIndex={0}`, `aria-expanded={isExpanded}`, обработчик `onKeyDown` (Enter/Space).
- Тело рассуждений (`thought-body`):
  - Рендерится при `isExpanded = true`.
  - Верхняя панель сущностей `EntityBadgeBar`.
  - Текст рассуждений через `HighlightText` с мигающим курсором `thought-cursor` при `status === 'running'`.
  - Кнопка копирования отдельной мысли с подтверждением `Скопировано` (таймаут 1 500 мс).

---

### 4.8. Элементы управления шапкой CoT (`src/components/cot/CotHeaderControls.tsx`)

#### Функционал:
1. **Фильтрация шагов рассуждений**: `reasoningCount = getReasoningSteps(steps).length`. При `reasoningCount === 0` обе кнопки блокируются (`disabled`, `opacity-40`).
2. **Копирование всех мыслей (`cot-copy-all-btn`)**:
   - Асинхронно вызывает `copyCotToClipboard(steps, language)`.
   - При успехе переключает состояние кнопки: зеленая рамка `border-emerald-500/50`, иконка `Check` и надпись `Скопировано!` / `Copied!` на 2 секунды.
3. **Выпадающее меню экспорта (`cot-export-dropdown-btn`)**:
   - Открывается/закрывается по клику, автоматически закрывается при клике вне меню (`handleClickOutside`).
   - Форматы скачивания:
     - `Markdown (.md)`: формирует файл через `formatCotMarkdown` с MIME `text/markdown`.
     - `Plain Text (.txt)`: формирует файл через `formatCotText` с MIME `text/plain`.
     - `JSON (.json)`: формирует файл через `formatCotJson` с MIME `application/json`.
   - Имя файла генерируется как `cot-${safeId}-${timestamp}.${ext}`, где:
     - `safeId = sessionId.replace(/[^a-zA-Z0-9_\-]/g, '_')`.
     - `timestamp = new Date().toISOString().replace(/[:.]/g, '-').substring(0, 19)`.

---

### 4.9. Переключатель языка (`src/components/cot/CotLanguageToggle.tsx`)

Пилюля выбора глобального языка CoT:
- Кнопка `cot-lang-ru`: активирует русский язык `'ru'`, подсвечивается фиолетовым фоном `bg-[#7c65c1] text-white font-bold`, подсказка `"Человекочитаемый ход мыслей на русском"`.
- Кнопка `cot-lang-en`: активирует английский язык `'en'`, подсказка `"Original English Chain of Thought"`.
- Остановка всплытия клика `e.stopPropagation()` для предотвращения случайного переключения табов в родительской карточке `AgentTile`.
- Контейнер имеет атрибут `data-testid="cot-global-lang-toggle"`.

> **Требование к реализации (решение SPEC.md §10.47)**: компонент `CotLanguageToggle` обязан экспортироваться в публичном barrel-файле `src/components/cot/index.ts` (`export * from './CotLanguageToggle';`), обеспечивая единую точку доступа для родительских контейнеров без глубоких относительных импортов.

---

### 4.10. Таймер длительности шага (`src/components/cot/DurationTimer.tsx`)

#### Экспортируемая функция `formatDuration(ms: number): string`:
- Если $ms < 1000$: `${Math.max(0, Math.round(ms))}ms`.
- Если $ms \ge 1000$: `${(ms / 1000).toFixed(1)}s`.

#### Поведение компонента `DurationTimer`:
- Если передан `endMs`: рассчитывается фиксированное значение `endMs - startMs`.
- Если `isRunning = true` и `endMs` отсутствует: запускается интервал `setInterval` каждые 100 мс, пересчитывающий `Date.now() - startMs`. При размонтировании или завершении шага интервал очищается.
- Стилизация: `data-testid="duration-timer"`, моноширинный текст `font-mono text-[10px] text-[#999999] bg-[#242424] px-1.5 py-0.5 rounded border border-[#303030]`.

---

### 4.11. Непрерывная лента рассуждений (`src/components/cot/CotStreamView.tsx`)

#### 1. Рендеринг содержимого мысли (`renderThoughtContent`):
- Экспортируемая функция `renderThoughtContent(text: string, structured?: any): React.ReactNode`.
- Разбивает строку текста регулярным выражением `text.split(/(`[^`\n]+`|<code>[\s\S]*?<\/code>)/g)`.
- Если сегмент обрамлен бэктиками или тегами `<code>`: рендерится как тег `<code>` с мягкой изумрудной палитрой `text-emerald-300/90 bg-emerald-950/30 border border-emerald-500/20 font-mono text-[0.88em] px-1.5 py-0.5 rounded select-text`.
- Иначе сегмент передается в `HighlightText` для семантической подсветки файлов, папок и инструментов.

#### 2. Структура ленты и карточек шагов:
- Шаги фильтруются через `getReasoningSteps(steps)`.
- Вычисление номера шага:
  `stepNumber = step.sequenceId > 0 ? step.sequenceId : step.stepIndex !== undefined ? step.stepIndex + 1 : idx + 1;`
- Карточка шага (`cot-thought-block`):
  - Атрибуты: `data-sequence-id={step.sequenceId}`, `data-testid="cot-thought-block"`.
  - Темный полупрозрачный фон `bg-zinc-900/45 border border-zinc-800/75 rounded-lg p-4`.
  - CSS-оптимизация: `[content-visibility: auto] [contain-intrinsic-size: auto 100px]`.
  - Шапка шага: моноширинная строка вида `[Step {stepNumber}] [{HH:MM:SS}] [{Категория}]`. Категория извлекается функцией `getStepCategoryTitle`.
  - Индикация статуса: `РАЗМЫШЛЕНИЕ` / `THINKING` при `status === 'running'`, `ОШИБКА` / `FAILED` при `status === 'failed'`.
  - Таймер `DurationTimer` в правом углу.
  - Тело рассуждений с переносом строк `whitespace-pre-wrap` и мигающим курсором для текущего шага (`data-testid="thought-cursor"`).

#### 3. Селективное выделение по Ctrl+A:
- При нажатии `Ctrl+A` / `Cmd+A` (по фокусу контейнера `containerRef` или при наведении курсора `isHoveredRef`):
  - Предотвращается выделение внешнего интерфейса приложения (`e.preventDefault()`).
  - Через `document.createRange()` и `window.getSelection()` выделяется строго содержимое внутреннего контейнера ленты `feedWrapperRef.current` (`range.selectNodeContents(feedWrapper)`).

#### 4. Автоскролл и плавающая пилюля:
- Ключ потока `streamKey`: составляется из длины массива шагов, ID последнего шага и суммарной длины текста последнего шага (`${reasoningSteps.length}:${lastStep?.stepId}:${lastTextLen}`).
- При обновлении `streamKey` в режиме `isSticky` вызывается `scrollToBottom(false)`.
- Если скролл отведен наверх (`!isSticky`) и поступили новые шаги, счетчик увеличивается через `notifyItemAdded`.
- При ручном скролле вверх отображается плавающая кнопка:
  `{language === 'ru' ? 'К последнему шагу ↓' : 'Resume Scroll ↓'}` с бейджем непрочитанных шагов `+{unreadCount}`.

> ℹ️ **Заглушка в коде**: пропсы `currentScrubSequence` и `onScrubSequence` объявлены в `CotStreamViewProps`, но не деструктурируются и не используются в компоненте. Лента намеренно выводит все шаги непрерывно без исторической отсечки (подтверждено тестом `always renders the full continuous stream without historical filtering`).

---

## 5. UI-компоненты, экраны и сценарии взаимодействия

Подсистема Part 13 интегрируется в главное окно приложения через компонент плитки агента `AgentTile` (Part 12) и имеет два основных режима отображения, переключаемых табами в карточке агента.

```mermaid
graph TD
    AgentTile[AgentTile: Карточка агента] --> TabSelector{Выбор вкладки}
    TabSelector -->|Таб 'stream'| TermContainer[Контейнер терминала]
    TabSelector -->|Таб 'cot'| CotContainer[Контейнер рассуждений CoT]

    subgraph Terminal [Виртуализированный терминал Part 13]
        TermContainer --> VirtualTerminal[VirtualTerminal]
        VirtualTerminal --> AnsiParser[ansiParser: LRU Cache 5000]
        VirtualTerminal --> RangePinning[Dynamic Range Pinning]
        VirtualTerminal --> Virtualizer[@tanstack/react-virtual: 30 overscan]
        Virtualizer --> TermLine[TerminalLine: ANSI Spans]
        Virtualizer --> TermCoT[TerminalCoTBlock: Сворачиваемый блок CoT]
        VirtualTerminal --> ResumeTerm[Resume Scroll Floating Button]
    end

    subgraph CoTViewer [Просмотрщик рассуждений CoT Part 13]
        CotContainer --> CotHeader[Шапка таба CoT]
        CotHeader --> CotLang[CotLanguageToggle: RU / EN]
        CotHeader --> CotControls[CotHeaderControls: Копировать всё / Экспорт]
        CotControls --> ExportDropdown[Dropdown: .md / .txt / .json]
        CotContainer --> CotStream[CotStreamView: Непрерывная лента]
        CotStream --> ThoughtBlock[Карточка шага CoT]
        ThoughtBlock --> EntityHighlight[entityHighlighter & Badges]
        ThoughtBlock --> DurTimer[DurationTimer: ms / s]
        ThoughtBlock --> SoftCode[renderThoughtContent: Мягкий изумрудный код]
        CotStream --> ResumeCot[К последнему шагу ↓ Floating Button]
    end
```

### 5.1. Экран 1: Вкладка "Терминал" (`activeTab === 'stream'`)

1. **Область консольного вывода**:
   - Фон `bg-obsidian-terminal`, моноширинный шрифт, стилизация выделения текста `selection:bg-cyan-500/30 selection:text-cyan-100`.
   - Отображение обычных строк stdout/stderr агента с сохранением оригинальных ANSI-цветов.
   - Автоматическая группировка мыслей агента: вместо сотен разрозненных строк с символом `│` отображается компактный блок `TerminalCoTBlock` с фиолетовой рамкой, иконкой мозга и счетчиком строк.
2. **Интерактивные действия пользователя**:
   - **Сворачивание/разворачивание CoT**: клик по заголовку блока или кнопке разворачивает строки мыслей с автоматическим пересчетом высоты строки виртуализатора.
   - **Выделение текста мышью**: при зажатии ЛКМ и протягивании курсора строки не размонтируются виртуализатором. Автоскролл временно блокируется.
   - **Копирование в буфер (Ctrl+A / Ctrl+C)**: оператор наводит курсор на терминал и нажимает Ctrl+A $\to$ весь поток логов копируется в буфер обмена без управляющих кодов ANSI, а вверху появляется подтверждающий зеленый тост.
   - **Возврат к живому потоку**: при прокрутке наверх автоскролл отключается. Внизу появляется плавающая кнопка `Resume Scroll ↓`. Нажатие на нее плавно возвращает терминал к последней строке и возобновляет автопрокрутку.

### 5.2. Экран 2: Вкладка "Рассуждения CoT" (`activeTab === 'cot'`)

1. **Шапка управления вкладкой**:
   - Бейдж количества шагов рассуждения: `CoT (N)`.
   - Селектор сессии `cot-session-select` (если у агента есть связанные подсессии роя).
   - Кнопка **"Копировать всё"**: копирует все рассуждения сессии в буфер в формате Markdown.
   - Кнопка **"Экспорт"**: открывает выпадающее меню выбора формата (`Markdown (.md)`, `Plain Text (.txt)`, `JSON (.json)`).
   - Переключатель языка **RU / EN**: мгновенно переключает всю ленту между оригиналом и нормализованной русскоязычной версией.
2. **Непрерывная лента рассуждений (`CotStreamView`)**:
   - Карточки расположены в хронологическом порядке в контейнере `max-w-5xl mx-auto`.
   - Заголовок каждого шага: `[Step 1] [14:22:01] [Анализ структуры каталогов]`.
   - Статус текущего активного шага: пульсирующий бейдж `РАЗМЫШЛЕНИЕ` и мигающий курсор в конце генерируемого текста.
   - Подсветка сущностей: интерактивные бейджи файлов, инструментов и MCP-команд в верхней панели карточки и внутри самого текста.
   - Встроенные фрагменты кода: выделяются мягким темно-изумрудным фоном, не создающим визуального шума при длительной работе.
   - Таймер выполнения: отображает точное время генерации мысли (например, `450ms` или `3.2s`).

---

## 6. Взаимодействие с другими подсистемами

```mermaid
sequenceDiagram
    participant Backend as Backend Streaming (Part 01)
    participant Store as Zustand useAgentStore (Part 10)
    participant Shell as AgentTile (Part 12)
    participant Term as VirtualTerminal (Part 13)
    participant CoT as CotStreamView (Part 13)
    participant TimeUtil as time.ts (utils, §11.16)
    participant Exporter as cotExporter (Part 16)

    Backend->>Store: Streaming batch (terminal_logs, StepCards)
    Store->>Shell: Реактивное обновление состояния сессии
    Shell->>Term: lines = terminalLogs (Tab 'stream')
    Shell->>CoT: steps = effectiveSteps, language = cotLanguage (Tab 'cot')
    Term->>Term: Инкрементальная группировка CoT и кэш ANSI
    CoT->>TimeUtil: formatTimestamp (решение SPEC.md §11.16)
    CoT->>Exporter: getReasoningSteps, getStepThoughtText, getStepCategoryTitle
    CoT->>CoT: renderThoughtContent & HighlightText
    User->>CoT: Клик "Экспорт .md"
    CoT->>Exporter: downloadCotFile(formatCotMarkdown(steps))
```

### 6.1. Входные зависимости (что потребляет Part 13):
1. **Zustand Store (`useAgentStore`, Part 10)**:
   - `terminalLogs: Record<string, string[]>`: массив сырых строк вывода консоли для конкретного `sessionId`.
   - `steps: Record<string, StepCard[]>`: хронологический массив карточек шагов сессии.
2. **Доменные модели (`src/domain/types.ts`, Part 09)**:
   - Тип `StepCard`: идентификаторы `sequenceId`, `stepId`, `stepIndex`, вид шага `kind`, статус `status`, тексты `textContent`, `humanThoughtRu`, действие `intentActionRu`, контекст `structuredContext`, временные метки `startMs`, `endMs`.
   - Функция `normalizeStepKind(kind)`: нормализация типа шага к каноническому значению `'reasoning'`.
3. **Хук умного скролла (`src/hooks/useStickyAutoscroll.ts`, Part 11)**:
   - Предоставляет единый интерфейс управления автопрокруткой, обнаружения ручного скролла (`threshold: 40`), счетчика непрочитанных строк и блокировки скролла во время драга мыши (`isMouseDownRef`, `isUserSelecting`).
4. **Утилиты времени (`src/utils/time.ts`, решение SPEC.md §11.16)**:
   - `formatTimestamp(ts: number | string | Date): string`: независимая функция форматирования временной метки шага в строку `HH:MM:SS`. Вынесена из `cotExporter.ts` в `src/utils/time.ts` (решение SPEC.md §11.16) для устранения межмодульной связи со слоем UI-экспорта и стора.
5. **Утилиты экспорта и форматирования рассуждений (`src/components/cot/cotExporter.ts`, Part 16)**:
   - `getStepThoughtText(step: StepCard, language: 'ru' | 'en'): string`: извлечение и нормализация текста мысли с учетом выбранного языка.
   - `getStepCategoryTitle(step: StepCard, language: 'ru' | 'en'): string`: определение категории шага.
   - `getReasoningSteps(steps: StepCard[]): StepCard[]`: фильтрация только шагов с `normalizeStepKind(s.kind) === 'reasoning'`.
   - `sanitizeCategoryTitle(title: string, fallback: string): string`: очистка заголовка категории от псевдотегов.
   - Функции экспорта: `formatCotMarkdown`, `formatCotText`, `formatCotJson`, `downloadCotFile`, `copyCotToClipboard`.

### 6.2. Выходные интерфейсы (что предоставляет Part 13):
1. **Экспорт компонентов**:
   - `src/components/terminal/index.ts`: экспортирует `VirtualTerminal`, `TerminalLine`, `TerminalCoTBlock`, `parseAnsi`, `clearAnsiCache`.
   - `src/components/cot/index.ts`: экспортирует `ThoughtCard`, `DurationTimer`, `types`, `entityHighlighter`, `cotHumanizer`, `CotStreamView`, `cotExporter`, `CotHeaderControls`, а также `CotLanguageToggle` (решение SPEC.md §10.47).
2. **Использование в контейнерах**:
   - `AgentTile.tsx` (Part 12): монтирует `VirtualTerminal` во вкладке `'stream'` и `CotStreamView` во вкладке `'cot'`.
   - Детальные модальные окна инспекции шагов (Part 14, Part 17): используют `ThoughtCard` для отображения атомарного хода рассуждения выбранного шага.

---

## 7. Граничные случаи, обработка ошибок и диагностика

| Сценарий / Крайний случай | Потенциальный сбой | Защитный механизм в Part 13 |
|---|---|---|
| **Лавина терминальных строк (>3 500 строк за один батч)** | Блокировка JS-потока на 250–450 мс, лавина промахов useMemo, выпадение кадров (BUG-008). | Инкрементальный кэш `itemsCacheRef` обрабатывает только вновь поступивший чанк с откатом на 1 граничный элемент. Кэш ANSI-парсера `ANSI_CACHE` на 5 000 строк. Ограничение `overscan: 30`. |
| **Оконный драг окна Windows Win32 при активном стриминге** | Каскад рендеров `AgentGrid` / `VirtualTerminal` из-за синхронного ResizeObserver (BUG-007). | Использование флагов `useAnimationFrameWithResizeObserver: true` и `useFlushSync: false`. Устранен `queueMicrotask` вокруг скролла. Стабильные строковые ключи `getItemKey`. |
| **Выделение текста мышью длиннее области видимости** | TanStack Virtualizer размонтирует строки за пределами экрана, ломая нативное выделение браузера. | Функция `rangeExtractor` с алгоритмом *Dynamic Selection Pinning* принудительно удерживает выделенные строки в DOM до снятия выделения пользователем. |
| **Разрыв CoT-блока на границе двух чанков стриминга** | Заголовок `[МЫСЛЬ АГЕНТА]` пришел в первом батче, а строки продолжения `│` пришли в следующем батче. | Механизм отката на 1 элемент в `itemsCacheRef`: при поступлении чанка последний элемент кэша снимается, и сканирование начинается с его стартовой строки. |
| **Склейка текста $A+A$ из-за сбоев стрим-буфера** | Удвоение текста рассуждений модели ("I will check...I will check..."). | Функция `deduplicateContent` в `cotHumanizer.ts` обнаруживает точное удвоение половины строки или повтор абзаца и схлопывает его. |
| **Склеенные имена файлов и предложений** | Строка вида `feature_plan.mdThe project requires...`. | Регулярное выражение в `humanizeCotToRussian` разделяет имя файла и заглавную букву следующего предложения (`feature_plan.md: The project`). |
| **Кодовые токены в бэктиках при синтезе мыслей** | Искажение фрагментов программного кода или путей в бэктиках. | Предварительное экранирование плейсхолдерами `__CODE_SPAN_${idx}__` с последующим восстановлением оригинала. |
| **Отсутствие прав на Clipboard API в ОС** | Ошибка `NotAllowedError` или `undefined` при вызове `navigator.clipboard.writeText`. | Защитная проверка `typeof navigator !== 'undefined' && navigator.clipboard?.writeText` с подавлением ошибок через `.catch(() => {})`. |
| **Пустая сессия (0 логов, 0 мыслей)** | Падение рендеринга или пустой белый экран. | Честные пустые заглушки: `"No logs available"` (или кастомный `emptyMessage`) в терминале и *"Нет записанных рассуждений для этой сессии"* с иконкой `Brain` в CoT. |

---

## 8. Реестр файлов и тестов части

### 8.1. Файлы реализации (18 файлов, 2 805 LOC)

| Путь к файлу | LOC | Назначение |
|---|:---:|---|
| `src/components/terminal/index.ts` | 5 | Публичный реэкспорт компонентов и утилит терминала |
| `src/components/terminal/ansiParser.ts` | 158 | Парсер ANSI SGR, 16 цветов + TrueColor 24-bit, LRU-кэш на 5000 записей |
| `src/components/terminal/TerminalLine.tsx` | 94 | Рендерер строки терминала с распознаванием мыслей `[МЫСЛЬ АГЕНТА]` |
| `src/components/terminal/TerminalCoTBlock.tsx` | 147 | Сворачиваемый интерактивный блок мыслей внутри терминала |
| `src/components/terminal/VirtualTerminal.tsx` | 553 | Виртуализированный терминал с автоскроллом, dynamic pinning и Ctrl+A |
| `src/components/terminal/VirtualTerminal.test.tsx` | 411 | 15 unit-тестов виртуализированного терминала |
| `src/components/cot/index.ts` | 9 | Публичный реэкспорт компонентов и утилит CoT |
| `src/components/cot/types.ts` | 48 | Типы данных CoT: языки, статусы, сущности, контекст, пропсы |
| `src/components/cot/DurationTimer.tsx` | 51 | Таймер длительности генерации шага с интервалом 100 мс |
| `src/components/cot/cotHumanizer.ts` | 75 | Детектор кириллицы, дедупликатор контента $A+A$, нормализатор и синтезатор мыслей CoT (канонический CotSynthesizer) |
| `src/components/cot/CotLanguageToggle.tsx` | 50 | Кнопка-пилюля переключения языка RU / EN |
| `src/components/cot/entityHighlighter.tsx` | 265 | Детектор и бейджи сущностей (файлы, папки, инструменты, MCP, цели) |
| `src/components/cot/ThoughtCard.tsx` | 232 | Атомарная карточка хода мысли в стиле "Pure Terminal Output" |
| `src/components/cot/ThoughtCard.test.tsx` | 173 | 9 unit-тестов карточки рассуждения |
| `src/components/cot/CotHeaderControls.tsx` | 214 | Кнопки "Копировать всё" и выпадающее меню экспорта (.md / .txt / .json) |
| `src/components/cot/CotHeaderControls.test.tsx` | 135 | 4 unit-теста элементов управления шапкой |
| `src/components/cot/CotStreamView.tsx` | 283 | Непрерывная лента рассуждений CoT с мягкой подсветкой кода |
| `src/components/cot/CotStreamView.test.tsx` | 320 | 14 unit-тестов непрерывной ленты рассуждений |

---

### 8.2. Реестр unit-тестов (42 теста Vitest)

#### `src/components/terminal/VirtualTerminal.test.tsx` (15 тестов):
1. `renders line content with ANSI color codes parsed into styled spans`: проверка парсинга зеленого цвета `\x1b[32m`, TrueColor циана `\x1b[38;2;6;182;212m` и обычного текста.
2. `renders an empty state placeholder when no lines are present`: отображение сообщения *"No terminal output yet"*.
3. `shows floating "Resume Scroll ↓" pill when scrolled up, and clicking it resumes sticky scroll`: появление кнопки при прокрутке наверх и скрытие по клику с возвратом к концу.
4. `auto-scrolls to bottom when new lines are appended and sticky scroll is active`: автопрокрутка к концу при добавлении новых строк.
5. `renders [МЫСЛЬ АГЕНТА] formatted lines with icon badge and collapsible multi-line block`: рендеринг блока CoT, сворачивание и разворачивание строк тела по клику.
6. `increments unread badge on floating resume button when lines arrive while user is scrolled up`: проверка бейджа `+5` при поступлении 5 строк во время паузы скролла.
7. `renders container with cyan selection styles and tabIndex for keyboard focus`: проверка CSS-классов `selection:bg-cyan-500/30` и атрибута `tabindex="0"`.
8. `intercepts Ctrl+A, copies full stream to clipboard, and renders copied toast`: перехват сочетания клавиш, очистка от ANSI, вызов `navigator.clipboard.writeText` и тост *"Скопировано 3 строк в буфер обмена"*.
9. `suppresses autoscroll when mouse is held down during streaming line arrivals`: блокировка автоскролла во время удержания ЛКМ и его возобновление после отпускания мыши.
10. `intercepts global window Ctrl+A when cursor is hovered over terminal without prior click`: перехват Ctrl+A при наведении курсора на терминал без предварительного клика мышью.
11. `intercepts copy event and sets clean line text without line numbers or service tags`: проверка очистки номеров строк и служебных маркеров при системном событии `copy`.
12. `pins selection start line in DOM while dragging with mouse down`: проверка удержания начальной выделенной строки в DOM (`rangeExtractor`) при прокрутке за пределы overscan.
13. `unconditionally scrolls to the bottom on initial mount with 50+ lines of history without rerender or scroll event`: первичный скролл истории к нижней границе при холодном маунте.
14. `handles streaming line appends stably with batched autoscroll and stable keys`: стабильное добавление строк стрима с сохранением валидности контейнера скролла и автопрокрутки.
15. `incrementally processes progressive chunks across boundary CoT blocks without regressions`: проверка стабильного пересчета граничного CoT-блока при чанковом поступлении строк продолжения.

#### `src/components/cot/ThoughtCard.test.tsx` (9 тестов):
1. `renders running thought with active timer, pulsing indicator, and streaming text`: отображение пульсирующего индикатора `THINKING`, живого таймера и текста.
2. `auto-collapses when status is completed and displays single-line summary with elapsed time`: автоматическое сворачивание завершенного шага с показом сводки и зафиксированного времени `3.4s`.
3. `toggles expansion when header is clicked`: переключение раскрытия тела мысли по клику на шапку.
4. `extracts first sentence as summary if no explicit summary is passed`: извлечение первого законченного предложения в качестве сводки.
5. `supports bilingual toggle and displays clean Russian intent and reasoning`: работа переключателя RU / EN с отображением русского намерения и текста.
6. `detects and highlights entities (files, tools, directories, MCP commands, goals)`: распознавание и подсветка бейджей сущностей в тексте.
7. `renders structured context entity bar when provided`: отображение верхней панели `EntityBadgeBar` при передаче `structuredContext`.
8. `renders failed status with alert badge and error indicator`: отображение бейджа ошибки `FAILED` / `ОШИБКА` с иконкой `AlertCircle`.
9. `formats execution timings correctly under 1 second as milliseconds`: форматирование времени выполнения меньше секунды в виде миллисекунд (`450ms`).

#### `src/components/cot/CotHeaderControls.test.tsx` (4 теста):
1. `renders disabled buttons when no reasoning steps are present`: блокировка кнопок копирования и экспорта при пустом массиве шагов.
2. `renders active buttons and copies markdown to clipboard on click`: активное состояние кнопок и копирование Markdown в буфер обмена с надписью `Скопировано!`.
3. `opens export dropdown and triggers download for each format`: открытие меню экспорта и скачивание файлов `.md`, `.txt`, `.json` с правильными MIME-типами.
4. `closes dropdown when clicking outside`: закрытие выпадающего меню при клике за пределами компонента.

#### `src/components/cot/CotStreamView.test.tsx` (14 тестов):
1. `renders empty state message when no reasoning steps are present`: сообщение *"Нет записанных рассуждений для этой сессии"*.
2. `renders continuous stream of reasoning steps chronologically`: последовательный хронологический вывод карточек рассуждений с шапками `[Step N] [HH:MM:SS] [Категория]`.
3. `switches to English when language="en" is provided`: переключение языка отображения мыслей на английский.
4. `renders live pulsing indicator and cursor for running step`: пульсирующий индикатор `РАЗМЫШЛЕНИЕ` и курсор для выполняющегося шага.
5. `renders steps as non-interactive log blocks without click highlights or scrub callbacks`: отсутствие паразитных клик-эффектов на карточках лога.
6. `always renders the full continuous stream without historical filtering`: сохранение отображения всей истории рассуждений независимо от скруббинга.
7. `normalizes Chain of Thought preserving original text and structural integrity`: разделение склеенных путей файлов без искажения текста.
8. `preserves code tokens in backticks and handles empty/whitespace input cleanly`: сохранение фрагментов в бэктиках без повреждений.
9. `renders Step 49 header cleanly as [Step 49] [09:20:08] [Requirements Analysis] without nested Thought`: очистка от паразитных префиксов `Thought:` и псевдо-заголовков.
10. `renders cards with semi-transparent background, subtle border, rounded corners, and select-text`: проверка стилей контейнера и карточек.
11. `renders inline code spans with soft emerald palette without zebra visual noise`: проверка мягкой изумрудной темы для тегов `<code>`.
12. `intercepts Ctrl+A to select only the contents of the feed wrapper via Selection API`: перехват Ctrl+A для выделения строго ленты мыслей.
13. `applies CSS content-visibility and contain-intrinsic-size to thought cards`: проверка CSS-оптимизации виртуального рендеринга.
14. `intercepts global window Ctrl+A when cursor is hovered over CoT stream without prior click`: перехват сочетания клавиш при наведении курсора без предварительного клика.
