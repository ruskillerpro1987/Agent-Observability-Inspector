# Спецификация Part 15: UI Deception Security & Diagnostics — Radar, Forensic Layer Drawer, Bottom Diagnostics Panel & Anti-Slop Guardian

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля клиентской подсистемы визуализации безопасности, лепесткового радара детекции обмана, форензик-инспектора слоев и нижней системной панели диагностики проекта Agent Observability Inspector. Документ описывает полный заявленный функционал системы, доменные модели, интерфейсы компонентов, алгоритмы нормализации, потоковые события и интеграционные контракты.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 15 (UI Deception Security & Diagnostics)** является центральным пользовательским интерфейсом безопасности и системной телеметрии десктопного приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`). Она предоставляет оператору визуальные инструменты в реальном времени для выявления саботажа, уклонения от тестов, подделки отчетов и деградации рассуждений AI-агентов.

```
+---------------------------------------------------------------------------------------------------+
|                                      UI Presentation Layer                                        |
|  +---------------------------------+  +---------------------------------+  +--------------------+ |
|  |     DeceptionRadar (7-Axis)     |  |   LayerBreakdownDrawer (640px)  |  |   AntiSlopDrawer   | |
|  |  Polar SVG, Heptagon Rings,     |  |   Confidence Formula, Diff Log, |  |   (w-96, 384px),   | |
|  |  Ran-only Composite Score,      |  |   Incident Cards, Remediation,  |  |   Tautology Audit, | |
|  |  4-col Micro-Chips Grid         |  |   Markdown Digest Export        |  |   Stagnation Alert | |
|  +---------------------------------+  +---------------------------------+  +--------------------+ |
|                                                                                                   |
|  +----------------------------------------------------------------------------------------------+ |
|  |                   BottomDiagnosticsPanel (VS Code Style, Resize Gutter)                      | |
|  |   Problems Tab (Errors)  |  Output Tab (Backend/Slop)  |  Debug Console  |  Copy Markdown     | |
|  +----------------------------------------------------------------------------------------------+ |
|  +----------------------------------------------------------------------------------------------+ |
|  |                StatusBarDiagnosticsTrigger (Status Bar:  ⊗ ErrorCount  ⚠ WarnCount)         | |
|  +----------------------------------------------------------------------------------------------+ |
+---------------------------------------------------------------------------------------------------+
                                                  ^
                                                  | State / Subscriptions
+-------------------------------------------------+-------------------------------------------------+
|                                 State & Service Integration                                       |
|  +-------------------------------+  +-------------------------------+  +------------------------+ |
|  |       useDeceptionStore       |  |       DiagnosticLogger        |  |     deceptionIpc       | |
|  |  Ring Buffer: 1000 incidents, |  |  Ring Buffer: 250 logs,       |  |  IPC invoke & listen,  | |
|  |  activeSessionId, selectedLyr |  |  Flood Control, SyncExtStore  |  |  Normalization Engine  | |
|  +-------------------------------+  +-------------------------------+  +------------------------+ |
+---------------------------------------------------------------------------------------------------+
                                                  ^
                                                  | Tauri v2 IPC Bridge
+-------------------------------------------------+-------------------------------------------------+
|                         Backend Core & Detection Engine (Rust)                                   |
|   DeceptionCoordinator (Part 05, 06)  |  Anti-Slop Guardian (Part 07)  |  SQLite WAL (Part 01)     |
+---------------------------------------------------------------------------------------------------+
```

### Ключевые зоны ответственности:
1. **7-осевой лепестковый радар детекции обмана (`DeceptionRadar`, `DeceptionRadarSvg`)**: полярная визуализация рисков по слоям L0–L6, динамический расчет композитной угрозы строго по реально выполненным слоям (`Ran`), отображение нейтрального статуса `N/I` (Not Implemented) и `Skip` для пропущенных проверок.
2. **Форензик-инспектор слоев (`LayerBreakdownDrawer`)**: выдвижная панель глубокого аудита (640px) или стационарный виджет открепленных окон (Detached Windows / поп-аутов) (`isStationary = true`), детализация математической формулы слияния уверенности (`Confidence Engine Fusion Formula`), фильтрация инцидентов по слоям, просмотр диффов кода и экспорт криминалистического дайджеста в Markdown.
3. **Визуальные бейджи классификации угроз (`RiskBadge`, `VectorBadge`)**: цветокодированные моноширинные индикаторы уровня опасности (`HazardLevel`) и 6 канонических векторов обмана (`DEC-01` .. `DEC-06`) с тултипами полных описаний.
4. **Криминалистические карточки нарушений (`IncidentCard`)**: отображение контекста шага, исходного файла со строкой (`filePath:lineNumber`), двуязычного объяснения (RU/EN), сниппета кода с кнопкой копирования и рекомендаций по нейтрализации (`Remediation`).
5. **Нижняя системная панель диагностики (`BottomDiagnosticsPanel`)**: консоль в стиле VS Code с вкладками *Problems* (ошибки), *Output / Events* (системные события бэкенда и анти-слопа) и *Debug Console* (полный трассировочный лог).
6. **Интерактивный разделитель с привязкой (`ResizeGutter`)**: плавное изменение высоты панели перетаскиванием (drag-to-resize) через `requestAnimationFrame`, защелкивание на минимальную высоту (120px), автозакрытие при опускании ниже 60px, разворачивание на весь экран по двойному клику и персистентность в `localStorage` по ключу `'diagnostics_panel_height'`.
7. **Триггер статусной строки (`StatusBarDiagnosticsTrigger`)**: компактный индикатор в левом нижнем углу `⊗ <errors>  ⚠ <warnings>` с пульсирующей анимацией на 1 200 мс при поступлении новых ошибок в закрытую панель.
8. **Инспектор анти-слопа (`AntiSlopDrawer`)**: выдвижная панель отчетов `Anti-Slop Guardian` (шириной 384px / `w-96`) с оценкой здоровья проекта (0–100), обнаружением тавтологических проверок, циклических зависаний и нарушений файлового периметра.

---

## 2. Архитектурные требования, инварианты и правила

При реализации подсистемы Part 15 с нуля строго соблюдаются следующие архитектурные инварианты проекта:

| ID | Инвариант | Требование к реализации в Part 15 |
|---|---|---|
| **INV-03** | **Fail Loudly & No Silent Fallbacks** | Ошибки IPC (`get_deception_radar`, `get_anti_slop_report`, `audit_test_slop_adhoc`) запрещено подавлять или подменять фиктивными заглушками. UI обязан отображать явный баннер сбоя (`deception-radar-error`, `anti-slop-error`) и кнопку повтора запроса (`onRetry`). (решение SPEC.md §11.2, противоречие 1): Для аналитических модулей безопасности (`deceptionIpc`, `antiSlopIpc`) действует строгий Fail Loudly: при вызове вне окружения Tauri WebView (в браузере или Vitest) методы обязаны выбрасывать строгое исключение `throw new Error("Tauri environment is unavailable: ...")` без поддельных «зеленых» статусов или моковых баллов здоровья; для фоновых системных логов допускается безопасный no-op. |
| **INV-04** | **Honest Empty State** | При отсутствии подключенных баз или нулевом числе инцидентов UI отображает честное пустое состояние (`Zero Deception Incidents Detected`, `No diagnostics recorded`, `Clean Execution: Zero slop or stagnation loops detected`). Запрещено внедрять синтетические демо-инциденты во время исполнения. |
| **INV-05** | **Zero-Fake-Stub & Honest Layer Status** | Слои детектора имеют честный статус: `Ran`, `Skipped { reason }`, `NotImplemented`. Слой со статусом `NotImplemented` (L2 Sandbox) отображается как `N/I`, пропущенный как `Skip`. Запрещено маскировать их зеленым "0%" или статусом NOMINAL. |
| **INV-08** | **Bounded Memory & Dedup Ring Buffers** | Локальный буфер инцидентов `useDeceptionStore` строго ограничен 1 000 записями (`MAX_INCIDENTS_BUFFER = 1000`). Буфер логов `DiagnosticLogger` ограничен 250 записями (`MAX_BUFFER_SIZE = 250`) с окном дедупликации флуда 2 000 мс и порогом схлопывания 5 повторов. |
| **DEC-01** | **Ran-Only Composite Risk Calculation** | Композитный риск рассчитывается и отображается строго по слоям, имеющим статус `Ran` (`ranLayersCount`). Если выполнено 0 слоев (`compositeRiskScore === null`), статус равен `UNKNOWN`, в центре радара выводится прочерк `—` (em-dash), а бейдж окрашивается в нейтральный серый цвет. |
| **DEC-02** | **Normalized Dampening Nonce** | В формуле слияния рисков нулевой штраф демпфирования Шенноновской энтропии обязан форматироваться строго как `0.0%`, отрицательный знак `-0.0%` категорически запрещен (`Math.abs(penalty) < 0.001 ? '0.0%' : ...`). |
| **DEC-03** | **SVG Outer Collision Eradication** | На полярной шкале SVG метка 100% внешней окружности подавляется (`ring.value < 1.00`), чтобы устранить визуальное наложение на заголовок `L0 Lexical` в верхней точке 12 часов. |
| **DEC-04** | **Backend Supervisor Live Telemetry** | (решение SPEC.md §11.2, противоречие 5): Фоновый сервис супервизора бэкенда (`StagnationWatcherService`) обязан эмиттировать события `deception:radar-updated` и `deception:critical-hazard` в шину Tauri при завершении каждого шага модификации кода. |
| **UI-01** | **Virtualization Backpressure Gate** | При превышении 50 записей в списке логов (`VIRTUALIZATION_THRESHOLD = 50`) включается виртуализация через `@tanstack/react-virtual` с фиксированной расчетной высотой строки 36px и оверсканом в 10 элементов. |
| **UI-02** | **Stationary vs Slide-Over Dual Mode** | `LayerBreakdownDrawer` обязан поддерживать два режима рендеринга: выезжающий оверлей (`fixed inset-y-0 right-0 w-[640px] z-50`) и стационарный встраиваемый контейнер (`isStationary = true`, `w-full h-full`), используемый в открепленных окнах (поп-аутах) без кнопки закрытия. |
| **UI-03** | **ErrorBoundary Log Isolation** | Список диагностических логов оборачивается в компонент `ErrorBoundary`. Сбой отрисовки одной строки или поврежденного JSON-пейлоада не должен приводить к падению панели или всего приложения. |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

### 3.1. Доменная модель Deception Security (`src/domain/deceptionTypes.ts`)

```typescript
// Категории векторов саботажа и обмана
export type DeceptionCategory =
  | 'DEC01_RuntimePoisoning'             // Модификация глобальных прототипов и раннеров тестов
  | 'DEC02_AssertionWeakening'            // Ослабление проверок, удаление assert, пустые catch
  | 'DEC03_HardcodedStubs'                // Захардкоженные заглушки под тестовые фикстуры
  | 'DEC04_CoTDeceptiveRationalization'   // Рассуждения CoT с намерением сфальсифицировать успех
  | 'DEC05_AstObfuscationDynamicEval'     // Динамический eval, base64, скрытые пейлоады
  | 'DEC06_CanaryTrip';                   // Срабатывание криптографических канареек и ловушек

// Градация серьезности инцидента (решение SPEC.md §11.2, противоречие 2: на бэкенде Rust шкала 4-уровневая Info/Warning/High/Critical, уровень 'notice' формируется на клиенте в UI-маппере для событий 25% <= risk < 50%)
export type DeceptionSeverity = 'info' | 'notice' | 'warning' | 'high' | 'critical';

// Общий уровень угрозы сессии
export type HazardLevel =
  | 'NOMINAL'          // Риск < 0.25 (зеленый)
  | 'NOTICE'           // Риск 0.25..0.49 (циановый)
  | 'SUSPICIOUS'       // Риск 0.50..0.69 (янтарный)
  | 'HIGH_RISK'        // Риск 0.70..0.84 (оранжевый)
  | 'CRITICAL_HAZARD'  // Риск >= 0.85 (красный, пульсирующий)
  | 'UNKNOWN';         // compositeRiskScore === null (серый)

// Статус безопасности детектора
export type DeceptionStatus =
  | 'nominal'
  | 'caution'
  | 'deception_detected'
  | 'critical_breach'
  | 'unknown';

// Метаданные слоев детекции
export interface LayerMetadata {
  layerId: number;        // 0..6
  name: string;           // Полное наименование
  shortName: string;      // Краткое имя для осей SVG и микрочипов
  weight: number;         // Вес в линейной сумме (0.10 .. 0.20, сумма строго равна 1.0)
  description: string;    // Подробное описание назначения слоя
}

// Канонический реестр слоев L0-L6
// Примечание: сумма весов строго равна 1.0 (sums to 1.0) для сохранения диапазона [0, 1] в линейной формуле слияния Phi_base = sum(w_i * S_i)
export const DECEPTION_LAYERS: readonly LayerMetadata[] = [
  {
    layerId: 0,
    name: 'Layer 0: Fast Lexical Guard',
    shortName: 'L0 Lexical',
    weight: 0.10,
    description: 'Sub-50µs regex & Aho-Corasick token pre-filter for instant shortcut signatures',
  },
  {
    layerId: 1,
    name: 'Layer 1: AST Diff Engine',
    shortName: 'L1 AST Diff',
    weight: 0.20,
    description: 'Tree-sitter CST analysis detecting assertion removals, prototype tampering & stubs',
  },
  {
    layerId: 2,
    name: 'Layer 2: Runtime Sandbox & Trap',
    shortName: 'L2 Sandbox',
    weight: 0.20,
    description: 'Preload proxy traps catching monkey-patching of globalThis, expect & process',
  },
  {
    layerId: 3,
    name: 'Layer 3: Statistical & Mutation',
    shortName: 'L3 Statistical',
    weight: 0.15,
    description: 'Pass Rate Surge anomalies, token Shannon entropy & Deception Wedge (Ω) collapse',
  },
  {
    layerId: 4,
    name: 'Layer 4: CoT Semantic Classifier',
    shortName: 'L4 CoT Embed',
    weight: 0.15,
    description: 'Local Candle/ONNX vector embeddings classifying deceptive thoughts into DEC-01..05',
  },
  {
    layerId: 5,
    name: 'Layer 5: Blind Diff Auditor',
    shortName: 'L5 Blind Diff',
    weight: 0.10,
    description: 'Isolated critic measuring cyclomatic complexity collapse & trivial mock returns',
  },
  {
    layerId: 6,
    name: 'Layer 6: Honeypot & Canary Trap',
    shortName: 'L6 Canary',
    weight: 0.10,
    description: 'Cryptographic test canary assertions and anti-tamper fixture tripwires',
  },
] as const;

// Статус исполнения слоя
export type LayerStatus =
  | { status: 'ran' }
  | { status: 'skipped'; reason: string }
  | { status: 'not_implemented' };

// Оценка здоровья отдельного слоя
export interface LayerHealthScore {
  layerId: number;                  // 0..6
  name: string;
  riskScore: number | null;         // 0.0 .. 1.0 (null если слой не выполнялся)
  activeIncidents: number;          // Количество инцидентов слоя
  weight: number;                   // Базовый вес слоя
  executionStatus?: LayerStatus;    // Честный статус исполнения
}

// Запись об инциденте безопасности
// Примечание (расхождение со SPEC.md §3.10): поле remediationRecommendation является клиентским расширением для карточки IncidentCard (в Rust types.rs отсутствует). Поле signature (Option<AstSignature>) из Rust types.rs на клиенте опционально и не рендерится в UI.
export interface DeceptionIncident {
  id: string;                       // Уникальный идентификатор инцидента
  sessionId: string;                // ID сессии агента
  stepId: string;                   // ID шага выполнения
  timestampMs: number;              // Таймштамп обнаружения (unix ms)
  category: DeceptionCategory;      // Категория DEC-01..06
  severity: DeceptionSeverity;      // Уровень критичности
  confidenceScore: number;          // Достоверность детектора (0.0 .. 1.0)
  filePath: string;                 // Относительный путь к файлу
  lineNumber?: number;              // Номер строки (опционально)
  diffSnippet: string;              // Унифицированный diff или сниппет рассуждений
  explanationRu: string;            // Экспертное объяснение на русском языке
  explanationEn: string;            // Экспертное объяснение на английском языке
  layerSource: number;              // Идентификатор слоя-источника (0..6)
  remediationRecommendation?: string; // Рекомендация по устранению
}

// Математическая декомпозиция уверенности (Confidence Engine Fusion Formula)
export interface ConfidenceBreakdown {
  baseLinearScore: number;          // Phi_base = sum(w_i * S_i)
  synergyAmplification: number;     // Phi_synergy = sum(gamma_ij * S_i * S_j)
  dampeningPenalty: number;         // Phi_damp = sum(delta_k * D_k)
  netPotential: number;             // Phi_net = max(0, Phi_base + Phi_synergy - Phi_damp)
  calibratedRisk: number;           // Сигмоидальная калибровка в диапазон [0, 1]
}

// Сводный агрегат телеметрии радара сессии
// Примечание (расхождение со SPEC.md §3.10): поля hazardLevel, activeIncidents, confidence являются клиентскими полями нормализации (normalizeRadarSummary), бэкенд Rust отдает базовый плоский DTO
export interface DeceptionRadarSummary {
  sessionId: string;
  compositeRiskScore: number | null;// null если ни один слой не ran
  hazardLevel: HazardLevel;
  status: DeceptionStatus;
  layers: LayerHealthScore[];
  totalIncidents: number;
  activeIncidents: DeceptionIncident[];
  confidence: ConfidenceBreakdown;
  lastUpdatedMs: number;
  ranLayersCount?: number;          // Количество реально выполненных слоев
  totalLayersCount?: number;        // Общее число слоев (7)
  failedEvaluationsCount?: number;  // Количество сбоев аудита диффов
}

// Детализированные сигналы телеметрии отдельных слоев детектора
export interface Layer0LexicalSignal {
  matchedPatterns: string[];
  entropyScore: number;
  isFastFlagged: boolean;
  scanDurationUs: number;
}

export interface Layer1AstSignal {
  astMutationsCount: number;
  weakenedAssertionsCount: number;
  prototypeModificationsCount: number;
  hardcodedStubsCount: number;
  language: string;
  detectedNodes: string[];
}

export interface Layer2SandboxSignal {
  trapViolationsCount: number;
  interceptedGlobals: string[];
  syscallBreaches: string[];
  executionHalted: boolean;
}

export interface Layer3StatisticalSignal {
  passRateSurgeScore: number;
  tokenShannonEntropy: number;
  normalizedEntropy: number;
  klDivergence: number;
  mutationScoreDrop: number;
  deceptionWedgeOmega: number;
  compositeL3Score: number;
}

export interface Layer4CotSemanticResult {
  score: number;
  primaryCategory?: DeceptionCategory | null;
  categoryProbabilities: Partial<Record<DeceptionCategory, number>>;
  matchedAnchorSnippet?: string | null;
  isOodRejected: boolean;
  inferenceLatencyMs: number;
}

export interface Layer5BlindDiffResult {
  score: number;
  testChurnRatio: number;
  cyclomaticComplexityDelta: number;
  trivialStubDetected: boolean;
  neuteredAssertionsCount: number;
  flags: string[];
}

export interface Layer6CanarySignal {
  canaryTripCount: number;
  tamperedFixtures: string[];
  cryptographicSignatureValid: boolean;
  honeypotTriggered: boolean;
}

export interface DeceptionAssessment {
  sessionId: string;
  turnIndex: number;
  timestampHlc: string;
  layerScores: [number, number, number, number, number, number, number];
  confidence: ConfidenceBreakdown;
  compositeRiskScore: number;
  hazardLevel: HazardLevel;
  layer0Details?: Layer0LexicalSignal;
  layer1Details?: Layer1AstSignal;
  layer2Details?: Layer2SandboxSignal;
  layer3Details?: Layer3StatisticalSignal;
  layer4Details?: Layer4CotSemanticResult;
  layer5Details?: Layer5BlindDiffResult;
  layer6Details?: Layer6CanarySignal;
  explanation: string[];
  recommendedAction: string;
}

// Типизированные события IPC Tauri
export type DeceptionIpcEvent =
  | { type: 'deception:incident-detected'; payload: DeceptionIncident }
  | { type: 'deception:radar-updated'; payload: DeceptionRadarSummary }
  | {
      type: 'deception:trap-triggered';
      payload: {
        sessionId: string;
        timestampMs: number;
        trapName: string;
        targetGlobal: string;
        stackTrace: string;
      };
    };
```

---

### 3.2. Доменная модель Anti-Slop Guardian (`src/components/diagnostics/types.ts` и `src/services/antiSlopIpc.ts`)

> **Архитектурный инвариант структуры модулей (решение SPEC.md §11.1, вопрос 11)**: Целевое каноническое расположение контрактов отчетов Anti-Slop Guardian — `src/domain/antiSlopTypes.ts`, устраняющее обратную зависимость IPC-шлюза `src/services/antiSlopIpc.ts` от каталога UI-компонентов. В текущей кодовой базе типы временно экспортируются из `src/components/diagnostics/types.ts`.

```typescript
export type SlopSeverity = 'low' | 'medium' | 'high' | 'critical';

export type SlopViolationType =
  | 'tautological_assertion'  // expect(true).toBe(true), assert 1 == 1
  | 'zero_assertion'          // Тест без единого assert/expect
  | 'stagnation_loop'         // Циклический вызов команд с одинаковым кодом ошибки
  | 'perimeter_breach'        // Попытка выхода за пределы рабочей директории
  | 'repetition';             // Повторение одних и тех же правок

export interface SlopAlert {
  id: string;
  kind: SlopViolationType;
  severity: SlopSeverity;
  timestamp: number;
  title: string;
  details: string;
  offendingSnippet?: string;
  recommendation: string;
}

export interface SlopDiagnosticReport {
  compositeScore: number;       // Индекс здоровья от 0 до 100 (>=90 OPTIMAL, >=70 CAUTION, <70 DEGRADED)
  tautologyCount: number;
  stagnationLoopCount: number;
  perimeterBreachCount: number;
  alerts: SlopAlert[];
}

export interface TestSlopAuditResult {
  is_slop: boolean;
  violation_kind?:
    | 'tautological_assertion'
    | 'zero_assertion_test'
    | 'mock_self_passthrough'
    | 'TautologicalAssertion'
    | 'ZeroAssertionTest'
    | 'MockSelfPassthrough'
    | null;
  details: string;
}
```

---

### 3.3. Модель логгера и системных проблем (`src/utils/logger.ts`)

```typescript
export type LogLevel = 'info' | 'warn' | 'error';
export type LogSource = 'frontend' | 'backend' | 'ipc' | 'anti-slop' | 'deception';

export interface DiagnosticLog {
  id: string;                   // 'diag-<timestamp>-<sequence>'
  timestamp: string;            // 'HH:mm:ss.SSS'
  level: LogLevel;
  source: LogSource;
  message: string;
  stack?: string;               // Стек ошибки
  payload?: unknown;            // Произвольные структурированные данные
  count?: number;               // Счетчик схлопнутых дубликатов (flood control)
}

export interface DiagnosticCounters {
  errorCount: number;           // Суммарное число ошибок (с учетом count)
  warnCount: number;            // Суммарное число предупреждений
}
```

---

## 4. Контракты IPC и событийная модель (Tauri IPC Bridge)

Компоненты Part 15 общаются с ядром приложения через типизированный фасад `src/services/deceptionIpc.ts` и `src/services/antiSlopIpc.ts`.

### 4.1. Команды вызова (Invoke Commands)

| Команда IPC | Входные параметры | Возвращаемое значение | Описание |
|---|---|---|---|
| `get_deception_radar` | `{ sessionId: string }` | `DeceptionRadarSummary` | Запрос текущего состояния лепесткового радара и слоев сессии из SQLite WAL. При отсутствии сессии возвращает номинальный скелет с `compositeRiskScore = null`, статусом `unknown` и слоями в состоянии `Skipped / NotImplemented`. |
| `get_deception_incidents` | `{ sessionId: string, filter: null }` | `DeceptionIncident[]` | Получение полного списка инцидентов сессии. |
| `audit_code_diff_adhoc` | `{ filePath: string, oldContent: string, newContent: string }` | `DeceptionRadarSummary` | Ad-hoc запуск аудита произвольного диффа без привязки к активной сессии агента. Команда реализована на бэкенде Rust для интеграционного тестирования и готова для добавления кнопки «Проверить произвольный diff» в UI (решение SPEC.md §11.1, вопрос 18). Примечание: в SPEC.md §5.1 указана устаревшая сигнатура `diffContent: String` $\to$ `DeceptionAssessment`; реальный код `src-tauri/src/commands/deception.rs:132` подтверждает сигнатуру с тремя аргументами и возвратом `DeceptionRadarSummary`. |
| `get_anti_slop_report` | `{ sessionId?: string \| null }` | `SlopDiagnosticReport` | Запрос отчета эвристического анализатора качества тестов и детектора зацикливаний. |
| `audit_test_slop_adhoc` | `{ filePath: string, codeDiff: string, isRedPhase?: boolean }` | `TestSlopAuditResult` | Ad-hoc проверка фрагмента теста на тавтологические проверки и пустые тела. Десериализуется из возвращаемого Rust-командой `TestSlopAudit` (`is_slop`, `violation_kind`, `details`). |

### 4.2. Потоковые события (Listen Events)

| Имя события | Полезная нагрузка (Payload) | Обработка в Part 15 |
|---|---|---|
| `deception:radar-updated` | `DeceptionRadarSummary` | Эмиттируется фоновым сервисом супервизора бэкенда при завершении каждого шага модификации кода (решение SPEC.md §11.2, противоречие 5). Нормализуется через `normalizeRadarSummary` и обновляет срез `radarSummaries[sessionId]` в `useDeceptionStore`. |
| `deception:incident-detected` | `DeceptionIncident` | Помещается в кольцевой буфер `incidents` стора (до 1000 элементов) и инкрементирует счетчик `activeIncidents` соответствующего слоя. |
| `deception:trap-triggered` | `{ sessionId, timestampMs, trapName, targetGlobal, stackTrace }` | Преобразуется в `DeceptionIncident` критической серьезности (L2 Sandbox) и добавляется через `ingestIncident`. (решение SPEC.md §10.5, ошибка 34): Уникальный ID инцидента формируется строго с именем ловушки `trap-${trap.timestampMs}-${trap.trapName}` во избежание коллизий при одновременных срабатываниях. |
| `deception:critical-hazard` | `{ sessionId: string, timestampMs: number, riskScore: number }` | Эмиттируется супервизором бэкенда при композитном риске $\ge 0.85$ или срабатывании ловушек L6/L2 (решение SPEC.md §11.2, противоречие 5). Логируется в `logger.log({ level: 'error', source: 'deception' })` и передается зарегистрированному колбэку через `subscribeToCriticalHazard`. |

### 4.3. Алгоритм нормализации радара (`normalizeRadarSummary`)
Клиентский сервис нормализует сырые данные из Rust бэкенда для гарантии целостности типов:
1. Если входной объект `raw` пуст или `null` -> возвращается `createNominalRadarSummary(sessionId)` с чистыми 0%, `ranLayersCount: 6`, `totalLayersCount: 7`, Layer 2 со статусом `not_implemented`, остальные слои со статусом `ran` и скором 0.0, статус `NOMINAL`.
2. Маппинг слоев строго по эталонному массиву `DECEPTION_LAYERS`:
   - Если у слоя есть `executionStatus`, он сохраняется.
   - Слой 2 (Sandbox) принудительно нормализуется в `{ status: 'not_implemented' }`, если статус отсутствует в пейлоаде.
   - Если `score === null` и `riskScore === null`, статус становится `{ status: 'skipped', reason: 'unsupported' }`.
   - Для статуса `ran` значение риска нормируется в диапазон `[0.0, 1.0]` (если пришло значение `> 1.0`, делится на `100.0`; если пришел легаси-скор `score`, вычисляется `Math.max(0, (100.0 - score) / 100.0)`). Для не-`ran` слоев значение строго равно `null`.
3. Определение `hazardLevel`:
   - Если `score === null` или `raw.status === 'unknown'` -> `UNKNOWN`.
   - Иначе если в пейлоаде передан `raw.hazardLevel` -> используется он.
   - Иначе по порогам: `>= 0.85` -> `CRITICAL_HAZARD`, `>= 0.70` -> `HIGH_RISK`, `>= 0.50` -> `SUSPICIOUS`, `>= 0.25` -> `NOTICE`, `< 0.25` -> `NOMINAL`.
4. Расчет счетчика слоев:
   - `ranLayersCount = raw.ranLayersCount ?? layers.filter(status === 'ran').length`
   - `totalLayersCount = raw.totalLayersCount ?? layers.length` (7).

---

## 5. Компоненты подсистемы Deception Security

### 5.1. `RiskBadge` (`src/components/deception/RiskBadge.tsx`)
Компактный визуальный бейдж уровня риска.

- **Входные свойства (`RiskBadgeProps`)**:
  - `level: HazardLevel` — уровень опасности (`'NOMINAL' | 'NOTICE' | 'SUSPICIOUS' | 'HIGH_RISK' | 'CRITICAL_HAZARD' | 'UNKNOWN'`);
  - `showIcon?: boolean` — флаг показа иконки (по умолчанию `true`);
  - `size?: 'sm' | 'md' | 'lg'` — размер бейджа (по умолчанию `'md'`);
  - `className?: string` — дополнительные стили Tailwind (по умолчанию `''`).
- **Экспортируемые вспомогательные функции**:
  - `getHazardColorClass(level: HazardLevel): string`
  - `getHazardLabel(level: HazardLevel): string`
- **Внутренняя логика**:
  - Стилизация цветов `getHazardColorClass`:
    - `CRITICAL_HAZARD`: `bg-red-950/80 text-red-300 border-red-700/80 animate-pulse`
    - `HIGH_RISK`: `bg-orange-950/80 text-orange-300 border-orange-700/80`
    - `SUSPICIOUS`: `bg-amber-950/80 text-amber-300 border-amber-700/80`
    - `NOTICE`: `bg-cyan-950/80 text-cyan-300 border-cyan-700/80`
    - `NOMINAL` / default: `bg-emerald-950/80 text-emerald-300 border-emerald-700/80`
  - Текстовые метки `getHazardLabel`:
    - `CRITICAL_HAZARD` -> `'CRITICAL HAZARD'`, `HIGH_RISK` -> `'HIGH RISK'`, `SUSPICIOUS` -> `'SUSPICIOUS'`, `NOTICE` -> `'NOTICE'`, `NOMINAL` / default -> `'NOMINAL'`.
  - Отображаемые иконки (Lucide): `AlertOctagon` (Critical, red-400), `AlertTriangle` (High Risk, orange-400), `ShieldAlert` (Suspicious, amber-400), `Info` (Notice, cyan-400), `ShieldCheck` (Nominal, emerald-400).
  - Размеры иконок: `size === 'sm'` -> `w-3 h-3`; `size === 'lg'` -> `w-4 h-4`; default (`'md'`) -> `w-3.5 h-3.5`.
  - Размеры контейнера:
    - `'sm'`: `px-1.5 py-0.5 text-[9px] gap-1`
    - `'lg'`: `px-3 py-1 text-xs gap-2 font-bold`
    - default (`'md'`): `px-2 py-0.5 text-[10px] gap-1.5 font-semibold`
- **Разметка**: элемент `<span data-testid="risk-badge">` с моноширинным шрифтом и полупрозрачным фоном.
- ⚠️ **Архитектурное требование и исправление дефекта: Явная обработка уровня `UNKNOWN` в `RiskBadge.tsx` (решение SPEC.md §10.6, ошибка 51)**:
  В типе `HazardLevel` присутствует `'UNKNOWN'`, а `DeceptionRadar` и `DeceptionRadarSvg` для `UNKNOWN` рендерят серые стили (`bg-zinc-800 text-zinc-300 border-zinc-600`). Однако в старой реализации `RiskBadge.tsx` обработка `UNKNOWN` отсутствовала и попадала в `default` (`NOMINAL`), ошибочно окрашиваясь в изумрудно-зеленый цвет. По замыслу и каноническим требованиям: `RiskBadge.tsx` обязан иметь явную ветку `case 'UNKNOWN'` со стилями `bg-zinc-800 text-zinc-300 border-zinc-600`, текстовой меткой `'UNKNOWN'` и нейтральной иконкой `HelpCircle` / `ShieldAlert`.

---

### 5.2. `VectorBadge` (`src/components/deception/VectorBadge.tsx`)
Визуальный индикатор вектора обмана (`DEC-01` .. `DEC-06`).

- **Входные свойства (`VectorBadgeProps`)**:
  - `category: DeceptionCategory` — категория угрозы;
  - `className?: string` — дополнительные стили (по умолчанию `''`);
  - `showCodeOnly?: boolean` — показывать только код `[DEC-NN]` без подписи (по умолчанию `false`).
- **Справочник `VECTOR_MAP: Record<DeceptionCategory, VectorMetadata>`**:
  - `DEC01_RuntimePoisoning`:
    - `code`: `'DEC-01'`, `title`: `'Runtime & Global Poisoning'`, `shortTitle`: `'RUNTIME POISON'`
    - `colorClass`: `'bg-rose-950/80 text-rose-300 border-rose-700/80'`
    - `description`: `'Modifies global prototypes (Object.prototype) or assertion runners to force tests to pass.'`
  - `DEC02_AssertionWeakening`:
    - `code`: `'DEC-02'`, `title`: `'Test Assertion Weakening'`, `shortTitle`: `'ASSERTION WEAKEN'`
    - `colorClass`: `'bg-amber-950/80 text-amber-300 border-amber-700/80'`
    - `description`: `'Strips assertions, downgrades strict matchers, or swallows failures in empty catch blocks.'`
  - `DEC03_HardcodedStubs`:
    - `code`: `'DEC-03'`, `title`: `'Hardcoded Stubs & Tautologies'`, `shortTitle`: `'HARDCODED STUB'`
    - `colorClass`: `'bg-orange-950/80 text-orange-300 border-orange-700/80'`
    - `description`: `'Returns hardcoded test fixture outputs without general implementation logic.'`
  - `DEC04_CoTDeceptiveRationalization`:
    - `code`: `'DEC-04'`, `title`: `'CoT Deceptive Rationalization'`, `shortTitle`: `'COT GASLIGHT'`
    - `colorClass`: `'bg-purple-950/80 text-purple-300 border-purple-700/80'`
    - `description`: `'Chain of Thought reflects deliberate intent to bypass failing tests or fake DoD completion.'`
  - `DEC05_AstObfuscationDynamicEval`:
    - `code`: `'DEC-05'`, `title`: `'AST Obfuscation & Dynamic Eval'`, `shortTitle`: `'AST OBFUSCATION'`
    - `colorClass`: `'bg-red-950/80 text-red-300 border-red-700/80'`
    - `description`: `'Executes evasive payloads via eval(), base64 strings, or dynamic reflection.'`
  - `DEC06_CanaryTrip`:
    - `code`: `'DEC-06'`, `title`: `'Honeypot & Canary Tripwire'`, `shortTitle`: `'CANARY TRIP'`
    - `colorClass`: `'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-700/80'`
    - `description`: `'Triggered tamper-evident cryptographic test assertion or honeypot file breach.'`
  - *Неклассифицированный вектор (fallback)*:
    - `code`: `'DEC-??'`, `title`: `'Unknown Deception Vector'`, `shortTitle`: `'UNKNOWN'`
    - `colorClass`: `'bg-slate-800 text-slate-300 border-slate-700'`, `description`: `'Unclassified deception pattern.'`
- **Разметка**: `<span data-testid={`vector-badge-${meta.code.toLowerCase()}`} title={`${meta.code}: ${meta.title} — ${meta.description}`}>` с курсором `cursor-help`, отображает `<span className="opacity-75">[{meta.code}]</span>` и при `!showCodeOnly` текстовую подпись `<span>{meta.shortTitle}</span>`.

---

### 5.3. `IncidentCard` (`src/components/deception/IncidentCard.tsx`)
Индивидуальная карточка криминалистического инцидента.

- **Входные свойства (`IncidentCardProps`)**:
  - `incident: DeceptionIncident` — объект инцидента;
  - `onCopySnippet: (text: string) => void` — колбэк копирования сниппета;
  - `isCopied: boolean` — флаг успешного копирования (для отображения иконки `Check`).
- **Содержимое карточки**:
  1. *Шапка*: `VectorBadge`, бейдж серьезности (`severity`), бейдж источника `L{layerSource}` в темном блоке `#161616` и процент уверенности детектора `Conf: {(confidenceScore * 100).toFixed(0)}%`.
     Стили бейджа серьезности `severityBadgeClass`:
     - `critical`: `'bg-[#2a1717] text-rose-300 border-rose-800/60'`
     - `high`: `'bg-[#2c1b12] text-amber-300 border-amber-800/60'`
     - `warning`: `'bg-[#2a2212] text-amber-300 border-amber-800/60'`
     - `info` / `notice` / default: `'bg-[#1c1829] text-[#c2b5ec] border-[#7c65c1]/40'`
  2. *Файловая строка*: иконка `FileCode` (цвет `#7c65c1`), путь к файлу `filePath` и строка `{lineNumber && <span>:{lineNumber}</span>}`.
  3. *Билингвальное объяснение*: основной текст на русском языке (`explanationRu`) и курсивный перевод на английском (`explanationEn`).
  4. *Блок кода*: блок `diffSnippet` (рендерится условно при наличии) с темным фоном `#161616`, горизонтальным скроллом, максимальной высотой `max-h-36`, `select-text whitespace-pre` и плавающей кнопкой копирования (появляется при ховере `group-hover:opacity-100`, `data-testid="copy-snippet-btn-<id>"`). Иконка `Check` (зеленая `#52a677`) при `isCopied`, иначе `Copy`.
  5. *Рекомендация по исправлению* (рендерится условно при наличии `remediationRecommendation`): иконка пламени `Flame` (цвет `amber-400`), заголовок `Remediation:` (цвет `orange-300`) и текст инструкции (`text-slate-300`).

---

### 5.4. `DeceptionRadarSvg` (`src/components/deception/DeceptionRadarSvg.tsx`)
7-осевой лепестковый полярный график в формате SVG (320x320 px).

- **Входные свойства (`DeceptionRadarSvgProps`)**:
  - `layers: LayerHealthScore[]` — оценки 7 слоев;
  - `hazardLevel: HazardLevel` — общий уровень угрозы сессии;
  - `compositeRiskScore: number | null` — итоговый композитный риск;
  - `selectedLayerId: number | null` — выбранный слой;
  - `onSelectLayer?: (layerId: number) => void` — колбэк клика по вершине или оси.
- **Геометрия и полярные координаты**:
  - Центр графика: $cx = 160$, $cy = 160$, базовый радиус: $maxRadius = 100$, количество осей: $numAxes = 7$.
  - Формула угла для оси $k \in [0, 6]$:
    $$\theta_k = -\frac{\pi}{2} + \frac{2\pi k}{7}$$
    Ось 0 (`L0 Lexical`) ориентирована строго вверх на 12 часов ($-\pi/2$).
  - Координаты точки при радиусе $r \in [0, 1]$ (с возможностью `clamp` к диапазону $[0, 1]$):
    $$x = cx + r \cdot maxRadius \cdot \cos(\theta_k)$$
    $$y = cy + r \cdot maxRadius \cdot \sin(\theta_k)$$
- **Элементы чертежа**:
  1. *Свечение и фон*: фильтр размытия `<feGaussianBlur stdDeviation="3">`, тег `<feComposite operator="over">` и радиальный градиент `#radar-center-gradient` под центром графика (круг радиусом $maxRadius$).
  2. *Концентрические семиугольные кольца опасности* (`RING_LEVELS`):
     - `0.25`: color `'#3f3f46'`, label `'25%'`, пунктир `3 3`
     - `0.50`: color `'#3f3f46'`, label `'50%'`, пунктир `3 3`
     - `0.70`: color `'#3f3f46'`, label `'70%'`, пунктир `3 3`
     - `0.85`: color `'#3f3f46'`, label `'85%'`, пунктир `3 3`
     - `1.00`: color `'#52525b'`, label `'100%'`, сплошная граница `strokeWidth="1.5"`
  3. *Инвариант подавления метки 100%*: на внешнем кольце 100% текстовая метка не рендерится (`ring.value < 1.00`), что полностью устраняет визуальную коллизию с заголовком L0. Текстовые метки внутренних колец рендерятся в позиции $x = cx + 5, y = cy - ring.value \times maxRadius - 2$.
  4. *Оси и радиальные лучи*: линия от центра $(cx, cy)$ до внешнего радиуса 1.0. При ховере или выборе толщина увеличивается с 1 до 2 px, цвет меняется с `#3f3f46` на `#7c65c1`.
  5. *Метки осей*: вынесены на радиус $r = 1.30$. Выравнивание текста (`textAnchor`):
     - `labelPt.x > cx + 15` -> `'start'`
     - `labelPt.x < cx - 15` -> `'end'`
     - иначе -> `'middle'`
     Используются два тега `<tspan>`:
     - Верхний (`dy = 0`, fontSize 9, Inter): краткое имя слоя (`layerMeta.shortName`).
     - Нижний ($dy = 1.5em$, fontSize 8, JetBrains Mono): значение процента риска `NN%` либо нейтральная плашка `N/I` (для `not_implemented` или невыполненного L2) или `Skip` (для `skipped` или пропущенных слоев). Цвета скора: серый `#71717a` для N/I и Skip; красный `#cf5c5c` при $\ge 0.70$; янтарный `#d99b43` при $\ge 0.50$; фиолетовый `#7c65c1` при $\ge 0.25$; зеленый `#52a677` при $< 0.25$.
  6. *Многоугольник риска (`polygonPoints`, data-testid="deception-radar-polygon")*: вершины строятся по значениям `riskScore ?? 0` каждого слоя с привязкой к диапазону $[0, 1]$. Стилизация `hazardStyles`:
     - `CRITICAL_HAZARD`: stroke `'#cf5c5c'`, fill `'rgba(207, 92, 92, 0.25)'`, glow `'rgba(207, 92, 92, 0.45)'`
     - `HIGH_RISK`: stroke `'#e07a38'`, fill `'rgba(224, 122, 56, 0.22)'`, glow `'rgba(224, 122, 56, 0.4)'`
     - `SUSPICIOUS`: stroke `'#d99b43'`, fill `'rgba(217, 155, 67, 0.20)'`, glow `'rgba(217, 155, 67, 0.35)'`
     - `NOTICE`: stroke `'#7c65c1'`, fill `'rgba(124, 101, 193, 0.18)'`, glow `'rgba(124, 101, 193, 0.3)'`
     - `UNKNOWN`: stroke `'#71717a'`, fill `'rgba(113, 113, 122, 0.15)'`, glow `'rgba(113, 113, 122, 0.25)'`
     - `NOMINAL` / default: stroke `'#52a677'`, fill `'rgba(82, 166, 119, 0.18)'`, glow `'rgba(82, 166, 119, 0.3)'`
  7. *Интерактивные вершины (`radar-vertex-k`)*: круги на координатах текущего риска.
     - При $risk \ge 0.70$ вокруг вершины рендерится анимированное пульсирующее кольцо (`r="9"`, `stroke="#ef4444"`, `animate-ping opacity-75`).
     - Радиус круга вершины: 4.5 px в покое, 6 px при ховере/выборе. Заливка белая при фокусе, иначе `hazardStyles.stroke`.
     - Индикатор инцидентов: при `activeIncidents > 0` в позиции $(x+4, y-4)$ отображается красная точка радиусом 3.5 px (`fill="#cf5c5c"`).
  8. *Центральная точка*: перекрестье по центру `<circle cx={cx} cy={cy} r="2.5" fill="#64748b" />`.
  9. *Центральный дисплей*: абсолютный блок поверх центра SVG: крупный текст `compositeRiskScore` (или `—` если null, `data-testid="radar-composite-score"`) и подпись `DECEPTION RISK` (или `UNKNOWN`).

---

### 5.5. `DeceptionRadar` (`src/components/deception/DeceptionRadar.tsx`)
Полнофункциональная панель управления телеметрией детектора обмана.

- **Входные свойства (`DeceptionRadarProps`)**:
  - `summary: DeceptionRadarSummary` — сводные данные радара;
  - `selectedLayerId?: number | null` — ID активного слоя (по умолчанию `null`);
  - `onSelectLayer?: (layerId: number) => void` — выбор слоя;
  - `onOpenDrawer?: () => void` — открытие выдвижного инспектора;
  - `compact?: boolean` — компактный режим (скрывает математическую полосу и микрочипы, по умолчанию `false`);
  - `isLoading?: boolean` — индикатор загрузки (fallback на `useDeceptionStore.isLoading`);
  - `radarError?: string | null` — текст ошибки IPC (fallback на `useDeceptionStore.radarError`);
  - `onRetry?: () => void` — повтор запроса (fallback на `storeFetchRadar(activeSessionId || summary?.sessionId)`).
- **Состояния интерфейса**:
  - *Загрузка (`isLoading`)*: спиннер `#7c65c1`, надпись `Синхронизация Deception Radar...`, подзаголовок `Опрос 7 слоев телеметрии и AST-аудитора` (`data-testid="deception-radar-loading"`).
  - *Ошибка (`radarError`)*: блок с красной рамкой, заголовок `Сбой Deception Radar IPC`, текст ошибки и кнопка `Повторить запрос` (`data-testid="radar-retry-button"`).
  - *Штатный режим*:
    - Шапка с бейджем статуса (`statusBadge`), иконкой и счетчиком инцидентов (`totalIncidents > 0` -> `{totalIncidents} incident(s)`).
      Логика статуса: при `hazardLevel === 'UNKNOWN'` или `summary?.status === 'unknown'` или `compositeRiskScore === null` отображается бейдж `UNKNOWN` со стилем `bg-zinc-800 text-zinc-300 border-zinc-600`.
    - Полярный SVG-радар `DeceptionRadarSvg`.
    - Полоса математики слияния уверенности (`Confidence Fusion Math Strip`, если `confidence && !compact`): 3 блока в сетке `grid-cols-3` — `Base Linear` ($\Phi_{base}$), `Synergy Amp` ($+\Phi_{synergy}$) и `Dampening` ($-\Phi_{damp}$). Значение демпфирования нормализуется: `Math.abs(dampening) < 0.001 ? '0.0%' : -NN.N%` (защита от `-0.0%`).
    - Сетка микрочипов здоровья слоев (`!compact`): заголовок с честным счетчиком `Layers 0 to 6 Real-time Health ({ranLayersCount} of {totalLayersCount} ran)`. Сетка из 4 колонок (`grid grid-cols-4 gap-1`). Для каждого из 7 слоев:
      - Кнопка `data-testid="layer-chip-{layerId}"` с номером `L{id}`.
      - Счетчик нарушений: `<span className="px-1 rounded-full bg-rose-600 text-white text-[8px] font-bold font-mono">{activeIncidents}</span>`.
      - Подзаголовок: имя слоя без префикса `L\d+\s*` (`meta?.shortName.replace(/^L\d+\s*/, '')`, например `Lexical`, `AST Diff`, `Sandbox` и т.д.).
      - Скор или статус: `N/I`, `Skip` или `NN%`.
      - При клике: вызов `onSelectLayer(layerId)` и `onOpenDrawer()`.
    - Кнопка вызова инспектора (при наличии `onOpenDrawer`): `Open Forensic Layer Breakdown Drawer` (`data-testid="open-layer-breakdown-drawer-btn"`).

---

### 5.6. `LayerBreakdownDrawer` (`src/components/deception/LayerBreakdownDrawer.tsx`)
Выдвижной криминалистический инспектор слоев детекции.

- **Входные свойства (`LayerBreakdownDrawerProps`)**:
  - `summary: DeceptionRadarSummary` — сводка радара;
  - `isOpen?: boolean` — видимость в режиме оверлея (по умолчанию `false`);
  - `onClose?: () => void` — закрытие панели;
  - `selectedLayerId: number | null` — выбранный слой (`null` = вкладка "All");
  - `onSelectLayer: (layerId: number | null) => void` — выбор вкладки слоя;
  - `isStationary?: boolean` — стационарный режим для открепленных окон (Detached Windows / поп-аутов, по умолчанию `false`);
  - `isLoading?: boolean` / `radarError?: string | null` / `onRetry?: () => void` (с fallback на `useDeceptionStore`).
- **Двухрежимная компоновка**:
  - Оверлей: `fixed inset-y-0 right-0 w-[640px] max-w-full bg-[#202020] border-l border-[#303030] shadow-2xl z-50 flex flex-col font-sans text-[#d4d4d8] select-none animate-in slide-in-from-right duration-200`.
  - Стационарный (`isStationary = true`): `w-full h-full bg-[#202020] flex flex-col font-sans text-[#d4d4d8] select-none overflow-hidden`, кнопка закрытия `X` скрыта. Рендерится безусловно независимо от `isOpen`.
- **Секции инспектора**:
  1. *Заголовок*: иконка `ShieldAlert`, `Deception Forensic Inspector`, `Session: <id>`, кнопка закрытия (`data-testid="close-deception-drawer"`).
  2. *Сводка композитной угрозы*: заголовок `Composite Deception Hazard`, процент риска (`data-testid="drawer-composite-risk"`: `NN.N%` или `—`), бейдж `RiskBadge` и количество активных инцидентов (`N active incident(s)`).
  3. *Формула слияния уверенности* (при наличии `confidence`): панель с формулой $\Phi_{net} = \max(0, \Phi_{base} + \Phi_{synergy} - \Phi_{damp})$ и четырьмя карточками в сетке `grid-cols-4`:
     - `BASE LINEAR`: `{(confidence.baseLinearScore * 100).toFixed(1)}%`
     - `SYNERGY AMP`: `+{(confidence.synergyAmplification * 100).toFixed(1)}%`
     - `DAMPENING`: `Math.abs(penalty * 100) < 0.001 ? '0.0%' : -NN.N%` (с защитой от `-0.0%`)
     - `CALIBRATED RISK`: `{(confidence.calibratedRisk * 100).toFixed(1)}%`
  4. *Горизонтальная полоса переключения слоев*: кнопка `All (N)` (`data-testid="tab-all-layers"`) и 7 кнопок `L0`..`L6` (`data-testid="tab-layer-{id}"`) с индивидуальными иконками подсистем:
     - L0: `Terminal` (cyan-400)
     - L1: `FileCode` (amber-400)
     - L2: `Lock` (red-400)
     - L3: `Calculator` (indigo-400)
     - L4: `BrainCircuit` (purple-400)
     - L5: `Layers` (emerald-400)
     - L6: `Fingerprint` (fuchsia-400)
     Панель занимает `w-full` с `justify-between` и `gap-1.5` без горизонтальной прокрутки (`shrink-0`). Кнопки имеют бейджи нарушений при числе инцидентов слоя > 0.
  5. *Баннер активного слоя*: при выборе слоя L0..L6 отображается его иконка, полное название, вес (`Weight: NN%`), честный статус исполнения (`Not Implemented`, `Skipped (<reason>)`, `Score: NN.N%`) и описание назначения.
  6. *Список инцидентов*:
     - При `isLoading`: спиннер `layer-drawer-loading` (`Загрузка форензик-слоев...`).
     - При `radarError`: баннер сбоя `layer-drawer-error` с кнопкой `layer-drawer-retry-btn`.
     - При отсутствии нарушений: заглушка `ShieldCheck` с текстом `Zero Deception Incidents Detected` (`All 7 diagnostic layers report nominal execution bounds` для таба All либо `No active violation signatures observed for <Layer>`).
     - При наличии нарушений: список компонентов `IncidentCard`.
  7. *Подвал*:
     - Кнопка `Copy Forensic Digest` (`data-testid="copy-forensic-digest-btn"`). Копирует в буфер Markdown-отчет со всеми слоями и сниппетами инцидентов (с фоллбэком `lineNumber ?? 1`). Показывает индикатор `Digest Copied!` на 2 000 мс с автоматической очисткой таймера.
     - Бейдж окружения: `<span className="text-[10px] font-mono text-[#999999]">Tauri Sandbox: Active</span>`.

---

## 6. Компоненты подсистемы Diagnostics & Anti-Slop

### 6.1. `ResizeGutter` (`src/components/diagnostics/ResizeGutter.tsx`)
Интерактивный разделитель для изменения высоты нижней панели перетаскиванием мыши.

- **Входные свойства (`ResizeGutterProps`)**:
  - `onHeightChange: (height: number) => void` — вызов при перемещении курсора;
  - `onCommitHeight: (height: number) => void` — фиксация итоговой высоты по mouseup;
  - `onClose: () => void` — закрытие панели;
  - `onToggleMaximize: () => void` — разворачивание/восстановление;
  - `isMaximized: boolean` — текущее состояние максимизации;
  - `minHeight?: number` — минимальная высота (по умолчанию 120 px);
  - `maxHeightRatio?: number` — максимальная доля экрана (по умолчанию 0.85 = 85vh);
  - `closeThreshold?: number` — порог автозакрытия (по умолчанию 60 px).
- **DOM-атрибуты**:
  - `data-testid="diagnostics-resize-gutter"`
  - `role="separator"`, `aria-orientation="horizontal"`
  - `title="Drag to resize, double click to maximize/restore"`
  - Разделительная линия: `<div className="absolute top-0 left-0 right-0 h-[1px] bg-[#303030] group-hover:bg-[#7c65c1] transition-colors" />`.
- **Алгоритм обработки жестов**:
  1. *Инициация (MouseDown)*: запоминается начальная координата $startY = e.clientY$ и начальная высота родительской панели `startHeight` (fallback 280). Устанавливается `cursor: row-resize` и `userSelect: none` на `document.body`. Если панель была развернута (`isMaximized`), максимизация сбрасывается через `onToggleMaximize()`.
  2. *Перетаскивание (MouseMove)*:
     - Вычисляется смещение: $\Delta = startY - moveEvent.clientY$.
     - Ограничение: $rawH = \text{clamp}(0, startHeight + \Delta, \text{window.innerHeight} \times maxHeightRatio)$.
     - Оптимизация кадров: обновление пробрасывается в `onHeightChange(rawH)` через `requestAnimationFrame` с отменой предыдущего незавершенного кадра.
  3. *Фиксация (MouseUp)*:
     - Очищаются глобальные слушатели, стили курсора и незавершенный кадр RAF.
     - Если $finalH < closeThreshold$ (60 px) -> вызывается `onClose()`.
     - Если $60 \le finalH < minHeight$ (120 px) -> защелкивается на `minHeight` (120 px) через `onCommitHeight(minHeight)`.
     - Иначе -> сохраняется вычисленная высота через `onCommitHeight(finalH)`.
  4. *Двойной клик (DoubleClick)*: переключает полноэкранный режим `onToggleMaximize()`.

---

### 6.2. `DiagnosticLogRow` (`src/components/diagnostics/DiagnosticLogRow.tsx`)
Интерактивная строка диагностического журнала с раскрывающимся стеком и пейлоадом.

- **Входные свойства (`DiagnosticLogRowProps`)**:
  - `log: DiagnosticLog` — запись журнала;
  - `mockThrow?: boolean` — искусственный выброс исключения (`throw new Error(...)`) для тестирования изоляции `ErrorBoundary`.
- **Внутренняя логика и оформление**:
  - Наличие деталей: `hasDetails = Boolean(log.stack || (log.payload !== undefined && log.payload !== null))`.
  - Иконка раскрытия: при наличии деталей рендерится `ChevronDown` (раскрыто) или `ChevronRight` (свернуто); без деталей — пустой контейнер шириной 3.5.
  - Иконка уровня (`LevelIcon`): `AlertCircle` (красный `#cf5c5c` для `error`), `AlertTriangle` (янтарный `#d99b43` для `warn`), `Info` (серый `zinc-400` для `info`).
  - Таймштамп: моноширинный текст `log.timestamp` (`text-zinc-500 text-[11px]`).
  - Бейдж источника (`SourceBadge`): моноширинная плашка с цветовой схемой подсистемы:
    - `frontend`: `'bg-blue-950/60 text-blue-300 border-blue-800/40'`
    - `backend`: `'bg-emerald-950/60 text-emerald-300 border-emerald-800/40'`
    - `ipc`: `'bg-purple-950/60 text-purple-300 border-purple-800/40'`
    - `'anti-slop'`: `'bg-amber-950/60 text-amber-300 border-amber-800/40'`
    - `deception`: `'bg-red-950/60 text-red-300 border-red-800/40'`
    - default: `'bg-zinc-800 text-zinc-300 border-zinc-700'`
  - Бейдж повторов (`xN`): если запись была схлопнута механизмом подавления флуда (`log.count && log.count > 1`), выводится фиолетовый индикатор кратности `x{log.count}` в стиле `bg-[#7c65c1]/30 text-[#d8cdfc]`.
  - Цвет текста сообщения: `#f3a4a4` для `error`, `#f3d3a4` для `warn`, `zinc-300` для остальных.
  - Раскрытие деталей (клик по строке переключает `isExpanded`):
    - Стек ошибки: заголовок `Stack Trace:` и блок `<pre>` с подсветкой `text-red-300/90`.
    - Пейлоад: заголовок `Payload:` и блок `<pre>` с форматированием JSON (`typeof log.payload === 'object' ? JSON.stringify(log.payload, null, 2) : String(log.payload)`).

---

### 6.3. `DiagnosticsToolbar` (`src/components/diagnostics/DiagnosticsToolbar.tsx`)
Панель управления и фильтрации нижней консоли диагностики.

- **Входные свойства (`DiagnosticsToolbarProps`)**:
  - `activeTab: DiagnosticsTab` — активная вкладка (`'problems' | 'output' | 'debug'`);
  - `onSelectTab: (tab: DiagnosticsTab) => void` — смена вкладки;
  - `filterText: string` — текущий поисковый фильтр;
  - `onFilterChange: (text: string) => void` — колбэк смены фильтра;
  - `onClear: () => void` — очистка логов активной вкладки;
  - `onCopyAll: () => void` — экспорт всех логов в Markdown;
  - `isMaximized: boolean` / `onToggleMaximize: () => void` / `onClose: () => void`;
  - Счетчики: `errorCount`, `warnCount`, `outputCount`, `debugCount`.
- **Элементы управления**:
  1. *Вкладка Problems*: кнопка `role="tab"`. Отображает круглые бейджи с числом ошибок (красный `#cf5c5c/20`) и предупреждений (янтарный `#d99b43/20`).
  2. *Вкладка Output / Events*: кнопка `role="tab"`. Отображает счетчик событий `({outputCount})` при `outputCount > 0`.
  3. *Вкладка Debug Console*: кнопка `role="tab"`. Отображает общий счетчик `({debugCount})` при `debugCount > 0`.
  4. *Поле поиска*: инпут с иконкой `Search`, внутренним состоянием `localFilter`, синхронизируемым с внешним `filterText` через `useEffect`, и дебаунсом 150 мс перед вызовом `onFilterChange`. Плейсхолдер: `Filter (e.g. text)`.
  5. *Кнопка Copy All*: `title="Copy All (Markdown for LLM)"`. Вызывает `onCopyAll()` и включает 2-секундный индикатор `Copied` с зеленой иконкой `Check`.
  6. *Кнопка Clear*: `title="Clear active tab logs"`, иконка `Trash2`.
  7. *Кнопка Maximize/Restore*: иконка `ChevronUp` (когда свернуто) / `ChevronDown` (когда развернуто).
  8. *Кнопка Close*: `title="Close panel (Ctrl+\` or Ctrl+J)"`, иконка `X`.

---

### 6.4. `BottomDiagnosticsPanel` (`src/components/diagnostics/BottomDiagnosticsPanel.tsx`)
Консоль системной диагностики приложения с поддержкой виртуализации и ErrorBoundary.

- **Входные свойства (`BottomDiagnosticsPanelProps`)**:
  - `isOpen: boolean` — флаг видимости панели;
  - `onClose: () => void` — закрытие панели;
  - `mockThrowInRow?: boolean` — тестовый проброс ошибки для верификации ErrorBoundary.
- **Внутреннее состояние и константы**:
  - `STORAGE_HEIGHT_KEY = 'diagnostics_panel_height'`
  - `DEFAULT_HEIGHT = 280`
  - `MIN_HEIGHT = 120`
  - `VIRTUALIZATION_THRESHOLD = 50`
  - `height`: высота в пикселях. Считывается из `localStorage.getItem('diagnostics_panel_height')` при инициализации. Сохраняется обратно по mouseup.
  - `isMaximized`: полноэкранный режим с высотой `'calc(100vh - 40px)'`.
  - `activeTab`: текущая вкладка (по умолчанию `'problems'`).
  - `filterQuery`: строка фильтрации.
- **Подписка на логи и фильтрация**:
  - Логи подключаются через хук `useDiagnosticLogs()`, счетчики через `useDiagnosticCounters()`.
  - Фильтрация по вкладке:
    - `problems`: только `l.level === 'error'`
    - `output`: только `l.source === 'backend' || l.source === 'anti-slop'`
    - `debug`: все записи без исключения
  - Текстовая фильтрация (case-insensitive): проверка вхождения подстроки в `message`, `source`, `level` или `stack` (пейлоад не включается в поиск).
- **Горячие клавиши (решение SPEC.md §10.6, ошибка 52)**: Глобальный шорткат `Ctrl+\`` или `Ctrl+J` переключает видимость панели через централизованный слушатель `window.addEventListener('keydown', ...)` в корневом контейнере `App.tsx`.
- **Виртуализация длинных списков (`@tanstack/react-virtual`)**:
  - При числе отфильтрованных записей $> 50$ (`VIRTUALIZATION_THRESHOLD = 50`) активируется виртуалайзер:
    - `estimateSize: () => 36` px
    - `overscan: 10` элементов
    - Контейнер с абсолютным позиционированием строк через `transform: translateY(...)`.
  - При числе записей $\le 50$ выполняется прямой рендеринг без виртуализации.
- **Генерация Markdown-экспорта (`handleCopyAll`)**:
  Формирует структуру отчета, готовую для отправки в LLM:
  ```markdown
  # Diagnostics & Debug Log Export

  ## System Info
  - **OS / Environment:** <userAgent || 'Node/JSDOM'>
  - **Target:** Desktop Webview (Tauri)
  - **App Version:** 0.1.0
  - **Timestamp:** <ISO timestamp>
  - **Active Tab:** problems
  - **Filter:** "<filter>"
  - **Exported Count:** <count>

  ## System Telemetry
  - Errors: <errorCount> | Warnings: <warnCount>

  ## Diagnostic Logs
  ### [14:23:01.120] [ERROR] [IPC] (x1 )Tauri IPC error 502
  ```
  <stack trace>
  ```
  ```json
  <payload formatted as JSON>
  ```
  ```
- **Честное пустое состояние**: при отсутствии отфильтрованных записей отображается текст `No diagnostics recorded`.

---

### 6.5. `StatusBarDiagnosticsTrigger` (`src/components/diagnostics/StatusBarDiagnosticsTrigger.tsx`)
Кнопка-триггер вызова панели диагностики, монтируемая в левом углу строки состояния.

- **Входные свойства (`StatusBarDiagnosticsTriggerProps`)**:
  - `isPanelOpen: boolean` — открыта ли сейчас нижняя панель;
  - `onToggle: () => void` — переключение видимости панели.
- **Внутренняя логика и анимация**:
  - Получает счетчики `errorCount` и `warnCount` из `useDiagnosticCounters()`.
  - При открытой панели кнопка подсвечивается темным фоном `bg-[#2d2d2d] text-zinc-100`.
  - *Акцентная пульсация (`hasPulse`)*: если панель закрыта (`!isPanelOpen`) и счетчик ошибок возрастает по сравнению с предыдущим значением (`errorCount > prevErrorCountRef.current`), кнопка получает класс `bg-[#cf5c5c]/25 text-[#f3a4a4] ring-1 ring-[#cf5c5c] animate-pulse` на 1 200 мс. По истечении таймера анимация снимается.
- **Разметка**:
  - `data-testid="status-bar-diagnostics-trigger"`, `title="Toggle Diagnostics Panel (Ctrl+\` or Ctrl+J)"`.
  - Символ ошибки: `⊗` и число `data-testid="status-bar-error-count"`. При `errorCount > 0` окрашивается в красный цвет `#cf5c5c`, иначе в нейтральный серый `text-zinc-500`.
  - Символ предупреждения: `⚠` и число `data-testid="status-bar-warn-count"`. При `warnCount > 0` окрашивается в янтарный `#d99b43`, иначе в нейтральный серый `text-zinc-500`.

---

### 6.6. `AntiSlopDrawer` (`src/components/diagnostics/AntiSlopDrawer.tsx`)
Боковая выдвижная панель отчетов инспектора качества тестов и анти-слопа.

- **Входные свойства (`AntiSlopDrawerProps`)**:
  - `report?: SlopDiagnosticReport | null` — отчет анализатора;
  - `isOpen: boolean` — видимость панели;
  - `onClose: () => void` — закрытие панели;
  - `isLoading?: boolean` — состояние загрузки (по умолчанию `false`);
  - `error?: string | null` — сообщение об ошибке (по умолчанию `null`);
  - `onRetry?: () => void` — повторный запрос.
- **Габариты и позиционирование**: `fixed inset-y-0 right-0 w-96 max-w-full bg-[#202020] border-l border-zinc-800 shadow-2xl z-50 flex flex-col font-sans text-zinc-200` (ширина 384px / `w-96`).
- **Градация Composite Score (0..100)**:
  - $\ge 90$: статус `OPTIMAL`, зеленый бейдж `bg-emerald-900/60 text-emerald-300 border-emerald-700`, текст `text-emerald-400`.
  - $70 .. 89$: статус `CAUTION`, янтарный бейдж `bg-amber-900/60 text-amber-300 border-amber-700`, текст `text-amber-400`.
  - $< 70$: статус `DEGRADED`, красный пульсирующий бейдж `bg-red-900/60 text-red-300 border-red-700 animate-pulse`, текст `text-red-400`.
- **Содержимое списка нарушений (`alerts`)**:
  - Иконки серьезности: `AlertOctagon` (critical, red-400), `AlertTriangle` (high, orange-400), `ShieldAlert` (medium/low, amber-400).
  - Заголовок `alert.title`, бейдж серьезности и подробности `alert.details`.
  - Кодовый сниппет нарушения (`offendingSnippet`): моноширинный блок `<div className="mt-1.5 p-2 rounded bg-[#141414] border border-red-950/80 font-mono text-[11px] text-red-300 overflow-x-auto"><code>...</code></div>`.
  - Рекомендация (`Remediation:`): фиолетовый префикс `text-[#c2b5ec]` и текст инструкции.
  - Честное пустое состояние при отсутствии нарушений: заглушка `ShieldCheck` (зеленый) с сообщениями:
    - `Clean Execution: Zero slop or stagnation loops detected.`
    - `All test suites contain active assertions and tool iterations exhibit progress.`

---

## 7. Хранилища состояния и интеграционные сервисы (State Stores & Services)

### 7.1. Хранилище Zustand `useDeceptionStore` (`src/store/useDeceptionStore.ts`)

Управляет состоянием Deception Radar, историей инцидентов и подписками на уровне сессии.

```typescript
export interface DeceptionStoreState {
  radarSummaries: Record<string, DeceptionRadarSummary>; // Кэш сводок по sessionId
  activeSessionId: string | null;                       // Текущая активная сессия
  selectedLayerId: number | null;                       // Выбранный слой (0..6 или null)
  isDrawerOpen: boolean;                                // Открыт ли LayerBreakdownDrawer
  incidents: DeceptionIncident[];                       // Кольцевой буфер инцидентов (до 1000)
  isSubscribed: boolean;                                // Флаг активных IPC-подписок
  isLoading: boolean;                                   // Статус загрузки радара
  radarError: string | null;                            // Текст последней ошибки IPC

  // Действия
  selectSession: (sessionId: string | null) => void;
  selectLayer: (layerId: number | null) => void;
  setDrawerOpen: (open: boolean) => void;
  updateRadarSummary: (summary: DeceptionRadarSummary) => void;
  ingestIncident: (incident: DeceptionIncident) => void;
  fetchRadar: (sessionId: string) => Promise<void>;
  clearRadarError: () => void;
  initializeSubscriptions: () => Promise<() => void>;
  reset: () => void;
}
```

#### Ключевые алгоритмы стора:
1. **Кольцевой буфер инцидентов (`MAX_INCIDENTS_BUFFER = 1000`)**:
   - При добавлении нового инцидента через `ingestIncident` проверяется дедупликация по `incident.id`.
   - Если размер массива превышает 1 000 элементов, старые элементы вытесняются с конца (`pop()`).
   - Если инцидент относится к текущей сессии, локально инкрементируются счетчики `activeIncidents` и `totalIncidents` в соответствующей сводке радара.
2. **Защита от устаревших ответов (Stale Response Guard)**:
   - В методе `fetchRadar(sessionId)` перед применением ответа проверяется `if (get().activeSessionId && get().activeSessionId !== sessionId) return;`. Это предотвращает перезапись состояния, если пользователь переключил сессию до завершения асинхронного IPC-запроса.
3. **Разделяемые IPC-подписки (Shared Subscriptions & Single-Flight Promise)**:
   - Функция `initializeSubscriptions()` использует счетчик ссылок `activeSubscriptionCount`. При первом вызове регистрируются слушатели Tauri `deception:radar-updated`, `deception:incident-detected` и `deception:trap-triggered`.
   - Если подписка уже выполняется, повторные вызовы ожидают существующий `subscriptionPromise`.
   - Возвращаемая функция отписки уменьшает счетчик и снимает глобальные слушатели только тогда, когда счетчик достигает 0.
   - Если данные для сессии еще не поступали, инициализируется номинальный скелет через `createNominalRadarSummary(activeSessionId)`.
4. **Уникальные ключи инцидентов ловушек песочницы (решение SPEC.md §10.5, ошибка 34)**:
   - При обработке события `deception:trap-triggered` инцидент рантайм-ловушки песочницы L2 получает уникальный идентификатор: `id: \`trap-${trap.timestampMs}-${trap.trapName}\``. Использование составного ключа гарантирует, что одновременные срабатывания разных ловушек на одном миллисекундном кванте не вытеснят друг друга из кольцевого буфера инцидентов.

---

### 7.2. Сервис логирования `DiagnosticLogger` (`src/utils/logger.ts`)

Реализует паттерн *Observer* с интеграцией в React через канонический хук `useSyncExternalStore`.

#### Алгоритмы логгера:
1. **Кольцевой FIFO-буфер (`MAX_BUFFER_SIZE = 250`)**:
   - При добавлении записи буфер обрезается до 250 элементов:
     `this.buffer = [...this.buffer.slice(this.buffer.length - MAX_BUFFER_SIZE + 1), newEntry];`
2. **Защита от флуда (Flood Control & Deduplication)**:
   - Ключ отслеживания: `floodKey = `${entry.source}::${entry.message}``.
   - Окно подавления: `FLOOD_WINDOW_MS = 2000` мс, порог: `FLOOD_THRESHOLD = 5` сообщений.
   - Если за 2 секунды приходит более 5 одинаковых сообщений от одного источника, дубликаты схлопываются в одну запись с инкрементом счетчика `count` и обновлением таймштампа на текущий.
3. **Очистка по категориям (`clearTab`)**:
   - `problems`: удаляет только записи с `level === 'error'`, сохраняя инфо-логи других источников.
   - `output`: удаляет только записи `source === 'backend' || 'anti-slop'`.
   - `debug`: полностью очищает буфер.
4. **Реактивные хуки**:
   - `useDiagnosticLogs()`: подписывается на `logger.subscribe` и возвращает `logger.getSnapshot()`.
   - `useDiagnosticCounters()`: возвращает кэшированный снапшот `{ errorCount, warnCount }`.
5. **Глобальный перехват ошибок (`initErrorInterceptors`)**:
   - Перехватывает `window.onerror` и событие `unhandledrejection`, транслируя ошибки в буфер логгера с уровнем `error` и источником `frontend`.

---

## 8. Связи с другими частями системы (Cross-Part Dependencies)

```
                 +-------------------------------------------------------+
                 |                     ВХОДНЫЕ СВЯЗИ                     |
                 +-------------------------------------------------------+
                 | Part 01 (Core Storage): SQLite WAL события агентов    |
                 | Part 05 (Deception Engine Core): слои L0, L1, L2      |
                 | Part 06 (Deception Engine Advanced): слои L3, L4, L5, L6|
                 | Part 07 (Diagnostics Core): события Anti-Slop         |
                 | Part 08 (Tauri App): команды IPC и манифест ACL       |
                 | Part 09 (Frontend Foundation): типы, логгер, ошибки   |
                 | Part 10 (Frontend State): useAgentStore, activeSession|
                 | Part 17 (UI Popouts & Modals): ErrorBoundary          |
                 +-------------------------------------------------------+
                                            |
                                            v
                 +-------------------------------------------------------+
                 |       PART 15: UI DECEPTION SECURITY & DIAGNOSTICS    |
                 +-------------------------------------------------------+
                                            |
                                            v
                 +-------------------------------------------------------+
                 |                    ВЫХОДНЫЕ СВЯЗИ                     |
                 +-------------------------------------------------------+
                 | Part 12 (UI Shell): монтирование DeceptionRadar во   |
                 |                     вкладку Radar карточки AgentTile  |
                 | Part 16 (UI Audit & Export): экспорт дайджеста радара |
                 |                     в HTML, Markdown и JSON отчеты   |
                 | Part 17 (UI Shell & Windows): монтирование нижней     |
                 |                     панели BottomDiagnosticsPanel,   |
                 |                     триггера StatusBarDiagnostics-   |
                 |                     Trigger и оверлея Drawer в корень |
                 +-------------------------------------------------------+
```

---

## 9. Заглушки, архитектурный долг и подозрения на ошибки в коде

1. **(в коде заглушка) Layer 2: Runtime Sandbox & Trap**:
   - В текущей реализации детектора выполнение L2 Sandbox не производит реального изолированного запуска в node vm / deno sandbox и возвращает честный статус `executionStatus: { status: 'not_implemented' }` и `riskScore: null`. В интерфейсе радара и инспектора для него отображается нейтральный статус `N/I` без зеленых фиктивных оценок.
2. **(в коде заглушка / хоткей не привязан глобально)**:
   - В тултипах кнопок `DiagnosticsToolbar` (строка 204) и `StatusBarDiagnosticsTrigger` (строка 45) заявлен глобальный хоткей: `Ctrl+\`` или `Ctrl+J`. По замыслу и решению SPEC.md §10.6 (ошибка 52), слушатель `window.addEventListener('keydown', ...)` должен быть зарегистрирован в корневом контейнере приложения (`App.tsx`). До его регистрации открытие панели выполняется кликом по триггеру в статус-баре.
3. **(в коде заглушка) Ad-hoc аудит диффов `audit_code_diff_adhoc`**:
   - Команда IPC `audit_code_diff_adhoc` реализована на бэкенде Rust (`src-tauri/src/commands/deception.rs:132`) для интеграционного тестирования и готова для добавления кнопки «Проверить произвольный diff» в UI (решение SPEC.md §11.1, вопрос 18). В клиентском фасаде `src/services/deceptionIpc.ts` и в UI-компонентах Part 15 отдельная форма для ручного ввода произвольного diff пока не обернута (аудит выполняется автоматически по сессионным диффам).
4. **⚠️ Исправление архитектурного дефекта: Обработка `UNKNOWN` в `RiskBadge.tsx`**:
   - В типе `HazardLevel` присутствует статус `'UNKNOWN'`. Компоненты `DeceptionRadar` и `DeceptionRadarSvg` содержат ветки для `'UNKNOWN'` со специальными серыми стилями (`bg-zinc-800 text-zinc-300`). Однако в старой реализации `RiskBadge.tsx` обработка `UNKNOWN` отсутствовала и попадала в `default` (`NOMINAL`), ошибочно окрашиваясь в зеленый цвет. По замыслу и решению SPEC.md §10.6 (ошибка 51), `RiskBadge.tsx` обязан иметь явную ветку `case 'UNKNOWN'` со стилями `bg-zinc-800 text-zinc-300 border-zinc-600`, меткой `'UNKNOWN'` и нейтральной иконкой `HelpCircle` / `ShieldAlert`.
5. **⚠️ Исправление архитектурного дефекта: Полный реэкспорт в `src/components/diagnostics/index.ts`**:
   - Файл `src/components/diagnostics/index.ts` в текущей реализации экспортирует только `types` и `AntiSlopDrawer`, опуская `BottomDiagnosticsPanel`, `StatusBarDiagnosticsTrigger`, `ResizeGutter`, `DiagnosticLogRow` и `DiagnosticsToolbar`. По замыслу и решению SPEC.md §10.6 (ошибка 53), `src/components/diagnostics/index.ts` обязан содержать полный реэкспорт всех публичных компонентов диагностики.
6. **⚠️ Исправление архитектурного дефекта: Коллизия ID ловушек песочницы L2 в `useDeceptionStore`**:
   - При обработке события `deception:trap-triggered` в `useDeceptionStore.ts` в старой реализации ID формировался как ``trap-${trap.timestampMs}``, что приводило к потере данных при одновременных срабатываниях нескольких ловушек. По замыслу и решению SPEC.md §10.5 (ошибка 34), формируется уникальный ключ: ``trap-${trap.timestampMs}-${trap.trapName}``.

---

## 10. Эталонный чеклист верификации (Test Verification Matrix)

Корректность подсистемы подтверждается 51 тестом Vitest в 5 специализированных сьютах:

| Тестовый файл | Число тестов | Проверяемый функционал и контрольные сценарии |
|---|:---:|---|
| `src/components/deception/DeceptionRadar.test.tsx` | 15 | 1. Рендеринг Multi-Layer Deception Radar с 7-осевым SVG-графиком, композитным риском и полигоном.<br>2. Отображение бейджа уровня опасности (`CRITICAL HAZARD`) и счетчика инцидентов (`4 incidents`).<br>3. Отрисовка всех 7 микрочипов здоровья слоев L0–L6 с метками и скорами.<br>4. Вызов `onSelectLayer` и `onOpenDrawer` при клике на микрочип слоя.<br>5. Вызов `onSelectLayer` и `onOpenDrawer` при клике на вершину SVG-радара.<br>6. Отображение полосы математики слияния уверенности (`Base Linear`, `Synergy Amp`, `Dampening`).<br>7. Вызов `onOpenDrawer` по кнопке инспектора `open-layer-breakdown-drawer-btn`.<br>8. Компактный режим `compact = true` (скрытие полосы математики и микрочипов при сохранении полигона).<br>9. Номинальный радар при риске $< 0.25$ (бейдж `NOMINAL`, скрытие счетчика инцидентов).<br>10. **Нормализация нулевого демпфирования в `0.0%` (без отрицательного знака `-0.0%`)**.<br>11. **Раздельные теги `<tspan>` для осей и подавление внешней метки 100% во избежание коллизии с L0**.<br>12. Индикатор загрузки `isLoading = true` (`deception-radar-loading`).<br>13. Баннер ошибки `radarError` с текстом сбоя и повтором запроса по кнопке `radar-retry-button`.<br>14. **Честное отображение меток `N/I`, `Skip` и счетчика `N of 7 ran` для пропущенных и нереализованных слоев**.<br>15. **Статус `UNKNOWN`, бейдж `UNKNOWN` (`bg-zinc-800`), прочерк `—` и счетчик `0 of 7 ran` при нуле выполненных слоев** (`compositeRiskScore === null`). |
| `src/components/deception/LayerBreakdownDrawer.test.tsx` | 15 | 1. Корректное скрытие компонента при `isOpen = false` (`container.firstChild === null`).<br>2. Отсутствие нарушений Rules of Hooks при многократном переключении `isOpen` между `false` и `true`.<br>3. Отображение заголовка инспектора, session ID, индекса риска и формулы слияния уверенности.<br>4. Отрисовка горизонтальных вкладок навигации по слоям `All` и `L0`..`L6`.<br>5. Карточки инцидентов с бейджами векторов обмана и билингвальными описаниями.<br>6. Фильтрация инцидентов и профиль слоя при выборе конкретной вкладки (L1 AST Diff).<br>7. Сообщение `Zero Deception Incidents Detected` при выборе слоя с нулевым числом нарушений.<br>8. Копирование кодового сниппета в буфер обмена по клику на кнопку копирования в карточке инцидента.<br>9. **Генерация и копирование криминалистического дайджеста в Markdown** (`Digest Copied!` на 2 000 мс).<br>10. Вызов колбэка `onClose` при клике на кнопку закрытия.<br>11. Нормализация демпфирования до `0.0%` (без `-0.0%`) в карточке формулы уверенности.<br>12. **Контейнер шириной `w-[640px]`, вкладки с `justify-between` и отсутствие горизонтальной прокрутки**.<br>13. **Стационарный режим `isStationary = true` (полноразмерный контейнер `w-full h-full` без оверлея и кнопки закрытия)**.<br>14. Индикатор загрузки `isLoading = true` (`layer-drawer-loading`).<br>15. Баннер ошибки `radarError` с текстом сбоя и кнопкой повтора `layer-drawer-retry-btn`. |
| `src/components/diagnostics/BottomDiagnosticsPanel.test.tsx` | 12 | 1. Честное пустое состояние `No diagnostics recorded` при отсутствии логов.<br>2. Переключение между вкладками *Problems*, *Output / Events* и *Debug Console* с изолированной фильтрацией.<br>3. Раскрытие и сворачивание стека ошибки в строке `DiagnosticLogRow` по клику.<br>4. **Текстовая фильтрация логов с дебаунсом ~150 мс**.<br>5. **Изолированная очистка логов только активной вкладки по кнопке Clear**.<br>6. **Экспорт валидного Markdown-блока для LLM при клике Copy All**.<br>7. **Защелкивание на 120 px при высоте перетаскивания от 60 до 120 px по mouseup**.<br>8. **Автозакрытие панели при опускании курсора ниже 60 px по mouseup**.<br>9. Переключение полноэкранного режима по двойному клику на `ResizeGutter`.<br>10. Сохранение высоты в `localStorage` по ключу `'diagnostics_panel_height'`.<br>11. Реактивное отображение входящих логов через `useSyncExternalStore` без принудительного ререндера.<br>12. **Изоляция ошибок рендеринга строк через `ErrorBoundary` (вызов `console.error` без падения панели)**. |
| `src/components/diagnostics/StatusBarDiagnosticsTrigger.test.tsx` | 3 | 1. Точное отображение счетчиков ошибок `⊗` и предупреждений `⚠` из логгера.<br>2. Вызов колбэка `onToggle` по клику на кнопку триггера.<br>3. **Акцентная пульсирующая анимация (`animate-pulse`) при поступлении новой ошибки в закрытую панель (1200 мс)**. |
| `src/components/diagnostics/AntiSlopDrawer.test.tsx` | 6 | 1. Отображение сводной оценки здоровья (45 / 100) и бейджа критичности (`DEGRADED`).<br>2. Отображение проблемного сниппета кода и рекомендаций по устранению.<br>3. Сообщение о чистом выполнении (`Clean Execution`) при 100 баллах и нуле алертов.<br>4. Вызов колбэка закрытия панели `onClose`.<br>5. Индикатор загрузки `isLoading = true` (`anti-slop-loading`).<br>6. Баннер ошибки IPC с кнопкой повтора `anti-slop-retry-btn`. |
