# Спецификация Part 12: UI Shell & Session Ingestion — Session Selector, Multi-Agent Grid & Tiles

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации пользовательской оболочки (UI Shell), селектора сессий и мульти-агентной адаптивной сетки карточек проекта **Agent Observability Inspector** (`ai.opencode.observability.inspector`) с нуля без доступа к исходному коду.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 12 (UI Shell & Session Ingestion)** представляет собой визуальное ядро пользовательского интерфейса настольного приложения **Agent Observability Inspector**. Она объединяет механизмы навигации между сессиями различных агентных систем, отображения активных хост-процессов, интерактивного импорта архивных сессий и масштабируемого отображения роя агентов в режиме реального времени.

```
       +-------------------------------------------------------------+
       |               Part 11: useLiveOpenCodeSync                 |
       |  (Tauri IPC / SQLite WAL / JSON Ingestion / Live Event Bus) |
       +------------------------------+------------------------------+
                                      |
                                      v
       +-------------------------------------------------------------+
       |               Part 10: Zustand Store (useAgentStore)        |
       |     (sessions, steps, terminalLogs, diffHistory, metrics)   |
       +------------------------------+------------------------------+
                                      |
         +----------------------------+----------------------------+
         |                                                         |
         v                                                         v
+-----------------------------+               +--------------------------------------+
|  SessionSelector (Header)   |               |         AgentGrid (Main Body)        |
| - Engine Filtering (6 types)|               | - Adaptive Layout (1x1, 2x2, 5+ Rack)|
| - Hierarchical Folders      |               | - Picture-in-Picture (PiP HUD)       |
| - Subtasks Accordion Tree   |               | - Honest Empty State (Zero-Mock)     |
| - Live/Idle/Imported Status |               +------------------+-------------------+
| - Import JSON (FileUp)      |                                  |
| - Error Alert (Role=Alert)  |                                  v
+-----------------------------+               +--------------------------------------+
                                              |       AgentTile / MiniAgentTile      |
                                              | - Deferred Two-Frame Mount (BUG-012) |
                                              | - Stream (Part 13: VirtualTerminal)  |
                                              | - CoT (Part 13: CotStreamView)       |
                                              | - Diff (Part 14: InlineDiffViewer)   |
                                              | - Telemetry Badges (Tokens/s, %)     |
                                              | - Detached Window (Открепленное окно)|
                                              +--------------------------------------+
```

### Ключевые зоны ответственности:
1. **Интерактивный селектор сессий (`SessionSelector`)**:
   - Отображение активной выбранной сессии в заголовке окна с индикацией статуса (`LIVE`, `IDLE`, `ARCHIVED`, `COMPACTING`, `CRASHED`, `IMPORTED`) и цветным бейджем движка.
   - Фильтрация по 6 поддерживаемым движкам агентов (`open_code`, `antigravity`, `cline`, `roo`, `cursor`, `claude_code`) плюс фильтр архивов `imported`.
   - Иерархическая группировка сессий по проектам/папкам с нативной нормализацией путей Windows/POSIX, автоматическим выделением внепроектных сессий в категорию `Conversations` и глобальных сессий в `Global Workspace`.
   - Древовидная вложенность дочерних сессий и субагентов (`subagentMap`) со счетчиком `{subtaskCount} sub-tasks` и глобальным/индивидуальным переключением раскрытия.
   - Живой полнотекстовый поиск по названию, UUID и рабочей папке с автоматическим раскрытием родительских папок при поиске.
   - Постоянно видимая кнопка прямого импорта JSON (`Import Session (JSON)`) со скрытым `<input type="file">` и изолированным баннером ошибок (`role="alert"`), не перекрывающим дропдаун.
   - Закреплённая на самом верху папка `Imported`, открытая по умолчанию и сгруппированная по именам исходных проектов.
2. **Адаптивная мульти-агентная сетка (`AgentGrid`)**:
   - Автоматический выбор оптимальной раскладки в зависимости от количества агентов:
     - 1 агент: полноэкранный режим `grid-cols-1`.
     - 2–4 агента: симметричная сетка `grid-cols-2`.
     - 5+ агентов (или принудительный режим `master-tiles`): компоновка **Master + Tiles** с выделением крупной левой рабочей зоны мастер-агента (62% ширины) и вертикального скроллируемого рэка субагентов (38% ширины) с фильтром `Active only / All`.
     - Режим **Picture-in-Picture (PiP HUD)**: компактный фиксированный оверлей 360x240 px для режима поверх всех окон.
   - **Честное пустое состояние (`Honest Empty State`, INV-05)**: при отсутствии запущенных агентов и баз данных рендерится информационный экран ожидания (`No Active Agent Sessions Detected`) с анимацией прослушивания IPC-шины без генерации синтетических мок-карточек.
3. **Карточка агента (`AgentTile` & `MiniAgentTile`)**:
   - Переключение рабочих режимов агента: потоковый вывод (`Stream`), цепочка рассуждений (`CoT`), инспекция изменений кода (`Diff`).
   - Изоляция реактивных обновлений через точечные селекторы Zustand (`useAgentStore`), гарантирующая нулевой оверхед на карточку в установившемся потоковом режиме.
   - **Двухфазный отложенный маунт (`Deferred Two-Frame Mount`, BUG-012)**: разделение рендера на два кадра через `requestAnimationFrame` (каркас с плейсхолдером на Кадре 1, виртуализатор терминала на Кадре 2) для ликвидации блокировок основного потока при холодном старте.
   - Прозрачный бейдж демо-сессий (`DEMO Session Badge`): яркий янтарный бейдж при отображении демонстрационных мок-сессий.
   - Открепление карточки агента в отдельное нативное окно ОС (Detached Window / Открепленное окно via `useDetachedWindow`) с показом экрана синхронизации и кнопкой возврата в сетку (`Re-dock to Grid`).
   - Интеграция с контролами экспорта CoT (`CotHeaderControls`), переключателем языка мыслей RU/EN (`CotLanguageToggle`) и селектором сессий внутри CoT.
   - Компактный тайл (`MiniAgentTile`) для бокового рэка субагентов и списков.
4. **Нормализация заголовков агентов (`cleanAgentTitle`)**:
   - Очистка системных префиксов фреймворков командной работы (`Create team member ...` -> `[Team] ...`, `(@name subagent)` -> `[name] ...`, `look_at:` -> `[Visual] ...`).
   - Функция определена в `src/components/grid/AgentGrid.tsx` и применяется для нормализации карточек перед рендерингом в сетке `AgentGrid` и PiP HUD.

---

## 2. Архитектурные требования и инварианты

| ID | Название инварианта | Формулировка и правила реализации в Part 12 | Место в коде |
|---|---|---|---|
| **INV-04** | Fail Loudly & No Silent Fallbacks | Ошибки разбора JSON-сессий при импорте не проглатываются: кнопка импорта отображает ошибку в изолированном баннере с `role="alert"` и `data-testid="import-session-error"`. Запрещено подставлять пустые заглушки вместо сбойных данных. | `src/components/session/SessionSelector.tsx` |
| **INV-05** | Honest Empty State & Mock Session Eradication | При отсутствии активных баз данных агентов запрещено генерировать синтетические карточки. UI рендерит чистый пустой экран `data-testid="honest-empty-state"` с текстом `No Active Agent Sessions Detected`. Если в систему переданы мок-данные, каждая карточка обязана содержать яркий бейдж `DEMO` (`data-testid="demo-session-badge"` / `data-testid="mini-demo-session-badge"`). | `src/components/grid/AgentGrid.tsx`, `AgentTile.tsx`, `MiniAgentTile.tsx` |
| **INV-08** | Tauri Desktop Windowing & Detached Window Isolation | Карточка агента поддерживает открепление в изолированное нативное окно (Detached Window / Поп-аут) через IPC-хук `useDetachedWindow` (команды `open_popout_window` и `close_popout_window`). В главной сетке при этом рендерится заглушка `Viewing in Native Window` с кнопкой `Re-dock to Grid`. | `src/components/grid/AgentTile.tsx` |
| **INV-12** | Model-Agnostic Telemetry | Скорость генерации отображается строго в единицах `tokensPerSec` (`t/s`). Заполненность контекста `contextFullnessRatio` отображается в процентах (`X%`), либо `'n/a'` при `null`/`undefined`. Расчёт стоимости `costUsd` из имени модели категорически запрещён. | `src/components/grid/AgentTile.tsx`, `MiniAgentTile.tsx` |
| **PERF-01** | React.memo Component Isolation | Компоненты `AgentGrid`, `AgentTile`, `SessionSelector` обёрнуты в `React.memo` с мемоизацией колбэков, исключая каскадный ре-рендер при тиках таймеров и обновлениях соседних компонентов. | `SessionSelector.tsx`, `AgentGrid.tsx`, `AgentTile.tsx` |
| **PERF-02** | Granular Zustand Selectors | `AgentTile` подписан на хранилище Zustand через `useCallback` по конкретному `sessionId`: `steps[sessionId]`, `terminalLogs[sessionId]`, `diffHistory[sessionId]`. Обновление логов одного агента не вызывает перерисовку карточек других агентов. | `src/components/grid/AgentTile.tsx` |
| **PERF-03** | Lazy Diff Extraction | Полноценный разбор unified diff (`extractDiffHistoryFromSteps`) запускается строго при переключении на вкладку `Diff`. Предварительная проверка наличия дифа использует быстрый предикат `output.includes('@@') || output.includes('diff --git')`. | `src/components/grid/AgentTile.tsx` |
| **BUG-012** | Deferred Two-Frame Mount | При первичном монтировании `AgentTile` тяжелый компонент `VirtualTerminal` монтируется на Кадре 2 через `requestAnimationFrame`. Сессии, смонтированные хотя бы один раз, сохраняются в `mountedTerminalSessionIds` и при повторном открытии монтируются синхронно без задержки. | `src/components/grid/AgentTile.tsx` |
| **D19-01** | Persistent Import Action & Pinned Group | Кнопка `Import JSON` с иконкой `FileUp` всегда видна на тулбаре вне зависимости от состояния выпадающего списка сессий. Импортированные сессии помещаются в отдельную закрепленную категорию `Imported` в самом верху списка, раскрытую по умолчанию. | `src/components/session/SessionSelector.tsx` |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

Все структуры данных в Part 12 строго типизированы на TypeScript и ориентированы на нулевые аллокации в потоковом цикле рендеринга.

### 3.1. Базовые типы предметной области (Domain Types)

```typescript
export type SessionId = string;
export type MessageId = string;
export type ToolCallId = string;

export type AgentEngine =
  | 'open_code'    // OpenCode (SQLite WAL + multi-part JSON)
  | 'antigravity'  // Gemini / Antigravity (Protobuf wire format + task logs)
  | 'cline'        // Cline VSCode Extension (ui_messages.json)
  | 'roo'          // Roo-Code VSCode Extension
  | 'cursor'       // Cursor IDE (state.vscdb SQLite)
  | 'claude_code'; // Claude Code CLI (JSONL + token dedup)

export type SessionLifecycle =
  | 'active'     // Активное исполнение шага
  | 'idle'       // Ожидание ввода пользователя или пауза между шагами
  | 'compacting' // Фоновое сжатие контекста модели
  | 'archived'   // Завершённая архивированная сессия
  | 'crashed';   // Аварийно завершившийся процесс агента

export type StepKind =
  | 'start'
  | 'reasoning'
  | 'tool_call'
  | 'tool_result'
  | 'assistant_text'
  | 'user_text'
  | 'compaction_boundary'
  | 'error';
// Примечание: 'user_prompt' поддерживается как устаревший алиас нормализации в normalizeStepKind (CONTRACT-01)

export type StepStatus = 'pending' | 'running' | 'completed' | 'failed';
```

#### Сущность сессии `AgentSession`
```typescript
export interface DetailedTokenBreakdown {
  system: number;
  messages: number;
  toolCalls: number;
  thinking: number;
  total: number;
}

export interface TokenUsage {
  input: number;
  output: number;
  reasoning: number;
  cacheRead: number;
  cacheWrite: number;
  total: number;
  breakdown: DetailedTokenBreakdown;
}

export interface ImportCoverage {
  partsTotal: number;
  mapped: number;
  skipped: Record<string, number>;
  unknownFields: string[];
}

export interface AgentSession {
  sessionId: SessionId;               // Уникальный UUID / хеш сессии
  parentId: SessionId | null;         // ID родительской сессии (для субагентов)
  projectId: string;                  // Идентификатор проекта или рабочей папки
  engine: AgentEngine;                // Движок агента
  title: string;                      // Человекочитаемое название сессии агента
  agentRole: string;                  // Системная роль агента (architect, test-runner и т.д.)
  modelId: string;                    // Идентификатор LLM-модели (gpt-4o, claude-3-7-sonnet и т.д.)
  providerId: string;                 // Провайдер API (openai, anthropic, google и т.д.)
  workingDirectory: string;           // Корневой рабочий каталог проекта
  lifecycle: SessionLifecycle;        // Состояние жизненного цикла
  tokens: TokenUsage;                 // Суммарный баланс токенов
  costUsd: number | null;             // Фиксируется строго как null (Model-Agnostic инвариант)
  tokensPerSec: number;               // Мгновенная скорость генерации (EMA t/s)
  contextFullnessRatio: number | null;// Доля заполнения контекстного окна (0.0 .. 1.0)
  createdAtMs: number;                // Временная метка старта (Unix Epoch ms)
  updatedAtMs: number;                // Временная метка последней активности (Unix Epoch ms)
  subagentIds: SessionId[];           // Список идентификаторов дочерних субагентов
  sessionCumulativeTokens?: TokenUsage;
  activeContextTokens?: TokenUsage;
  isDemoSession?: boolean;            // Флаг демонстрационной мок-сессии (требует бейдж DEMO)
  isImported?: boolean;               // Флаг импортированной архивной сессии (требует бейдж IMPORTED)
  importCoverage?: ImportCoverage;    // Метрики полноты маппинга полей при JSON-импорте
  compactionCount?: number | null;    // Количество циклов сжатия контекста
  contextWindow?: number | null;      // Размер контекстного окна модели (в токенах)
}
```

#### Сущность карточки шага `StepCard`
```typescript
export interface ToolCallRecord {
  callId: ToolCallId;
  toolName: string;
  arguments: Record<string, unknown>;
  output?: string;
  error?: string;
  errorSignature?: string;
  exitCode?: number;
  status: StepStatus;
  startMs: number;
  endMs?: number;
  durationMs?: number;
  diff?: string;
}

export interface StructuredStepContext {
  intent: string;
  tool?: string | null;
  entities: string[];
  motivation?: string | null;
  nextCheckpoint?: string | null;
}

export interface StepCard {
  sequenceId: number;                 // Монотонный порядковый номер события в сессии
  stepId: string;                     // Уникальный ID шага
  sessionId: SessionId;               // Привязка к сессии
  messageId?: MessageId;              // Идентификатор связанного сообщения
  stepIndex: number;                  // Порядковый индекс шага в сессии агента
  kind: StepKind;                     // Разновидность: reasoning, tool_call, assistant_text и т.д.
  status: StepStatus;                 // pending, running, completed, failed
  title: string;                      // Заголовок карточки
  textContent?: string;               // Текстовое содержимое (ответ ассистента или рассуждение)
  toolCall?: ToolCallRecord;          // Детализация вызова внешнего инструмента
  tokenDelta?: TokenUsage;            // Изменение токенов за шаг
  costDeltaUsd?: number;              // Дельта стоимости (если передана)
  startMs: number;                    // Время старта шага
  endMs?: number;                     // Время завершения шага
  durationMs?: number;                // Длительность исполнения
  humanThoughtRu?: string;            // Локализованная мысль агента на русском
  intentActionRu?: string;            // Локализованное действие агента на русском
  structuredContext?: StructuredStepContext;
}
```

---

### 3.2. Специфичные структуры и интерфейсы компонентов Part 12

#### `SessionSelectorProps`
Входные свойства верхнеуровневого селектора сессий:
```typescript
export interface SessionSelectorProps {
  sessions: AgentSession[];                          // Полный реестр обнаруженных сессий
  activeSessionId: SessionId | null;                 // Текущая активная сессия
  onSelectSession: (sessionId: SessionId) => void;   // Колбэк смены активной сессии
  onRefreshSessions: () => void;                     // Колбэк ручного обновления списка
  onImportSessionJson?: (file: File) => Promise<void>;// Колбэк импорта сессии из файла JSON
  isLoading?: boolean;                               // Индикатор загрузки / опроса баз
  activeAgentsCount?: number;                        // Число одновременно работающих агентов
  isLiveStream?: boolean;                            // Флаг активного стримингового канала
}
```

#### `EngineStyle` и реестр `ENGINE_STYLES`
Цветовая схема и обозначения для каждого агентного движка:
```typescript
interface EngineStyle {
  label: string;       // Полное наименование движка для меню
  shortLabel: string;  // Компактная аббревиатура для тегов/бейджей
  bg: string;          // Tailwind класс фоновой заливки
  text: string;        // Tailwind класс цвета текста
  border: string;      // Tailwind класс рамки
  dotColor: string;    // Tailwind класс пульсирующей точки статуса
}

const ENGINE_STYLES: Record<AgentEngine, EngineStyle> = {
  open_code: {
    label: 'OpenCode',
    shortLabel: 'OMO',
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-300',
    border: 'border-emerald-500/30',
    dotColor: 'bg-emerald-400',
  },
  antigravity: {
    label: 'Gemini',
    shortLabel: 'GEMINI',
    bg: 'bg-purple-500/15',
    text: 'text-purple-300',
    border: 'border-purple-500/30',
    dotColor: 'bg-purple-400',
  },
  cline: {
    label: 'Cline',
    shortLabel: 'CLINE',
    bg: 'bg-sky-500/15',
    text: 'text-sky-300',
    border: 'border-sky-500/30',
    dotColor: 'bg-sky-400',
  },
  roo: {
    label: 'Roo-Code',
    shortLabel: 'ROO',
    bg: 'bg-amber-500/15',
    text: 'text-amber-300',
    border: 'border-amber-500/30',
    dotColor: 'bg-amber-400',
  },
  cursor: {
    label: 'Cursor',
    shortLabel: 'CURSOR',
    bg: 'bg-indigo-500/15',
    text: 'text-indigo-300',
    border: 'border-indigo-500/30',
    dotColor: 'bg-indigo-400',
  },
  claude_code: {
    label: 'Claude Code',
    shortLabel: 'CLAUDE',
    bg: 'bg-orange-500/15',
    text: 'text-orange-300',
    border: 'border-orange-500/30',
    dotColor: 'bg-orange-400',
  },
};
```

#### `FolderGroup`
Иерархическая структура каталога сессий:
```typescript
interface FolderGroup {
  folderKey: string;             // Нормализованный нижний регистр для ключа словаря
  folderName: string;            // Отображаемое имя папки проекта (basename директории)
  isConversations: boolean;      // True, если группа объединяет внепроектные диалоги
  isImportedGroup?: boolean;     // True, если группа представляет импортированные архивы
  fullPath: string;              // Полный абсолютный путь к рабочей директории
  rootSessions: AgentSession[];  // Корневые родительские сессии, отсортированные по убыванию updatedAtMs
  subagentMap: Record<string, AgentSession[]>; // Карта дочерних субагентов по ID родителя
  subprojectGroups?: Array<{     // Вложенные подпроекты (используются в группе Imported)
    projectName: string;
    sessions: AgentSession[];
  }>;
}
```

#### `AgentGridProps`
Параметры мульти-агентной сетки:
```typescript
export interface AgentGridProps {
  agents: AgentSession[];                            // Массив сессий отображаемых агентов
  selectedAgentId: string | null;                    // ID выбранного активного агента
  onSelectAgent: (sessionId: string) => void;        // Колбэк выбора агента
  steps?: Record<string, StepCard[]>;                // Карта шагов по sessionId (fallback)
  terminalLogs?: Record<string, string[]>;           // Карта строк терминала по sessionId (fallback)
  diffPatches?: Record<string, string>;              // Карта патчей diff по sessionId
  diffHistory?: Record<string, DiffHistoryEntry[]>;  // Карта истории diff по sessionId
  mode?: 'adaptive' | 'master-tiles' | 'pip';        // Режим отображения сетки
  availableSessions?: AgentSession[];                // Полный список сессий для CoT-селектора
  activeSessionId?: string | null;                   // Активная сессия в приложении
  onSelectSession?: (sessionId: string) => void;     // Колбэк смены глобальной сессии
  currentScrubSequence?: number | null;              // Номер шага при перемотке Time-Travel Engine
  onScrubSequence?: (sequenceId: number | null) => void; // Колбэк перемотки Time-Travel Engine
  isLiveStream?: boolean;                            // Флаг активного стримингового канала (решение SPEC.md §10.39)
}
```

#### `AgentTileProps`
Параметры интерактивной карточки агента:
```typescript
export interface AgentTileProps {
  session: AgentSession;                             // Метаданные сессии агента
  steps?: StepCard[];                                // Шаги сессии (опционально, берутся из Zustand)
  terminalLogs?: string[];                           // Логи терминала (опционально, берутся из Zustand)
  diffPatch?: string;                                // Текущий унифицированный diff-патч
  diffHistory?: DiffHistoryEntry[];                  // История изменений файлов
  isSelected?: boolean;                              // Выделена ли карточка в сетке
  onSelect?: () => void;                             // Колбэк клика по карточке
  compact?: boolean;                                 // Флаг компактного режима (рендерит MiniAgentTile)
  availableSessions?: AgentSession[];                // Список доступных сессий для CoT
  activeSessionId?: string | null;                   // Глобальная активная сессия
  onSelectSession?: (sessionId: string) => void;     // Смена сессии из CoT-шапки
  currentScrubSequence?: number | null;              // Текущий кадр перемотки истории Time-Travel Engine
  onScrubSequence?: (sequenceId: number | null) => void;
  isDetachedWindow?: boolean;                        // Находится ли карточка в открепленном окне (Detached Window)
  forceRenderView?: boolean;                         // Принудительный рендер содержимого
  hidePopoutButton?: boolean;                        // Скрыть кнопку открепления окна (Detached Window)
  isLiveStream?: boolean;                            // Подключена ли карточка к живому стриму
}
```

#### `MiniAgentTileProps`
Параметры компактной карточки для бокового рэка:
```typescript
export interface MiniAgentTileProps {
  session: AgentSession;          // Сессия агента
  isSelected?: boolean;           // Флаг выбора
  onSelect?: () => void;          // Колбэк выбора
  activeSessionId?: string | null;// Идентификатор глобальной активной сессии
  isLiveStream?: boolean;         // Флаг живого стрима
}
```

---

## 4. Детальная спецификация компонентов и функций

### 4.1. Вспомогательная функция `cleanAgentTitle`
**Файл**: `src/components/grid/AgentGrid.tsx`  
**Сигнатура**: `export function cleanAgentTitle(title: string): string`

#### Назначение:
Нормализация и очистка названий сессий агентов от системных шаблонов оркестраторов мульти-агентных систем. Применяется внутри `AgentGrid` при подготовке массива сессий `cleanedAgents` и в режиме Picture-in-Picture.

#### Алгоритм:
1. Проверка шаблона создания члена команды:
   - Регулярное выражение: `/^Create team member [^/]+\/(.+)/i`
   - Пример: `"Create team member swarm/Systems Architect"` -> возвращает `"[Team] Systems Architect"`.
2. Проверка шаблона вложенного субагента:
   - Регулярное выражение: `/^(.+?)\s*\(@([a-zA-Z0-9_\-\s]+)\s+subagent\)/i`
   - Пример: `"Implement Database Migration (@backend-worker subagent)"` -> возвращает `"[backend-worker] Implement Database Migration"`.
3. Проверка префикса визуального инструмента:
   - Условие: `title.startsWith('look_at:')`
   - Пример: `"look_at: http://localhost:1430"` -> возвращает `"[Visual] http://localhost:1430"`.
4. Fallback: если ни один шаблон не совпал, возвращается исходный `title` без изменений.

> 📌 **Архитектурное требование (решение SPEC.md §10.43)**: Функция нормализации `cleanAgentTitle` выносится из локального контекста `AgentGrid.tsx` в общий модуль утилит (`src/utils/agentTitle.ts` / `src/utils/formatters.ts`) и применяется единообразно во всех компонентах отображения: `AgentGrid`, `SessionSelector`, `MiniAgentTile` и режиме Picture-in-Picture (PiP HUD), исключая расхождение названий и отображение сырых оркестрационных заголовков.

---

### 4.2. Компонент `SessionSelector`
**Файл**: `src/components/session/SessionSelector.tsx`  
**Оборачивание**: `React.memo` (PERF-01)  
**Корневой контейнер**: содержит атрибут `data-tauri-no-drag` для предотвращения перехвата кликов обработчиком перемещения окна Tauri.

#### Внутреннее состояние и рефы:
- `isOpen: boolean` (default: `false`) — видимость выпадающего меню.
- `engineFilter: 'all' | 'imported' | AgentEngine` (default: `'all'`) — фильтр по движку.
- `searchQuery: string` (default: `''`) — поисковая строка.
- `openFolders: Record<string, boolean>` (default: `{}`) — словарь состояния аккордеонов папок.
- `expandedParents: Record<string, boolean>` (default: `{}`) — словарь раскрытия дочерних сессий по `parentId`.
- `subtasksAutoExpanded: boolean` (default: `true`) — глобальный тумблер раскрытия дочерних сессий.
- `isImporting: boolean` (default: `false`) — индикатор процесса импорта JSON.
- `importError: string | null` (default: `null`) — текст ошибки импорта для баннера `role="alert"`.
- `dropdownRef = useRef<HTMLDivElement>(null)` — реф для отслеживания кликов вне компонента.
- `searchInputRef = useRef<HTMLInputElement>(null)` — реф инпута поиска. Автофокус при открытии меню привязывается к завершению кадра через `requestAnimationFrame` (решение SPEC.md §11.15) взамен ненадежного эвристического таймера `setTimeout(..., 50)`.
- `fileInputRef = useRef<HTMLInputElement>(null)` — реф скрытого файлового инпута импорта.

#### Обработка клика вне меню (Click Outside):
При `isOpen === true` монтируется глобальный слушатель `document.addEventListener('mousedown', handleClickOutside)`. Если событие произошло вне `dropdownRef.current`, меню закрывается (`setIsOpen(false)`).

#### Алгоритмы работы:

##### 1. Вычисление статуса сессии (`statusLabel`, `isLive`):
```typescript
const isSelectedActiveStream = activeSessionId !== null && activeSession?.sessionId === activeSessionId;
const isLiveWalOrStream = activeSession?.isImported
  ? false
  : (isLiveStream ?? (isSelectedActiveStream && activeSession?.lifecycle === 'active'));

const isLive = isLiveWalOrStream && (activeAgentsCount === undefined || activeAgentsCount > 0);

let statusLabel: 'LIVE' | 'IDLE' | 'ARCHIVED' | 'COMPACTING' | 'CRASHED' | 'IMPORTED';
if (activeSession?.isImported) {
  statusLabel = 'IMPORTED';
} else if (isLiveWalOrStream) {
  statusLabel = isLive ? 'LIVE' : 'IDLE';
} else if (activeSession?.lifecycle === 'archived') {
  statusLabel = 'ARCHIVED';
} else if (activeSession?.lifecycle === 'compacting') {
  statusLabel = 'COMPACTING';
} else if (activeSession?.lifecycle === 'crashed') {
  statusLabel = 'CRASHED';
} else {
  statusLabel = isLive ? 'LIVE' : 'IDLE';
}
```

**Правило прозрачности живого стрима**: если сессия подключена к живому SQLite WAL / live stream (`isLiveWalOrStream === true`), она **никогда не отображается как ARCHIVED**. При нуле активных агентов (`activeAgentsCount === 0`) статус переходит в `IDLE`, а при возобновлении генерации — в пульсирующий `LIVE`.

Стили бейджа статуса сессии:
- `IMPORTED`: `bg-amber-500/10 text-amber-400 border-amber-500/20`
- `LIVE`: `bg-emerald-500/10 text-emerald-400 border-emerald-500/20`
- `CRASHED`: `bg-red-500/10 text-red-400 border-red-500/20`
- `COMPACTING`: `bg-amber-500/10 text-amber-400 border-amber-500/20`
- Default: `bg-slate-800 text-slate-400 border-slate-700 uppercase`

Текст кнопки-триггера при отсутствии сессий:
`activeSession?.title || activeSession?.sessionId || (sessions.length === 0 ? 'No Active Sessions' : 'Select Session')`.

##### 2. Анализ и категоризация директорий (`getSessionFolderInfo` и `getSourceProjectName`):
- `getSessionFolderInfo(s)`:
  - Нормализация пути: `dir.replace(/\\/g, '/').replace(/\/+$/, '')`.
  - Внепроектные диалоги (`Conversations`): пустой путь, либо `'Conversations'`, либо `projectId === 'outside-of-project'`, либо путь содержит `'chat-sessions'` или `'app.codeg'`. Возвращает `{ folderKey: 'conversations', folderName: 'Conversations', isConversations: true, fullPath: 'Non-project conversations' }`.
  - Глобальный воркспейс: `normalized === '/'` или пустой путь с `projectId === 'global'`. Возвращает `{ folderKey: 'global', folderName: 'Global Workspace', isConversations: false, fullPath: '/' }`.
  - Проектная папка: извлекает имя последнего сегмента пути (`parts[parts.length - 1] || dir`). `folderKey` формируется в нижнем регистре для регистронезависимости путей Windows.
- `getSourceProjectName(s)`:
  - Извлекает имя проекта из последнего сегмента `workingDirectory`, иначе возвращает `s.projectId || 'imported'`.

##### 3. Построение дерева каталогов (`groupedFolders`):
- Полнотекстовый поиск `searchQuery`: проверяются `title`, `sessionId`, `workingDirectory`. При совпадении субагента в `matchingSessionIds` автоматически добавляется его родитель (`parentId`), предотвращая потерю ветви.
- Разделение сессий на 4 корзины:
  1. `regularRoots`: корневые сессии (`!s.parentId || s.parentId === s.sessionId`).
  2. `importedRoots`: импортированные сессии (`s.isImported === true`).
  3. `subagentsByParent`: дочерние сессии с валидным родителем в текущем списке.
  4. `orphanSubagents`: дочерние сессии, чей родитель отсутствует в текущем списке.
- Формирование закреплённой группы `Imported`:
  - Формируется при наличии `importedRoots.length > 0`.
  - Внутри сессии группируются по подпроектам `subprojectGroups` через `getSourceProjectName`.
  - Закрепляется в начале списка (`[importedGroup, ...sorted]`).
- Сортировка: категория `Conversations` располагается первой среди обычных папок, остальные папки сортируются по алфавиту имени. Внутри папок сессии упорядочиваются строго по времени последней модификации `updatedAtMs` (от свежих к старым).

> 📌 **Архитектурное требование (решение SPEC.md §10.42)**: При разделении сессий по корзинам условие `s.isImported === true` обязано иметь наивысший приоритет и проверяться ДО проверки `s.parentId`. Это гарантирует, что любые импортированные сессии (включая дочерние субагенты и сессии-сироты) всегда закрепляются в специальной верхней группе `Imported`, а не рассеиваются по проектным папкам.

##### 4. Управление аккордеонами и раскрытием:
- `isFolderOpen(folderKey)`:
  - При наличии активного поиска `searchQuery` — всегда `true`.
  - Группа `imported` — всегда `true` по умолчанию (D19).
  - Если папка содержит текущую выбранную сессию — `true`.
  - Если во всём списке всего $\le 1$ папка — `true`.
  - Иначе — значение из стейта `openFolders[folderKey] ?? false`.
- Кнопка `Expand All / Collapse All` (иконка `FolderOpen`): переключает стейт всех папок на противоположный общему флагу `allFoldersOpen`.
- Кнопка `Subtasks: Open / Collapsed` (иконка `Layers`): переключает глобальный тумблер `subtasksAutoExpanded`.
- Индивидуальная кнопка субагентов `{subtaskCount} sub-tasks`: переключает раскрытие конкретного родителя через `toggleParentExpansion(sess.sessionId, e)` (обновляет `expandedParents[parentId]`).

##### 5. Форматирование относительного времени (`formatTimeAgo`):
- При пустом или нулевом `tsMs` возвращает пустую строку `''`.
- `diffSec < 60` -> `${diffSec}s ago`
- `diffMin < 60` -> `${diffMin}m ago`
- `diffHr < 24` -> `${diffHr}h ago`
- `diffHr >= 24` -> `${Math.floor(diffHr / 24)}d ago` (исправление регрессии Milestone 14, исключающее значения вида `165h ago`).

##### 6. Механизм импорта JSON (`onImportSessionJson`):
- Кнопка `<button data-testid="import-session-json-button">` доступна на тулбаре всегда, когда передан проп `onImportSessionJson`.
- Скрытый `<input data-testid="import-session-json-input" type="file" accept=".json,application/json">`.
- При выборе файла: активируется `isImporting = true`, сбрасывается `importError = null`.
- При ошибке промиса отображается плавающий баннер `role="alert"` (`data-testid="import-session-error"`), спозиционированный с `right-0 top-full mt-1.5`. Он не конфликтует и не перекрывает выпадающее меню сессий, позиционируемое с `left-0`. Баннер содержит кнопку закрытия `Dismiss` (`<X />`).
- В блоке `finally` значение `fileInputRef.current.value` обязательно сбрасывается в `''` для возможности повторного выбора того же файла.

---

### 4.3. Компонент `AgentGrid`
**Файл**: `src/components/grid/AgentGrid.tsx`  
**Оборачивание**: `React.memo` (PERF-01)

#### Логика топологий рендеринга:

```
+-------------------------------------------------------------------------------+
|                             AgentGrid Топологии                               |
+-------------------------------------------------------------------------------+
|  1 Агент (1x1)              |  2-4 Агента (2x2 Grid)                          |
|  +-----------------------+  |  +--------------------+--------------------+    |
|  |                       |  |  | Agent 1            | Agent 2            |    |
|  | Master Agent          |  |  +--------------------+--------------------+    |
|  | Full Width/Height     |  |  | Agent 3            | Agent 4            |    |
|  +-----------------------+  |  +--------------------+--------------------+    |
+-----------------------------+-------------------------------------------------+
|  5+ Агентов (Master + Tiles Rack)               |  PiP HUD Mode (360x240)     |
|  +-------------------------+-----------------+  |  +-----------------------+  |
|  | Master Agent Pane (62%) | Subagents Rack  |  |  | Title     [LIFECYCLE] |  |
|  | Full AgentTile          | (38%)           |  |  | [Compact AgentTile]   |  |
|  | (Stream / CoT / Diff)   | MiniAgentTiles  |  |  +-----------------------+  |
|  +-------------------------+-----------------+  |                             |
+-------------------------------------------------+-----------------------------+
```

1. **Honest Empty State (0 сессий)**:
   - Селектор: `data-testid="honest-empty-state"`.
   - Рендерит центрированный серый контейнер:
     - Иконка `LayoutGrid` в контейнере `w-12 h-12 rounded-xl bg-[#202020] border border-[#303030]`.
     - Заголовок `No Active Agent Sessions Detected`.
     - Пояснение `No active agent sessions discovered`.
     - Индикатор `Listening for OpenCode / Antigravity runtime events...` с пульсирующей точкой `#7c65c1`.
     - Подстрочник `Listening on Tauri IPC streaming channel...`.
   - Полный запрет на генерацию синтетических карточек (INV-05).
2. **Picture-in-Picture Mode (`mode === 'pip'`)**:
   - Селектор: `data-testid="pip-hud-container"`.
   - Фиксированный контейнер `h-[240px] w-[360px]` с рамкой `#7c65c1/50`, заголовком сессии (очищенным через `cleanAgentTitle`) и бейджем жизненного цикла `emerald-400 font-bold uppercase`.
   - Внутри рендерит полнофункциональный `AgentTile` в компактной рабочей области.
3. **Master + Tiles компоновка (`count >= 5` или `mode === 'master-tiles'`)**:
   - Левая рабочая панель: `data-testid="master-agent-pane"` (`w-[62%] h-full`). Отображает выбранного агента (`selectedAgentId` или первый в списке) с полным функционалом вкладок.
   - Правый рэк субагентов: `data-testid="tiles-sidebar-rack"` (`w-[38%] h-full`).
     - Верхний тулбар: заголовок `Subagents Rack`, кнопка переключения фильтра `Active only / All` (иконка `Filter`, отображается только при наличии активных субагентов `activeCount > 0`), счетчик `{displayedAgents.length} {showActiveOnly ? 'Active' : 'Total'}`.
     - Сортировка: активные агенты первыми, затем по времени `updatedAtMs`.
     - Дочерние карточки рендерятся в компактном режиме (`compact={true}` -> `MiniAgentTile`), по клику вызывая `onSelectAgent(subagent.sessionId)`.
4. **Сетка 1–4 агентов (`Grid Configuration`)**:
   - 1 агент: `grid-cols-1`.
   - 2–4 агента: `grid-cols-2`.
   - Мемоизированные колбэки выбора: `selectCallbacks` кэширует функции выбора по `sessionId` для устранения ре-рендеров плиток. Единственный агент автоматически получает `isSelected={true}`.

> 📌 **Архитектурные требования (решения SPEC.md §10.39, §10.40)**:
> 1. **Детерминированная сетка колонок (решение SPEC.md §10.40)**: В `AgentGrid` устраняется недостижимая мертвая ветка `grid-cols-3`. Раскладка колонок строго детерминирована: 1 агент — `grid-cols-1`, 2–4 агента — `grid-cols-2`, 5+ агентов (или режим `master-tiles`) — компоновка Master + Tiles.
> 2. **Проброс флага живого стрима (решение SPEC.md §10.39)**: В интерфейс `AgentGridProps` добавляется проп `isLiveStream?: boolean`, который `AgentGrid` обязан пробрасывать во все дочерние плитки `AgentTile` и `MiniAgentTile`. Это устраняет дефект, при котором фоновые субагенты со статусом `archived` в БД ошибочно отображались в сетке как `ARCHIVED` вместо честного `IDLE` при активном подключении к живому стриму.

---

### 4.4. Компонент `AgentTile`
**Файл**: `src/components/grid/AgentTile.tsx`  
**Оборачивание**: `React.memo` (PERF-01)  
**Экспорт**: `displayName = 'AgentTile'`, экспортирует `clearMountedTerminalSessions(): void`.

#### Реактивные подписки Zustand:
Изоляция подписок на уровне конкретного ID сессии карточки:
```typescript
const storeSteps = useAgentStore(
  useCallback((s) => s.steps[sessionId] ?? EMPTY_STEPS, [sessionId])
);
const storeTerminalLogs = useAgentStore(
  useCallback((s) => s.terminalLogs[sessionId] ?? EMPTY_LOGS, [sessionId])
);
const storeDiffHistory = useAgentStore(
  useCallback((s) => s.diffHistory[sessionId] ?? EMPTY_DIFF_HISTORY, [sessionId])
);
```

#### Механизм Deferred Two-Frame Mount (BUG-012):
- Глобальный реестр: `const mountedTerminalSessionIds = new Set<string>();`
- Функция сброса: `export function clearMountedTerminalSessions(): void`.
- Логика работы:
  - При первом монтировании сессии `mountedTerminalSessionIds.has(sessionId) === false`.
  - Компонент устанавливает `mountedSessionId = null`, рендеря на Кадре 1 легкий плейсхолдер `data-testid="terminal-placeholder"` (`[Title] Waiting for stream chunks...`).
  - В хуке `useEffect` планируется колбэк через `window.requestAnimationFrame`. В консоль выводятся диагностические метки:
    - `[DIAG] shell-mount ${sessionId} at ${shellTime.toFixed(1)}`
    - `[DIAG] content-mount ${sessionId} at ${contentTime.toFixed(1)} gap: ${gap.toFixed(1)} ms`
    - `[DIAG] shell-to-content-gap ${sessionId} ${gap.toFixed(1)} ms`
  - При тике RAF сессия добавляется в `mountedTerminalSessionIds`, вызывается `setMountedSessionId(sessionId)` и на Кадре 2 монтируется полноценный виртуализатор `@tanstack/react-virtual` (`VirtualTerminal`).
  - Если сессия уже смонтирована ранее, монтирование происходит **синхронно на первом же кадре** (без RAF и плейсхолдера) — в том числе при переключении вкладок Stream <-> CoT <-> Diff и размонтировании/повторном маунте карточки.

#### Управление жизненным циклом и бейджами:
- Определение активности:
  ```typescript
  const isActivelyGenerating =
    session.tokensPerSec > 0 ||
    steps.some((s) => s.status === 'running' || s.status === 'pending');

  const effectiveLifecycle = isLiveSession
    ? (isActivelyGenerating ? 'LIVE' : 'IDLE')
    : session.lifecycle.toUpperCase();
  ```
- Цветовые классы бейджа статуса (`statusColor`):
  - `LIVE`: `bg-emerald-950/60 text-emerald-300 border-emerald-500/40 animate-pulse`
  - `IDLE`: `bg-slate-800 text-slate-300 border-slate-700`
  - `CRASHED`: `bg-red-950/60 text-red-300 border-red-500/40`
  - `COMPACTING`: `bg-amber-950/60 text-amber-300 border-amber-500/40`
  - Default: `bg-slate-800 text-slate-400 border-slate-700`
- Бейдж `DEMO` (`data-testid="demo-session-badge"`): отображается при `session.isDemoSession === true`, янтарная пульсация с подсказкой `"Демонстрационная мок-сессия (реальные базы данных агентов не обнаружены)"`.

#### Интеграция вкладок:
1. **Вкладка Stream**:
   - При `isTerminalMounted === true` рендерит `VirtualTerminal` (`lines={terminalLogs}`, `emptyMessage={[${session.title}] Waiting for stream chunks...}`).
   - При `false` рендерит плейсхолдер ожидания (`data-testid="terminal-placeholder"`).
2. **Вкладка CoT**:
   - Счетчик рассуждений: `effectiveSteps.filter(s => normalizeStepKind(s.kind) === 'reasoning').length`.
   - В тулбаре вкладки:
     - Селектор сессий `data-testid="cot-session-select"`, форматирующий элементы списка: `${s.title} (${s.lifecycle === 'active' ? '● Live' : 'Архив'})`.
     - Контролы CoT `CotHeaderControls` (копирование всех рассуждений, экспорт в Markdown/JSON).
     - Переключатель языка `CotLanguageToggle` (`ru` / `en`).
     - Название модели `session.modelId`.
    - Тело: компонент `CotStreamView` с поддержкой перемотки Time-Travel Engine (`currentScrubSequence`).
3. **Вкладка Diff**:
   - Отображается только при наличии диффов (`hasDiffContent === true`).
   - Название кнопки вкладки: `Diff`, а при наличии более одного измененного файла (`effectiveDiffHistory.length > 1`) — `Diff (${effectiveDiffHistory.length})`.
   - Алгоритм извлечения diff-патча: обратный перебор шагов (`for (let i = steps.length - 1; i >= 0; i--)`), поиск вывода, содержащего `'@@'` и удовлетворяющего `hasValidUnifiedDiffStructure(output)`.
   - Тело: компонент `InlineDiffViewer` (`diff={effectiveDiffPatch || ''}`, `fileName={session.title}`, `historyEntries={effectiveDiffHistory}`).

> 📌 **Архитектурное требование (решение SPEC.md §10.41)**: Если предикат `hasDiffContent` активирован (в выводе шагов присутствуют маркеры `'diff --git'` или `'@@'`), но парсер unified diff не смог сформировать валидный патч или историю изменений, во вкладке `Diff` компонента `AgentTile` отображается информативный плейсхолдер `Unable to parse unified diff structure` вместо пустой панели без сообщения.

#### Открепленное окно (Detached Window / Поп-аут):
- Хук: `useDetachedWindow({ agentId: session.sessionId, sessionId: session.sessionId })`.
- При откреплении (`effectiveIsDetached === true`): в сетке отображается заглушка с анимированной иконкой `ExternalLink` (цвет `text-cyan-400`, класс `animate-bounce`), текстом `Viewing in Native Window`, описанием `Syncing streams via zero-copy channel` и кнопкой `Re-dock to Grid`.
- Кнопка в заголовке меняет иконку с `ExternalLink` на `Minimize2` и тултип с `Pop-out to Native Window` на `Re-dock to Main Window`.

---

### 4.5. Компонент `MiniAgentTile`
**Файл**: `src/components/grid/MiniAgentTile.tsx`  
**Экспорт**: компонент не экспортируется через `src/components/grid/index.ts` (импортируется напрямую или используется внутри `AgentTile` при `compact={true}`).

#### Назначение:
Компактный строчный элемент для отображения субагентов в боковом рэке `AgentGrid` и выпадающих списках.

#### Элементы интерфейса:
- Контейнер: `data-testid={`mini-tile-${session.sessionId}`}`, кликабельный, граница подсвечивается при `isSelected` (`border-[#7c65c1] shadow-[0_0_10px_rgba(124,101,193,0.2)]`).
- Индикатор активности: точка цвета `#7c65c1` с пульсацией `animate-pulse`.
- Название агента: полужирный моноширинный шрифт, обрезание длинных строк (`truncate`).
- Бейдж `DEMO` (`data-testid="mini-demo-session-badge"`): отображается при `session.isDemoSession === true` с подсказкой `"Демонстрационная мок-сессия"`.
- Вторая строка: роль агента (`session.agentRole`) и суммарный объем токенов в килотокенах: `${session.agentRole} | ${(session.tokens.total / 1000).toFixed(1)}k tok`.
- Правая колонка:
  - Скорость токенов: `${session.tokensPerSec.toFixed(0)} t/s` (циановый цвет `text-cyan-400 font-semibold`).
  - Бейдж статуса: `data-testid="mini-tile-status-badge"` (`LIVE`, `IDLE`, `CRASHED` и т.д.).
  - Вычисление активности: `isActivelyGenerating = session.tokensPerSec > 0` (в отличие от `AgentTile`, `MiniAgentTile` не инспектирует шаги).

---

## 5. Интерфейсы, события, IPC и форматы файлов

Компоненты Part 12 функционируют на стыке уровня состояния (Zustand) и уровня пользовательского взаимодействия, делегируя системные вызовы в хуки и сервис IPC.

### 5.1. IPC-команды и мост интеграции (IPC Bridge)

Визуальные компоненты взаимодействуют с бэкендом через пропсы, сервисы и хуки:

| Инициирующее действие в UI | Связанный хук / сервис | IPC-команда Tauri v2 | Параметры (TS payload) | Ответ / Результат |
|---|---|---|---|---|
| Клик по иконке обновления списка (`RefreshCw`) | `onRefreshSessions` (через `useLiveOpenCodeSync`) | `get_all_sessions` | `{}` | `AllSessionsResult { sessions: AgentSession[], adapterErrors: string[] }` — сервисный слой `opencodeIpc.getAllSessions` распаковывает массив `sessions` в `AgentSession[]` |
| Выбор файла в диалоге импорта (`FileUp`) | `onImportSessionJson` (через `importOpenCodeSessionJson`) | `import_opencode_session_json` | `{ fileName: string, contents: string }` | `SessionAggregateResponse` — импортированная сессия со всеми шагами и метаданными |
| Выбор сессии в выпадающем меню или плитке | `onSelectSession` / `onSelectAgent` | `get_session_aggregate` | `{ sessionId: string }` | `SessionAggregateResponse` (детализация сессии и запуск стриминга) |
| Клик по кнопке открепления окна (`ExternalLink`) | `useDetachedWindow.detach()` | `open_popout_window` | `{ agentId: string, sessionId: string }` | Создание отдельного системного окна Tauri (Detached Window) с лейблом `agent-popout-${agentId}` |
| Клик по кнопке возврата окна (`Minimize2` / `Re-dock`) | `useDetachedWindow.redock()` | `close_popout_window` | `{ agentId: string }` | Закрытие открепленного окна и посылка сигнала через `BroadcastChannel('agent-stream-${agentId}')` |

#### Межоконные события Tauri:
- `popout_closed` (payload: `agentId`) — транслируется бэкендом при закрытии открепленного окна крестиком ОС; сбрасывает состояние `isDetached`.
- `popout_redock_requested` (payload: `agentId`) — транслируется при вызове редокинга из открепленного окна (поп-аута).

---

### 5.2. Форматы файлов и спецификация импорта (JSON Import Schema)

Кнопка прямого импорта `Import Session (JSON)` принимает файлы с расширением `.json` и MIME-типом `application/json`.

#### Структура импортируемого файла (OpenCode Session Export):
```json
{
  "info": {
    "id": "ses_01J8ABCXYZ1234567890",
    "title": "Fix Authentication Race Condition",
    "directory": "F:/AI/Project_ReGenes",
    "created": 1727000000000,
    "updated": 1727003600000,
    "parent_id": null
  },
  "events": [
    {
      "id": "evt_01",
      "type": "turn_start",
      "timestamp": 1727000001000,
      "data": {}
    },
    {
      "id": "evt_02",
      "type": "tool_call",
      "timestamp": 1727000002000,
      "data": {
        "tool": "bash",
        "arguments": { "command": "git status" },
        "output": "On branch main\nnothing to commit"
      }
    }
  ],
  "tokens": {
    "input": 12500,
    "output": 3400,
    "reasoning": 1200,
    "total": 17100
  }
}
```

#### Обработка ошибок валидации файла:
- Если файл повреждён или не содержит обязательных полей `info.id` / `events`, промис `onImportSessionJson` отклоняется с ошибкой.
- Компонент `SessionSelector` перехватывает исключение в блоке `catch (err)` и записывает сообщение в `importError`.
- Баннер `role="alert"` мгновенно появляется в DOM, информируя пользователя без блокирования работы UI и без падения приложения.

---

## 6. UI спецификация: экраны, разметка и взаимодействие

### 6.1. Селектор сессий (`SessionSelector`)

#### В закрытом состоянии (в шапке `AppHeader`):
```
[ (●) Fix Authentication Race Condition  [ LIVE ]  [ OMO ]  (v) ]  [ (↑) Import JSON ]
   ^                  ^                      ^         ^      ^           ^
  Точка            Название                Статус   Движок Стрелка    Кнопка импорта
 (пульс)           сессии                  бейдж    бейдж  раскрытия   (всегда видна)
```

#### В раскрытом состоянии (Выпадающее меню 460px):
```
+-----------------------------------------------------------------------------------+
| AGENT SESSIONS (14)                  [Expand All] [Subtasks: Open] [(R) Refresh]  |
+-----------------------------------------------------------------------------------+
| [ All (14) ] [ (↑) Imported (2) ] [ (●) OpenCode (8) ] [ (●) Gemini (4) ]        |
+-----------------------------------------------------------------------------------+
| [ (Q) Search session title, ID, or folder...                                (X) ] |
+-----------------------------------------------------------------------------------+
| v (↑) Imported                                             [Selected] (2)         |
|   |-- v Project_ReGenes (2)                                                       |
|   |     [OMO] Fix Authentication Race Condition                       (v) 12m ago |
|   |     |-- [->] Verify Token Expiry Subagent                             14m ago |
|   |     [OMO] Update Docker Compose                                        2h ago |
+-----------------------------------------------------------------------------------+
| v (📁) Verification                                                    (5)        |
|   |-- [GEMINI] Systems Architect                                      (v)  3s ago |
|   |     |-- [->] [backend-worker] Implement Database Migration             5s ago |
|   |     |-- [->] [qa-adversary] Run Mutation Suite                        12s ago |
|   |-- [GEMINI] Security Auditor                                            1m ago |
+-----------------------------------------------------------------------------------+
| > (💬) Conversations                                                   (4)        |
+-----------------------------------------------------------------------------------+
```

#### Ключевые стили и классы Tailwind:
- Ограничение контейнера по высоте: `w-[460px] max-h-[min(650px,calc(100vh-4.5rem))] flex flex-col rounded-lg bg-[#181818] border border-[#333333] shadow-2xl z-50 overflow-hidden font-sans text-xs`.
- Древовидные направляющие линий: `border-l-2 border-zinc-700/60 ml-2 pl-2` (для папок) и `ml-3 pl-2.5 border-l-2 border-zinc-700/60` (для вложенных субагентов).
- Скроллируемая область: `p-2 overflow-y-auto min-h-0 flex-1 space-y-2`.

---

### 6.2. Мульти-агентная сетка (`AgentGrid`)

#### Состояние Honest Empty State:
```
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                                     [   ]                                         |
|                                    [ [ ] ]  (LayoutGrid иконка)                   |
|                                                                                   |
|                        No Active Agent Sessions Detected                          |
|                       No active agent sessions discovered                         |
|                                                                                   |
|            [ (●) Listening for OpenCode / Antigravity runtime events... ]         |
|                                                                                   |
|                      Listening on Tauri IPC streaming channel...                  |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

#### Компоновка Master + Tiles (5+ агентов):
```
+---------------------------------------------------+-------------------------------+
| Master Agent Large Pane (62%)                     | Subagents Rack (38%)          |
| +-----------------------------------------------+ | +---------------------------+ |
| | (>) [Team] Systems Architect [LIVE] 62 t/s 45%| | | Subagents Rack   [All] (4)| |
| +-----------------------------------------------+ | +---------------------------+ |
| | [Stream] [CoT (18)] [Diff (3)]  gpt-4o        | | | (●) Protocol Engineer     | |
| +-----------------------------------------------+ | |     protocol | 1.4k | LIVE| |
| |                                               | | +---------------------------+ |
| |  VirtualTerminal (ANSI logs streaming)        | | | (●) Frontend Lead         | |
| |  Line 1: system ready                         | | |     frontend | 0.9k | IDLE| |
| |  Line 2: listening on port 1430               | | +---------------------------+ |
| |  ...                                          | | | (●) QA Adversary          | |
| |                                               | | |     qa | 2.1k | IDLE      | |
| |                                               | | +---------------------------+ |
| |                                               | | | (●) Security Auditor      | |
| |                                               | | |     security | 1.8k | IDLE| |
| +-----------------------------------------------+ | +---------------------------+ |
+---------------------------------------------------+-------------------------------+
```

---

### 6.3. Интерактивная карточка агента (`AgentTile`)

#### Заголовок (Header):
- Левая часть:
  - Иконка `Terminal` (фиолетовый акцент `#7c65c1`).
  - Название сессии агента (`session.title`), нормализованное через `cleanAgentTitle`.
  - Бейдж `DEMO` (если `session.isDemoSession === true`): янтарный с пульсацией `animate-pulse`, текст `DEMO`.
  - Бейдж статуса: `LIVE` (зеленый пульсирующий), `IDLE` (серый), `CRASHED` (красный) и т.д.
- Правая часть:
  - Метрика скорости генерации: иконка `Activity` (зеленая `#52a677`) + значение `${tokensPerSec.toFixed(0)} t/s`.
  - Метрика заполненности контекста: иконка `Radio` (янтарная `#d99b43`) + значение `${Math.round(ratio * 100)}%` или `'n/a'`.
  - Кнопка открепления окна (`Detached Window`): `ExternalLink` (для открепления) или `Minimize2` (для редокинга).

#### Панель вкладок (Tabs):
- Кнопка `Stream`: активация потокового виртуального терминала.
- Кнопка `CoT (N)`: просмотр рассуждений с числом завершенных шагов типа `reasoning`.
- Кнопка `Diff` / `Diff (N)`: инспекция изменений кода (рендерится только при `hasDiffContent === true`).
- Выпадающий список выбора сессии CoT: `<select data-testid="cot-session-select">` (отображается во вкладке CoT).
- Кнопки экспорта и копирования: компонент `CotHeaderControls`.
- Переключатель языка мыслей: `CotLanguageToggle` (`RU` / `EN`).
- Идентификатор модели: моноширинный текст цвета `text-slate-500` (например, `gpt-4o`).

#### Тело карточки (Body):
- **Режим Detached**:
  - Центрированный блок с прыгающей иконкой `ExternalLink`.
  - Текст `Viewing in Native Window` / `Syncing streams via zero-copy channel`.
  - Кнопка возврата `Re-dock to Grid`.
- **Режим Stream**:
  - Если карточка уже прошла Кадр 1 RAF-маунта: рендер `VirtualTerminal` с кэшированными строками `terminalLogs`.
  - Если первый кадр: темный плейсхолдер `data-testid="terminal-placeholder"` с текстом `[${session.title}] Waiting for stream chunks...`.
- **Режим CoT**:
  - Рендер компонента `CotStreamView` с передачей шагов `effectiveSteps`, выбранного языка `cotLanguage` и позиции перемотки Time-Travel Engine (`currentScrubSequence`).
- **Режим Diff**:
  - Рендер компонента `InlineDiffViewer` с унифицированным текстом патча `diff` и историей изменений `historyEntries`.

---

## 7. Настройки и пути на различных операционных системах

Подсистема спроектирована для кроссплатформенной работы на Windows 11/10, macOS (Apple Silicon / Intel) и Linux (X11 / Wayland).

### 7.1. Нормализация файловых путей в селекторе сессий

Различные агентные системы передают пути к рабочим директориям в нативном формате ОС:
- **Windows**: `F:\AI\Verification`, `C:\Users\Admin\AppData\Local\OpenCode`, `\\wsl$\Ubuntu\home\user\project`.
- **macOS / Linux**: `/Users/developer/projects/Verification`, `/workspace/omniroute`, `/home/agent/workdir`.

Функция `getSessionFolderInfo` применяет унифицированный алгоритм нормализации:
1. Замена всех обратных слэшей на прямые: `dir.replace(/\\/g, '/')`.
2. Удаление хвостовых слэшей: `.replace(/\/+$/, '')`.
3. Приведение к нижнему регистру для создания стабильного `folderKey`: `lower = normalized.toLowerCase()`. Это исключает дублирование папок на Windows при несовпадении регистра букв диска (`f:/ai/verification` и `F:/AI/Verification`).
4. Извлечение имени папки: `parts[parts.length - 1]`.

### 7.2. Специальные системные директории и категории

| Шаблон пути / Значение | Присваиваемая категория | Отображаемое имя | Описание и контекст |
|---|---|---|---|
| `Conversations`, пустая строка, `projectId: "outside-of-project"` | `conversations` | `Conversations` (иконка `MessageSquare`) | Сессии Gemini / Antigravity / OpenCode, запущенные в режиме свободной сессии (диалога) вне контекста конкретного каталога проекта. |
| Содержит `chat-sessions` или `app.codeg` | `conversations` | `Conversations` | Внутренние служебные чаты OpenCode и плагинов. |
| `/` или пустая строка с `projectId: "global"` | `global` | `Global Workspace` | Глобальные оркестрационные сессии агентов верхнего уровня. |
| `s.isImported === true` | `imported` | `Imported` (иконка `FileUp`) | Архивные сессии, загруженные пользователем через кнопку `Import JSON`. Закрепляются вверху списка. |
| Любой валидный путь проекта (например, `/workspace/omniroute`) | `lower(path)` | Имя папки (`omniroute`, иконка `Folder`) | Проектные сессии с привязкой к репозиторию. |

---

## 8. Связи с другими частями системы

Подсистема Part 12 является центральным связующим звеном между источниками данных и детальными компонентами визуализации.

```
       +--------------------------------------------------------------+
       |                  ВХОДЯЩИЕ ЗАВИСИМОСТИ (INPUT)                |
       +--------------------------------------------------------------+
       | Part 09: Domain Model                                        |
       |   -> AgentSession, StepCard, SessionLifecycle, AgentEngine   |
       | Part 10: Zustand Store (useAgentStore)                       |
       |   -> steps, terminalLogs, diffHistory                        |
       | Part 11: Live Hooks & Windowing                              |
       |   -> useLiveOpenCodeSync (availableSessions, activeSessionId)|
       |   -> useDetachedWindow (isDetached, detach, redock)          |
       | Part 14: Diff Parser                                         |
       |   -> DiffHistoryEntry, extractDiffHistoryFromSteps           |
       +------------------------------+-------------------------------+
                                      |
                                      v
       +--------------------------------------------------------------+
       |                  PART 12: UI SHELL & TILES                   |
       |         (SessionSelector, AgentGrid, AgentTile)              |
       +------------------------------+-------------------------------+
                                      |
                                      v
       +--------------------------------------------------------------+
       |                 ИСХОДЯЩИЕ ИНТЕГРАЦИИ (OUTPUT)                |
       +--------------------------------------------------------------+
       | Part 13: UI Streaming & Observation                          |
       |   -> VirtualTerminal (рендер ANSI-логов терминала)           |
       |   -> CotStreamView (рендер цепочки мыслей)                   |
       |   -> CotLanguageToggle (переключатель языка мыслей RU/EN)    |
       |   -> CotHeaderControls (копирование и экспорт мыслей)        |
       | Part 14: UI Inspection & Replay                              |
       |   -> InlineDiffViewer (рендер унифицированных диффов)        |
       | Part 17: UI Shell & App Layout                               |
       |   -> AppHeader (монтирует SessionSelector в левой части)     |
       |   -> App.tsx (монтирует AgentGrid в главной области контента)|
       +--------------------------------------------------------------+
```

### Детали интеграций:
- **Связь с Part 10 (Zustand Store)**: в `AgentTile` используются селекторы с `useCallback`, предотвращающие перерисовку карточки агента $A$ при поступлении событий агента $B$.
- **Связь с Part 11 (Hooks)**: `SessionSelector` получает от хука `useLiveOpenCodeSync` актуальные массивы сессий, статус опроса БД и функцию импорта JSON `importSessionJson`. `AgentTile` использует хук `useDetachedWindow` для нативного выноса окна.
- **Связь с Part 13 (VirtualTerminal)**: карточка `AgentTile` управляет фазами жизненного цикла терминала: на Кадре 1 сдерживает маунт через плейсхолдер, на Кадре 2 монтирует `VirtualTerminal`, передавая ему массив строк `terminalLogs`.
- **Связь с Part 14 (Diff Viewer)**: `AgentTile` динамически определяет наличие diff-данных в теле карточки. Если патчи найдены, активируется третья вкладка `Diff`, в которую монтируется `InlineDiffViewer`.

---

## 9. Тестовая спецификация и верификационные сценарии

Подсистема покрыта 4 специализированными тестовыми сьютами на базе `vitest` и `@testing-library/react` (суммарно **43 теста**).

### 9.1. `SessionSelector.test.tsx` (23 теста)
Тестирует полный цикл взаимодействия с селектором сессий:
1. **Рендеринг активной сессии**: отображение названия активной сессии и бейджа `LIVE`.
2. **Раскрытие выпадающего списка**: клик по кнопке с `aria-label="Select OpenCode Session"`, появление заголовка `Agent Sessions (N)` и списка карточек.
3. **Выбор другой сессии**: клик по сессии в списке вызывает колбэк `onSelectSession` с целевым `sessionId`.
4. **Обновление списка**: клик по иконке `RefreshCw` вызывает `onRefreshSessions`.
5. **Фильтрация по движкам**: выбор фильтра (например, `Cline (1)`) фильтрует сессии и пересчитывает счетчик в шапке.
6. **Инвариант статуса IDLE**: отображение серого бейджа `IDLE` и статичной серой точки, когда `activeAgentsCount === 0`, даже если жизненный цикл в БД помечен как `active`.
7. **Инвариант статуса ARCHIVED**: отображение бейджа `ARCHIVED` строго тогда, когда сессия не подключена к живому стриму (`isLiveStream === false`).
8. **Запрет ложного ARCHIVED при Live WAL**: при подключении к живому стриму (`isLiveStream === true`) статус сессии никогда не становится `ARCHIVED`; в паузах между шагами отображается `IDLE`, во время генерации — `LIVE`.
9. **Статус LIVE при генерации**: отображение `LIVE`, когда `activeAgentsCount > 0` и сессия активна.
10. **Группировка по папкам**: проверка помещения внепроектных сессий в категорию `Conversations`, а проектных — в аккордеон папки проекта.
11. **Поиск сессий**: фильтрация списка по подстроке в инпуте поиска с обновлением счетчика найденных сессий.
12. **Бейдж Selected**: отображение метки `Selected` на заголовке папки, содержащей активную сессию.
13. **Фильтрация по Claude Code**: выбор чипа `Claude Code (1)` фильтрует сессии к этому движку.
14. **React.memo изоляция**: проверка через шпион `vi.spyOn(React, 'useState')`, что компонент не перерисовывается при тиках родительского компонента со стабильными пропсами.
15. **D19: Видимость кнопки импорта**: кнопка не рендерится без пропа `onImportSessionJson` и рендерится при его наличии.
16. **D19: Вызов импорта по выбору файла**: выбор файла в скрытом `<input>` вызывает `onImportSessionJson(file)`.
17. **D19: Отображение ошибки импорта**: реджект промиса отображает плавающий баннер с `role="alert"` и текстом ошибки.
18. **D19: Постоянная видимость кнопки импорта**: кнопка видна при закрытом дропдауне и имеет доступное имя `Import Session (JSON)`.
19. **D19: Закрытие баннера ошибки**: клик по кнопке `Dismiss` (`aria-label="Dismiss import error"`) удаляет баннер ошибки из DOM.
20. **D19: Бейджи импортированной сессии**: отображение бейджа `IMPORTED` в статусе сессии и бейджа `imported-session-badge`.
21. **D19: Закрепленная папка Imported**: импортированные сессии помещаются в закрепленную группу `Imported`, открытую по умолчанию.
22. **D19: Фильтр Imported (N)**: чип фильтра появляется при `N > 0` и фильтрует список только к импортированным сессиям.
23. **D19: Изоляция позиционирования**: контейнеры баннера ошибки (`right-0`) и дропдауна (`left-0`) не коллидируют при одновременном показе.

---

### 9.2. `AgentGrid.test.tsx` (5 тестов)
Тестирует топологические переключения сетки и производительность:
1. **Режим 1 агента**: контейнер `agent-grid-container` получает CSS-класс `grid-cols-1`, агент занимает всю область.
2. **Режим 2–4 агентов**: контейнер получает CSS-класс `grid-cols-2`.
3. **Режим 5+ агентов (Master + Tiles)**:
   - Левая панель `master-agent-pane` отображает выбранного мастера.
   - Правый рэк `tiles-sidebar-rack` отображает остальных агентов.
4. **Интерактивность рэка**: клик по мини-тайлу `mini-tile-agent-2` вызывает `onSelectAgent('agent-2')`.
5. **React.memo изоляция**: ре-рендер родительского контейнера со стабильными пропсами пропускает тело `AgentGrid`.

---

### 9.3. `AgentTile.test.tsx` (10 тестов)
Тестирует реактивность статусов (5 тестов) и двухфазный отложенный маунт BUG-012 (5 тестов):
1. **Реактивный статус LIVE**: отображение зеленого пульсирующего бейджа `LIVE` при `tokensPerSec > 0`.
2. **Статус LIVE при активном шаге**: отображение `LIVE`, если в сессии есть шаг со статусом `running`.
3. **Статус IDLE в паузе**: отображение `IDLE`, когда стрим подключен, но генерация токенов временно равна 0.
4. **Статус ARCHIVED**: отображение `ARCHIVED` строго при отключенном стриме (`isLiveStream === false`).
5. **Мини-тайл MiniAgentTile**: отображение `LIVE` при стриминге и `IDLE` в паузе без ложного `ARCHIVED`.
6. **Двухфазный маунт — Кадр 1 и Кадр 2**:
   - Перехват `window.requestAnimationFrame`: на Кадре 1 отображается `terminal-placeholder`, `VirtualTerminal` отсутствует.
   - Вызов колбэка RAF: плейсхолдер исчезает, монтируется полноценный `VirtualTerminal` со строками логов.
7. **Сохранение порядка событий**: чанки логов, поступившие во время Кадра 1, не теряются и рендерятся в строгом хронологическом порядке.
8. **Исключение повторного RAF при ре-рендере**: повторные ре-рендеры карточки той же сессии выполняются мгновенно без повторного вызова RAF.
9. **Исключение повторного RAF при смене вкладок**: переключение вкладок Stream <-> CoT внутри смонтированной карточки маунтит терминал синхронно.
10. **Исключение задержки при повторном монтировании**: размонтирование и повторный маунт сессии, однажды побывавшей на экране, выполняется мгновенно за счет глобального реестра `mountedTerminalSessionIds`.

---

### 9.4. `DemoSessionBadge.test.tsx` (5 тестов)
Тестирует честность интерфейса и бейджи мок-сессий (INV-05):
1. **Бейдж DEMO на AgentTile**: отображение бейджа `data-testid="demo-session-badge"` с классом `text-amber-300` при `session.isDemoSession === true`.
2. **Отсутствие бейджа в проде**: строгая проверка отсутствия бейджа `DEMO` на реальных рабочих сессиях.
3. **Бейдж DEMO на MiniAgentTile**: отображение мини-бейджа `data-testid="mini-demo-session-badge"`.
4. **Honest Empty State в AgentGrid**: при пустом списке реальных сессий рендерится чистый экран `No active agent sessions discovered` без генерации демо-карточек; при передаче демонстрационных сессий каждая карточка обязана иметь бейдж `DEMO`.
5. **Пустое состояние хука useLiveOpenCodeSync**: возвращает пустой массив сессий и `activeSessionId = null`, когда базы данных на диске не обнаружены.

---

## 10. Архитектурные решения, ликвидация узких мест и проектный замысел

### 10.1. Ликвидация каскадов рендера (BUG-007 / BUG-008)
В процессе профилирования оконного перемещения (Window Drag) в среде Tauri/WebView2 было обнаружено падение частоты кадров (Frame Drops) из-за каскадных ре-рендеров сетки агентов при поступлении потоковых дельт:
- **Решение**:
  - `AgentGrid`, `AgentTile` и `SessionSelector` защищены через `React.memo` (PERF-01).
  - В `AgentTile` реактивные подписки на состояние Zustand (`steps`, `terminalLogs`, `diffHistory`) гранулированы по конкретному `sessionId` с мемоизацией селекторов через `useCallback` (PERF-02).
  - В `AgentGrid` колбэки выбора агента `selectCallbacks` кэшируются в `useMemo`, исключая создание новых замыканий при перерисовке родительского экрана.

### 10.2. Двухфазный отложенный маунт терминала (BUG-012)
При первичном рендеринге нескольких карточек агентов синхронная инициализация `@tanstack/react-virtual` внутри `VirtualTerminal` блокировала основной UI-поток на 270–290 мс:
- **Решение**:
  - Монтирование разделено на две фазы: на Кадре 1 отрисовывается каркас карточки с легким плейсхолдером `terminal-placeholder`, а запуск виртуализатора откладывается на Кадр 2 через `requestAnimationFrame`.
  - Для сессий, прошедших инициализацию, ID сохраняется в сессионном `Set` `mountedTerminalSessionIds`, обеспечивая мгновенный синхронный маунт при последующих переключениях вкладок или возврате в сетку.

### 10.3. Защита периметра живого стрима (Milestone 14 & Milestone 19)
- **Проблема ложного архивирования**: В базах данных SQLite агентных фреймворков жизненный цикл сессии может временно помечаться как `archived` между шагами или в паузах ожидания ввода пользователя.
- **Решение**: Если сессия подключена к живому стриму (`isLiveStream === true`), статус `ARCHIVED` подавляется; отображается честный `IDLE` при отсутствии генерации и пульсирующий `LIVE` при наличии активности.
- **Постоянный доступ к импорту (D19)**: Кнопка `Import JSON` вынесена на постоянную панель с изолированным алертом ошибок `role="alert"`, исключающим наложение слоев на выпадающее меню сессий.

### 10.4. Решения архитектурного надзора из SPEC.md (§10 и §11)

В соответствии с канонической архитектурной спецификацией `spec/SPEC.md` подсистема Part 12 строго подчиняется следующим проектным решениям:

1. **Проброс флага `isLiveStream` в карточки сетки (решение SPEC.md §10.39)**:
   - В интерфейс `AgentGridProps` включен обязательный проп `isLiveStream?: boolean`.
   - `AgentGrid` безусловно пробрасывает `isLiveStream` во все экземпляры `AgentTile` и `MiniAgentTile` (включая боковой рэк Master + Tiles и полноэкранный режим). Это предотвращает ложное отображение статуса `ARCHIVED` вместо `IDLE` у фоновых субагентов во время активного стрима.

2. **Исключение мертвого кода раскладки колонок (решение SPEC.md §10.40)**:
   - Сетка `AgentGrid` детерминирована: 1 агент — `grid-cols-1`, 2–4 агента — `grid-cols-2`, 5+ агентов — компоновка Master + Tiles (`mode === 'master-tiles' || count >= 5`).
   - Недостижимая ветка `grid-cols-3` полностью удалена из логики `gridColsClass`.

3. **Информативный плейсхолдер при невалидном diff (решение SPEC.md §10.41)**:
   - Если предикат `hasDiffContent` истинен (в выводе обнаружены сигнатуры diff), но парсер `extractDiffHistoryFromSteps` не смог разобрать структуру патча, во вкладке `Diff` компонента `AgentTile` рендерится явный плейсхолдер `Unable to parse unified diff structure` вместо пустой панели.

4. **Абсолютный приоритет закрепления группы `Imported` над `parentId` (решение SPEC.md §10.42)**:
   - В `SessionSelector` условие `s.isImported === true` проверяется с наивысшим приоритетом — до проверки наличия `parentId`. Любая импортированная сессия (даже являющаяся субагентом или сиротой) всегда закрепляется в верхней группе `Imported`, а не рассеивается по чужим проектным папкам.

5. **Централизация нормализации заголовков `cleanAgentTitle` (решение SPEC.md §10.43)**:
   - Функция `cleanAgentTitle` вынесена из локального файла `AgentGrid.tsx` в общий модуль утилит (`src/utils/agentTitle.ts` / `src/utils/formatters.ts`).
   - Применяется единообразно во всех компонентах интерфейса: `AgentGrid`, `SessionSelector`, `MiniAgentTile` и Picture-in-Picture (PiP HUD), устраняя расхождения заголовков между списком и карточками.

6. **Автофокус поиска через `requestAnimationFrame` (решение SPEC.md §11.15)**:
   - В `SessionSelector` при раскрытии выпадающего меню (`isOpen === true`) передача фокуса в поле поиска `searchInputRef.current?.focus()` привязывается к окончанию отрисовки DOM через `requestAnimationFrame` взамен ненадежного эвристического таймера `setTimeout(..., 50)`.

---

## 11. Руководство по реализации с нуля (Clean-Room Implementation Guide)

Для реализации Part 12 с нуля в новом проекте на стеке React 19 + TypeScript + TailwindCSS необходимо следовать следующему порядку:
1. Описать доменные контракты (`SessionId`, `AgentEngine`, `SessionLifecycle`, `AgentSession`, `StepCard`, канонический `StepKind` в соответствии с `CONTRACT-01`) в соответствии с разделом 3.
2. Реализовать утилиту очистки заголовков `cleanAgentTitle` в общем модуле утилит (`src/utils/agentTitle.ts`) с поддержкой паттернов `Create team member`, `subagent` и `look_at:`, и интегрировать её во все компоненты UI (`AgentGrid`, `SessionSelector`, `MiniAgentTile`, PiP HUD) (решение SPEC.md §10.43).
3. Создать компонент `MiniAgentTile` с компактной компоновкой, индикатором `#7c65c1`, метриками `t/s`, `k tok` и поддержкой `isLiveStream` (решение SPEC.md §10.39).
4. Реализовать `AgentTile` с поддержкой реестра `mountedTerminalSessionIds`, двухфазного маунта через RAF (BUG-012), ленивого извлечения diff-патчей, плейсхолдера невалидного diff (решение SPEC.md §10.41), открепленного окна (`Detached Window`) и вкладок `Stream`, `CoT`, `Diff`.
5. Реализовать `AgentGrid` с пробросом пропа `isLiveStream` (решение SPEC.md §10.39), детерминированной раскладкой 1x1, 2x2 и Master + Tiles без мертвого кода `grid-cols-3` (решение SPEC.md §10.40), Empty State, PiP HUD, фильтрацией `Active only` и изоляцией колбэков выбора.
6. Реализовать `SessionSelector` с алгоритмом `getSessionFolderInfo`, категоризацией `Conversations`, абсолютным приоритетом закрепленной группы `Imported` над `parentId` (решение SPEC.md §10.42), полнотекстовым поиском с автофокусом через `requestAnimationFrame` (решение SPEC.md §11.15), тумблерами папок и дочерних сессий и изолированным файловым импортом JSON.
7. Проверить реализацию набором из 43 тестов в соответствии с разделом 9.
