# Спецификация Part 14: UI Inspection & Replay — Cumulative Diff Viewer, Time-Travel & Telemetry Radars

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля подсистемы инспекции изменений кода (Diff), покадровой перемотки истории сессии (Time-Travel) и радаров телеметрии контекста приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`). Спецификация описывает требования к архитектуре, алгоритмам, структурам данных и UI-компонентам независимо от старого кода.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 14 (UI Inspection & Replay)** отвечает за глубокую визуальную инспекцию результатов работы AI-агентов, мониторинг коллизий при параллельной работе роя субагентов (Swarm Conflict Radar), интерактивную покадровую перемотку истории сессии (Time-Travel Engine) и детальный радарный анализ заполнения контекстного окна модели.

### Ключевые зоны ответственности:
1. **Высокоточный парсер Unified Diff (`diffParser.ts`)**: разбор стандартного формата unified diff (`diff --git`, `--- a/`, `+++ b/`, `@@ -L,S +L,S @@`), разбиение многофайловых чанков на независимые ревизии, извлечение дельт добавления/удаления строк, вычисление внутристрочных различий символов (intra-line character diffs).
2. **Фильтрация Read-Only источников диффов (BUG-012 Guard)**: строгая детекция и отсечение команд чтения (`git diff`, `git show`, `cat`, `read`, `grep`, `glob`), предотвращающая ложное создание ревизий при простом просмотре файлов агентом.
3. **Кумулятивный агрегатор истории правок (`mergeCumulativeDiff`)**: объединение всех последовательных ревизий конкретного файла за сессию в единый сводный патч с сохранением хронологических маркеров ревизий (`[Rev #N | Seq M]`).
4. **Унифицированный инспектор диффов (`InlineDiffViewer.tsx`, `DiffLineRow.tsx`, `SplitDiffView.tsx`)**:
   - Переключение между режимами единого потока (**Inline**) и параллельного сравнения (**Split Side-by-Side**).
   - Интерактивный селектор файлов сессии (`diff-file-select`) и селектор ревизий (`diff-revision-select`).
   - Сворачивание протяженных неизмененных блоков контекста (`Expand N unchanged lines`).
   - Экспорт активного диффа в форматированный Markdown с номерами строк и маркерами (`Copy as Markdown`) через Clipboard API с fallback на `<textarea>`.
5. **Радар конфликтов роя (`SwarmConflictRadar.tsx`)**: модальное окно компонента Swarm Conflict Radar, агрегирующее матрицу затронутых ресурсов (Blast Radius Matrix), детекцию одновременных перезаписей файлов (RACE), блокировок сборки и расхождения патчей. Вызывает IPC-метод `get_blast_radius_matrix`.
6. **Компонент перемотки истории Time-Travel (`TimeTravelScrubber.tsx`)**:
   - Покадровое перемещение по дискретным шагам сессии (`availableSequences`).
   - Плеер воспроизведения истории с переменной скоростью (0.5x, 1x, 2x, 5x, 10x).
   - Отображение контрольных точек (Milestone Pins: запись сжатия контекста `CompactionRecord`, вызов тестов, создание субагентов, системные сбои).
   - Защитный баннер исторического режима (Historical Read-Only Safety Banner) с кнопкой мгновенного возврата к живому исполнению (`Return to Live Execution`).
   - Прямой ввод номера шага через форму со счётчиком.
   - *(в коде компонента TimeTravelScrubber реализован полностью, но в глобальном интерфейсе AgentTile / AppModals пока не смонтирован — компонент автономной готовности)*.
7. **Радар здоровья контекста модели (`ContextHealthRadar.tsx`, `ContextGaugeSvg.tsx`, `CompactionLedger.tsx`, `velocity.ts`)**:
   - 240-градусный радиальный SVG-спидометр заполненности контекста с динамической цветовой дифференциацией по зонам риска (Nominal, Caution, Imminent, Critical, Unknown).
   - Расчет скорости расхода контекста (Burn Velocity) по формуле EMA ($\alpha = 0.35$).
   - Прогнозирование оставшегося безопасного времени работы до порога сжатия контекста 85%.
   - Категориальная разбивка токенов (System, History/Messages, Tools, Thinking / CoT).
   - Журнал записей сжатия контекста (Compaction Ledger) с деталями вытесненных ключей и дельтой сжатия токенов *(согласно решению SPEC.md §11.17 вехи сжатия контекста compactions агрегируются в useAgentStore и передаются в ContextHealthRadar из AppModals)*.

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля обязаны соблюдаться следующие проектные инварианты:

| ID | Название | Формулировка инварианта | Реализация в коде |
|---|---|---|---|
| **INV-12** | Model-Agnostic Telemetry | Окно контекста, цена и семантика токенов **никогда не выводятся из имени модели** (агент может работать через proxy combo OmniRoute). Нет явных данных в сессии -> `maxTokens = null`, `saturationPct = null`, статус `'unknown'`, отображение `"n/a"` в UI. Прайс-таблицы строго запрещены, `costUsd = null`. | `src/components/telemetry/velocity.ts`, `ContextGaugeSvg.tsx`, `useAppTelemetrySnapshot.ts` |
| **INV-04** | Honest Empty State | При отсутствии изменений кода или событий сессии вкладки и компоненты обязаны отображать честное состояние отсутствия данных, без генерации синтетических патчей или моковых шагов (`No compaction events logged yet.`, `No file mutations recorded yet.`, `Waiting for stream chunks...`). Номер инварианта канонически скорректирован с INV-05 на INV-04 в соответствии со SPEC.md §9. | `InlineDiffViewer.tsx`, `CompactionLedger.tsx`, `SwarmConflictRadar.tsx` |
| **BUG-012** | Read-Only Diff Source Guard | Вывод команд `git diff`, `git show`, `cat file.patch` или инструментов `read`/`grep` не должен квалифицироваться как модификация файла. Фиксации подлежат только реальные инструменты изменения (`Edit`, `write`, `replace_file_content` и т.д.). | `src/components/diff/diffParser.ts:isReadOnlyDiffSource` |
| **DIFF-01** | Structural Unified Diff Verification | Текст квалифицируется как unified diff только при наличии заголовка hunk (`@@ -L,S +L,S @@`) и как минимум одной строки добавления (`+`) или удаления (`-`). Сырые логи, markdown-таблицы и дампы кода без маркеров отбрасываются. | `src/components/diff/diffParser.ts:hasValidUnifiedDiffStructure` |
| **DIFF-02** | Cumulative History Preservation | Каждая новая правка файла за сессию формирует независимую запись `DiffHistoryEntry`. Запрещено перезаписывать или затирать промежуточные ревизии. | `src/components/diff/diffParser.ts:extractDiffHistoryFromSteps` |
| **DIFF-03** | File Creation Fallback (`/dev/null`) | Создание нового файла через `write`/`write_file` без diff-вывода фиксируется как специальная ревизия `created (no diff)` с `oldPath = '/dev/null'`. | `src/components/diff/diffParser.ts:253-269` |
| **TT-UI-01** | Historical State Isolation | При переходе `currentSequence < maxSequence` интерфейс переходит в защищенный режим чтения с ярким янтарным баннером. Ввод шагов привязывается к ближайшей существующей дискретной последовательности `availableSequences` (клиентский инвариант изоляции истории, согласующийся с бэкенд-инвариантом TT-01 Monotonic Epoch Guard). | `src/components/timetravel/TimeTravelScrubber.tsx` |
| **VEL-01** | 85% Safe Headroom Calculation | Прогнозируемое безопасное время до сжатия рассчитывается строго относительно порога 85% емкости окна: $S_{\text{safe}} = \lfloor (0.85 \cdot T_{\text{max}} - T_{\text{current}}) / V_{\text{burn}} \rfloor$. Если порог 85% превышен, возвращается строго 0. | `src/components/telemetry/velocity.ts:calculateProjectedSafeSeconds` |

---

## 3. Модели и структуры данных (Data Structures & DTOs)

### 3.1. Структуры Diff Engine (`src/components/diff/diffParser.ts`, `DiffLineRow.tsx`, `SplitDiffView.tsx`, `InlineDiffViewer.tsx`)

#### `TextRange`
Диапазон символов для внутристрочной подсветки:
```typescript
export interface TextRange {
  start: number; // 0-based индекс начала подсветки (включительно)
  end: number;   // 0-based индекс окончания подсветки (исключительно)
}
```

#### `DiffLine`
Атомарная строка diff-патча:
```typescript
export interface DiffLine {
  id: string;                                          // Уникальный ID строки ('diff-{N}', 'hunk-{N}', 'cumul-...')
  type: 'add' | 'delete' | 'context' | 'hunk_header'; // Тип строки
  oldLineNumber?: number;                             // Номер строки в старом файле (1-based, отсутствует для 'add' и 'hunk_header')
  newLineNumber?: number;                             // Номер строки в новом файле (1-based, отсутствует для 'delete' и 'hunk_header')
  content: string;                                    // Текстовое содержимое строки (без начального символа +/-/space)
  highlightRanges?: TextRange[];                      // Диапазоны внутристрочных изменений (intra-line diff)
}
```

#### `DiffHunk`
Блок изменений (hunk):
```typescript
export interface DiffHunk {
  header: string;     // Заголовок блока (напр., '@@ -10,6 +10,7 @@ [optional label]')
  lines: DiffLine[];  // Массив строк, включая заголовочную строку с type: 'hunk_header'
}
```

#### `ParsedDiff`
Распарсенный результат единичного или кумулятивного патча:
```typescript
export interface ParsedDiff {
  oldPath?: string;    // Исходный путь (очищен от префикса 'a/')
  newPath?: string;    // Целевой путь (очищен от префикса 'b/')
  additions: number;   // Суммарное количество добавленных строк (+)
  deletions: number;   // Суммарное количество удаленных строк (-)
  hunks: DiffHunk[];   // Набор блоков изменений
}
```

#### `DiffHistoryEntry`
Запись в реестре истории изменений файлов сессии:
```typescript
export interface DiffHistoryEntry {
  stepId: string;       // Идентификатор карточки шага агента (StepCard)
  sequenceId: number;   // Порядковый номер события в HLC/потоке сессии
  filePath: string;     // Нормализованный путь к модифицированному файлу
  timestamp: number;    // Unix timestamp в миллисекундах
  rawDiff: string;      // Исходный текст unified diff
  parsed?: ParsedDiff;  // Предварительно распарсенная структура (кэш)
}
```

#### `DiffLineRowProps`
Свойства компонента строки diff в режиме Inline (`DiffLineRow.tsx`):
```typescript
export interface DiffLineRowProps {
  line: DiffLine;
}
```

#### `SplitDiffViewProps` и `SplitRow`
Свойства компонента Side-by-Side diff (`SplitDiffView.tsx`):
```typescript
export interface SplitDiffViewProps {
  hunks: DiffHunk[];
}

// Внутреннее представление спаренной строки в SplitDiffView
interface SplitRow {
  left?: {
    lineNum?: number;
    content: string;
    isDelete: boolean;
  };
  right?: {
    lineNum?: number;
    content: string;
    isAdd: boolean;
  };
}
```

#### `InlineDiffViewerProps`
Входные свойства комплексного инспектора диффов (`InlineDiffViewer.tsx`):
```typescript
export interface InlineDiffViewerProps {
  diff?: string;                                // Сырой текст unified diff (для одиночного патча)
  fileName?: string;                            // Имя отображаемого файла
  mode?: 'inline' | 'split';                    // Начальный режим отображения (по умолчанию 'inline')
  collapseThreshold?: number;                   // Порог сворачивания неизмененных строк (по умолчанию 8)
  historyEntries?: DiffHistoryEntry[];          // Накопленная история ревизий сессии
  activeFilePath?: string;                      // Текущий активный путь для предвыбора файла
  onSelectFilePath?: (path: string) => void;    // Callback при ручной смене файла в селекторе
}
```

---

### 3.2. Структуры Time-Travel Engine (`src/components/timetravel/types.ts`, `TimeTravelScrubber.tsx`)

#### `MilestonePinKind`
Типы контрольных точек на временной шкале:
```typescript
export type MilestonePinKind =
  | 'file_write'        // Запись или модификация файла на диске
  | 'test_execution'   // Запуск тестов (cargo test, npm test)
  | 'compaction'       // Сжатие контекста сессии (CompactionRecord)
  | 'user_prompt'      // Входящий запрос пользователя
  | 'user_text'        // Текстовое сообщение пользователя
  | 'subagent_spawn';  // Порождение субагента
```

#### `TimelineMilestone`
Контрольная точка на шкале перемотки:
```typescript
export interface TimelineMilestone {
  sequenceId: number;         // Порядковый номер шага сессии
  kind: MilestonePinKind;     // Категория контрольной точки
  label: string;              // Описание события (напр., "Compacted 80k tokens")
  isFailure: boolean;         // Флаг ошибки (окрашивает пин в красный цвет)
}
```

#### `PlaybackSpeed`
Множители скорости автовоспроизведения истории:
```typescript
export type PlaybackSpeed = 0.5 | 1 | 2 | 5 | 10;
```

#### `TimeTravelScrubberProps`
Входные свойства интерактивного скруббера истории:
```typescript
export interface TimeTravelScrubberProps {
  currentSequence: number;                    // Текущий активный номер шага на шкале
  maxSequence: number;                        // Максимальный (актуальный) номер шага сессии
  minSequence?: number;                       // Минимальный номер шага
  availableSequences?: number[];              // Дискретный набор номеров шагов сессии
  milestones?: TimelineMilestone[];           // Контрольные точки на временной шкале
  onScrub: (targetSequence: number) => void;  // Callback при перемотке
  onReturnToLive: () => void;                 // Callback возврата к живому состоянию
}
```

---

### 3.3. Структуры Telemetry & Context Health (`src/components/telemetry/types.ts`, `velocity.ts`, UI)

#### `ContextZone`
Зоны насыщения контекстного окна:
```typescript
export type ContextZone = 'unknown' | 'nominal' | 'caution' | 'imminent' | 'critical';
```

#### `DetailedTokens`
Категориальное распределение токенов активного контекста:
```typescript
export interface DetailedTokens {
  system: number;    // Системный промпт и встроенные инструкции
  messages: number;  // История сообщений диалога
  toolCalls: number; // Вызовы инструментов и их аргументы
  thinking: number;  // Рассуждения модели (CoT / Chain-of-Thought)
  total: number;     // Суммарный активный контекст шага
}
```

#### `ContextHealthSnapshot`
Мгновенный снимок здоровья контекста:
```typescript
export interface ContextHealthSnapshot {
  sessionId: string;                       // Идентификатор сессии
  timestamp: number;                       // Таймштамп замера (ms)
  sequenceId: number;                      // Номер шага
  maxTokens: number | null;                // Лимит контекстного окна модели (или null)
  currentTokens: DetailedTokens | null;    // Детализированные токены (или null)
  saturationPct: number | null;            // Процент заполнения (или null)
  burnVelocityTokPerSec: number;           // Скорость сгорания контекста (токен/сек)
  projectedSecondsRemaining: number | null;// Прогнозируемое безопасное время до 85% (сек)
  status: ContextZone;                     // Зона риска
  compactionCount: number | null;          // Количество проведенных сжатий
}
```

#### `CompactionMilestone` (UI DTO) / `CompactionRecord` (Domain Model)
Запись о проведенном сжатии контекста (в UI-слое телеметрии представлена интерфейсом `CompactionMilestone`, соответствующим доменной сущности `CompactionRecord` из `src/domain/types.ts` и SPEC.md §3; согласно решению SPEC.md §11.17 поле таймштампа унифицируется как `timestampMs: number`):
```typescript
export interface CompactionMilestone {
  id: string;                  // Уникальный ID события ('cmp_01')
  sequenceId: number;          // Номер шага сессии
  timestamp: number;           // Таймштамп выполнения (ms; в доменной модели timestampMs)
  preTokens: number;           // Токены до компакции
  postTokens: number;          // Токены после компакции
  reductionPercentage: number; // Процент сокращения (0.0 – 100.0)
  summaryText: string;         // Краткое резюме сжатого контекста
  evictedKeys: string[];       // Список удаленных/вытесненных ключей памяти
}
```

#### `ContextHealthRadarProps`, `ContextGaugeSvgProps`, `CompactionLedgerProps`
```typescript
export interface ContextHealthRadarProps {
  snapshot: ContextHealthSnapshot;
  compactions?: CompactionMilestone[];
}

export interface ContextGaugeSvgProps {
  saturationPct: number | null;
  currentTokens: DetailedTokens | null;
  maxTokens: number | null;
  status: ContextZone;
}

export interface CompactionLedgerProps {
  compactions?: CompactionMilestone[];
}
```

---

### 3.4. DTO Swarm Conflict Radar (`src/services/opencodeIpc.ts`, `SwarmConflictRadar.tsx`)

#### `FileBlastRadiusDto`
Метрики модификации отдельного файла в рое:
```typescript
export interface FileBlastRadiusDto {
  filePath: string;             // Нормализованный путь к файлу
  totalMutations: number;       // Общее число правок
  modifyingSessions: string[];  // Массив ID сессий агентов, правивших файл
  linesAdded: number;           // Суммарно добавлено строк
  linesDeleted: number;         // Суммарно удалено строк
  hasCollision: boolean;        // Флаг конфликта правок несколькими агентами
  lastModifiedMs: number;       // Таймштамп последней модификации
}
```

#### `SwarmConflictDto`
Обнаруженная коллизия между агентами роя:
```typescript
export interface SwarmConflictDto {
  conflictId: string;
  kind:
    | 'concurrent_write_collision'   // Одновременная запись в один файл
    | 'overlapping_search_waste'     // Избыточный параллельный поиск
    | 'build_lock_contention'        // Конкуренция за блокировку сборщика (cargo/npm lock)
    | 'conflicting_patch_divergence';// Расхождение диффов в одной кодовой базе
  severity: 'low' | 'medium' | 'high' | 'critical';
  targetResource: string;            // Путь к файлу или ресурс блокировки
  collidingSessionIds: string[];     // Сессии конфликтующих агентов
  timestampMs: number;               // Время фиксации
  description: string;               // Описание проблемы
  remediation: string;               // Рекомендованное действие для устранения
}
```

#### `BlastRadiusMatrixDto`
Сводная матрица радиуса поражения роя:
```typescript
export interface BlastRadiusMatrixDto {
  totalFilesTouched: number;     // Всего затронуто уникальных файлов
  collisionCount: number;        // Количество активных коллизий
  activeSwarmSessions: number;   // Количество активных агентов в рое
  files: FileBlastRadiusDto[];   // Детализация по файлам
  conflicts: SwarmConflictDto[]; // Активные конфликты
  generatedAtMs: number;         // Время генерации матрицы
}
```

#### `SwarmConflictRadarProps`
```typescript
export interface SwarmConflictRadarProps {
  isOpen: boolean;
  onClose: () => void;
}
```

---

## 4. Алгоритмы и функции (Algorithms & Logic)

### 4.1. Внутристрочный поиск различий: `computeIntraLineRanges`
- **Файл**: `src/components/diff/diffParser.ts`
- **Назначение**: вычисляет минимальные несовпадающие диапазоны символов между удаленной и добавленной строками для подсветки конкретных изменений внутри строки (символьный diff).
- **Входы**: `oldText: string`, `newText: string`.
- **Выходы**: `{ oldRange?: TextRange; newRange?: TextRange }`.
- **Алгоритм**:
  1. Если `oldText === newText` или одна из строк пуста -> возврат `{}`.
  2. Инициализируется указатель общего префикса `prefix = 0`. Сканируются обе строки вперед, пока символы совпадают: `oldText[prefix] === newText[prefix]`.
  3. Инициализируются суффиксные указатели: `oldSuffix = oldText.length - 1`, `newSuffix = newText.length - 1`.
  4. Сканируются обе строки назад, пока `oldSuffix >= prefix`, `newSuffix >= prefix` и `oldText[oldSuffix] === newText[newSuffix]`.
  5. Несовпадающие диапазоны:
     - `oldRange`: `{ start: prefix, end: oldSuffix + 1 }` (если `prefix <= oldSuffix + 1`).
     - `newRange`: `{ start: prefix, end: newSuffix + 1 }` (если `prefix <= newSuffix + 1`).
- **Сложность**: $O(\min(L_1, L_2))$, где $L_1, L_2$ — длины строк.

---

### 4.2. Парсер Unified Diff: `parseUnifiedDiff`
- **Файл**: `src/components/diff/diffParser.ts`
- **Назначение**: разбирает сырую строку unified diff в структурированный объект `ParsedDiff`.
- **Входы**: `rawDiff: string`.
- **Выходы**: `ParsedDiff`.
- **Алгоритм**:
  1. Строки разбиваются по `\n`.
  2. Выделяются пути файлов:
     - `--- a/...` -> `oldPath = line.substring(4).replace(/^[ab]\//, '').trim()`.
     - `+++ b/...` -> `newPath = line.substring(4).replace(/^[ab]\//, '').trim()`.
  3. Обнаружение заголовка hunk: регулярное выражение `/@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@(.*)/`.
     - Извлекаются начальные номера строк: `oldLine = parseInt(match[1], 10)`, `newLine = parseInt(match[2], 10)`.
     - Создается новый объект `DiffHunk` с `lines: [{ id: 'hunk-${lineCounter++}', type: 'hunk_header', content: line }]`.
  4. Построчный разбор тела hunk:
     - Если строка начинается с `+` (добавление): инкремент `additions`, создание строки `{ id: 'diff-${lineCounter++}', type: 'add', newLineNumber: newLine++, content: line.substring(1) }`.
     - Если строка начинается с `-` (удаление): инкремент `deletions`, создание строки `{ id: 'diff-${lineCounter++}', type: 'delete', oldLineNumber: oldLine++, content: line.substring(1) }`.
     - Если строка начинается с `' '` или пустая (контекст): создание строки `{ id: 'diff-${lineCounter++}', type: 'context', oldLineNumber: oldLine++, newLineNumber: newLine++, content: line.startsWith(' ') ? line.substring(1) : line }`.
  5. Постобработка intra-line подсветки: для каждой пары смежных строк `cur.type === 'delete' && next.type === 'add'` вызывается `computeIntraLineRanges(cur.content, next.content)`. Найденные диапазоны присваиваются в `cur.highlightRanges` и `next.highlightRanges`.
  6. Результирующий `newPath` нормализуется: `newPath: newPath || oldPath`.

---

### 4.3. Структурная валидация: `hasValidUnifiedDiffStructure`
- **Файл**: `src/components/diff/diffParser.ts`
- **Назначение**: предотвращает ложные срабатывания (ложное определение diff в текстах логов, markdown-таблицах или дампах кода).
- **Правило валидации**:
  1. Текст обязан быть непустой строкой и содержать подстроку `@@`.
  2. В тексте построчно ищется заголовок hunk по регулярному выражению:
     `^@@\s+-\d+(?:,\d+)?\s+\+\d+(?:,\d+)?\s+@@`.
  3. При нахождении заголовка флаг `insideHunk` выставляется в `true`.
  4. Внутри блока hunk (`insideHunk === true`) проверяются строки:
     - Если строка начинается с `+`, но **не** с `+++` -> валидный unified diff (`return true`).
     - Если строка начинается с `-`, но **не** с `---` -> валидный unified diff (`return true`).
     - Если встречен заголовок нового файла (`diff --git` или строка `--- ` со следующей строкой `+++ `), `insideHunk` сбрасывается в `false`.
  5. Если ни одной строки изменений внутри валидного hunk не найдено -> `return false`.

---

### 4.4. Детекция Read-Only источников: `isReadOnlyDiffSource`
- **Файл**: `src/components/diff/diffParser.ts` (защита от регрессий **BUG-012**)
- **Назначение**: определяет, является ли вызов инструмента операцией чтения, выводящей diff для справки (без внесения изменений).
- **Константы**:
  - `READ_ONLY_TOOL_NAMES = new Set(['read', 'grep', 'glob', 'ls', 'notebookread', 'webfetch', 'websearch', 'taskoutput'])`
  - `READ_ONLY_DIFF_COMMAND = /^(git\s+(--no-pager\s+)?(diff|show|log|stash\s+show)\b|cat\b|type\b|get-content\b|head\b|tail\b|diff\b)/i`
- **Алгоритм**:
  1. Если `!toolCall` -> `return false`.
  2. Если `toolCall.toolName` входит в `READ_ONLY_TOOL_NAMES` (регистронезависимо) -> `return true`.
  3. Если передан строковый аргумент `toolCall.arguments.command`:
     - Строка разбивается по разделителям команд: `command.split(/[;&|\n]/)`.
     - Для каждого сегмента проверяется совпадение с `READ_ONLY_DIFF_COMMAND.test(segment.trim())`.
     - При совпадении хотя бы одного сегмента -> `return true`.
  4. В остальных случаях -> `return false`.

---

### 4.5. Экстрактор истории изменений сессии: `extractDiffHistoryFromSteps`
- **Файл**: `src/components/diff/diffParser.ts`
- **Входы**: массив объектов карточек шагов сессии:
  ```typescript
  steps: Array<{
    stepId: string;
    sequenceId: number;
    startMs?: number;
    endMs?: number;
    textContent?: string;
    toolCall?: {
      toolName?: string;
      output?: string;
      diff?: string;
      arguments?: Record<string, unknown>;
    };
  }>
  ```
- **Выходы**: массив `DiffHistoryEntry[]`.
- **Алгоритм**:
  1. Для каждого шага проверяется `isReadOnlyDiffSource(step.toolCall)` — при `true` шаг пропускается.
  2. Извлекается сырой контент: `step.toolCall?.diff || step.toolCall?.output || step.textContent`. Если он пуст или не строка -> шаг пропускается.
  3. Проверяется, является ли инструмент операцией создания файла: `toolNameLower === 'write' || toolNameLower === 'write_file'`.
  4. Извлекается целевой путь из аргументов инструмента:
     `step.toolCall?.arguments?.TargetFile || path || file_path || filePath || target_file || AbsolutePath`.
  5. **Обработка создания файлов**: если `!hasValidUnifiedDiffStructure(rawContent)`:
     - Если `isWriteTool && argTarget`:
       - Вычисляется `timestamp = step.endMs ?? step.startMs ?? Date.now()`.
       - Добавляется синтетическая ревизия создания:
         `{ stepId: step.stepId, sequenceId: step.sequenceId, filePath: argTarget, timestamp, rawDiff: 'created (no diff)', parsed: { oldPath: '/dev/null', newPath: argTarget, additions: 0, deletions: 0, hunks: [] } }`.
     - Шаг завершается (`continue`).
  6. Вычисляется `timestamp = step.endMs ?? step.startMs ?? Date.now()`.
  7. **Разбиение многофайловых чанков**: контент разбивается на независимые блоки, если строка начинается с `diff --git` или `--- ` + следующая строка `+++ `, при условии, что в текущем накопленном чанке уже есть хотя бы один hunk header `^@@\s+-\d+...`.
  8. Для каждого чанка:
     - Проверяется `hasValidUnifiedDiffStructure(chunk)`. При невалидности -> пропуск.
     - Вызывается `parseUnifiedDiff(chunk)`.
     - Если `parsed.additions === 0 && parsed.deletions === 0` -> пропуск.
     - Определяется путь файла: `rawPath = parsed.newPath || parsed.oldPath || argTarget`. Если путь не определен -> пропуск.
     - Запись добавляется в результирующий массив `history`.

#### Требование к разрешению пути при удалении файла (решение SPEC.md §10.6, п. 48):
При удалении файла patch содержит `--- a/file.ts` и `+++ /dev/null`. Функция `parseUnifiedDiff` возвращает `parsed.oldPath = 'file.ts'` и `parsed.newPath = '/dev/null'`.
В старой реализации выражение `rawPath = parsed.newPath || parsed.oldPath || argTarget` ошибочно присваивало `'/dev/null'` вместо реального имени удаленного файла.
**Нормативное требование**: если `parsed.newPath === '/dev/null'` (файл был удален), приоритет выбора пути в `extractDiffHistoryFromSteps` обязан отдаваться исходному имени `parsed.oldPath || argTarget` (решение SPEC.md §10.6, п. 48).

---

### 4.6. Слияние кумулятивного диффа: `mergeCumulativeDiff`
- **Файл**: `src/components/diff/diffParser.ts`
- **Назначение**: агрегирует все ревизии одного файла за сессию в единый сводный патч для показа итоговых изменений.
- **Входы**: `entries: DiffHistoryEntry[]`, `targetFilePath: string`.
- **Выходы**: `ParsedDiff`.
- **Алгоритм**:
  1. Записи фильтруются по `e.filePath === targetFilePath`.
  2. Если записей нет -> возвращается пустой `ParsedDiff { oldPath: targetFilePath, newPath: targetFilePath, additions: 0, deletions: 0, hunks: [] }`.
  3. Инициализируются `totalAdditions = 0`, `totalDeletions = 0`, `combinedHunks: DiffHunk[] = []`.
  4. Для каждой ревизии $eIdx = 0 \dots N-1$:
     - Получается распарсенный дифф: `entry.parsed || parseUnifiedDiff(entry.rawDiff)`.
     - Суммируются `totalAdditions += parsed.additions`, `totalDeletions += parsed.deletions`.
     - Каждый hunk копируется с добавлением контекстного заголовка ревизии:
       `header: hunk.header ? '[Rev #${eIdx + 1} | Seq ${entry.sequenceId}] ${hunk.header}' : '[Rev #${eIdx + 1} | Seq ${entry.sequenceId}]'`.
     - Каждой строке присваивается уникальный сквозной ID: `cumul-${eIdx}-${hIdx}-${lIdx}-${l.id}`.
  5. Возвращается объединенный `ParsedDiff`.

---

### 4.7. Форматирование Markdown для экспорта: `formatDiffMarkdown`
- **Файл**: `src/components/diff/diffParser.ts`
- **Назначение**: формирует канонический блок Markdown с кодом ````diff```` для копирования в буфер или вставки в отчет.
- **Формат вывода**:
  ```markdown
  ### Diff: <name>
  +<additions> / -<deletions>

  ```diff
  --- a/<oldPath>
  +++ b/<newPath>
  <hunk.header>
  - L<oldLineNumber> <content>
  + L<newLineNumber> <content>
    L<oldLineNumber>->L<newLineNumber> <content>
  ```
  ```
  *Примечание*: для контекстной строки, если известен только старый номер, префикс выводится как `  L<oldLineNumber> <content>`, если только новый — `  ->L<newLineNumber> <content>`. Строка заголовка блока `hunk_header` внутри тела hunk пропускается, так как заголовок блока выводится перед строками.

---

### 4.8. Математические формулы и функции телеметрии (`src/components/telemetry/velocity.ts`)

#### Скорость сгорания контекста (EMA Velocity): `calculateEmaVelocity`
$$V_t = \text{round}\left(\alpha \cdot \Delta T_t + (1 - \alpha) \cdot V_{t-1}\right)$$
- Константа сглаживания по умолчанию: $\alpha = 0.35$.
- Вход: $\Delta T_t$ (`deltaTokens`), $V_{t-1}$ (`prevVelocity`), $\alpha$.
- Выход: округленное целое число токенов в секунду.

#### Прогноз безопасного времени до сжатия: `calculateProjectedSafeSeconds`
$$S_{\text{safe}} = \left\lfloor \frac{0.85 \cdot T_{\text{max}} - T_{\text{current}}}{V_{\text{burn}}} \right\rfloor$$
- **Правила крайних случаев**:
  - Если $T_{\text{max}} = \text{null}$ -> возврат `null` (отображение `"n/a"` в UI).
  - Если $0.85 \cdot T_{\text{max}} - T_{\text{current}} \le 0$ (порог 85% уже превышен) -> возврат строго `0`.
  - Если $V_{\text{burn}} \le 0$ при $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$ (и $T_{\text{max}} \neq \text{null}$) -> возврат маркера бесконечности (отображение `"∞"` в UI).

#### Требование к расчету безопасного времени при нулевой скорости сгорания (решение SPEC.md §10.6, п. 49):
В старой реализации при $V_{\text{burn}} \le 0$ функция возвращала `null`, что в UI приводило к отображению `"n/a"`. Однако если лимит контекстного окна известен ($T_{\text{max}} \neq \text{null}$) и текущее число токенов ниже безопасного порога ($T_{\text{current}} < 0.85 \cdot T_{\text{max}}$), безопасный запас токенов реально существует, а при отсутствии расхода безопасное время математически бесконечно ($\infty$).
**Нормативное требование**: при $V_{\text{burn}} \le 0$ и $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$ (при известном $T_{\text{max}}$) функция `calculateProjectedSafeSeconds` обязана возвращать маркер бесконечности, и в интерфейсе отображается символ `"∞"` вместо дезориентирующего `"n/a"`. Вывод `"n/a"` сохраняется строго для случаев, когда лимит окна модели не определен ($T_{\text{max}} = \text{null}$) в соответствии с инвариантом INV-12 (решение SPEC.md §10.6, п. 49).

#### Классификация зон насыщения: `classifyContextZone`
- `saturationPct === null` -> `'unknown'`
- $0\% \le \text{sat} < 70\%$ -> `'nominal'`
- $70\% \le \text{sat} < 85\%$ -> `'caution'`
- $85\% \le \text{sat} < 95\%$ -> `'imminent'`
- $\text{sat} \ge 95\%$ -> `'critical'`

#### Цветовая дифференциация зон: `getZoneColor`
- `'unknown'` -> `'#71717a'` (Tailwind zinc-500, серый)
- `'nominal'` -> `'#10b981'` (Tailwind emerald-500, зеленый)
- `'caution'` -> `'#f59e0b'` (Tailwind amber-500, янтарный)
- `'imminent'` -> `'#f97316'` (Tailwind orange-500, оранжевый)
- `'critical'` -> `'#ef4444'` (Tailwind red-500, малиновый)

---

## 5. Компоненты пользовательского интерфейса (UI Components)

### 5.1. `InlineDiffViewer` (`src/components/diff/InlineDiffViewer.tsx`)
Главный инспектор изменений кода.

#### Внутреннее состояние:
- `viewMode`: `'inline' | 'split'` — текущий режим отображения (начальное значение из `mode ?? 'inline'`).
- `selectedFile`: путь к выбранному файлу (синхронизируется с `activeFilePath` и списком `uniqueFiles`).
- `selectedRevision`: `'cumulative' | number` — текущая выбранная ревизия файла (индекс $0 \dots M-1$ или кумулятивный режим).
- `expandedHunks`: `Record<string, boolean>` — карта развернутых скрытых блоков контекста.
- `copied`: флаг подтверждения копирования (`"Copied!"`) на 2000 мс с автоматической очисткой таймера через `copyTimerRef`.

#### Элементы управления в шапке:
1. **Селектор файлов (`diff-file-select`)**:
   - Рендерится автоматически, если `uniqueFiles.length > 1`.
   - При смене файла сбрасывает `selectedRevision` в `'cumulative'` и вызывает `onSelectFilePath?.(newFile)`.
   - Если файл один — отображает текстовое имя файла.
2. **Селектор ревизий (`diff-revision-select`)**:
   - Рендерится при наличии ревизий для выбранного файла (`fileEntries.length > 0`).
   - Первая опция: `Cumulative Diff (X rev / revs)`.
   - Последующие опции: `Rev #N (Seq <sequenceId> | <stepId.slice(0, 7)>)`.
3. **Бэджи дельт строк**:
   - `diff-additions-count`: `+<additions>` на зеленом фоне (`bg-emerald-950/60 text-emerald-400 border-emerald-500/30`).
   - `diff-deletions-count`: `-<deletions>` на красном фоне (`bg-rose-950/60 text-rose-400 border-rose-500/30`).
4. **Кнопка "Copy as Markdown" (`diff-copy-markdown-btn`)**:
   - Копирует текущее представление через `navigator.clipboard.writeText` с DOM-fallback на `<textarea>`.
   - Отображает `Copy` -> `Check` и текст `"Copied!"` в течение 2 секунд.
5. **Тумблер режима просмотра**:
   - `diff-mode-inline`: режим Inline (иконка `AlignJustify`).
   - `diff-mode-split`: режим Split Side-by-Side (иконка `Columns`).

#### Логика сворачивания контекста:
- Если группа смежных строк с `type === 'context'` имеет длину $\ge \text{collapseThreshold}$ (по умолчанию 8) и не была раскрыта пользователем, строки скрываются, и вместо них рендерится кнопка:
  `Expand <count> unchanged lines` с иконкой `ChevronDown`.

#### Отображение нераспарсенного или поврежденного diff (решение SPEC.md §10.6, п. 41):
Если входящий diff-патч поврежден или не проходит проверку структуры `hasValidUnifiedDiffStructure`, инспектор не должен отображать пустую панель. В контейнере вьюера рендерится явный информационный плейсхолдер: `Unable to parse unified diff structure` (решение SPEC.md §10.6, п. 41).

---

### 5.2. `DiffLineRow` (`src/components/diff/DiffLineRow.tsx`)
Мемоизированный (`React.memo`) компонент строки в режиме Inline.
- **Hunk Header**: `type === 'hunk_header'` -> полоса с фоном `bg-[#7c65c1]/10`, рамкой `border-[#7c65c1]/25`, моноширинным шрифтом `text-[10px]` и цветом текста `text-[#c2b5ec]`.
- **Add Row**: класс `diff-line-add bg-emerald-950/40 text-emerald-300`, символ `+`.
- **Delete Row**: класс `diff-line-delete bg-rose-950/40 text-rose-300`, символ `-`.
- **Context Row**: класс `text-zinc-300`, символ пробела `' '`.
- **Колонки номеров строк**:
  - `oldLineNumber`: ширина `w-8`, `text-right pr-2 text-slate-600 text-[10px]`.
  - `newLineNumber`: ширина `w-8`, `text-right pr-2 text-slate-600 text-[10px] border-r border-slate-800`.
- **Символьная подсветка**: фрагменты текста из `highlightRanges` оборачиваются в `<span className="diff-intra-highlight ...">` с `underline decoration-emerald-400` для добавлений и `line-through decoration-rose-400` для удалений.

---

### 5.3. `SplitDiffView` (`src/components/diff/SplitDiffView.tsx`)
Компонент параллельного отображения изменений Side-by-Side.
- Контейнер: `data-testid="diff-split-container"`, `overflow-x-auto`.
- Каждая строка делится на две равные половины `w-1/2`:
  - **Левая половина (Старая версия)**: `oldLineNumber`, символ `-` или `' '`, и текст удаленной/контекстной строки.
  - **Правая половина (Новая версия)**: `newLineNumber`, символ `+` или `' '`, и текст добавленной/контекстной строки.
- **Алгоритм сопоставления**: смежные пары `delete` и `add` объединяются в единую строку `SplitRow { left: delete, right: add }` ($i += 2$). Одиночные добавления или удаления рендерятся с пустой противоположной половиной.
- *Примечание*: в режиме Split отображается чистый текст строк без внутристрочной подсветки символов.

---

### 5.4. `SwarmConflictRadar` (`src/components/swarm/SwarmConflictRadar.tsx`)
Модальное окно Радара конфликтов роя (Swarm Conflict Radar) и матрицы радиуса поражения (Blast Radius Matrix).
- При открытии (`isOpen === true`) и по нажатию кнопки обновления вызывает IPC-метод `getBlastRadiusMatrix()`.
- **HUD-панель телеметрии (3 метрики)**:
  1. `Files Touched`: общее количество модифицированных файлов роем (`totalFilesTouched`).
  2. `Active Collisions`: количество обнаруженных активных коллизий (`collisionCount`).
  3. `Swarm Agents`: количество активных субагентов в рое (`activeSwarmSessions`).
- **Список коллизий (`Detected Resource Collisions`)**:
  - При отсутствии: зеленый блок `✓ No active file collisions or build lock contention detected. Swarm is synchronized.`
  - При наличии: карточки конфликтов с типом (`concurrent_write_collision`, `build_lock_contention` и др.), уровнем серьезности (`severity`), целевым ресурсом, списком конфликтующих агентов (`collidingSessionIds.join(' ↔ ')`) и рекомендацией по исправлению (`remediation`).
- **Матрица затронутых файлов (`File Blast Radius Matrix`)**:
  - Список файлов с дельтами `+linesAdded` / `-linesDeleted` и количеством агентов (`modifyingSessions.length`).
  - При `hasCollision === true` карточка подсвечивается красной рамкой с бэджем **`RACE`**.

---

### 5.5. `TimeTravelScrubber` (`src/components/timetravel/TimeTravelScrubber.tsx`)
Компонент визуализации и управления Time-Travel Engine (перемотка истории выполнения сессии).

#### Элементы управления и режимы:
1. **Защитный баннер исторического режима**:
   - Активируется при `currentSequence < maxSequence`.
   - Текст: `Viewing Historical State at Step X / Y - Live session is at Step Y`.
   - Кнопка: `Return to Live Execution` (вызывает `onReturnToLive()`).
   - Если указатель на `maxSequence`, отображается индикатор: `● LIVE EXECUTION HEAD` (зеленый пульсирующий маркер `Continuous Live Sync`).
2. **Шкала перемотки (`input type="range"`)**:
   - `aria-label="Time-travel scrub timeline"`, ползунок с цветом `accent-[#7c65c1]`.
   - При наличии `availableSequences` значение привязывается к ближайшему номеру шага по минимальной абсолютной разнице $|val - seq|$.
3. **Оверлей контрольных точек (Milestone Pins)**:
   - Атрибут: `data-testid={'milestone-pin-${m.sequenceId}'}`.
   - Позиция в процентах: $pct = \frac{m.\text{sequenceId} - \text{minVal}}{\text{maxVal} - \text{minVal}} \cdot 100$.
   - Цветовая дифференциация:
     - Ошибка (`isFailure: true`): красный `bg-red-500 border-red-300`.
     - Сжатие (`kind: 'compaction'`): фиолетовый `bg-purple-500 border-purple-300`.
     - Субагент (`kind: 'subagent_spawn'`): синий `bg-blue-500 border-blue-300`.
     - Остальные: изумрудный `bg-emerald-500 border-emerald-300`.
   - Клик по пину вызывает `onScrub(m.sequenceId)`.
4. **Счетчик шагов и ручной ввод**:
   - `scrubber-counter`: вывод `formatStep(currentSequence, maxSequence) / maxSequence` (напр., `042 / 128`).
   - Клик переключает счетчик в форму ввода `<input type="number">` с автофокусом для прямого перехода к шагу.
5. **Кнопки управления воспроизведением**:
   - `scrubber-jump-start`: переход в начало (`minVal` или первый из `availableSequences`).
   - `scrubber-step-prev`: шаг назад на один дискретный шаг.
   - `scrubber-play-pause`: запуск/остановка автовоспроизведения с интервалом $\max(100, \lfloor 1000 / \text{speed} \rfloor)$ мс.
   - `scrubber-step-next`: шаг вперед на один дискретный шаг.
   - `scrubber-jump-live`: прыжок в актуальный конец сессии (`onReturnToLive`).
6. **Селектор скорости (`scrubber-speed-select`)**:
   - Опции: `0.5x`, `1.0x`, `2.0x`, `5.0x`, `10.0x`.

#### Требование к завершению автовоспроизведения (решение SPEC.md §10.6, п. 50):
В старой реализации в таймере автовоспроизведения при пустом массиве `availableSequences` по достижении `currentSequence >= maxSequence` выполнялось только `setIsPlaying(false)` без вызова `onReturnToLive()`, из-за чего интерфейс оставался в историческом режиме чтения.
**Нормативное требование**: по завершении воспроизведения шкалы (`currentSequence >= maxSequence`) плеер обязан безусловно вызывать `onReturnToLive()`, автоматически возвращая интерфейс к актуальному живому состоянию (live head) как в режиме дискретных шагов `availableSequences`, так и при непрерывной шкале (решение SPEC.md §10.6, п. 50).

---

### 5.6. `ContextHealthRadar` (`src/components/telemetry/ContextHealthRadar.tsx`)
Комплексная панель здоровья контекста модели.
1. **Шапка**:
   - Заголовок: `CONTEXT HEALTH RADAR`.
   - Статусный бэдж (`radar-status-badge`): отображает статус в верхнем регистре (`NOMINAL`, `CAUTION`, `IMMINENT`, `CRITICAL`, `UNKNOWN`). При статусе `critical` активируется анимация пульсации `animate-pulse`.
2. **Радиальный спидометр (`ContextGaugeSvg`)**:
   - 240-градусный SVG-индикатор заполнения с выводом процента (`74.0%` или `"n/a"`) и соотношения токенов (`148.0k / 200k`).
3. **Блок скорости и запаса времени**:
   - `Burn Velocity` (`radar-burn-velocity`): значение в токенах в секунду (`tok/s`).
   - `Safe Time Left` (`radar-safe-time`): расчетное количество секунд до порога сжатия 85% (`~5 s` или `"n/a"`).
4. **Категориальная сетка токенов**:
   - `System`, `History` (messages), `Tools` (toolCalls), `Thinking`.
5. **Журнал записей сжатия контекста (`CompactionLedger`)**:
   - Список проведенных сжатий контекста с процентом сокращения и вытесненными ключами.

---

### 5.7. `ContextGaugeSvg` (`src/components/telemetry/ContextGaugeSvg.tsx`)
240-градусный радиальный спидометр на базе чистого SVG без внешних библиотек.
- **Геометрия**:
  - Радиус дуги: $R = 60$, центр $cx = 80, cy = 80$.
  - Длина окружности: $C = 2 \cdot \pi \cdot R \approx 376.99$.
  - Угловая доля дуги: $\text{arcFraction} = 240 / 360 = 2/3$.
  - Активная шкала фона: `strokeDasharray = "${circumference * arcFraction} ${circumference}"`.
  - Смещение активной шкалы `strokeDashoffset`:
    $$\text{strokeDashoffset} = C \cdot \left(1 - \frac{\text{clampedPct}}{100} \cdot \text{arcFraction}\right)$$
  - Поворот SVG: класс `transform -rotate-120`.
- **Цвет штриха**: `getZoneColor(status)`.

---

### 5.8. `CompactionLedger` (`src/components/telemetry/CompactionLedger.tsx`)
Инспекционный реестр записей сжатия контекста (CompactionRecord / CompactionLedger).
- Показывает общее количество записей (`N recorded`).
- При пустом списке рендерит честный empty state: `No compaction events logged yet.`
- Карточка записи:
  - Пилл сокращения: `-[reductionPercentage.toFixed(1)]%` (`bg-[#7c65c1]/20 text-[#c2b5ec] border-[#7c65c1]/30`).
  - Дельта токенов: `[preTokens]k -> [postTokens]k` (форматирование через `toFixed(1)`).
  - Кнопка `Details` / `Hide` (`compaction-toggle-${cmp.id}`).
  - Раскрывающийся блок: текстовое резюме (`summaryText`) и бейджи вытесненных ключей (`evictedKeys`) с `text-rose-300/80`.

#### Требование к агрегации записей сжатия контекста (решение SPEC.md §11.17):
События `compactionOccurred` (несущие полезную нагрузку `record: CompactionRecord`) обязаны накапливаться в `useAgentStore` в массив `compactions: Record<SessionId, CompactionRecord[]>`. В модальном окне `AppModals.tsx` список записей сжатия контекста активной сессии пробрасывается в `ContextHealthRadar` через свойство `compactions`. UI-модель `CompactionMilestone` синхронизируется с доменной `CompactionRecord` по полю `timestampMs: number` (решение SPEC.md §11.17).

---

## 6. Внешние связи и интеграционные интерфейсы

### 6.1. Что подсистема принимает (Входящие зависимости):
1. **Из Part 01 / Part 10 (Backend Core & Zustand Store)**:
   - Объекты карточек шагов `StepCard` (содержат `toolCall`, `textContent`, `stepId`, `sequenceId`).
   - Реестр `diffHistory: Record<SessionId, DiffHistoryEntry[]>` и `diffPatch: Record<SessionId, string>` из `useAgentStore.ts`.
   - Реестр записей сжатия контекста `compactions: Record<SessionId, CompactionRecord[]>` для отображения в `CompactionLedger` (решение SPEC.md §11.17).
2. **Из Part 08 / Part 09 (IPC Bridge & Tauri Commands)**:
   - Вызов IPC команды Tauri `get_blast_radius_matrix` -> получение `BlastRadiusMatrixDto` (в TS-клиенте `Promise<BlastRadiusMatrixDto | null>`).
   *(Примечание: IPC-команда `get_swarm_conflicts` объявлена в `opencodeIpc.ts`, но UI-компонентом `SwarmConflictRadar` напрямую не вызывается, так как конфликты инкапсулированы внутри `BlastRadiusMatrixDto.conflicts`)*.
3. **Из Part 11 (Telemetry Hooks)**:
   - Функция `createContextSnapshot(selectedAgent, steps)` из `useAppTelemetrySnapshot.ts`, использующая расчеты `velocity.ts`.

### 6.2. Что подсистема отдает (Исходящие интеграции):
1. **В Part 10 (State Reducer — `agentEventReducer.ts`)**:
   - Экспортирует функцию `extractDiffHistoryFromSteps` для парсинга diff-патчей при поступлении событий `stepStarted` и `stepCompleted` и обновления `diffHistory[sessionId]`.
2. **В Part 12 (UI Grid — `AgentTile.tsx`)**:
   - Интегрирует `InlineDiffViewer` во вкладку `Diff` карточки агента (активна при наличии `effectiveDiffPatch` или `effectiveDiffHistory`).
   - `AgentTile` также использует `hasValidUnifiedDiffStructure` для проверки наличия патчей в tool-выводах. При поврежденном патче выводится плейсхолдер `Unable to parse unified diff structure` (решение SPEC.md §10.6, п. 41).
3. **В Part 16 (UI Audit & Export — `reportGenerator.ts`, `ExportReportModal.tsx`)**:
   - Экспортирует тип `DiffHistoryEntry`, используемый для синтеза секций диффов в отчетах HTML, Markdown и JSON.
   - Экспортирует функцию `formatDiffMarkdown` для структурирования патчей.
4. **В Part 17 (App Modals — `AppModals.tsx`)**:
   - `SwarmConflictRadar` рендерится в модальном окне супервизора роя по флагу `showSwarmConflicts`.
   - `ContextHealthRadar` рендерится в модальном окне телеметрии по флагу `showRadar`.

---

## 7. Конфигурация, пути и поддержка операционных систем

| Параметр | Значение | Пояснение |
|---|---|---|
| Нормализация путей | Удаление префиксов `a/` и `b/`, унификация слешей | В diff-патчах Git пути начинаются с `a/` и `b/`. Парсер очищает эти префиксы для сопоставления с путями на диске. |
| Файл создания | `/dev/null` | При создании нового файла (инструменты `write`/`write_file`) в качестве старого пути устанавливается канонический `/dev/null`. |
| Поддержка путей Windows | Регулярные выражения аргументов | Поддерживаются ключи аргументов: `TargetFile`, `path`, `file_path`, `filePath`, `target_file`, `AbsolutePath` с прямыми (`/`) и обратными (`\`) слешами. |
| Буфер обмена | `navigator.clipboard.writeText` | Нативно поддерживается в WebView2 Windows, WebKit macOS и WebKitGTK Linux; реализован резервный fallback через скрытый DOM-элемент `textarea`. |

---

## 8. Граничные случаи, обработка ошибок и тестирование

### 8.1. Граничные случаи (Edge Cases)
1. **Отсутствие лимита контекстного окна (`maxTokens === null`)**:
   - Спидометр отображает `"n/a"` и пустую шкалу.
   - Статус переходит в `'unknown'`.
   - Безопасное время `projectedSecondsRemaining` возвращает `null`.
2. **Превышение 100% заполнения контекста (`saturationPct > 100%`)**:
   - Для отрисовки SVG-дуги процент принудительно ограничивается диапазоном $[0, 100]$, однако текст выводит реальное число (например, `108.5%`), сигнализируя о переполнении контекста.
3. **Инструменты чтения с diff-выводом (BUG-012)**:
   - Если агент запускает `git diff` через терминал `Bash`, вывод выглядит как unified diff, но реальные файлы не изменяются. `isReadOnlyDiffSource` отсекает такие шаги.
4. **Создание файла без предварительного diff**:
   - При использовании `write` вывода diff нет. Экстрактор формирует ревизию `created (no diff)` с `oldPath = '/dev/null'`.
5. **Дискретная шкала Time-Travel при пропусках номеров шагов**:
   - При наличии разрывов в шагах скруббер ищет ближайший существующий шаг методом минимальной разницы $|val - seq|$.
6. **Смежные изменения строк**:
   - При замене строки алгоритм `computeIntraLineRanges` вычисляет общий префикс и суффикс, выделяя только измененные символы внутри строки.

### 8.2. Спецификация тестового покрытия (5 тест-сьютов Vitest, 42 теста суммарно)

1. **`diffParser.readonly.test.ts` (5 тестов)**:
   - Фиксация вывода `Edit`/`Write` как валидных ревизий.
   - Игнорирование команд `git diff`, `git show`, `cat patch` из командной строки.
   - Игнорирование вывода инструмента `Read`.
   - Проверка `isReadOnlyDiffSource` на отсутствие ложных срабатываний для реальных редакторов.
   - Корректная запись `Write` без diff как `created (no diff)` с `oldPath = '/dev/null'`.
2. **`diffParser.opencodeExport.test.ts` (4 теста)**:
   - Извлечение точно 6 ревизий из реального экспорта OpenCode (Fixture A) с diff (5 с diff + 1 создание файла).
   - Извлечение точно 2 ревизий из Fixture A без поля diff (1 патч шелла + 1 создание файла).
   - Извлечение точно 20 ревизий из внешнего экспорта OpenCode (Fixture B) в строгом хронологическом порядке.
   - Извлечение точно 1 ревизии из Fixture B без поля diff (`watchdog-guard.sh created`).
3. **`InlineDiffViewer.test.tsx` (14 тестов)**:
   - Парсинг unified diff, отображение номеров строк и бейджей дельт (`+2 / -1`).
   - Проверка CSS-классов `.diff-line-add` и `.diff-line-delete`.
   - Внутристрочная подсветка символов (`.diff-intra-highlight`).
   - Переключение режимов Inline и Split Side-by-Side (`diff-mode-split`, `diff-mode-inline`).
   - Сворачивание и разворачивание блоков неизмененного контекста (`Expand N unchanged lines`).
   - Кнопка "Copy as Markdown" и обратная связь `"Copied!"`.
   - Форматирование Markdown синтаксиса с маркерами и номерами строк (`formatDiffMarkdown`).
   - Селектор файлов и переключение между файлами сессии (`diff-file-select`).
   - Селектор ревизий с кумулятивным представлением `Cumulative Diff` и одиночными ревизиями (`diff-revision-select`).
   - Раздельное копирование кумулятивного диффа и единичной ревизии в буфер обмена.
   - Валидация unified diff структуры (`hasValidUnifiedDiffStructure`).
   - Отклонение markdown-таблиц с дефисами и плюсами.
   - Отклонение дампов файлов с регулярными выражениями и номерами строк.
   - Извлечение реальных diff-патчей и игнорирование дампов чтения в `extractDiffHistoryFromSteps`.
4. **`TimeTravelScrubber.test.tsx` (6 тестов)**:
   - Рендеринг элементов управления, текущего положения и счетчика шагов (`042 / 128`).
   - Защитный баннер исторического режима при $k < \text{max}$ и кнопка `Return to Live Execution`.
   - Скрытие баннера и показ `LIVE EXECUTION HEAD` при $k = \text{max}$.
   - Стилизация маркеров контрольных точек по типам и признаку ошибки.
   - Выбор скорости воспроизведения (`scrubber-speed-select`).
   - Навигация по дискретным шагам `availableSequences` без застреваний.
5. **`ContextHealthRadar.test.tsx` (13 тестов)**:
   - Расчет EMA-скорости с коэффициентом $\alpha = 0.35$.
   - Расчет безопасного запаса времени до порога 85%.
   - Ограничение безопасного времени нулем при превышении порога 85% и возврат `null` для неизвестного окна.
   - Классификация зон риска по порогам 0–70%, 70–85%, 85–95%, 95–100%, возврат `'unknown'` для `null`.
   - Рендеринг 240-градусного SVG спидометра с правильными цветами штрихов.
   - Переключение в критическую зону с пульсацией при насыщении $>95\%$.
   - Рендеринг изумрудного штриха в номинальной зоне (0–70%).
   - Рендеринг оранжевого штриха в зоне неминуемого сжатия (85–95%).
   - Вывод метрик скорости и расчетного времени.
   - 4-категориальная разбивка токенов (system, messages, tools, thinking).
   - Рендеринг списка журнала компакций с процентами сжатия и дельтой токенов.
   - Раскрытие деталей вехи компакции и вывод вытесненных ключей (`compaction-toggle-${id}`).
   - Честный empty state при отсутствии событий сжатия (`No compaction events logged yet.`).
