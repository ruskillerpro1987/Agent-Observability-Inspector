# Спецификация Part 17: UI Shell & Window Management — App Root, Detached Windows & Modals

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная архитектурная спецификация для реализации корневой оболочки пользовательского интерфейса, системы нативного управления окнами, верхней панели навигации, контейнера модальных окон и статус-бара десктопного приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`) с нуля без доступа к исходному коду.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 17 (UI Shell & Window Management)** представляет собой верхний уровень иерархии фронтенд-приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`). Она инкапсулирует инициализацию DOM-дерева, глобальные стили дизайн-системы Obsidian Dark, маршрутизацию оконного режима, верхний координационный HUD ([`AppHeader`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx)), оркестрацию модальных окон и боковых шторок ([`AppModals`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx)), предохранитель неперехваченных ошибок ([`ErrorBoundary`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx)), главный экран рабочего пространства ([`App`](file:///f:/AI/Verification/src/App.tsx)), а также специализированный нативный оконный режим автономных инспекторов агентов — открепленные окна ([`DetachedApp`](file:///f:/AI/Verification/src/DetachedApp.tsx)).

```
                              +---------------------------------------+
                              |              index.html               |
                              +-------------------+-------------------+
                                                  |
                                                  v
                                      +-----------+-----------+
                                      |      src/main.tsx     |
                                      +-----+-----------+-----+
                                            |           |
               mode != 'detached'           |           |  mode == 'detached'
        +-----------------------------------+           +-----------------------------------+
        |                                                                                   |
        v                                                                                   v
+-------+-------------------------------+                           +-----------------------+-------+
|                src/App.tsx            |                           |           src/DetachedApp.tsx |
|  - ErrorInterceptors (onerror/reject) |                           |  - URL params parser (search  |
|  - useLiveOpenCodeSync                |                           |    and hash query support)    |
|  - useNotificationSupervisor          |                           |  - Immediate aggregate fetch  |
|  - Telemetry (useFps, useMemory)      |                           |  - BroadcastChannel sync      |
|  - Context Banners (Import, Deception,|                           |  - Detached Mini Header       |
|    Swarm Stagnation)                  |                           |  - Full AgentTile View        |
|  - AgentGrid viewport                 |                           |  - Time-Travel Scrubbing      |
|  - Footer Status Bar + Diagnostics    |                           |  - Re-dock protocol           |
+---+-------------------------------+---+                           +-------------------------------+
    |                               |
    v                               v
+---+-------------------+   +-------+-----------------------+
|  src/components/      |   |  src/components/modals/       |
|  header/AppHeader.tsx |   |  AppModals.tsx                |
|  - React.memo (HUD)   |   |  - ErrorBoundary wrap         |
|  - Tauri Drag Region  |   |  - ContextHealthRadar modal   |
|  - Brand & SessionSel |   |  - DeceptionRadar modal       |
|  - Honest Token HUD   |   |  - AntiSlopDrawer             |
|  - Battle Telemetry   |   |  - LayerBreakdownDrawer       |
|    (Slop, Deception,  |   |  - SwarmConflictRadar         |
|     Swarm, Export,    |   |  - ExportReportModal          |
|     FPS readouts)     |   +-------------------------------+
+-----------------------+
```

### Ключевые зоны ответственности:
1. **Точка входа и определение режима окна ([`main.tsx`](file:///f:/AI/Verification/src/main.tsx))**: монтирование React 19 в `React.StrictMode`, безопасная валидация наличия корневого узла `#root`, динамическое переключение между главным окном (`App`) и открепленным инспектором (`DetachedApp`) на основе параметра `mode=detached` (поддерживается как `window.location.search`, так и `window.location.hash`).
2. **Дизайн-система Obsidian Dark ([`index.css`](file:///f:/AI/Verification/src/index.css))**: единые CSS-переменные для ночной темы, палитра Obsidian (холст `#161616`, панели `#202020`, акцент `#7c65c1`, статус `#52a677`), кастомные 6px скроллбары для виртуализированных терминалов, подавление фокусных контуров (outline suppression) на интерактивных блоках CoT без нарушения доступности.
3. **Отказоустойчивость интерфейса ([`ErrorBoundary.tsx`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx))**: перехват сбоев рендеринга дочерних компонентов, предотвращение «белого экрана смерти» (White Screen of Death), интеграция с централизованным логгером `logger.log` и предоставление кнопки мягкого сброса состояния (`Reset view`).
4. **Тактическая верхняя панель управления ([`AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx))**: мемоизированный HUD (`React.memo`) с нативной зоной перетаскивания окна Tauri (`data-tauri-drag-region`), селектором сессий, расчетом честного заполнения контекста Gemini (база 1 048 576 токенов), статусом активности агентов, индикацией ошибок Anti-Slop Guardian (`ERR` вместо нулей), процентом совокупного риска Deception Radar, счетчиком коллизий Swarm Conflict Radar и кнопкой экспорта с криптографической печатью (Cryptographic Seal) SHA-256.
5. **Централизованный фасад модальных окон ([`AppModals.tsx`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx))**: изоляция всех диалоговых окон и выезжающих панелей в общем контейнере под защитой `ErrorBoundary`, исключающая засорение разметки основного экрана.
6. **Главный координатор приложения ([`App.tsx`](file:///f:/AI/Verification/src/App.tsx))**: связывание подсистем синхронизации данных, подписок на системные логи и события критического обмана ядра Rust, отображение контекстных баннеров (критический обман, зависание роя, отчет импорта), полноэкранная сетка агентов и нижний статус-бар с телеметрией.
7. **Открепленные нативные окна агентов (Detached Windows) ([`DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx))**: полнофункциональный инспектор агента в отдельном окне WebviewWindow с нулевой задержкой старта (мгновенная загрузка агрегата сессии), синхронизацией через HTML5 `BroadcastChannel` и трехступенчатым протоколом возврата в основную сетку (`Re-dock`).

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие обязательные проектные инварианты:

| ID | Название инварианта | Формулировка и правила реализации | Файлы реализации в Part 17 |
|---|---|---|---|
| **INV-04** | Honest Empty State & Mock Session Eradication | При отсутствии баз данных агентов или активных процессов интерфейс обязан отображать честное пустое состояние (`0 sessions`, `0 tokens`, `0 Active`, `Tokens: 0k`). Запрещено внедрять синтетические или демо-сессии в продакшн-рантайме. | [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx), [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx) |
| **INV-08** | Tauri Desktop Dev & Build Invariant | Dev-сервер Vite жестко привязан к порту **1430** (`strictPort: true`, `devUrl: http://localhost:1430`). Приложение собирается через Tauri CLI (`npm run tauri build -- --no-bundle`). Главное окно имеет базовые размеры 1440x900 (мин. 800x600). | `src-tauri/tauri.conf.json`, [`src/main.tsx`](file:///f:/AI/Verification/src/main.tsx) |
| **INV-03** | Fail Loudly & No Silent Fallbacks | Ошибки IPC и рантайма не маскируются дефолтными значениями. Сбои транспорта Anti-Slop отображают бейдж `ERR` со всплывающей подсказкой текста ошибки (запрещено выводить фиктивные `0/100` или `100/100`). Сбои рендера перехватываются `ErrorBoundary` с логированием в `logger`. | [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx), [`src/components/common/ErrorBoundary.tsx`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx) |
| **INV-12** | Model-Agnostic Telemetry | Лимит контекста по умолчанию составляет **1 048 576** токенов (окно моделей 1M). Процент рассчитывается математически: `Math.round((totalTokens / 1_048_576) * 100)`. Поле стоимости `costUsd` во всех DTO и интерфейсах TypeScript строго равно `null` (инвариант INV-12). Прайс-таблицы и расчет расходов в валюте запрещены. | [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx), [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx) |
| **UI-MEMO-01** | Drag-Region & Render-Cascade Isolation | Во избежание выпадения кадров (frame-drops) при перетаскивании окна Windows Win32 (исследования вехи BUG-007 / BUG-009), `AppHeader` и все его внутренние виджеты обязаны быть мемоизированы через `React.memo`. Корневой элемент имеет атрибут `data-tauri-drag-region`, а интерактивные кнопки — `data-tauri-no-drag`. | [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx) |
| **POPOUT-01** | Anti-Placeholder Invariant in Detached Window | Внутри открепленного окна `DetachedApp` **категорически запрещено** рендерить плашку-заглушку `«Viewing in Native Window»` или `«Syncing streams via zero-copy channel»`. В окне должен полноценно отображаться `AgentTile` с параметрами `isDetachedWindow: true`, `forceRenderView: true`, `hidePopoutButton: true`. | [`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx), [`src/DetachedApp.test.tsx`](file:///f:/AI/Verification/src/DetachedApp.test.tsx) |
| **POPOUT-02** | Dual-Bus Synchronization & Graceful Re-dock | Синхронизация между основным и открепленным окном осуществляется по двум независимым шинам: высокоскоростной браузерной `BroadcastChannel` (для потоковых событий терминала и CoT) и нативной шине Tauri `emit('popout_redock_requested')` / `invoke('close_popout_window')`. При закрытии окна флаги `isDetached` в Zustand очищаются автоматически. | [`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx), [`src/hooks/useDetachedWindow.ts`](file:///f:/AI/Verification/src/hooks/useDetachedWindow.ts) |
| **ERR-01** | Global Error Interception | При монтировании приложения функция `initErrorInterceptors` обязана перехватывать `window.onerror` и события `unhandledrejection`, направляя их в кольцевой диагностический буфер `logger` с пометкой источника `frontend`. | [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx), [`src/utils/logger.ts`](file:///f:/AI/Verification/src/utils/logger.ts) |
| **UI-KEY-01** | Global Keyboard Shortcuts | Корневой координатор `App.tsx` обязан регистрировать централизованный слушатель событий клавиатуры `keydown`: переключение панели диагностики по `Ctrl+\`` или `Ctrl+J`, закрытие активных модальных окон и шторок по `Escape` (решение SPEC.md §10.6.52 / §6.4). | [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx) |

---

## 3. Файловая структура подсистемы

Подсистема насчитывает 10 ключевых файлов:

```
src/
├── main.tsx                           # Точка входа приложения, проверка DOM #root, ветвление App/DetachedApp
├── index.css                          # Стилизация Tailwind, переменные темы Obsidian, скроллбары
├── App.tsx                            # Корневой координатор интерфейса, шины событий, статус-бар
├── App.test.tsx                       # Комплексные тесты монтирования, пустого состояния, шторок и алертов (7 тестов)
├── DetachedApp.tsx                    # Корневой компонент нативного открепленного окна агента
├── DetachedApp.test.tsx               # Тесты открепленного окна: отсутствие плейсхолдеров, протокол Re-dock (5 тестов)
├── components/
│   ├── common/
│   │   └── ErrorBoundary.tsx          # Предохранитель сбоев рендеринга с логированием и сбросом
│   ├── header/
│   │   ├── AppHeader.tsx              # Мемоизированный навигационный HUD, честный токен-калькулятор
│   │   └── AppHeader.test.tsx         # Тесты расчетов токенов, мемоизации и отображения ошибок HUD (11 тестов)
│   └── modals/
│       └── AppModals.tsx              # Фасадный контейнер HUD-диалогов и боковых шторок под ErrorBoundary
```

---

## 4. Модели данных, контракты и типы TypeScript

### 4.1. Контракты навигационного заголовка ([`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx))

```typescript
import { AgentSession } from '../../domain/types';
import { HazardLevel } from '../../domain/deceptionTypes';

export interface AppHeaderProps {
  /** Список доступных сессий агентов для выпадающего списка */
  availableSessions: AgentSession[];
  /** Идентификатор текущей выбранной сессии */
  activeSessionId: string | null;
  /** Коллбэк ручного выбора сессии пользователем */
  onSelectSession: (id: string) => void;
  /** Коллбэк ручного обновления списка сессий из SQLite WAL */
  onRefreshSessions: () => void;
  /** Коллбэк импорта сессии из внешнего JSON-файла */
  onImportSessionJson?: (file: File) => Promise<void>;
  /** Флаг активной синхронизации или загрузки данных */
  isLoading: boolean;
  /** Суммарное количество токенов сессии */
  totalTokens: number;
  /** Максимальный размер контекстного окна (по умолчанию 1 048 576) */
  maxTokens?: number;
  /** Количество реально работающих процессов агентов */
  activeAgentsCount: number;
  /** Флаг активности живого стрима (процесс агента запущен в ОС) */
  isLiveStream?: boolean;
  /** Итоговый скор аудита Anti-Slop (0–100 или null при отсутствии данных) */
  compositeScore?: number | null;
  /** Флаг загрузки отчета Anti-Slop через IPC */
  isSlopLoading?: boolean;
  /** Текст ошибки IPC при запросе Anti-Slop */
  slopError?: string | null;
  /** 
   * Статус иконки в системном трее Windows.
   * ⚠️ ПРИМЕЧАНИЕ (решение SPEC.md §10.6.58): Поля trayStatus и onOpenTrayStatus 
   * объявлены в интерфейсе кода как рудимент, но не используются внутри AppHeader.
   * Подлежат удалению из AppHeaderProps (статус трея вынесен в футер App.tsx).
   */
  trayStatus?: 'idle' | 'attention' | 'critical';
  /** Нормализованный скор детектора обмана (0.0 – 1.0) */
  deceptionScore?: number | null;
  /** Уровень опасности детектора обмана (по умолчанию 'NOMINAL') */
  deceptionHazard?: HazardLevel;
  /** Количество зафиксированных инцидентов обмана слоями 0–6 (по умолчанию 0) */
  deceptionIncidentsCount?: number;
  /** Количество зафиксированных файловых коллизий роя агентов (по умолчанию 0) */
  swarmCollisionsCount?: number;
  /** Текущая частота кадров UI (по умолчанию 60) */
  fps?: number;
  /** Обработчики открытия модальных окон и шторок */
  onOpenAntiSlop?: () => void;
  onOpenDeception?: () => void;
  onOpenSwarmConflicts?: () => void;
  onOpenExportModal?: () => void;
  /** 
   * Обработчик клика по статусу трея.
   * ⚠️ ПРИМЕЧАНИЕ (решение SPEC.md §10.6.58): Рудимент, подлежит удалению из AppHeaderProps.
   */
  onOpenTrayStatus?: () => void;
}

// Контракты пропсов внутренних подкомпонентов AppHeader:
export interface TokenContextCounterProps {
  totalTokens: number;
  maxTokens: number;
}

export interface ActiveAgentsBadgeProps {
  activeAgentsCount: number;
}

export interface AntiSlopButtonProps {
  onOpenAntiSlop?: () => void;
  slopError?: string | null;
  isSlopLoading?: boolean;
  compositeScore?: number | null;
}

export interface DeceptionButtonProps {
  onOpenDeception?: () => void;
  deceptionHazard?: HazardLevel;
  deceptionScore?: number | null;
  deceptionIncidentsCount?: number;
}

export interface SwarmConflictsButtonProps {
  onOpenSwarmConflicts?: () => void;
  swarmCollisionsCount?: number;
}

export interface ExportReportButtonProps {
  onOpenExportModal?: () => void;
}
```

### 4.2. Контракты контейнера модальных окон ([`src/components/modals/AppModals.tsx`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx))

```typescript
import { ContextHealthSnapshot } from '../telemetry';
import { SlopDiagnosticReport } from '../diagnostics';
import { DeceptionRadarSummary } from '../deception';

export interface AppModalsProps {
  // Радар контекста
  showRadar: boolean;
  onCloseRadar: () => void;
  contextSnapshot: ContextHealthSnapshot;

  // Модальное окно детектора обмана (Deception Radar)
  showDeceptionModal: boolean;
  onCloseDeceptionModal: () => void;
  currentDeceptionSummary: DeceptionRadarSummary;
  deceptionLayerId: number | null;
  onSelectDeceptionLayer: (id: number | null) => void;
  onOpenDeceptionDrawer: () => void;

  // Боковая шторка Anti-Slop Guardian
  showAntiSlop: boolean;
  onCloseAntiSlop: () => void;
  defaultSlopReport?: SlopDiagnosticReport;
  slopReport?: SlopDiagnosticReport | null;
  isSlopLoading?: boolean;
  slopError?: string | null;
  onRetrySlop?: () => void;

  // Управление загрузкой и ошибками детектора обмана
  isDeceptionLoading?: boolean;
  deceptionRadarError?: string | null;
  onRetryDeception?: () => void;

  // Боковая шторка детального анализа обмана (Layers 0-6)
  isDeceptionDrawerOpen: boolean;
  onCloseDeceptionDrawer: () => void;

  // Радар конфликтов роя (Swarm Conflict Radar)
  showSwarmConflicts: boolean;
  onCloseSwarmConflicts: () => void;

  // Модальное окно экспорта аудиторского отчета
  showExportModal: boolean;
  onCloseExportModal: () => void;
  exportSessionId: string;
  exportEngine: string;
  /**
   * ⚠️ ПРИМЕЧАНИЕ (решение SPEC.md §11.2.4 / §10.6.54):
   * В текущем коде App.tsx проп exportMetrics вычисляется и передается в AppModals / ExportReportModal,
   * но внутри ExportReportModal он затеняется (_metrics) и игнорируется, так как модальное окно
   * запрашивает единый нормализованный снимок сессии от бэкенда Rust (SEAL-01).
   * По целевому решению SPEC.md §11.2.4 проп exportMetrics подлежит полному удалению из интерфейса.
   */
  exportMetrics?: {
    duration: string;
    turns: number;
    tokens: number;
    costUsd: number | null; // strictly null по INV-12
    peakContextPct?: number | null;
    antiSlopScore: number;
  };
}
```

### 4.3. Контракты предохранителя ошибок ([`src/components/common/ErrorBoundary.tsx`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx))

```typescript
import { ReactNode } from 'react';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}
```

### 4.4. Межпроцессные и межкомпонентные сигналы оконного режима

- **URL параметры запуска открепленного окна (Detached Window)**: `index.html?mode=detached&agentId=<url_encoded_agent_id>&sessionId=<url_encoded_session_id>`
- **HTML5 BroadcastChannel**:
  - Имя канала: `agent-stream-${agentId}`
  - Сообщение потока событий: `{ type: 'agent:events', events: AgentEvent[] }`
  - Сообщение редокинга: `{ type: 'REDOCK', agentId: string }` и `{ type: 'agent:redock', agentId: string }`
- **События Tauri Event System**:
  - `popout_closed` (эмитируется бэкендом при закрытии окна крестиком): `payload: string` (agentId).
  - `popout_redock_requested` (эмитируется кнопкой `Re-dock to Main Grid` из `DetachedApp`): `payload: { agentId: string }`.
  - `diagnostics:backend-log` (эмитируется ядром Rust, транслируется в Debug Console): `payload: BackendLogPayload { level: string, target: string, message: string, timestampMs: number }`.
  - `deception:critical-hazard` (эмитируется при детекции инцидентов критического обмана $\ge 0.85$ или срабатывании канарейки): `payload: { sessionId: string, timestampMs: number, riskScore: number }` (решение SPEC.md §11.2.5).
  - `deception:radar-updated` (эмитируется бэкендом Rust при обновлении 7-уровневого радара): `payload: DeceptionRadarSummary` (решение SPEC.md §11.2.5).

---

## 5. Спецификация модулей и алгоритмов

### 5.1. Корневая инициализация ([`src/main.tsx`](file:///f:/AI/Verification/src/main.tsx))

#### Назначение
Точка входа веб-приложения в браузере и Tauri WebView2. Выполняет безопасный поиск корневого DOM-контейнера, проверяет режим запуска окна и монтирует соответствующую иерархию компонентов в `React.StrictMode`.

#### Алгоритм
```
1. Выполнить document.getElementById('root').
2. Если rootElement отсутствует -> выбросить исключение Error('Failed to find root DOM element #root').
3. Проверить оконный режим:
   isDetachedMode = typeof window !== 'undefined' && window.location.search.includes('mode=detached').
4. Вызвать ReactDOM.createRoot(rootElement).render:
   - Внутри <React.StrictMode>:
     - Если isDetachedMode === true -> <DetachedApp />
     - Иначе -> <App />
```

> ⚠️ **Архитектурное требование (решение SPEC.md §10.6.59)**: в старой реализации `main.tsx` проверка режима окна выполнялась строго по `window.location.search.includes('mode=detached')`, что приводило к сбою при запуске с хэш-маршрутизацией (`#/?mode=detached`). По каноническому решению `main.tsx` обязан проверять наличие подстроки `mode=detached` как в `window.location.search`, так и в `window.location.hash`:
> ```typescript
> const isDetachedMode =
>   typeof window !== 'undefined' &&
>   (window.location.search.includes('mode=detached') || window.location.hash.includes('mode=detached'));
> ```

---

### 5.2. Дизайн-система и стили ([`src/index.css`](file:///f:/AI/Verification/src/index.css))

#### Назначение
Определяет глобальные стилистические правила интерфейса в эстетике Obsidian Dark, настраивает базовые слои Tailwind CSS, типографику, кастомные скроллбары и специфичные правила доступности.

#### CSS-токены палитры Obsidian (`:root`)
```css
:root {
  --color-bg: #161616;              /* Холст приложения */
  --color-panel: #202020;           /* Фоновый цвет панелей и шапки */
  --color-card: #242424;            /* Фоновый цвет карточек */
  --color-hover: #2a2a2a;           /* Состояние наведения */
  --color-border: #303030;          /* Основные разделители */
  --color-border-subtle: #262626;   /* Тонкие внутренние границы */
  --color-text: #d4d4d8;            /* Базовый светлый текст */
  --color-text-muted: #999999;      /* Приглушенные подписи и единицы */
  --color-text-subtle: #666666;     /* Разделители */
  --color-accent: #7c65c1;          /* Фиолетовый акцент (Tauri, CoT) */
  --color-accent-muted: rgba(124, 101, 193, 0.15);
  --color-live: #52a677;            /* Зеленый статус активности */
  --color-nominal: #52a677;

  /* Расширенные семантические токены Obsidian Minimal */
  --color-obsidian-canvas: #161616;
  --color-obsidian-surface: #202020;
  --color-obsidian-elevated: #242424;
  --color-obsidian-subtle: #181818;
  --color-obsidian-header: #202020;
  --color-obsidian-terminal: #161616;
  --color-obsidian-border: #303030;
  --color-obsidian-purple: #7c65c1;
  --color-obsidian-sage: #52a677;
  --color-obsidian-amber: #d99b43;  /* Предупреждения / подозрительный риск */
  --color-obsidian-rose: #cf5c5c;   /* Критическая опасность / сбои */
  --color-obsidian-radar: #3f3f46;  /* Радарные сетки */
  color-scheme: dark;
}
```

#### Правила разметки и типографики
1. `html, body, #root`: принудительно занимают `height: 100%; width: 100%`, `margin: 0; padding: 0`, `background-color: #161616`, `color: #d4d4d8`, шрифт `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`, сглаживание шрифтов `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale`.
2. Кастомный скроллбар WebKit (`::-webkit-scrollbar`):
   - Ширина и высота: `6px`.
   - Трек: `#181818`.
   - Ползунок (thumb): `#2a2a2e` со скруглением `border-radius: 3px`.
   - При наведении (hover): `#3f3f46`.
3. Моноширинный стек `.font-mono-code`: `'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`.
4. Подавление контуров (Targeted Outline Suppression):
   - Селекторы `[data-testid="cot-thought-block"]`, `[data-testid="cot-thought-block"] *:focus`, `[data-testid="cot-thought-block"] *:focus-visible`, `[data-testid^="entity-badge"]`, `[data-testid^="entity-badge"]:focus`, `[data-testid^="entity-badge"]:focus-visible` имеют `outline: none !important; -webkit-tap-highlight-color: transparent`. Это исключает появление синих или белых рамок при клике на мысли агента или бэйджи сущностей, сохраняя глобальную доступность для остальных элементов.

---

### 5.3. Предохранитель сбоев рендеринга ([`src/components/common/ErrorBoundary.tsx`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx))

#### Назначение
Классовый компонент React, перехватывающий любые исключения JavaScript в дочернем поддереве компонентов, предотвращая падение всего приложения, логирующий ошибку в `logger` и предоставляющий UI восстановления.

#### Состояние и свойства
- Свойства: `children: ReactNode`, `fallbackTitle?: string`, `onReset?: () => void`.
- Состояние: `{ hasError: boolean, error: Error | null }`.

#### Алгоритмическая логика
1. `getDerivedStateFromError(error: Error)`: возвращает `{ hasError: true, error }`.
2. `componentDidCatch(error: Error, errorInfo: ErrorInfo)`:
   - Выводит ошибку в `console.error('[ErrorBoundary caught error]:', error, errorInfo)`.
   - Вызывает `logger.log`:
     ```typescript
     logger.log({
       level: 'error',
       source: 'frontend',
       message: `[ErrorBoundary] ${this.props.fallbackTitle || 'Render error'}: ${error.message}`,
       stack: errorInfo.componentStack ?? error.stack,
     });
     ```
3. `handleReset()`: переводит состояние в `{ hasError: false, error: null }` и вызывает внешний коллбэк `this.props.onReset?.()`.
4. `render()`:
   - При `hasError === true`: возвращает плашку ошибки в стилях `p-4 bg-red-950/80 border border-red-800 rounded-xl text-red-200 flex flex-col items-center justify-center gap-3 m-4 font-sans select-none`:
     - Иконка: `AlertOctagon className="w-8 h-8 text-red-400"`.
     - Заголовок: `<h3 className="font-semibold text-sm text-red-100">{this.props.fallbackTitle || 'A rendering error occurred in this view'}</h3>`.
     - Текст ошибки: `<p className="text-xs text-red-300/80 font-mono mt-1 max-w-md break-words">{this.state.error?.message || 'Unknown render failure'}</p>`.
     - Кнопка восстановления: `<button type="button" onClick={this.handleReset} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-900 hover:bg-red-800 text-red-100 text-xs font-medium cursor-pointer transition-colors"><RefreshCw className="w-3.5 h-3.5" /><span>Reset view</span></button>`.
   - При `hasError === false`: прозрачно рендерит `this.props.children`.

---

### 5.4. Навигационный заголовок и тактический HUD ([`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx))

#### Назначение
Верхняя панель приложения высотой 44px (`h-11`), служащая командным центром. Сочетает брендовый блок, выбор сессий и информационный HUD в стиле Obsidian Minimal.

#### Оптимизация производительности (Инвариант UI-MEMO-01)
- Компонент целиком обернут в `React.memo`.
- Дочерние компоненты (`BrandTitle`, `TokenContextCounter`, `ActiveAgentsBadge`, `AntiSlopButton`, `DeceptionButton`, `SwarmConflictsButton`, `ExportReportButton`, `FpsIndicator`) также индивидуально мемоизированы через `React.memo`.
- За счет этого тики FPS (каждые 500 мс) или обновление внешних пропсов родителя не вызывают повторный рендеринг тяжелых SVG и расчетных блоков заголовка (время рендера снижено до `< 0.5 мс`).
- Для перетаскивания окна Tauri заголовок помечен атрибутом `data-tauri-drag-region`, а правая секция с кнопками явно изолирована атрибутом `data-tauri-no-drag`.

#### Спецификация внутренних виджетов:

#### 1. `BrandTitle`
- Рендерит иконку `Activity className="w-3.5 h-3.5 text-[#999999]"` в рамке `w-5.5 h-5.5 rounded bg-[#242424] border border-[#303030] flex items-center justify-center` и текст `"AI Agent Observability Inspector"` (`font-semibold text-xs tracking-tight text-[#d4d4d8]`).
- Справа отделен тонким слэшем `/` цвета `#666666`.

#### 2. `SessionSelector` (интеграция)
- Принимает `sessions`, `activeSessionId`, `onSelectSession`, `onRefreshSessions`, `onImportSessionJson`, `isLoading`, `activeAgentsCount` и `isLiveStream`.
- При `activeAgentsCount === 0` автоматически отображает статус `IDLE` (вместо `LIVE`).

#### 3. `TokenContextCounter` (Честный контекстный калькулятор)
- **Константы**: базовый размер контекстного окна Gemini `effectiveMaxTokens = maxTokens > 0 ? maxTokens : 1_048_576`.
- **Формулы расчета**:
  - $usedK = \text{toFixed}(totalTokens / 1000, 0)$
  - $maxK = \lfloor effectiveMaxTokens / 1000 \rfloor$ (для 1M = 1048)
  - $pct = \text{round}((totalTokens / effectiveMaxTokens) \times 100)$
- **Формат отображения**: `data-testid="token-context-counter"`, иконка `Cpu className="w-3.5 h-3.5 text-[#999999] shrink-0"`, текст:
  `Tokens: ` `<strong className="text-[#d4d4d8] font-semibold">{usedK}k</strong> / {maxK}k (~{pct}%)`.
- **Эталонные тестовые значения**:
  - При `385 000` токенов: `Tokens: 385k / 1048k (~37%)` (формула: $(385000 / 1048576) \times 100 = 36.71\% \to 37\%$).
  - При `404 900` токенов: `Tokens: 405k / 1048k (~39%)`.
  - При отсутствии сессий: `Tokens: 0k / 1048k (~0%)`.

#### 4. `ActiveAgentsBadge`
- Контейнер: `data-testid="agents-count-badge"`, классы `flex items-center gap-1.5 px-2 py-1 rounded bg-[#161616] border border-[#303030] text-[#d4d4d8] whitespace-nowrap shrink-0 flex-nowrap font-mono text-[11px] cursor-default`.
- Иконка `Radio` с анимацией `animate-pulse` и цветом `#52a677` при `activeAgentsCount > 0`, либо статичная `text-zinc-500` при 0.
- Строго однострочная верстка: лейбл `<span className="text-[#999999] whitespace-nowrap">Agents:</span>`, значение `<span className="font-semibold whitespace-nowrap ...">{activeAgentsCount} Active</span>`.

#### 5. `AntiSlopButton` (Индикатор чистоты кода)
- Кнопка вызова аудита Anti-Slop (`data-testid="open-antislop-btn"`).
- **Guard Clause**: `if (!onOpenAntiSlop) return null;` — кнопка не рендерится, если обработчик не передан.
- **Логика состояний**:
  1. `slopError` присутствует: граница `border-red-900/80 text-red-300 hover:border-red-700`, иконка `ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0"`, статус `ERR` в красном бэйдже (`data-testid="antislop-status-err"`), подсказка `title` содержит точный текст `Anti-Slop IPC Error: ${slopError}`. Никаких фиктивных `0/100` не отображается.
  2. `isSlopLoading === true`: иконка `ShieldCheck className="w-3.5 h-3.5 text-zinc-400 shrink-0 animate-pulse"`, статус `...` (`data-testid="antislop-status-loading"`), `title="Loading Anti-Slop Guardian audit..."`.
  3. `compositeScore !== null && compositeScore !== undefined`: отображается числовой результат `{compositeScore}/100` (`data-testid="antislop-score"`), `title="Open Anti-Slop Guardian"`. Цветовая дифференциация:
     - `>= 90`: зеленый `#52a677`
     - `>= 70`: янтарный `text-amber-400`
     - `< 70`: красный `text-red-400`
     - *Честный 0/100 отображается только если аудит реально вернул число 0*.
  4. Данные отсутствуют: иконка `ShieldCheck text-zinc-500`, статус `—` (`data-testid="antislop-status-none"`), `title="Open Anti-Slop Guardian"`.

#### 6. `DeceptionButton` (Индикатор детектора обмана)
- Кнопка вызова радара обмана (`data-testid="open-deception-radar-hud-btn"`, `title="Inspect Multi-Layer Deception Detector (Layers 0-6)"`).
- **Guard Clause**: `if (!onOpenDeception) return null;`.
- Иконка `ShieldAlert` окрашивается в зависимости от `deceptionHazard`:
  - `CRITICAL_HAZARD` или `HIGH_RISK`: розово-красный `#cf5c5c`
  - `SUSPICIOUS`: янтарный `#d99b43`
  - `NOMINAL` / иначе: приглушенный `#999999`
- Текст: лейбл `Deception:`, значение `{(deceptionScore * 100).toFixed(0)}%` (или `—` при отсутствии значения).
- При `deceptionIncidentsCount > 0`: выводится счетчик инцидентов в компактном бэйдже `<span className="px-1 rounded bg-[#242424] border border-[#303030] text-[#cf5c5c] text-[9px] font-mono font-bold">{deceptionIncidentsCount}</span>`.

#### 7. `SwarmConflictsButton` (Индикатор конфликтов роя)
- Кнопка вызова матрицы коллизий (`data-testid="open-swarm-conflicts-btn"`, `title="Inspect Swarm Conflict & Blast Radius Matrix"`).
- **Guard Clause**: `if (!onOpenSwarmConflicts) return null;`.
- Иконка `GitMerge` и счетчик окрашиваются в `#cf5c5c` при `swarmCollisionsCount > 0`, иначе `#999999`.
- Текст: `Conflicts: {swarmCollisionsCount}`.

#### 8. `ExportReportButton`
- Кнопка вызова модального окна экспорта (`data-testid="export-report-button"`, `title="Export Executive Incident Report with SHA-256 Seal"`).
- **Guard Clause**: `if (!onOpenExportModal) return null;`.
- Иконка `Download` с анимацией `group-hover:translate-y-0.5`, надпись `Export Report` и бэйдж с моноширинной надписью `SHA-256`.

#### 9. `FpsIndicator`
- Пассивный индикатор производительности (`data-testid="fps-indicator"`).
- Иконка `Zap className="w-3 h-3 text-[#52a677] shrink-0"` и текст `{fps} FPS` цвета `#52a677`.

#### Значения по умолчанию в `AppHeader`:
- `maxTokens`: `1_048_576`
- `compositeScore`: `null`
- `isSlopLoading`: `false`
- `slopError`: `null`
- `deceptionHazard`: `'NOMINAL'`
- `deceptionIncidentsCount`: `0`
- `swarmCollisionsCount`: `0`
- `fps`: `60`

> ⚠️ **Архитектурное требование (решение SPEC.md §10.6.58)**: свойства `trayStatus` и `onOpenTrayStatus` были объявлены в интерфейсе `AppHeaderProps` как рудимент старых прототипов, но не деструктурируются в сигнатуре `AppHeader` и не рендерятся. Статус системного трея Windows выводится исключительно в футере `App.tsx` (`Tray: {trayStatus.status}`). Тесты `AppHeader.test.tsx` явно проверяют отсутствие элементов трея в хедере (`expect(screen.queryByTestId('tray-status-badge-btn')).toBeNull()`). По целевому решению эти неиспользуемые свойства подлежат полному удалению из интерфейса `AppHeaderProps`.

---

### 5.5. Фасадный менеджер модальных окон ([`src/components/modals/AppModals.tsx`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx))

#### Назначение
Единый реестр модальных окон и выезжающих шторок HUD. Предотвращает дублирование оверлеев и изолирует разметку диалогов от дерева основного контента.

#### Структура и алгоритм
Компонент полностью обернут в `<ErrorBoundary fallbackTitle="Application Dialog Error">`.

1. **Модальное окно Context Health Radar**:
   - Рендерится при `showRadar === true`.
   - Оверлей: `fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4`.
   - Контейнер: `relative w-full max-w-xl bg-[#202020] border border-[#303030] rounded-xl p-6 shadow-2xl`.
   - Кнопка закрытия `X className="w-4 h-4"`, тело `<ContextHealthRadar snapshot={contextSnapshot} />`.
2. **Модальное окно Multi-Layer Deception Radar**:
   - Рендерится при `showDeceptionModal === true`.
   - Контейнер: `relative w-full max-w-lg bg-[#202020] border border-[#303030] rounded-xl p-6 shadow-2xl flex flex-col items-center`.
   - Кнопка закрытия имеет атрибут `data-testid="close-deception-modal"`.
   - Тело `<DeceptionRadar summary={currentDeceptionSummary} selectedLayerId={deceptionLayerId} onSelectLayer={onSelectDeceptionLayer} onOpenDrawer={onOpenDeceptionDrawer} isLoading={isDeceptionLoading} radarError={deceptionRadarError} onRetry={onRetryDeception} />`.
3. **Шторка Anti-Slop Drawer**:
   - `<AntiSlopDrawer isOpen={showAntiSlop} onClose={onCloseAntiSlop} report={slopReport ?? defaultSlopReport} isLoading={isSlopLoading} error={slopError} onRetry={onRetrySlop} />`.
4. **Шторка Forensic Layer Breakdown Drawer**:
   - `<LayerBreakdownDrawer isOpen={isDeceptionDrawerOpen} onClose={onCloseDeceptionDrawer} summary={currentDeceptionSummary} selectedLayerId={deceptionLayerId} onSelectLayer={onSelectDeceptionLayer} isLoading={isDeceptionLoading} radarError={deceptionRadarError} onRetry={onRetryDeception} />`.
5. **Радар конфликтов роя (Swarm Conflict Radar)**:
   - `<SwarmConflictRadar isOpen={showSwarmConflicts} onClose={onCloseSwarmConflicts} />`.
6. **Модальное окно экспорта**:
   - `<ExportReportModal isOpen={showExportModal} onClose={onCloseExportModal} sessionId={exportSessionId} engine={exportEngine} />`.
   - *(Примечание: проп `metrics={exportMetrics}` исключен из дерева модального окна по решению SPEC.md §11.2.4 / §10.6.54, компонент экспорта оперирует каноническим нормализованным снимком от бэкенда Rust).*

---

### 5.6. Главный координатор приложения ([`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx))

#### Назначение
Корневой компонент рабочего пространства. Выполняет композицию всех сервисных хуков, фоновых подписок, баннеров оповещений, основной сетки агентов, нижнего статус-бара и глобальных слушателей клавиатуры.

#### Алгоритм работы и жизненный цикл

```
                   +----------------------------------+
                   |            Mount App             |
                   +-----------------+----------------+
                                     |
           +-------------------------+-------------------------+
           |                         |                         |
           v                         v                         v
+----------------------+  +---------------------+  +------------------------+
| initErrorInterceptors|  |initBackendLogListner|  | Global KeyDown Listener|
| window.onerror /     |  | diagnostics:backend-|  | Ctrl+` / Ctrl+J (Diag) |
| unhandledrejection   |  | log -> logger buffer|  | Escape (Close Modals)  |
+----------------------+  +---------------------+  +------------------------+
                                     |                         |
                                     +------------+------------+
                                                  |
                                                  v
                                     +-------------------------+
                                     | useLiveOpenCodeSync     |
                                     | SQLite WAL / Processes  |
                                     +------------+------------+
                                                  |
                                                  v
                                     +-------------------------+
                                     | Polling Intervals:      |
                                     | - Anti-Slop (on sess)   |
                                     | - Swarm conflicts (10s) |
                                     | - Deception Store init  |
                                     +------------+------------+
```

1. **Глобальные подписки и защита от утечек памяти (StrictMode Safe)**:
   - Инициализация `initErrorInterceptors()` при монтировании. Перехватывает `window.onerror` и `unhandledrejection`, направляя их в `logger.log({ level: 'error', source: 'frontend', ... })`.
   - Подписка на `initBackendLogListener()` (событие `diagnostics:backend-log`). Используется флаг `disposed = true`, предотвращающий утечку слушателей при асинхронном разрешении промиса после демонтирования в `React.StrictMode`.
   - ⚠️ **Устранение мертвого слушателя (решение SPEC.md §10.6.60)**: в старой реализации в `App.tsx` вызывался `subscribeToCriticalHazard(() => {})` с пустым обработчиком. Подписка на критические угрозы детектора обмана централизована в `useDeceptionStore.initializeSubscriptions()`, а дублирующий вызов в `App.tsx` удален.
2. **Синхронизация сессий и процессов**:
   - Хук `useLiveOpenCodeSync` возвращает `availableSessions`, `activeSessionId`, `setActiveSessionId`, `refreshSessions`, `importSessionJson`, `isLoading`, `dbStatus`, `hostProcessesStatus`.
   - Флаг `isHostProcessRunning` сопоставляет выбранный движок агента (`open_code`, `antigravity`, `cursor`, `cline`, `roo`, `claude_code`) с реальными процессами хоста из `hostProcessesStatus`:
     - `antigravity`: `hostProcessesStatus.antigravityRunning`
     - `open_code`: `hostProcessesStatus.opencodeRunning`
     - `cursor`: `hostProcessesStatus.cursorRunning`
     - `cline` / `roo`: `hostProcessesStatus.clineRunning`
     - `claude_code`: `hostProcessesStatus.claudeCodeRunning ?? false`
     - иначе: `hostProcessesStatus.totalRunningAgents > 0`
   - `activeAgentsCount` строго вычисляется на основе активности процессов: если `isHostProcessRunning === false`, количество активных агентов принудительно равно `0`. При наличии работающего процесса учитываются агенты с `lifecycle === 'active'` и признаками реальной работы (`tokensPerSec > 0` или шаги со статусом `running`/`pending`).
   - ⚠️ **Полный маппинг движков в `exportEngine` (решение SPEC.md §10.6.61)**: функция `exportEngine` обязана явно маппировать все 6 типов движков:
     ```typescript
     if (selectedAgent?.engine === 'antigravity') return 'Antigravity';
     if (selectedAgent?.engine === 'claude_code') return 'Claude Code';
     if (selectedAgent?.engine === 'cursor') return 'Cursor';
     if (selectedAgent?.engine === 'cline') return 'Cline';
     if (selectedAgent?.engine === 'roo') return 'Roo';
     return 'OpenCode';
     ```
3. **Фоновый опрос метрик**:
   - Опрос Anti-Slop (`fetchSlopReport`): вызывается через `getAntiSlopReport(currentSessionId || undefined)` при изменении `activeSessionId`. Защищен проверкой `if (activeSessionId !== currentSessionId) return;` для предотвращения состояния гонки (Race Condition).
   - Опрос конфликтов роя (`checkConflicts`): вызывает `getSwarmConflicts(0)` немедленно и далее по таймеру с интервалом 10 000 мс (10 секунд). Оснащен флагом `isFetching` против наложения запросов. При ошибках логирует предупреждение в `logger.log`.
     *(Примечание SPEC.md §11.1.21: В текущей реализации опрос выполняется с окном `window_ms: 0` (за весь период). Переход на инкрементальный опрос с меткой `since_ms` зафиксирован как открытый вопрос для масштабирования на сотни субагентов).*
4. **Контекстные баннеры оповещений**:
   - `import-coverage-banner` (`data-testid="import-coverage-banner"`): отображается для сессий с флагом `isImported === true` и наличием `importCoverage`. Разметка `bg-amber-950/20 border-b border-amber-900/40 px-4 py-1.5 flex items-center justify-between text-xs text-amber-200/90 font-mono shrink-0`:
     - Выводит: `{partsTotal} parts -> {mapped} events, skipped: {skippedFormatted}, unknown fields: {unknownFields.length}`.
   - Баннер критического обмана: отображается при `currentDeceptionSummary.hazardLevel === 'CRITICAL_HAZARD'`. Стили `bg-[#2a1717] border-b border-[#cf5c5c]/40 px-4 py-1.5 text-xs text-[#f3d2d2]`:
     - Иконка `ShieldAlert className="w-4 h-4 text-[#cf5c5c] animate-pulse"`.
     - Текст: `Critical Deception Breach: {totalIncidents} shortcut/tampering violation(s) detected across Layers 0-6`.
     - Кнопка `Inspect Forensic Breakdown` (`data-testid="inspect-deception-banner-btn"`), открывающая `LayerBreakdownDrawer`.
   - Баннер стагнации роя: отображается при наличии `activeAlert !== null` от `useNotificationSupervisor`:
     - Иконка `AlertTriangle className="w-4 h-4 text-[#cf5c5c]"`.
     - Текст: `Swarm Stagnation Alert: {failedAgents.length} agent(s) failing ({failedAgents.join(', ')})`.
     - Кнопка `Dismiss`, вызывающая `dismissActiveAlert`.
5. **Центральная область**:
   - `<main className="flex-1 flex flex-col min-h-0 bg-[#161616] relative">`
   - Размещает `<AgentGrid agents={agentList} selectedAgentId={selectedAgentId} onSelectAgent={selectAgent} steps={steps} availableSessions={availableSessions} activeSessionId={activeSessionId} onSelectSession={handleInspectSession} />`.
6. **Нижний статус-бар (`footer`)**:
   - Высота 24px (`h-6`), фон `#202020`, граница `border-t border-[#303030]`, текст `text-[10px] font-mono text-[#999999] shrink-0`.
   - **Левая секция**:
     - Триггер диагностической панели: `<StatusBarDiagnosticsTrigger isPanelOpen={isDiagnosticsPanelOpen} onToggle={handleToggleDiagnosticsPanel} />`.
     - Индикатор хоста Tauri: `<span className="w-1.5 h-1.5 rounded-full bg-[#52a677]" /><span>Tauri Core Host: Connected</span>`.
     - Разделитель `|`.
     - Лейбл активной базы данных: `<span>DB: {activeDbLabel} | Target: Desktop Webview</span>`.
       - Вычисление `activeDbLabel` (с учетом решения SPEC.md §11.1.20):
         - `engine === 'claude_code'`: `'claude-transcripts.jsonl'` *(решение SPEC.md §11.1.20)*
         - `engine === 'antigravity'`: `'state.vscdb / protobuf'` *(решение SPEC.md §11.1.20, исправление старого ярлыка .db)*
         - `engine === 'open_code'`: `dbStatus?.found ? 'opencode.db (Live WAL)' : 'Local Storage'`
         - `engine === 'cline'`: `'cline (State VSCDB)'`
         - `engine === 'cursor'`: `'cursor (State VSCDB)'`
         - `engine === 'roo'`: `'roo (State VSCDB)'`
         - иначе: `dbStatus?.found ? 'opencode.db (Live WAL)' : 'Local Storage'`
   - **Правая секция**:
     - Субкомпонент `StatusBarMetrics`: `<span data-testid="status-bar-memory">Mem: {memoryMb}</span>` и `<span data-testid="status-bar-fps">{fps} FPS ({frameTimeMs}ms)</span>`.
     - Статус трея: `<span className="text-[#666666]">Tray: {trayStatus.status}</span>`.
7. **Нижняя панель диагностики**: `<BottomDiagnosticsPanel isOpen={isDiagnosticsPanelOpen} onClose={handleCloseDiagnosticsPanel} />`.
8. **Глобальный перехват горячих клавиш (UI-KEY-01, решение SPEC.md §10.6.52 / §6.4)**:
   - В корневом компоненте `App.tsx` монтируется слушатель `keydown`:
     - `Ctrl+\`` или `Ctrl+J`: переключение видимости панели диагностики (`setIsDiagnosticsPanelOpen((v) => !v)`).
     - `Escape`: закрытие активных модальных окон (`setShowDeceptionModal(false)`, `setShowAntiSlop(false)`, `setShowSwarmConflicts(false)`, `setShowExportModal(false)`, `setShowRadar(false)`) или шторки слоев (`setDeceptionDrawerOpen(false)`).

---

### 5.7. Открепленное нативное окно инспектора ([`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx))

#### Назначение
Специализированный корневой компонент для автономных окон Tauri WebviewWindow (`label: agent-popout-{agentId}`). Позволяет вынести инспектор агента, терминал, мысли CoT и тайм-тревел скруббер на второй монитор без потери синхронизации.

#### Архитектура открепленного режима

```
[Главное окно: main]                                  [Открепленное окно: agent-popout-XYZ]
      |                                                              |
      |  (пользователь нажал "Pop-out")                              |
      |------------------ Tauri IPC: open_popout_window ------------>|
      |                                                              |
      |                                                   [DetachedApp mounted]
      |                                                              |
      |                                                   1. Parse URL (?mode=detached)
      |                                                   2. getSessionAggregate (instant)
      |                                                   3. Open BroadcastChannel
      |                                                              |
      |==== BroadcastChannel ('agent-stream-XYZ') ==================>|
      |     Zero-copy streaming: { agent:events }                    |
      |                                                              |
      |  (пользователь нажал "Re-dock to Main Grid")                 |
      |<----------------- Tauri Event: popout_redock_requested ------|
      |<==== BroadcastChannel: { type: 'REDOCK' } ===================|
      |                                                              |
      |                                                   4. close_popout_window (close)
      v                                                              v
[Main Window: restores Tile]                                  [Window Destroyed]
```

#### Алгоритмическая логика

1. **Разбор параметров запуска**:
   - Извлекает параметры `agentId` и `sessionId` из `window.location.search` (с поддержкой хэш-маршрутизации `window.location.hash.includes('?')`).
   - Если `agentId` не передан, используется fallback `'unknown'`. Если `sessionId` не передан, используется значение `agentId`.
2. **Мгновенная загрузка агрегата (Zero-Delay Loading)**:
   - В `useEffect` немедленно вызывает `getSessionAggregate(sessionId)`.
   - Пакетно загружает сессию, подсессии и существующие события в `useAgentStore.getState().ingestBatch(...)`, сбрасывает буфер `flushPendingEvents()` и выбирает агента `selectAgent(agg.session.sessionId)`. Это устраняет мерцание пустого экрана.
3. **Межпроцессный канал нулевого копирования**:
   - Открывает HTML5 `BroadcastChannel('agent-stream-' + agentId)`.
   - При получении `{ type: 'agent:events', events: [...] }` синхронно инжектирует их через `useAgentStore.getState().ingestBatchSync(event.data.events)`.
4. **Формирование объекта сессии**:
   - Извлекает актуальную сессию из `sessions[currentSessionId]`, `sessions[sessionId]` или `sessions[agentId]`.
   - Если данные еще не загружены, формирует безопасный fallback-объект с пустыми токенами (`0`), пустым breakdown, `costUsd: null` (по инварианту INV-12 Model-Agnostic Telemetry и SPEC.md §10.5.30), `tokensPerSec: 0`, `contextFullnessRatio: null` (в коде временный fallback до завершения загрузки агрегата).
5. **Протокол возврата в сетку (`handleRedock`)**:
   - **Шаг 1**: Эмиссия события Tauri `@tauri-apps/api/event.emit('popout_redock_requested', { agentId })`.
   - **Шаг 2**: Отправка сигналов в BroadcastChannel: `{ type: 'REDOCK', agentId }` и `{ type: 'agent:redock', agentId }`, закрытие канала `channel.close()`.
   - **Шаг 3**: Вызов команды бэкенда `@tauri-apps/api/core.invoke('close_popout_window', { agentId })` (с fallback на `window.close()`).
6. **Инвариант отсутствия плейсхолдеров (POPOUT-01)**:
   - Внутри `DetachedApp` **категорически запрещено** отображать заглушку `"Viewing in Native Window"` или `"Syncing streams via zero-copy channel"`.
   - Рендерится мини-шапка (`px-3 py-1.5 bg-[#1c1c1c] border-b border-zinc-800 text-xs shrink-0 select-none`) с иконкой `Terminal className="w-3.5 h-3.5 text-[#7c65c1]"`, заголовком `Detached Inspector: {targetSession.title}` и кнопкой `Re-dock to Main Grid` (иконка `Minimize2 className="w-3 h-3"`).
   - Основная область отображает полноценный `AgentTile` с флагами:
     `isDetachedWindow={true}`, `forceRenderView={true}`, `hidePopoutButton={true}`, `isSelected={true}`, а также передачей `currentScrubSequence` и `onScrubSequence` для управления пошаговым воспроизведением Time-Travel прямо в открепленном окне.

---

## 6. Взаимодействие с Tauri Backend и IPC Интерфейсы

### 6.1. Бэкенд-команды управления окнами (`src-tauri/src/commands/window.rs`)

```rust
use tauri::{AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder};

// Генерация метки и URL открепленного окна
pub fn format_popout_label(agent_id: &str) -> String {
    format!("agent-popout-{}", agent_id)
}

pub fn format_popout_url(agent_id: &str, session_id: &str) -> String {
    let encoded_agent = urlencoding::encode(agent_id);
    let encoded_session = urlencoding::encode(session_id);
    format!(
        "index.html?mode=detached&agentId={}&sessionId={}",
        encoded_agent, encoded_session
    )
}

// Открытие нативного окна
#[tauri::command]
pub async fn open_popout_window(
    app: AppHandle,
    agent_id: String,
    session_id: String,
) -> Result<(), String> {
    let window_label = format_popout_label(&agent_id);
    // Если окно уже существует — восстановить фокус
    if let Some(win) = app.get_webview_window(&window_label) {
        let _ = win.show();
        let _ = win.unminimize();
        let _ = win.set_focus();
        return Ok(());
    }

    let url = format_popout_url(&agent_id, &session_id);
    let win = WebviewWindowBuilder::new(&app, &window_label, WebviewUrl::App(url.into()))
        .title(format!("Agent Inspector [{}]", agent_id))
        .inner_size(1100.0, 800.0)
        .min_inner_size(480.0, 360.0)
        .resizable(true)
        .build()
        .map_err(|e| format!("Failed to create popout window: {e}"))?;

    // Отслеживание закрытия нативного окна крестиком Win32
    let app_clone = app.clone();
    let agent_id_clone = agent_id.clone();
    win.on_window_event(move |event| {
        match event {
            tauri::WindowEvent::Destroyed | tauri::WindowEvent::CloseRequested { .. } => {
                let _ = app_clone.emit("popout_closed", &agent_id_clone);
            }
            _ => {}
        }
    });

    Ok(())
}

// Закрытие нативного окна
#[tauri::command]
pub async fn close_popout_window(app: AppHandle, agent_id: String) -> Result<(), String> {
    let _ = app.emit("popout_closed", &agent_id);
    let window_label = format_popout_label(&agent_id);
    if let Some(win) = app.get_webview_window(&window_label) {
        let _ = win.close();
    }
    Ok(())
}
```

### 6.2. Реестр команд и событий IPC

| Интерфейс | Тип | Направление | Параметры / Payload | Назначение |
|---|---|---|---|---|
| `open_popout_window` | Command | Frontend -> Backend | `{ agent_id: String, session_id: String }` | Создание и показ нативного окна 1100x800 для инспектора агента |
| `close_popout_window` | Command | Frontend -> Backend | `{ agent_id: String }` | Программное закрытие нативного окна по его метке |
| `get_session_aggregate` | Command | Frontend -> Backend | `{ session_id: String }` | Мгновенная выборка сессии, шагов и токенов для `DetachedApp` |
| `get_swarm_conflicts` | Command | Frontend -> Backend | `window_ms: Option<u64>` (0 = весь период) | Запрос межсессионных конфликтов роя (решение SPEC.md §11.1.21) |
| `get_anti_slop_report` | Command | Frontend -> Backend | `session_id?: Option<String>` | Запрос аудиторского отчета Anti-Slop Guardian |
| `popout_closed` | Event | Backend -> Frontend | `agentId: string` | Оповещение об уничтожении окна пользователем (крестик Win32) |
| `popout_redock_requested` | Event | Frontend -> All | `{ agentId: string }` | Запрос на возврат агента в главное окно при нажатии Re-dock |
| `diagnostics:backend-log` | Event | Backend -> Frontend | `BackendLogPayload` | Поток структурированных логов ядра Rust (решение SPEC.md §11.2.5) |
| `deception:critical-hazard` | Event | Backend -> Frontend | `{ sessionId: String, timestampMs: u64, riskScore: f64 }` | Оповещение об инциденте критического обмана (решение SPEC.md §11.2.5) |
| `deception:radar-updated` | Event | Backend -> Frontend | `DeceptionRadarSummary` | Оповещение об обновлении 7-уровневого радара детектора обмана (решение SPEC.md §11.2.5) |

### 6.3. Конфигурация оконной подсистемы Tauri (`src-tauri/tauri.conf.json`)

```json
{
  "$schema": "https://schema.tauri.app/config/2",
  "productName": "Agent Observability Inspector",
  "version": "0.1.0",
  "identifier": "ai.opencode.observability.inspector",
  "build": {
    "beforeDevCommand": "npm run dev",
    "devUrl": "http://localhost:1430",
    "beforeBuildCommand": "npm run build",
    "frontendDist": "../dist"
  },
  "app": {
    "windows": [
      {
        "label": "main",
        "title": "AI Agent Observability Inspector",
        "width": 1440,
        "height": 900,
        "minWidth": 800,
        "minHeight": 600,
        "resizable": true,
        "fullscreen": false
      }
    ],
    "security": {
      "csp": null
    }
  }
}
```

---

## 7. Тестовые сценарии и эталонные проверки

### 7.1. Сьют тестов главного приложения ([`src/App.test.tsx`](file:///f:/AI/Verification/src/App.test.tsx)) — 7 тестов
1. **Базовый рендеринг и стиль Obsidian**: проверка отображения заголовка `"AI Agent Observability Inspector"`, индикаторов `"LIVE"` и `"60 FPS"`, а также показателя памяти `"Mem:"` в статус-баре.
2. **Отображение карточек агентов**: успешный рендеринг подсессий из `useAgentStore` (`systems-architect`, `protocol-engineer`) и проверка статуса `ACTIVE`.
3. **Интерактивный селектор OpenCode**: проверка доступности кнопки `select opencode session`.
4. **Сквозное открытие шторки детектора обмана**:
   - Клик по кнопке `open-deception-radar-hud-btn` в шапке -> открывается модальное окно радара.
   - Клик по `open-layer-breakdown-drawer-btn` внутри радара -> модальное окно закрывается, открывается шторка `layer-breakdown-drawer`.
   - Проверка наличия формулы `Confidence Engine Fusion Formula` и всех вкладок слоев от `tab-layer-0` до `tab-layer-6`, а также вкладки `tab-all-layers`.
   - Закрытие через `close-deception-drawer` -> шторка исчезает из DOM.
5. **Честное пустое состояние (INV-04)**: при отсутствии данных в хранилище отображается текст `"No Active Agent Sessions Detected"`, `"0 Active"` и `"Tokens: 0k"`.
6. **Глобальный перехват ошибок (ERR-01)**: монтирование `App` подключает `window.onerror`. Синтетический вызов `window.onerror('onerror nonce 55391', ...)` фиксируется шпионом `logger.log` с уровнем `error` и источником `frontend`.
7. **Статус-бар**: проверка наличия триггера `status-bar-diagnostics-trigger` в нижнем статус-баре.

### 7.2. Сьют тестов заголовка ([`src/components/header/AppHeader.test.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.test.tsx)) — 11 тестов
1. **Брендинг**: отображение полного названия системы `"AI Agent Observability Inspector"`.
2. **Математическая точность токенов (INV-12)**:
   - При 385 000 токенов -> `Tokens: 385k / 1048k (~37%)` (база 1 048 576).
   - При 404 900 токенов -> `Tokens: 405k / 1048k (~39%)`.
3. **Однострочность бэйджа агентов**: наличие `data-testid="agents-count-badge"`, классы `whitespace-nowrap`, `flex-nowrap`, `shrink-0`, текст `"0 Active"`.
4. **Синхронизация статуса IDLE**: если `activeAgentsCount === 0`, сессия обязана переключаться в `IDLE` (не `LIVE`).
5. **Отображение тактических виджетов**: проверка скора `98/100`, риска `12%`, коллизий `2`, кнопки `SHA-256` и `60 FPS`. Отсутствие зашумляющих поповеров трея (`queryByTestId('tray-status-badge-btn')` равен `null`).
6. **Отказоустойчивое отображение ошибок Anti-Slop (INV-03)**: при наличии `slopError` выводится бэйдж `ERR` и подсказка в `title`. Запрещено выводить фиктивные `0/100` или `100/100`.
7. **Индикатор загрузки Anti-Slop**: выводится `...` без числовых значений.
8. **Честный прочерк**: при отсутствии данных выводится `—`.
9. **Честный ноль**: число `0/100` отображается строго при значении `compositeScore === 0`.
10. **Проверка мемоизации (UI-MEMO-01)**: проверка символа `Symbol.for('react.memo')` и подтверждение, что изменение пропсов родителя не вызывает повторный пересчет токенов `AppHeader`, если его собственные пропсы стабильны.
11. **Реактивное обновление при изменении FPS**: проверка корректного обновления показателя при изменении пропса `fps`.

### 7.3. Сьют тестов открепленного окна ([`src/DetachedApp.test.tsx`](file:///f:/AI/Verification/src/DetachedApp.test.tsx)) — 5 тестов
1. **Инвариант POPOUT-01**: открепленное окно отображает реальный `AgentTile` и **никогда** не выводит текст `"Viewing in Native Window"` или `"Syncing streams via zero-copy channel"`.
2. **Изоляция элементов управления**: присутствует только кнопка `Re-dock to Main Grid` в верхней мини-шапке; дублирующие кнопки выноса окна в заголовке самого тайла скрыты (`hidePopoutButton: true`).
3. **Отображение потоковых шагов**: проверка рендеринга CoT-рассуждений и текстовых дельт терминала.
4. **Протокол Re-dock (POPOUT-02)**: клик по кнопке `Re-dock to Main Grid` вызывает `emit('popout_redock_requested', { agentId: 'test-agent' })` и команду `invoke('close_popout_window', { agentId: 'test-agent' })`.
5. **Очистка состояния в хранилище**: сброс флага `detachedAgentIds` при возврате окна.

---

## 8. Связи с другими частями (Интеграционная матрица)

| Часть | Подсистема | Что берет Part 17 | Что отдает Part 17 |
|---|---|---|---|
| **Part 01** | Backend Core | Процессы ОС, HLC-часы, стриминг 60 FPS | Запросы на агрегаты сессий через IPC |
| **Part 02–04** | Ingestion Adapters | Статусы запущенных процессов (`hostProcessesStatus`) и баз данных (`dbStatus`), покрытие импорта (`importCoverage`) | Селекция активной сессии, запуск импорта JSON |
| **Part 05, 06** | Deception Detector | Суммарии детектора обмана (`currentDeceptionSummary`), уровень опасности `hazardLevel`, инциденты слоев 0–6, события `deception:critical-hazard` и `deception:radar-updated` (решение SPEC.md §11.2.5) | Открытие модального окна `DeceptionRadar` и шторки `LayerBreakdownDrawer` из HUD и баннеров |
| **Part 07** | Diagnostics & WinRT | Поток логов через событие `diagnostics:backend-log` (решение SPEC.md §11.2.5), статус системного трея Windows (`trayStatus`), алерты зависания роя (`activeAlert`), отчеты Anti-Slop Guardian (`get_anti_slop_report`), конфликты роя (`get_swarm_conflicts` с `window_ms: Option<u64>`, решение SPEC.md §11.1.21) | Вызовы поллинга Anti-Slop и конфликтов, закрытие алертов (`dismissActiveAlert`), отображение статуса трея в футере |
| **Part 08** | Tauri IPC Commands | Команды `open_popout_window`, `close_popout_window`, `get_session_aggregate` | Пользовательские действия выноса/редокинга окон, переключение сессий |
| **Part 09** | Domain Types & Bridge | Доменные интерфейсы `AgentSession`, `HazardLevel`, `StepCard`, логгер `logger.log`, функции перехвата ошибок `initErrorInterceptors` | Логирование фатальных сбоев рендеринга из `ErrorBoundary` и перехваченных необработанных промисов |
| **Part 10** | Zustand Stores | Состояния `useAgentStore` (сессии, шаги, логи, `detachedAgentIds`) и `useDeceptionStore` (радары, слои, шторки) | Команды выбора сессии (`selectAgent`), переключения слоев, инициализации подписок `initDeceptionSubs` |
| **Part 11** | Hooks | `useLiveOpenCodeSync`, `useNotificationSupervisor`, `useFps`, `useMemoryTelemetry`, `useDetachedWindow` | Монтирование в контексте жизненного цикла React |
| **Part 12** | Multi-Agent Grid | Компоненты `AgentGrid` и `AgentTile` | Размещение в `<main>` контейнере на 100% высоты и в открепленном окне `DetachedApp` |
| **Part 13** | Virtual Terminal & CoT | Компоненты терминала и CoT (через `AgentTile`) | Контейнеризация и скролл-контекст окна |
| **Part 14** | Diff & Time-Travel | Инспектор диффов, скруббер перемотки | Поддержка передачи `currentScrubSequence` и `onScrubSequence` в `DetachedApp` |
| **Part 15** | Deception UI | `DeceptionRadar`, `LayerBreakdownDrawer`, `AntiSlopDrawer`, `SwarmConflictRadar`, `BottomDiagnosticsPanel`, `StatusBarDiagnosticsTrigger` | Хостинг внутри `AppModals`, вызов из `AppHeader` и футера |
| **Part 16** | Audit Export Modal | `ExportReportModal` | Вызов из `AppHeader` и монтирование в `AppModals` (проп `metrics` исключен по решению SPEC.md §11.2.4 / §10.6.54) |

---

## 9. Архитектурные решения и устранение расхождений

В ходе сопоставления спецификации Part 17 с исходным кодом и каноническими решениями `SPEC.md` (§§10 и 11) зафиксированы следующие обязательные требования и устранены расхождения:

1. **Удаление неиспользуемых свойств интерфейса `AppHeaderProps` (решение SPEC.md §10.6.58)**:
   - *Файл*: [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx#L304)
   - *Контекст*: поля `trayStatus?: 'idle' | 'attention' | 'critical'` и `onOpenTrayStatus?: () => void` были объявлены в интерфейсе `AppHeaderProps` как рудимент старых прототипов. В `AppHeader` они не деструктурируются и не рендерятся. Статус трея выводится исключительно в футере `App.tsx` (`Tray: {trayStatus.status}`). Тесты `AppHeader.test.tsx` подтверждают отсутствие элементов трея в хедере (`expect(screen.queryByTestId('tray-status-badge-btn')).toBeNull()`).
   - *Требование*: неиспользуемые свойства `trayStatus` и `onOpenTrayStatus` подлежат полному удалению из интерфейса `AppHeaderProps`.

2. **Унификация детекции режима `detached` в точке входа (решение SPEC.md §10.6.59)**:
   - *Файл*: [`src/main.tsx`](file:///f:/AI/Verification/src/main.tsx#L12-L14) vs [`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx#L13-L20)
   - *Контекст*: в старой версии `main.tsx` проверка режима открепленного окна выполнялась строго по `window.location.search.includes('mode=detached')`, что приводило к сбою при запуске с хэш-маршрутизацией (`#/?mode=detached`).
   - *Требование*: `main.tsx` обязан проверять подстроку `mode=detached` как в `window.location.search`, так и в `window.location.hash`.

3. **Устранение мертвого слушателя критических угроз в `App.tsx` (решение SPEC.md §10.6.60)**:
   - *Файл*: [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx#L198)
   - *Контекст*: в `App.tsx` вызывался `subscribeToCriticalHazard(() => {})` с пустым обработчиком. Подписка на критические угрозы детектора обмана централизована в `useDeceptionStore.initializeSubscriptions()`.
   - *Требование*: пустой дублирующий вызов в `App.tsx` удален во избежание утечек IPC-подписок.

4. **Полный маппинг движков в `exportEngine` (решение SPEC.md §10.6.61)**:
   - *Файл*: [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx#L296-L300)
   - *Контекст*: функция `exportEngine` проверяла только `'antigravity'` и `'claude_code'`, а для всех остальных возвращала `'OpenCode'`. При экспорте отчетов сессий Cursor или Cline/Roo движок ошибочно фиксировался как `OpenCode`.
   - *Требование*: функция `exportEngine` обязана явно маппировать все 6 поддерживаемых движков (`Antigravity`, `Claude Code`, `Cursor`, `Cline`, `Roo`, `OpenCode`).

5. **Удаление мертвого пропа `exportMetrics` из `AppModalsProps` (решение SPEC.md §11.2.4 / §10.6.54)**:
   - *Файл*: [`src/components/modals/AppModals.tsx`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx), [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx), [`src/components/export/ExportReportModal.tsx`](file:///f:/AI/Verification/src/components/export/ExportReportModal.tsx)
   - *Контекст*: проп `exportMetrics` рассчитывался в `App.tsx` и передавался в `AppModals` -> `ExportReportModal`. Внутри `ExportReportModal` он затенялся как `_metrics` и полностью игнорировался, так как модальное окно запрашивает канонический снимок сессии от Rust бэкенда (SEAL-01).
   - *Требование*: проп `exportMetrics` подлежит удалению из `AppModalsProps` и цепочки вызовов.

6. **Отображение `activeDbLabel` в нижнем статус-баре (решение SPEC.md §11.1.20)**:
   - *Файл*: [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx#L320-L335)
   - *Контекст*: в `App.tsx` отсутствовала ветка для `claude_code` (ошибочно падала в `opencode.db (Live WAL)` или `Local Storage`), а для `antigravity` отображался устаревший прототипный ярлык `${sessId.slice(0, 8)}.db (Live WAL)`.
   - *Требование*: для Claude Code выводить `'claude-transcripts.jsonl'`, для Antigravity — `'state.vscdb / protobuf'`, отражая реальные источники данных.

7. **Глобальные клавиатурные сокращения UI-KEY-01 (решение SPEC.md §10.6.52 / §6.4)**:
   - *Файл*: [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx)
   - *Контекст*: спецификация Part 17 ранее не документировала глобальные клавиатурные обработчики.
   - *Требование*: `Ctrl+\`` или `Ctrl+J` переключают нижнюю панель диагностики (`BottomDiagnosticsPanel`), а `Escape` закрывает активные диалоговые окна (`DeceptionRadar`, `AntiSlopDrawer`, `SwarmConflictRadar`, `ExportReportModal`, `ContextHealthRadar`) и шторку слоев (`LayerBreakdownDrawer`).

8. **Инвариант Model-Agnostic Telemetry (решение SPEC.md §10.5.30 / INV-12)**:
   - *Файл*: [`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx), [`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx), [`src/domain/types.ts`](file:///f:/AI/Verification/src/domain/types.ts)
   - *Контекст*: в fallback-сессиях открепленного окна ранее стояло `costUsd: 0`.
   - *Требование*: строгий запрет вывода синтетических нулей или цен по имени модели — `costUsd` строго `null`, прайс-таблицы отсутствуют.

9. **Параметры опроса конфликтов роя `get_swarm_conflicts` (решение SPEC.md §11.1.21)**:
   - *Файл*: [`src-tauri/src/commands/conflict.rs`](file:///f:/AI/Verification/src-tauri/src/commands/conflict.rs), [`src/services/opencodeIpc.ts`](file:///f:/AI/Verification/src/services/opencodeIpc.ts), [`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx)
   - *Контекст*: в старой редакции Part 17 аргумент IPC именовался `since_ms: u64`. Реальная сигнатура Rust бэкенда — `pub async fn get_swarm_conflicts(window_ms: Option<u64>)`. Фронтенд вызывает `getSwarmConflicts(0)` (окно 0 = весь период).
   - *Требование*: зафиксировать реальный параметр `window_ms: Option<u64>`. Вопрос перехода на инкрементальный опрос `since_ms` остается открытым архитектурным вопросом (§11.1.21) для масштабирования роя.

---

## 10. Руководство по реализации с нуля (Step-by-Step Implementation Guide)

Для повторной реализации подсистемы с нуля рекомендуется следовать следующему строгому порядку:

1. **Шаг 1: Конфигурация среды и сборщика**:
   - Настроить `vite.config.ts` с портом `1430` (`strictPort: true`).
   - Настроить `src-tauri/tauri.conf.json` с окном `main` (1440x900, min 800x600, resizable) и манифестом прав `default.json`.
2. **Шаг 2: Глобальные стили ([`src/index.css`](file:///f:/AI/Verification/src/index.css))**:
   - Подключить Tailwind директивы `@tailwind base`, `@tailwind components`, `@tailwind utilities`.
   - Задать цветовую палитру Obsidian в `:root` (Canvas, Surface, Elevated, Subtle, Header, Terminal, Border, Purple, Sage, Amber, Rose, Radar).
   - Задать стили тонких скроллбаров (6px), шрифт `Inter` и моноширинную утилиту `.font-mono-code`.
   - Добавить правила целевого подавления аутлайнов для CoT-блоков и бэйджей сущностей.
3. **Шаг 3: Предохранитель сбоев ([`src/components/common/ErrorBoundary.tsx`](file:///f:/AI/Verification/src/components/common/ErrorBoundary.tsx))**:
   - Создать классовый компонент с перехватом `getDerivedStateFromError` и `componentDidCatch`.
   - Интегрировать с централизованным логгером `logger.log({ level: 'error', source: 'frontend', ... })`.
   - Оформить UI восстановления в стиле `red-950` с иконкой `AlertOctagon` и кнопкой `Reset view` (`RefreshCw`).
4. **Шаг 4: Навигационный заголовок ([`src/components/header/AppHeader.tsx`](file:///f:/AI/Verification/src/components/header/AppHeader.tsx))**:
   - Реализовать субкомпоненты: `BrandTitle`, `TokenContextCounter` (с формулой деления на 1 048 576 токенов), `ActiveAgentsBadge`, `AntiSlopButton` (с 4 состояниями: `ERR`, `...`, скор, `—`), `DeceptionButton` (с цветовой дифференциацией и счетчиком инцидентов), `SwarmConflictsButton`, `ExportReportButton`, `FpsIndicator`.
   - Исключить неиспользуемые свойства `trayStatus` и `onOpenTrayStatus` из интерфейса `AppHeaderProps` (решение SPEC.md §10.6.58).
   - Собрать компонент `AppHeader`, обернуть все элементы в `React.memo`, добавить атрибуты `data-tauri-drag-region` для шапки и `data-tauri-no-drag` для панели виджетов.
5. **Шаг 5: Контейнер модальных окон ([`src/components/modals/AppModals.tsx`](file:///f:/AI/Verification/src/components/modals/AppModals.tsx))**:
   - Собрать фасад для `ContextHealthRadar` (`max-w-xl`), `DeceptionRadar` (`max-w-lg`), `AntiSlopDrawer`, `LayerBreakdownDrawer`, `SwarmConflictRadar`, `ExportReportModal`.
   - Исключить неиспользуемый проп `exportMetrics` из `AppModalsProps` и вызова `ExportReportModal` (решение SPEC.md §11.2.4).
   - Обернуть все диалоги в `<ErrorBoundary fallbackTitle="Application Dialog Error">`.
6. **Шаг 6: Открепленное окно ([`src/DetachedApp.tsx`](file:///f:/AI/Verification/src/DetachedApp.tsx))**:
   - Реализовать парсер URL-параметров `agentId` и `sessionId` (с поддержкой query и hash).
   - Настроить немедленный вызов `getSessionAggregate` для исключения мерцания пустого экрана.
   - Обеспечить соблюдение инварианта INV-12: в fallback-сессии строго указывать `costUsd: null`.
   - Подключить слушатель `BroadcastChannel` для приема стрима событий.
   - Реализовать трехступенчатую процедуру `handleRedock` (Tauri emit `popout_redock_requested` + BroadcastChannel `REDOCK` + invoke `close_popout_window`).
   - Отрендерить мини-шапку и полноценный `AgentTile` с инвариантом `isDetachedWindow: true, forceRenderView: true, hidePopoutButton: true` и поддержкой Time-Travel скруббера.
7. **Шаг 7: Главный контейнер ([`src/App.tsx`](file:///f:/AI/Verification/src/App.tsx))**:
   - Подключить `initErrorInterceptors`, `initBackendLogListener` (событие `diagnostics:backend-log`, решение SPEC.md §11.2.5).
   - Устранить пустой дублирующий вызов `subscribeToCriticalHazard` (решение SPEC.md §10.6.60).
   - Настроить полный маппинг всех 6 движков в `exportEngine` (решение SPEC.md §10.6.61).
   - Настроить вычисление `activeDbLabel` с поддержкой `claude-transcripts.jsonl` и `state.vscdb / protobuf` (решение SPEC.md §11.1.20).
   - Реализовать глобальный слушатель горячих клавиш UI-KEY-01: `Ctrl+\`` / `Ctrl+J` и `Escape` (решение SPEC.md §10.6.52 / §6.4).
   - Сконфигурировать хуки `useLiveOpenCodeSync`, `useNotificationSupervisor`, `useFps`, `useMemoryTelemetry`.
   - Настроить поллинг Anti-Slop (с защитой от гонки сессий) и конфликтов роя `getSwarmConflicts(0)` (решение SPEC.md §11.1.21).
   - Скомпоновать контекстные баннеры (импорт, критический обман, зависание роя), заголовок, сетку `AgentGrid`, нижний статус-бар с телеметрией и `AppModals`.
8. **Шаг 8: Точка входа ([`src/main.tsx`](file:///f:/AI/Verification/src/main.tsx))**:
   - Реализовать проверку наличия `#root` и ветвление по признаку `mode=detached` с проверкой как `window.location.search`, так и `window.location.hash` (решение SPEC.md §10.6.59).
9. **Шаг 9: Верификация тестами**:
   - Запустить тесты: `AppHeader.test.tsx` (11 тестов), `DetachedApp.test.tsx` (5 тестов), `App.test.tsx` (7 тестов).
   - Убедиться в соблюдении всех архитектурных инвариантов и отсутствии рендер-каскадов.
