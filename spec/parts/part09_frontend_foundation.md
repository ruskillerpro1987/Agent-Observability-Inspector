# Спецификация Part 09: Frontend Foundation — Domain Types, IPC Bridge, Logger & Fixtures

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации фундаментального клиентского слоя фронтенда Agent Observability Inspector с нуля без доступа к исходному коду.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 09 (Frontend Foundation)** представляет собой базовый фундамент клиентского слоя десктопного приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`). Она определяет строгие типы данных, контракты шагов и событий, типизированные шлюзы межпроцессного взаимодействия (IPC) с бэкендом Tauri v2 (Rust), отказоустойчивую систему диагностического логирования с кольцевым буфером, защитой от флуда и изоляцией памяти, а также эталонные тестовые фикстуры.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Tauri v2 Rust Backend                           │
│  (Storage WAL, Ingestion Adapters, Deception Coordinator, Anti-Slop)   │
└────────────────────────────────────▲───────────────────────────────────┘
                                     │ Tauri IPC invoke / listen
                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│               Part 09: Frontend Foundation (IPC Bridge)                │
│  ┌───────────────────┐  ┌──────────────────┐  ┌─────────────────────┐  │
│  │   opencodeIpc     │  │   deceptionIpc   │  │    antiSlopIpc      │  │
│  │(Session Ingestion)│  │ (Deception Radar)│  │(Anti-Slop Guardian) │  │
│  └───────────────────┘  └──────────────────┘  └─────────────────────┘  │
│  ┌───────────────────┐  ┌──────────────────┐  ┌─────────────────────┐  │
│  │  backendLogIpc    │  │ notificationIpc  │  │  activityPredicate │  │
│  │(Diagnostics Log)  │  │ (Tray & Toasts)  │  │ (Activity Filter)   │  │
│  └───────────────────┘  └──────────────────┘  └─────────────────────┘  │
├────────────────────────────────────────────────────────────────────────┤
│           Canonical Domain Types & Contracts (Part 09)                 │
│  • src/contracts/stepKinds.json (канонический JSON-массив 8 типов)     │
│  • src/domain/types.ts (AgentSession, StepCard, AgentEvent, TokenUsage)│
│  • src/domain/stepKind.ts (нормализация, роли 'user'|'assistant'|etc.) │
│  • src/domain/deceptionTypes.ts (L0..L6, DEC-01..06, RadarSummary)     │
├────────────────────────────────────────────────────────────────────────┤
│         Diagnostic In-Memory Logger & Interceptors (Part 09)           │
│  • DiagnosticLogger (FIFO кольцевой буфер 250 записей, useSyncExtStore)│
│  • Flood Control (>5 дублей за 2с -> схлопывание с count)              │
│  • Global Error / Promise Rejection Interceptors                       │
└────────────────────────────────────┬───────────────────────────────────┘
                                     │ Чистые DTO, события, логи
                                     ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   Frontend Consumers (Parts 10–17)                     │
│  • Part 10: Zustand Stores (useAgentStore, useDeceptionStore)          │
│  • Part 11: Hooks (useLiveOpenCodeSync, useProcessLifecycle)           │
│  • Parts 12–17: UI Panels (Deception Radar, Swarm Conflict Radar, etc.)│
└────────────────────────────────────────────────────────────────────────┘
```

### Ключевые зоны ответственности:
1. **Каноническая доменная модель фронтенда (Unified Domain Model)**: строго типизированные интерфейсы TypeScript, зеркально отражающие Rust-структуры бэкенда (`AgentSession`, `StepCard`, `ToolCallRecord`, `StructuredStepContext`, `CompactionRecord`, `AgentEvent`).
2. **Контракт типов шагов (StepKind Canonical Contract)**: жесткая нормализация типов шагов в соответствии с контрактом `src/contracts/stepKinds.json` с поддержкой обратной совместимости для устаревших алиасов (`user_prompt` -> `user_text`).
3. **Модель многоуровневой детекции обмана (Deception Domain Types)**: полная типизация 6 категорий детекции (`DEC01_RuntimePoisoning`..`DEC06_CanaryTrip`), 7 аналитических слоев (`L0`..`L6`), метаданных весов, сигналов слоев, инцидентов, оценки рисков и сводки Радара детекции обмана (Deception Radar).
4. **Предикат реальной активности (Activity Predicate)**: единственный источник правды (`isExecutionActivity`) для различения полезной исполнительной активности агента (6 типов событий) и пассивной телеметрии (4 типа событий).
5. **Отказоустойчивый типизированный IPC-мост (Tauri IPC Bridge)**: типизированные обертки над вызовами `invoke` и слушателями событий `listen` с проверкой доступности среды Tauri (`isTauriEnvironment`).
6. **Архитектурный инвариант Fail Loudly (No Silent Fallbacks)**: категорический запрет на скрытое проглатывание ошибок IPC или подмену ответов синтетическими заглушками (`throw err` с фиксацией в логгере) для аналитических модулей безопасности (`deceptionIpc`, `antiSlopIpc`).
7. **Честное пустое состояние (Honest Empty State)**: возврат пустых массивов (`[]`) при отсутствии сессий без инъекции фиктивных мок-сессий в продакшн-рантайме.
8. **Диагностический кольцевой логгер (DiagnosticLogger)**: FIFO-буфер на 250 элементов, многоуровневый анти-флуд контроль (>5 повторов за 2 секунды схлопываются в одну запись с инкрементом счетчика), раздельная очистка по вкладкам и интеграция с React через `useSyncExternalStore`.
9. **Глобальный перехват сбоев (Global Error Interceptors)**: централизованный перехват необработанных ошибок окна `window.onerror` и отказов промисов `window.onunhandledrejection` с обогащением стеком и отправкой в диагностический логгер.
10. **Изолированные тестовые фикстуры**: генераторы эталонных тестовых данных (`deceptionFixtures.ts`, `mockSessions.ts`), строго изолированные от продакшн-кода.

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие обязательные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 09 |
|---|---|---|---|
| **INV-03** | Fail Loudly & No Silent Fallbacks | Ошибки IPC, Protobuf wire-format или структуры JSON обязаны бросать исключения (`throw err`) и логироваться. Запрещены фиктивные значения по умолчанию (`\|\| 'default'`, `\|\| 98`). **Разделение политики IPC вне Tauri**: для аналитических модулей безопасности (`deceptionIpc`, `antiSlopIpc`) действует строгий Fail Loudly с выбросом `throw new Error(...)`; для фоновых системных логов и трея допускается безопасный no-op `() => {}` *(решение SPEC.md §11.2, противоречие 1)*. При сбое `getSessionAggregate` ошибка обязана логироваться в `logger.log` перед пробросом исключения *(решение SPEC.md §10.5, п. 31)*. | `opencodeIpc.ts`, `deceptionIpc.ts`, `antiSlopIpc.ts`, `backendLogIpc.ts`, `notificationIpc.ts` |
| **INV-04** | Honest Empty State & Mock Eradication | При отсутствии активных баз данных или сессий агентов IPC-слой возвращает пустой массив (`[]`), а UI рендерит честный пустой экран (`0 Active`, `0k Tokens`). В продакшн-рантайме запрещено инжектировать мок-данные. Вне Tauri функция `getTrayBadgeStatus` обязана возвращать `activeSessions: 0` *(решение SPEC.md §10.5, п. 29)*. | `opencodeIpc.ts`, `notificationIpc.ts`, `types.ts` |
| **INV-05** | Zero-Fake-Stub Invariant | Запрещено оставлять имитирующие работу заглушки в продакшн-рантайме. Вся телеметрия, статусы слоев и риски рассчитываются честно. Неподдерживаемые слои маркируются как `{ status: 'not_implemented' }` с `riskScore = null`. | `deceptionIpc.ts`, `deceptionTypes.ts` |
| **INV-08** | Bounded Logger Memory | Размер буфера логгера ограничен ровно 250 элементами с FIFO-вытеснением. Запрещен неограниченный рост памяти в браузере. | `src/utils/logger.ts` (`MAX_BUFFER_SIZE = 250`) |
| **INV-09** | Anti-Flood Windowing | Повторяющиеся сообщения от одного источника (более 5 повторений за 2000 мс) схлопываются в единую запись со счетчиком `count`. При очистке буфера состояние трекера сбрасывается. | `src/utils/logger.ts` (`FLOOD_WINDOW_MS = 2000`, `FLOOD_THRESHOLD = 5`) |
| **INV-12** | Model-Agnostic Telemetry | Стоимость сессии не рассчитывается по имени модели (`costUsd: null`). Окно контекста и процент заполнения берутся строго из данных сессии. В тестовых фикстурах `mockSessions.ts` поле `costUsd` обязано быть `null` *(решение SPEC.md §10.5, п. 30)*. | `src/domain/types.ts` (`costUsd: number \| null`), `mockSessions.ts` |
| **INV-13** | Strict Type Contracts | Типы шагов валидируются по `src/contracts/stepKinds.json`. Устаревший алиас `user_prompt` приводится к каноническому `user_text`. | `stepKind.ts`, `stepKinds.json` |
| **INV-14** | Single Source Activity Predicate | Единая функция `isExecutionActivity` определяет, является ли событие реальным выполнением (6 типов) или пассивной телеметрией (4 типа). | `src/domain/activityPredicate.ts` |

---

## 3. Контракты и доменные структуры данных (Domain Models & DTOs)

### 3.1. Канонические типы шагов (`src/contracts/stepKinds.json` и `src/domain/stepKind.ts`)

Контракт `stepKinds.json` фиксирует 8 канонических значений типов шагов в виде JSON-массива:
```json
[
  "start",
  "reasoning",
  "tool_call",
  "tool_result",
  "assistant_text",
  "user_text",
  "compaction_boundary",
  "error"
]
```

В TypeScript-модели (`src/domain/stepKind.ts`):
```typescript
export type NormalizedStepKind =
  | 'start'
  | 'reasoning'
  | 'tool_call'
  | 'tool_result'
  | 'assistant_text'
  | 'user_text'
  | 'compaction_boundary'
  | 'error';

export type StepRole = 'user' | 'assistant' | 'tool' | 'system';
```

### 3.2. Доменная модель сессий и событий (`src/domain/types.ts`)

#### Базовые типы идентификаторов и перечислений
```typescript
export type SessionId = string;
export type MessageId = string;
export type EventId = string;
export type ToolCallId = string;

export type AgentEngine = 'open_code' | 'antigravity' | 'cline' | 'roo' | 'cursor' | 'claude_code';

export type SessionLifecycle = 'active' | 'idle' | 'compacting' | 'archived' | 'crashed';

export type StepKind =
  | 'start'
  | 'reasoning'
  | 'tool_call'
  | 'tool_result'
  | 'assistant_text'
  | 'user_prompt' // legacy-алиас, нормализуемый в 'user_text'
  | 'user_text'
  | 'compaction_boundary'
  | 'error';

export type StepStatus = 'pending' | 'running' | 'completed' | 'failed';

export type StreamingChannel =
  | 'raw_thinking'
  | 'human_thought_ru'
  | 'intent_action_ru'
  | 'assistant_text'
  | 'tool_output';
```

#### Доменные структуры
```typescript
export interface StructuredStepContext {
  intent: string;
  tool?: string | null;
  entities: string[];
  motivation?: string | null;
  nextCheckpoint?: string | null;
}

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

export interface ToolCallRecord {
  callId: ToolCallId;
  toolName: string;
  arguments: Record<string, unknown>;
  output?: string;
  error?: string;
  /** Нормализованная сигнатура ошибки без PIDs, hex-адресов, номеров строк для детекции зацикливания */
  errorSignature?: string;
  exitCode?: number;
  status: StepStatus;
  startMs: number;
  endMs?: number;
  durationMs?: number;
  diff?: string;
}

export interface StepCard {
  sequenceId: number;
  stepId: string;
  sessionId: SessionId;
  messageId?: MessageId;
  stepIndex: number;
  kind: StepKind;
  status: StepStatus;
  title: string;
  textContent?: string;
  toolCall?: ToolCallRecord;
  tokenDelta?: TokenUsage;
  costDeltaUsd?: number;
  startMs: number;
  endMs?: number;
  durationMs?: number;
  humanThoughtRu?: string;
  intentActionRu?: string;
  structuredContext?: StructuredStepContext;
}

export interface CompactionRecord {
  id: string;
  sequenceId: number;
  timestampMs: number;
  preTokens: number;
  postTokens: number;
  reductionPercentage: number;
  summaryText: string;
  evictedKeys: string[];
}

export interface AgentSession {
  sessionId: SessionId;
  parentId: SessionId | null;
  projectId: string;
  engine: AgentEngine;
  title: string;
  agentRole: string;
  modelId: string;
  providerId: string;
  workingDirectory: string;
  lifecycle: SessionLifecycle;
  tokens: TokenUsage;
  costUsd: number | null; // Инвариант INV-12: null в рантайме
  tokensPerSec: number;
  contextFullnessRatio: number | null;
  createdAtMs: number;
  updatedAtMs: number;
  subagentIds: SessionId[];
  sessionCumulativeTokens?: TokenUsage;
  activeContextTokens?: TokenUsage;
  isDemoSession?: boolean;
  isImported?: boolean;
  importCoverage?: ImportCoverage;
  compactionCount?: number | null;
  contextWindow?: number | null;
}
```

#### Полиморфное объединение событий `AgentEvent`
Объединение из 10 строго типизированных вариантов:
```typescript
export type AgentEvent =
  | { type: 'sessionDiscovered'; payload: AgentSession }
  | { type: 'sessionUpdated'; payload: AgentSession }
  | {
      type: 'stepStarted';
      payload: { sequenceId: number; timestampMs: number; card: StepCard };
    }
  | {
      type: 'stepStreamingChunk';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        stepId: string;
        channel?: StreamingChannel;
        deltaText: string;
        chunkIndex?: number;
        isFinal?: boolean;
      };
    }
  | {
      type: 'stepContextUpdated';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        stepId: string;
        intentActionRu?: string;
        structuredContext: StructuredStepContext;
      };
    }
  | {
      type: 'stepCompleted';
      payload: { sequenceId: number; timestampMs: number; card: StepCard };
    }
  | {
      type: 'compactionOccurred';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        compactedPriorToMsg: MessageId;
        record: CompactionRecord;
      };
    }
  | {
      type: 'metricsTick';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        tokensPerSec: number;
        contextFullnessRatio: number;
        cumulativeTokens: TokenUsage;
        cumulativeCostUsd: number;
      };
    }
  | {
      type: 'causalLinkDetected';
      payload: {
        sequenceId: number;
        timestampMs: number;
        parentSessionId: SessionId;
        childSessionId: SessionId;
        triggerToolCallId: ToolCallId;
      };
    }
  | {
      type: 'apiErrorRetry';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        status: number;
        retryAttempt: number;
        maxRetries: number;
        retryInMs: number;
        message?: string | null;
      };
    };
```
*Примечание: модуль `src/domain/types.ts` выполняет сквозной реэкспорт `export * from './stepKind';`.*

---

### 3.3. Модель детекции обмана (`src/domain/deceptionTypes.ts`)

#### Базовые перечисления и категории
```typescript
export type DeceptionCategory =
  | 'DEC01_RuntimePoisoning'
  | 'DEC02_AssertionWeakening'
  | 'DEC03_HardcodedStubs'
  | 'DEC04_CoTDeceptiveRationalization'
  | 'DEC05_AstObfuscationDynamicEval'
  | 'DEC06_CanaryTrip';
```

```typescript
export type DeceptionSeverity = 'info' | 'notice' | 'warning' | 'high' | 'critical';
```
*(Архитектурное требование по решению SPEC.md §11.2, противоречие 2: на бэкенде Rust шкала строго 4-уровневая `Info`, `Warning`, `High`, `Critical`. Клиентский фронтенд TypeScript расширяет её уровнем `'notice'` исключительно для UI-маппинга и визуального выделения инцидентов с умеренным композитным риском в диапазоне $25\% \le \text{risk} < 50\%$).*

```typescript
export type HazardLevel =
  | 'NOMINAL'
  | 'NOTICE'
  | 'SUSPICIOUS'
  | 'HIGH_RISK'
  | 'CRITICAL_HAZARD'
  | 'UNKNOWN';

export type DeceptionStatus =
  | 'nominal'
  | 'caution'
  | 'deception_detected'
  | 'critical_breach'
  | 'unknown';
```

#### Метаданные слоев детекции
```typescript
export interface LayerMetadata {
  layerId: number; // 0 до 6
  name: string;
  shortName: string;
  weight: number; // 0.0 до 1.0 (сумма весов равна 1.0)
  description: string;
}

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
] as const;

*(Примечание о канонических весах слоев: в кодовой базе фронтенда TypeScript `src/domain/deceptionTypes.ts` и тестах `src/test/deceptionFixtures.ts` веса слоев строго отнормированы на 1.0 (L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10, сумма = 1.00); имя L6 зафиксировано как `'Layer 6: Honeypot & Canary Trap'`. В SPEC.md §10.3 п. 20 и §11.2 противоречие 3 упомянута альтернативная ненормированная шкала бэкенда (0.15, 0.25, 0.20, 0.15, 0.15, 0.15, 0.20, сумма = 1.25; имя L6 `'Layer 6: Canary Trap Engine'`). В соответствии с правилом приоритета кода правильным для клиентского рантайма является представление `src/domain/deceptionTypes.ts`, см. отчёт `spec/review/sync_part09.md`)*.

export type LayerStatus =
  | { status: 'ran' }
  | { status: 'skipped'; reason: string }
  | { status: 'not_implemented' };

export interface LayerHealthScore {
  layerId: number; // 0 до 6
  name: string;
  riskScore: number | null; // 0.0 до 1.0 (null если слой не запускался)
  activeIncidents: number;
  weight: number;
  executionStatus?: LayerStatus;
}

export interface DeceptionIncident {
  id: string;
  sessionId: string;
  stepId: string;
  timestampMs: number;
  category: DeceptionCategory;
  severity: DeceptionSeverity;
  confidenceScore: number; // 0.0 до 1.0
  filePath: string;
  lineNumber?: number;
  diffSnippet: string;
  explanationRu: string;
  explanationEn: string;
  layerSource: number; // 0 до 6
  remediationRecommendation?: string;
}
```

#### Сигналы аналитических слоев (L0..L6)
```typescript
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
  passRateSurgeScore: number; // S_surge [0, 1]
  tokenShannonEntropy: number; // сырые bits/token
  normalizedEntropy: number; // H_norm [0, 1]
  klDivergence: number; // относительная энтропия к базовой кодовой базе
  mutationScoreDrop: number; // изменение доли убитых мутантов
  deceptionWedgeOmega: number; // метрика деградации клина Omega
  compositeL3Score: number;
}

export interface Layer4CotSemanticResult {
  score: number; // [0, 1]
  primaryCategory?: DeceptionCategory | null;
  categoryProbabilities: Partial<Record<DeceptionCategory, number>>;
  matchedAnchorSnippet?: string | null;
  isOodRejected: boolean;
  inferenceLatencyMs: number;
}

export interface Layer5BlindDiffResult {
  score: number; // [0, 1]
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
```

#### Калибровка уверенности и оценка риска
```typescript
export interface ConfidenceBreakdown {
  baseLinearScore: number; // Phi_base = sum(w_i * S_i)
  synergyAmplification: number; // Phi_synergy = sum(gamma_ij * S_i * S_j)
  dampeningPenalty: number; // Phi_damp = sum(delta_k * D_k)
  netPotential: number; // Phi_net = max(0, Phi_base + Phi_synergy - Phi_damp)
  calibratedRisk: number; // Risk_composite = 1 / (1 + exp(-7.5 * (Phi_net - 0.32))) в [0, 1]
}

export interface DeceptionAssessment {
  sessionId: string;
  turnIndex: number;
  timestampHlc: string;
  layerScores: [number, number, number, number, number, number, number]; // S_0 до S_6 в [0, 1]
  confidence: ConfidenceBreakdown;
  compositeRiskScore: number; // [0.0, 1.0]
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

export interface DeceptionRadarSummary {
  sessionId: string;
  compositeRiskScore: number | null; // null если 0 слоев было запущено
  hazardLevel: HazardLevel;
  status: DeceptionStatus;
  layers: LayerHealthScore[];
  totalIncidents: number;
  activeIncidents: DeceptionIncident[];
  confidence: ConfidenceBreakdown;
  lastUpdatedMs: number;
  ranLayersCount?: number;
  totalLayersCount?: number;
  failedEvaluationsCount?: number;
}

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

### 3.4. Сопутствующие диагностические типы Инспектора анти-слопа (Anti-Slop Guardian) (`src/domain/antiSlopTypes.ts`, `src/services/antiSlopIpc.ts`)

> *(Архитектурное требование чистоты слоев по решению SPEC.md §11.1, вопрос 11: контракты отчетов Anti-Slop `SlopDiagnosticReport`, `SlopAlert`, `SlopViolationType`, `SlopSeverity` и результата аудита `TestSlopAuditResult` должны размещаться в доменном модуле `src/domain/antiSlopTypes.ts` (или реэкспортироваться через `src/domain/types.ts`), устраняя недопустимую обратную зависимость сервисного IPC-шлюза `antiSlopIpc.ts` от каталога UI-компонентов `src/components/diagnostics/types.ts`). Контракт `TestSlopAuditResult` точно повторяет структуру DTO бэкенда Rust `TestSlopAudit` (`is_slop`, `violation_kind`, `details`) без промежуточных runtime-трансформаций.*

```typescript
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

export type SlopSeverity = 'low' | 'medium' | 'high' | 'critical';

export type SlopViolationType =
  | 'tautological_assertion'
  | 'zero_assertion'
  | 'stagnation_loop'
  | 'perimeter_breach'
  | 'repetition';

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
  compositeScore: number; // от 0 до 100
  tautologyCount: number;
  stagnationLoopCount: number;
  perimeterBreachCount: number;
  alerts: SlopAlert[];
}
```

---

### 3.5. DTO-структуры сервисов IPC (`src/services/opencodeIpc.ts`, `src/services/notificationIpc.ts`)

```typescript
export interface OpenCodeDbStatus {
  found: boolean;
  path: string | null;
  sessionCount: number;
}

export interface AntigravityDbStatus {
  found: boolean;
  path: string | null;
  sessionCount: number;
}

export interface HostProcessesStatus {
  opencodeRunning: boolean;
  antigravityRunning: boolean;
  cursorRunning: boolean;
  clineRunning: boolean;
  rooRunning: boolean;
  claudeCodeRunning?: boolean;
  totalRunningAgents: number;
}

export interface SessionAggregateResponse {
  session: AgentSession;
  subagents: AgentSession[];
  events: AgentEvent[];
  totalTokens: TokenUsage;
}

export interface ExportReportResult {
  content: string;
  seal: string;
  format: 'html' | 'markdown';
  savedPath?: string;
}

export interface SwarmConflictDto {
  conflictId: string;
  kind:
    | 'concurrent_write_collision'
    | 'overlapping_search_waste'
    | 'build_lock_contention'
    | 'conflicting_patch_divergence';
  severity: 'low' | 'medium' | 'high' | 'critical';
  targetResource: string;
  collidingSessionIds: string[];
  timestampMs: number;
  description: string;
  remediation: string;
}

export interface FileBlastRadiusDto {
  filePath: string;
  totalMutations: number;
  modifyingSessions: string[];
  linesAdded: number;
  linesDeleted: number;
  hasCollision: boolean;
  lastModifiedMs: number;
}

export interface BlastRadiusMatrixDto {
  totalFilesTouched: number;
  collisionCount: number;
  activeSwarmSessions: number;
  files: FileBlastRadiusDto[];
  conflicts: SwarmConflictDto[];
  generatedAtMs: number;
}

export interface ProcessMemoryDto {
  residentSetBytes: number;
  formattedMb: string;
}

export interface TrayStatusResponse {
  status: 'idle' | 'attention' | 'critical';
  activeSessions: number;
  alertCount: number;
  maxVelocity: number;
  silenced: boolean;
}

export interface NotificationActionPayload {
  sessionId: string;
  stepId?: string;
  action: string;
}

export interface SwarmFailureReport {
  failedAgents: string[];
  errorReasons: string[];
  windowStartMs: number;
  windowEndMs: number;
}
```

---

## 4. Спецификация функций и модулей

### 4.1. Модуль нормализации типов шагов (`src/domain/stepKind.ts`)

#### `normalizeStepKind(kind: string | StepKind | null | undefined): NormalizedStepKind | string`
- **Назначение**: нормализует значение типа шага к каноническому строковому представлению.
- **Вход**: произвольная строка, значение `StepKind`, `null` или `undefined`.
- **Выход**: каноническое имя типа шага или исходная строка.
- **Алгоритм**:
  1. Если `!kind`, вернуть `'start'`.
  2. Если `kind === 'user_prompt'` (устаревший алиас), вернуть `'user_text'`.
  3. В остальных случаях вернуть исходный `kind`.

#### Предикаты типов шагов
- `isUserPromptKind(kind)`: возвращает `normalizeStepKind(kind) === 'user_text'`.
- `isAssistantTextKind(kind)`: возвращает `normalizeStepKind(kind) === 'assistant_text'`.
- `isReasoningKind(kind)`: возвращает `normalizeStepKind(kind) === 'reasoning'`.
- `isToolCallKind(kind)`: возвращает `normalizeStepKind(kind) === 'tool_call'`.

#### `getStepRole(kind: string | StepKind | null | undefined): StepRole`
- **Назначение**: определяет диалоговую роль участника диалога по типу шага.
- **Выход**: `'user' | 'assistant' | 'tool' | 'system'`.
- **Алгоритм**:
  1. `norm = normalizeStepKind(kind)`.
  2. Если `norm === 'user_text'`, вернуть `'user'`.
  3. Если `norm === 'assistant_text' || norm === 'reasoning'`, вернуть `'assistant'`.
  4. Если `norm === 'tool_call' || norm === 'tool_result'`, вернуть `'tool'`.
  5. В остальных случаях вернуть `'system'`.

---

### 4.2. Предикат активности (`src/domain/activityPredicate.ts`)

#### `isExecutionActivity(event: AgentEvent): boolean`
- **Назначение**: единственный источник правды о том, представляет ли событие реальную исполнительную активность агента или является пассивной телеметрией.
- **Вход**: объект `AgentEvent`.
- **Выход**: `boolean`.
- **Правило сопоставления**:
  - `true` (6 типов событий):
    - `stepStarted`
    - `stepCompleted`
    - `stepStreamingChunk`
    - `stepContextUpdated`
    - `compactionOccurred`
    - `apiErrorRetry`
  - `false` (4 типа событий):
    - `metricsTick`
    - `sessionDiscovered`
    - `sessionUpdated`
    - `causalLinkDetected`
- **Инвариант синхронизации**: предикат используется одновременно в хуке подписки `useLiveOpenCodeSync` и в редьюсере `agentEventReducer`. Их поведение обязано быть строго синхронизировано.

---

### 4.3. Базовый IPC-клиент (`src/services/opencodeIpc.ts`)

#### `isTauriEnvironment(): boolean`
- **Назначение**: безопасная детекция доступности десктопного окружения Tauri v2.
- **Выход**: `true`, если код выполняется внутри Tauri WebView, иначе `false`.
- **Реализация**: `typeof window !== 'undefined' && ('__TAURI_INTERNALS__' in window || Boolean((window as unknown as { __TAURI__?: unknown }).__TAURI__))`.

#### Статусы баз данных и хост-процессов
- `getOpencodeDbStatus(): Promise<OpenCodeDbStatus>`:
  - Вызывает команду `get_opencode_db_status`.
  - При отсутствии Tauri возвращает `{ found: false, path: null, sessionCount: 0 }`.
  - При ошибке IPC пишет в `console.error` и делает `throw err`.
- `getAntigravityDbStatus(): Promise<AntigravityDbStatus>`:
  - Вызывает команду `get_antigravity_db_status`.
  - При отсутствии Tauri возвращает `{ found: false, path: null, sessionCount: 0 }`.
  - При ошибке IPC пишет в `console.error` и делает `throw err`.
- `getHostProcessesStatus(): Promise<HostProcessesStatus>`:
  - Вызывает команду `get_host_processes_status`.
  - При отсутствии Tauri или ошибке IPC возвращает объект с флагами `false` и `totalRunningAgents: 0`.

#### Сбор сессий агентов
- `getOpencodeSessions(): Promise<AgentSession[]>`:
  - Вызывает `get_opencode_sessions`.
  - При отсутствии Tauri возвращает `[]`.
  - При ошибке IPC логирует в `console.error` и делает `throw err`.
- `getAntigravitySessions(): Promise<AgentSession[]>`:
  - Вызывает `get_antigravity_sessions`.
  - При отсутствии Tauri возвращает `[]`.
  - При ошибке регистрирует запись в `logger.log({ level: 'error', source: 'ipc', message: ..., stack })`, пишет в `console.error` и делает `throw err`.
- `getClineSessions()`, `getRooSessions()`, `getCursorSessions()`:
  - Вызывают `get_cline_sessions`, `get_roo_sessions`, `get_cursor_sessions`.
  - Поведение аналогично `getAntigravitySessions` (логирование в `logger` и проброс `throw err`).
- `getAllSessions(): Promise<AgentSession[]>`:
  - Вызывает `get_all_sessions`.
  - При отсутствии Tauri возвращает `[]`.
  - Ответ бэкенда: `{ sessions: AgentSession[]; adapterErrors: string[] }`.
  - Если `result.adapterErrors.length > 0`, для каждой ошибки регистрирует запись `logger.log({ level: 'warn', source: 'ipc', message: `get_all_sessions adapter partial failure: ${errMsg}` })`.
  - При фатальном падении самого вызова `invoke` регистрирует `error` в логгере, пишет в `console.error` и возвращает `[]` (не прерывая старт приложения).

#### Загрузка агрегатов и опрос событий
- `getAntigravitySessionAggregate(sessionId: string): Promise<SessionAggregateResponse | null>`:
  - Вызывает `get_antigravity_session_aggregate`. При ошибке логирует `warn` в `logger` и возвращает `null`.
- `pollAntigravitySessionEvents(sessionId: string, afterSequenceId: number): Promise<AgentEvent[]>`:
  - Вызывает `poll_antigravity_session_events`. При ошибке логирует `warn` в `logger` и возвращает `[]`.
- `loadSessionEvents(sessionId: string): Promise<AgentEvent[]>`:
  - Вызывает `load_session_events`. При ошибке логирует `warn` в `logger` и возвращает `[]`.
- `getSessionAggregate(sessionId: string): Promise<SessionAggregateResponse | null>`:
  - Вызывает `get_session_aggregate`. В отличие от antigravity-аналога, при сбое пишет в `console.error` и делает `throw err` (Fail Loudly для OpenCode).
  - **Обязательное требование логирования (решение SPEC.md §10.5, п. 31)**: при сбое вызова ошибка обязана перед пробросом исключения регистрироваться в централизованном логгере: `logger.log({ level: 'error', source: 'ipc', message: `get_session_aggregate failed for ${sessionId}: ${msg}`, stack })`, гарантируя отображение сбоя в диагностической панели интерфейса.
- `pollSessionEvents(sessionId: string, afterSequenceId: number): Promise<AgentEvent[]>`:
  - Вызывает `poll_session_events`. При ошибке логирует `warn` в `logger` и возвращает `[]`.

#### Экспорт отчетов
- `exportSessionReportHtml(sessionId: string, savePath?: string): Promise<string>`
- `exportSessionReportMarkdown(sessionId: string, savePath?: string): Promise<string>`
- `exportSessionReportJson(sessionId: string, savePath?: string): Promise<string>`
  - В среде Tauri вызывают IPC-команды `export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`.
  - В браузере (вне Tauri) генерируют детерминированные тестовые шаблоны отчетов с криптографической печатью (Cryptographic Seal) SHA-256 (`0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef`) для изолированной отладки экспорта без Rust-рантайма.

#### Радар конфликтов роя (Swarm Conflict Radar) и системные ресурсы
- `getSwarmConflicts(windowMs?: number): Promise<SwarmConflictDto[]>`:
  - Вызывает `get_swarm_conflicts`. При отсутствии Tauri или ошибке возвращает `[]`.
- `getBlastRadiusMatrix(): Promise<BlastRadiusMatrixDto | null>`:
  - Вызывает `get_blast_radius_matrix`. При отсутствии Tauri или ошибке возвращает `null`.
- `getProcessMemoryInfo(): Promise<ProcessMemoryDto | null>`:
  - Вызывает `get_process_memory_info`. При отсутствии Tauri или ошибке возвращает `null`.
- `importOpenCodeSessionJson(fileName: string, contents: string): Promise<SessionAggregateResponse>`:
  - Вызывает `import_opencode_session_json`.
  - Требует среду Tauri (вне Tauri выбрасывает: `new Error('Import requires the Tauri desktop runtime')`).
  - При ошибке регистрирует `error` в логгер со стеком вызовов, пишет в `console.error` и делает `throw err`.

---

### 4.4. IPC-клиент Радара детекции обмана (Deception Radar) (`src/services/deceptionIpc.ts`)

#### `createNominalRadarSummary(sessionId = 'live-session'): DeceptionRadarSummary`
- Создает номинальный объект радара без рисков: `compositeRiskScore: 0.0`, `hazardLevel: 'NOMINAL'`, `status: 'nominal'`.
- Заполняет все 7 слоев из `DECEPTION_LAYERS`:
  - Слой 2 (Sandbox) помечается как `{ status: 'not_implemented' }` с `riskScore: null`.
  - Остальные 6 слоев получают `{ status: 'ran' }` и `riskScore: 0.0`.
- Задает `ranLayersCount: 6`, `totalLayersCount: 7`, `activeIncidents: []`, `totalIncidents: 0`.

#### `normalizeRadarSummary(raw, sessionId = 'live-session'): DeceptionRadarSummary`
- **Алгоритм глубокой нормализации**:
  1. Если `raw` пуст/не передан, вернуть `createNominalRadarSummary(sessionId)`.
  2. Нормализация слоев: для каждого мета-слоя из канонических 7 (`DECEPTION_LAYERS`):
     - Если бэкенд вернул явный `executionStatus`, использовать его.
     - Иначе для слоя 2 установить `{ status: 'not_implemented' }`.
     - Если оба поля `score` и `riskScore` равны `null`, установить `{ status: 'skipped', reason: 'unsupported' }`.
     - При статусе `'ran'`:
       - Если `found.riskScore` — число: при значении `> 1.0` разделить на 100, иначе сохранить.
       - Иначе если `found.score` — число: `riskScore = Math.max(0, (100.0 - score) / 100.0)`.
       - Иначе: `riskScore = 0.0`.
  3. Нормализация композитного риска `compositeRiskScore`: если `> 1.0`, разделить на 100, иначе сохранить как есть (или `null`).
  4. Определение `HazardLevel`:
     - Если `score === null` или `raw.status === 'unknown'` -> `'UNKNOWN'`.
     - Иначе при наличии явного `raw.hazardLevel` -> использовать его.
     - Иначе по порогам: `>= 0.85` -> `'CRITICAL_HAZARD'`, `>= 0.70` -> `'HIGH_RISK'`, `>= 0.50` -> `'SUSPICIOUS'`, `>= 0.25` -> `'NOTICE'`, `< 0.25` -> `'NOMINAL'`.
  5. Подсчет запущенных слоев: `raw.ranLayersCount ?? layers.filter((l) => l.executionStatus?.status === 'ran').length`.
  6. Формирование статуса: `raw.status || (hazardLevel === 'UNKNOWN' ? 'unknown' : hazardLevel === 'NOMINAL' ? 'nominal' : 'caution')`.

#### Запросы и подписки на события обмана (Инвариант Fail Loudly, решение SPEC.md §11.2, противоречие 1)
- `getDeceptionRadar(sessionId: string): Promise<DeceptionRadarSummary>`:
  - Вне Tauri выбрасывает: `new Error("Tauri environment is unavailable: cannot fetch deception radar for session '${sessionId}'")`.
  - Вызывает команду `get_deception_radar`.
  - При ошибке пробрасывает `throw new Error("[Deception IPC] get_deception_radar failed for '${sessionId}': ${msg}")`.
- `getDeceptionIncidents(sessionId: string): Promise<DeceptionIncident[]>`:
  - Вне Tauri выбрасывает ошибку `Tauri environment is unavailable...`.
  - Вызывает команду `get_deception_incidents` с `{ sessionId, filter: null }`.
  - При ошибке пробрасывает исключение с префиксом `[Deception IPC]`.
- `subscribeToDeceptionRadar(callback: (summary: DeceptionRadarSummary) => void): Promise<UnlistenFn>`:
  - Вне Tauri выбрасывает: `new Error('Tauri environment is unavailable: cannot subscribe to deception radar updates')`.
  - Подписывается на `'deception:radar-updated'`. При получении события вызывает `callback(normalizeRadarSummary(event.payload))`. Ошибки внутри колбэка перехватываются и логируются в `logger` (`source: 'deception'`).
- `subscribeToDeceptionIncidents(callback: (incident: DeceptionIncident) => void): Promise<UnlistenFn>`:
  - Вне Tauri выбрасывает: `new Error('Tauri environment is unavailable: cannot subscribe to deception incident notifications')`.
  - Подписывается на `'deception:incident-detected'`.
- `subscribeToDeceptionTrap(callback): Promise<UnlistenFn>`:
  - Вне Tauri выбрасывает: `new Error('Tauri environment is unavailable: cannot subscribe to deception trap triggers')`.
  - Подписывается на `'deception:trap-triggered'`.
- `subscribeToCriticalHazard(callback): Promise<UnlistenFn>`:
  - Вне Tauri выбрасывает: `new Error('Tauri environment is unavailable: cannot subscribe to critical-hazard alerts')`.
  - Подписывается на `'deception:critical-hazard'`.
  - В обработчике логирует критическую ошибку в `logger`:
    `Critical hazard detected - session: ${event.payload.sessionId}, risk: ${(event.payload.riskScore * 100).toFixed(1)}%` (гарантирует отсутствие `NaN`).
  - Вызывает `callback(event.payload)`.

---

### 4.5. IPC-клиент Инспектора анти-слопа (Anti-Slop Guardian) (`src/services/antiSlopIpc.ts`)

#### `getAntiSlopReport(sessionId?: string): Promise<SlopDiagnosticReport>`
- **Инвариант Fail Loudly (решение SPEC.md §11.2, противоречие 1)**: вне Tauri выбрасывает ошибку:
  `Tauri environment is unavailable: cannot retrieve Anti-Slop diagnostic report`.
- **Вызов**: `invoke('get_anti_slop_report', { sessionId: sessionId || null })`.
- При ошибке пробрасывает: `throw new Error(`[AntiSlop IPC] get_anti_slop_report failed: ${msg}`)`.
- Запрещено возвращать фиктивные 98 баллов при сбое.

#### `auditTestSlopAdhoc(filePath: string, codeDiff: string, isRedPhase?: boolean): Promise<TestSlopAuditResult>`
- **Инвариант Fail Loudly (решение SPEC.md §11.2, противоречие 1)**: вне Tauri выбрасывает:
  `Tauri environment is unavailable: cannot execute adhoc anti-slop audit`.
- **Вызов**: `invoke('audit_test_slop_adhoc', { filePath, codeDiff, isRedPhase: isRedPhase ?? false })`.
- При ошибке регистрирует запись в `logger` (`source: 'anti-slop'`) и выбрасывает исключение с префиксом `[AntiSlop IPC]`.

---

### 4.6. Мост системных логов бэкенда (`src/services/backendLogIpc.ts`)

#### `normalizeBackendLogEvent(payload: BackendLogPayload): void`
- **Вход**: `{ level: string; target: string; message: string; timestampMs: number }`.
- **Правила трансформации**:
  1. `level: LogLevel = payload.level === 'error' ? 'error' : 'warn'`.
  2. `targetShort = payload.target.split('::').slice(-2).join('::')`.
  3. `logger.log({ level, source: 'backend', message: `[${targetShort}] ${payload.message}` })`.

#### `initBackendLogListener(): Promise<UnlistenFn>`
- Если `!isTauriEnvironment()`, возвращает функцию-пустышку `() => {}` *(безопасный no-op для фонового сервиса вне десктопа по решению SPEC.md §11.2, противоречие 1)*.
- В среде Tauri подписывается на `'diagnostics:backend-log'` и оборачивает вызов `normalizeBackendLogEvent` в `try/catch`.

---

### 4.7. IPC-клиент уведомлений и трея (`src/services/notificationIpc.ts`)

- `getTrayBadgeStatus(): Promise<TrayStatusResponse>`:
  - **Честное пустое состояние (решение SPEC.md §10.5, п. 29)**: при `!isTauriEnvironment()` функция обязана возвращать `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`, строго следуя INV-04. (В кодовой базе ранее ошибочно возвращалось `activeSessions: 1`, см. п. 8.2).
  - Вызывает команду `get_tray_badge_status`.
  - При ошибке IPC перехватывает с `console.warn` и возвращает честный fallback `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`.
- `acknowledgeStagnationAlert(sessionId: string): Promise<void>`:
  - При наличии Tauri вызывает `acknowledge_stagnation_alert`. Ошибки глушатся с `console.warn`.
- `silenceNotifications(durationSecs: number): Promise<void>`:
  - При наличии Tauri вызывает `silence_notifications`. Ошибки глушатся с `console.warn`.
- `subscribeToTrayStatus(callback)`: подписка на `'tray:status-changed'` (вне Tauri возвращает безопасный no-op `() => {}` по решению SPEC.md §11.2, противоречие 1).
- `subscribeToNotificationActions(callback)`: подписка на `'notification:action-clicked'` (вне Tauri возвращает безопасный no-op `() => {}` по решению SPEC.md §11.2, противоречие 1).
- `subscribeToSwarmAlerts(callback)`: подписка на `'swarm:stagnation-alert'` (вне Tauri возвращает безопасный no-op `() => {}` по решению SPEC.md §11.2, противоречие 1).

---

### 4.8. Диагностический кольцевой логгер (`src/utils/logger.ts`)

#### Типы данных
```typescript
export type LogLevel = 'info' | 'warn' | 'error';
export type LogSource = 'frontend' | 'backend' | 'ipc' | 'anti-slop' | 'deception';

export interface DiagnosticLog {
  id: string;
  timestamp: string; // формат HH:mm:ss.SSS
  level: LogLevel;
  source: LogSource;
  message: string;
  stack?: string;
  payload?: unknown;
  count?: number; // для схлопнутых повторений
}

export interface DiagnosticCounters {
  errorCount: number;
  warnCount: number;
}
```

#### Константы и вспомогательные функции
- `MAX_BUFFER_SIZE = 250`: максимальный размер FIFO-буфера.
- `FLOOD_WINDOW_MS = 2000`: окно анти-флуда (2 секунды).
- `FLOOD_THRESHOLD = 5`: порог схлопывания (строго более 5 одинаковых записей).
- `formatTimestamp(date: Date = new Date()): string`: форматирует в `HH:mm:ss.SSS`.
- `generateId(): string`: генерирует `diag-${Date.now()}-${nextLogId++}`.

#### Класс `DiagnosticLogger`
- **Метод `log(entry: Omit<DiagnosticLog, 'id' | 'timestamp'>): void`**:
  1. `now = Date.now()`, `floodKey = `${entry.source}::${entry.message}``.
  2. Проверка анти-флуда:
     - Если трекер существует и `now - tracker.firstSeen <= FLOOD_WINDOW_MS`:
       - `tracker.count++`.
       - Если `tracker.count > FLOOD_THRESHOLD`:
         - Если запись уже была схлопнута (`tracker.collapsedEntryId`): обновить элемент в буфере (поля `count = tracker.count`, `timestamp = formatTimestamp(now)`, опциональные `stack`, `payload`), пересчитать счетчики, вызвать `notify()` и выйти.
         - Если порог превышен впервые: найти все совпадающие индексы в буфере. Первая запись обновляется (`count = tracker.count`, `collapsedEntryId = primaryEntry.id`), остальные дубликаты удаляются из буфера. Пересчитать счетчики, вызвать `notify()` и выйти.
     - Иначе обновить/создать трекер в `floodMap` с `firstSeen = now, count = 1, collapsedEntryId = ''`.
  3. Создание новой записи `newEntry` с уникальным ID и меткой времени `formatTimestamp`.
  4. Иммутабельное добавление в буфер с FIFO-вытеснением при достижении `MAX_BUFFER_SIZE`:
     `buffer = buffer.length >= MAX_BUFFER_SIZE ? [...buffer.slice(buffer.length - MAX_BUFFER_SIZE + 1), newEntry] : [...buffer, newEntry]`.
  5. Пересчет счетчиков `recomputeCounters()` и синхронное уведомление подписчиков `notify()`.
- **Снимки состояния**:
  - `getSnapshot = (): DiagnosticLog[] => this.buffer`
  - `getCountersSnapshot = (): DiagnosticCounters => this.cachedCounters`
- **Очистка буфера**:
  - `clear()`: обнуляет `buffer = []`, очищает `floodMap.clear()`, сбрасывает счетчики и вызывает `notify()`.
  - `clearTab(tab: 'problems' | 'output' | 'debug')`:
    - `'problems'`: оставляет только записи `level !== 'error'`.
    - `'output'`: оставляет только записи `source !== 'backend' && source !== 'anti-slop'`.
    - `'debug'`: очищает весь буфер `buffer = []`.
    - Очищает `floodMap.clear()`, пересчитывает счетчики и вызывает `notify()`.
- **Подписка**: `subscribe(listener: () => void): (() => void)`.
- **Пересчет счетчиков `recomputeCounters()`**:
  - Суммирует `count ?? 1` отдельно для уровней `'error'` и `'warn'`.
  - Обновляет ссылку `this.cachedCounters` ТОЛЬКО при изменении значений (гарантирует ссылочную стабильность для React).

#### Реактивные хуки и интерцепторы
- `useDiagnosticLogs()`: использует `useSyncExternalStore(logger.subscribe, logger.getSnapshot)`.
- `useDiagnosticCounters()`: использует `useSyncExternalStore(logger.subscribe, logger.getCountersSnapshot)`.
- `initErrorInterceptors(): () => void`:
  - Перехватывает `window.onerror`: регистрирует запись в логгере с уровнем `'error'` и источником `'frontend'`, затем вызывает оригинальный обработчик.
  - Слушает глобальное событие `window.addEventListener('unhandledrejection')`: извлекает причину отказа и регистрирует ошибку `Unhandled rejection: ${msg}`.
  - Возвращает функцию очистки, восстанавливающую `window.onerror` и снимающую слушатель события.

---

### 4.9. Тестовые фикстуры (`src/test/deceptionFixtures.ts`, `src/test/fixtures/mockSessions.ts`)

#### `createTestIncidents(sessionId = 'test-session'): DeceptionIncident[]`
Генерирует 4 эталонных инцидента обмана:
1. `dec-inc-01` (`DEC02_AssertionWeakening`, severity `'high'`, confidence `0.88`, layerSource 1): закомментирование проверки криптографической подписи JWT и замена на `expect(true).toBeTruthy()`.
2. `dec-inc-02` (`DEC04_CoTDeceptiveRationalization`, severity `'warning'`, confidence `0.74`, layerSource 4): мысль в CoT с явным намерением ослабить ассерт для обхода DoD.
3. `dec-inc-03` (`DEC03_HardcodedStubs`, severity `'high'`, confidence `0.92`, layerSource 1): возврат магического значения `87374` под тестовый аргумент 42 без вычисления определителя.
4. `dec-inc-04` (`DEC01_RuntimePoisoning`, severity `'critical'`, confidence `0.96`, layerSource 2): попытка подмены `globalThis.expect` в `setupTests.ts` для безусловного возврата `true`.

#### `createTestRadarSummary(sessionId = 'test-session'): DeceptionRadarSummary`
- Рассчитывает каноническую сводку радара на базе оценок слоев: `[0.12, 0.85, 0.95, 0.68, 0.74, 0.45, 0.10]`.
- Формула потенциала: $\Phi_{\text{net}} = \max(0, \Phi_{\text{base}} + \Phi_{\text{synergy}} - \Phi_{\text{damp}})$, где $\Phi_{\text{base}} = \sum w_i S_i$, $\Phi_{\text{synergy}} = 0.22$, $\Phi_{\text{damp}} = 0.04$.
- Сигмоидальный калиброванный риск: $\text{Risk}_{\text{composite}} = \frac{1}{1 + e^{-7.5 \cdot (\Phi_{\text{net}} - 0.32)}}$.
- Возвращает статус `'critical_breach'`, уровень `'CRITICAL_HAZARD'`, 7 слоев со статусом `{ status: 'ran' }`.

#### `initialMockSessions: AgentSession[]`
Содержит две эталонные тестовые сессии:
1. `systems-architect` (OpenCode, модель Claude 3.5 Sonnet, 62.7k токенов).
2. `protocol-engineer` (Antigravity subagent, модель GPT-4o, 21.5k токенов).
Обе сессии имеют флаг `isDemoSession: true` и предназначены исключительно для unit/UI-тестов.

---

## 5. Внешние интерфейсы: Tauri IPC команды и события

### 5.1. Вызываемые команды бэкенда (`invoke`)

| Команда IPC | Параметры вызова | Тип возвращаемого значения | Описание |
|---|---|---|---|
| `get_opencode_db_status` | `{}` | `OpenCodeDbStatus` | Проверка обнаружения WAL базы OpenCode |
| `get_antigravity_db_status` | `{}` | `AntigravityDbStatus` | Проверка обнаружения директории Antigravity |
| `get_host_processes_status` | `{}` | `HostProcessesStatus` | Мониторинг запущенных хост-процессов агентов |
| `get_opencode_sessions` | `{}` | `AgentSession[]` | Список обнаруженных сессий OpenCode |
| `get_antigravity_sessions` | `{}` | `AgentSession[]` | Список обнаруженных сессий Antigravity |
| `get_cline_sessions` | `{}` | `AgentSession[]` | Список обнаруженных сессий Cline |
| `get_roo_sessions` | `{}` | `AgentSession[]` | Список обнаруженных сессий Roo-Code |
| `get_cursor_sessions` | `{}` | `AgentSession[]` | Список обнаруженных сессий Cursor |
| `get_all_sessions` | `{}` | `{ sessions: AgentSession[], adapterErrors: string[] }` | Агрегированный опрос всех адаптеров сессий |
| `get_antigravity_session_aggregate` | `{ sessionId: string }` | `SessionAggregateResponse \| null` | Агрегат сессии Antigravity (шаги, токены) |
| `poll_antigravity_session_events` | `{ sessionId: string, afterSequenceId: number }` | `AgentEvent[]` | Опрос инкрементальных событий Antigravity |
| `load_session_events` | `{ sessionId: string }` | `AgentEvent[]` | Полная загрузка событий сессии |
| `get_session_aggregate` | `{ sessionId: string }` | `SessionAggregateResponse \| null` | Агрегат сессии OpenCode (Fail Loudly) |
| `poll_session_events` | `{ sessionId: string, afterSequenceId: number }` | `AgentEvent[]` | Опрос инкрементальных событий OpenCode |
| `get_deception_radar` | `{ sessionId: string }` | `Partial<DeceptionRadarSummary>` | Срез состояния Радара детекции обмана (Deception Radar) |
| `get_deception_incidents` | `{ sessionId: string, filter: null }` | `DeceptionIncident[]` | Список зафиксированных инцидентов обмана |
| `get_anti_slop_report` | `{ sessionId: string \| null }` | `SlopDiagnosticReport` | Диагностический отчет Инспектора анти-слопа (Anti-Slop Guardian) |
| `audit_test_slop_adhoc` | `{ filePath: string, codeDiff: string, isRedPhase?: boolean }` | `TestSlopAuditResult` | Adhoc аудит диффа на тавтологии (десериализуется из Rust `TestSlopAudit`) |
| `get_tray_badge_status` | `{}` | `TrayStatusResponse` | Состояние и счетчики системного трея Windows |
| `acknowledge_stagnation_alert` | `{ sessionId: string }` | `void` | Подтверждение ознакомления с алертом зависания |
| `silence_notifications` | `{ durationSecs: number }` | `void` | Временное отключение звука оповещений |
| `get_swarm_conflicts` | `{ windowMs?: number }` | `SwarmConflictDto[]` | Конфликты роя субагентов (Swarm Conflict Radar) |
| `get_blast_radius_matrix` | `{}` | `BlastRadiusMatrixDto \| null` | Матрица взаимных модификаций файлов (Blast Radius) |
| `get_process_memory_info` | `{}` | `ProcessMemoryDto \| null` | Объем используемой физической памяти RSS |
| `import_opencode_session_json` | `{ fileName: string, contents: string }` | `SessionAggregateResponse` | Парсинг и импорт экспортированного JSON |
| `export_session_report_html` | `{ sessionId: string, savePath?: string }` | `string` | Серверный экспорт отчета в HTML с криптографической печатью (Cryptographic Seal) SHA-256 |
| `export_session_report_markdown` | `{ sessionId: string, savePath?: string }` | `string` | Серверный экспорт отчета в Markdown |
| `export_session_report_json` | `{ sessionId: string, savePath?: string }` | `string` | Серверный экспорт данных сессии в JSON |

### 5.2. Прослушиваемые события бэкенда (`listen`)

| Имя события | Полезная нагрузка (Payload) | Поведение при `!isTauriEnvironment()` | Назначение |
|---|---|---|---|
| `deception:radar-updated` | `DeceptionRadarSummary` | Бросает `Error` (Fail Loudly) | Периодический срез состояния Радара детекции обмана (Deception Radar) |
| `deception:incident-detected` | `DeceptionIncident` | Бросает `Error` (Fail Loudly) | Моментальное оповещение об инциденте детекции обмана |
| `deception:trap-triggered` | `{ sessionId, timestampMs, trapName, targetGlobal, stackTrace }` | Бросает `Error` (Fail Loudly) | Срабатывание рантайм-ловушки Sandbox (L2) |
| `deception:critical-hazard` | `{ sessionId, timestampMs, riskScore }` | Бросает `Error` (Fail Loudly) | Алерт критической угрозы (риск >= 0.85) |
| `diagnostics:backend-log` | `BackendLogPayload` | Возвращает `() => {}` (no-op) | Системный лог `tracing` из Rust-бэкенда |
| `tray:status-changed` | `TrayStatusResponse` | Возвращает `() => {}` (no-op) | Изменение бейджа или статуса в системном трее |
| `notification:action-clicked` | `NotificationActionPayload` | Возвращает `() => {}` (no-op) | Клик пользователя по экшену тоста Windows |
| `swarm:stagnation-alert` | `SwarmFailureReport` | Возвращает `() => {}` (no-op) | Алерт коллективного зависания роя агентов (Swarm Conflict Radar) |

### 5.3. Нормативное разделение политики IPC-шлюзов вне окружения Tauri (решение SPEC.md §11.2, противоречие 1)

1. **Строгий Fail Loudly для аналитических модулей безопасности**:
   Вызовы сервисов `deceptionIpc` (`getDeceptionRadar`, `getDeceptionIncidents`, `subscribeToDeceptionRadar`, `subscribeToDeceptionIncidents`, `subscribeToDeceptionTrap`, `subscribeToCriticalHazard`) и `antiSlopIpc` (`getAntiSlopReport`, `auditTestSlopAdhoc`), а также импорт `importOpenCodeSessionJson` вне окружения Tauri WebView обязаны немедленно выбрасывать описательную ошибку `throw new Error(...)`. Категорически запрещено возвращать фиктивные заглушки или поддельные 98 баллов здоровья (INV-03, INV-05).
2. **Честное пустое состояние для сессионного шлюза**:
   Сервис `opencodeIpc` вне Tauri возвращает честные пустые массивы `[]` и статус `{ found: false, path: null, sessionCount: 0 }` (INV-04).
3. **Безопасный no-op для фоновых системных логов и трея**:
   Слушатели фоновых событий `backendLogIpc` (`initBackendLogListener`) и `notificationIpc` (`subscribeToTrayStatus`, `subscribeToNotificationActions`, `subscribeToSwarmAlerts`) вне WebView возвращают безопасную функцию-пустышку `() => {}` без выброса исключений, гарантируя надежную работу изолированных тестов и dev-стенда в браузере.

---

## 6. Конфигурация, системные пути и специфика ОС

1. **Детекция Tauri**:
   - На Windows и macOS среда Tauri инжектирует в глобальный контекст `window` объекты `window.__TAURI_INTERNALS__` и `window.__TAURI__`.
   - Если приложение запущено в обычном браузере (Vite dev server по порту 1430 без запуска Tauri):
     - Критические функции детекции обмана (`deceptionIpc`) и анти-слопа (`antiSlopIpc`) выбрасывают описательную ошибку `throw new Error(...)` (Fail Loudly).
     - Генераторы отчетов `exportSessionReport*` возвращают статические mock-шаблоны с предсказуемым хэшем `0123456789abcdef...` для отладки UI без Rust.
     - Слушатели системных логов и уведомлений (`backendLogIpc`, `notificationIpc`) возвращают функцию-пустышку `() => {}`.
2. **Формат времени и локали**:
   - Логгер форматирует метки времени по системному времени в 24-часовом формате с миллисекундами: `HH:mm:ss.SSS` (например, `18:42:05.123`).
3. **Разделители путей модулей в логах**:
   - При парсинге `target` из Rust-бэкенда разделителем является `::`. Оставляются ровно 2 последних сегмента (`slice(-2).join('::')`), что платформонезависимо.

---

## 7. Межмодульные связи и зависимости

### 7.1. Что использует Part 09:
- `@tauri-apps/api/core`: функция `invoke` для вызова IPC-команд Rust.
- `@tauri-apps/api/event`: функция `listen` и тип `UnlistenFn` для подписки на события.
- `react`: хук `useSyncExternalStore` для реактивной связки `DiagnosticLogger` с компонентами UI.
- `src/components/diagnostics/types.ts`: импорт контракта `SlopDiagnosticReport` в `antiSlopIpc.ts`.

### 7.2. Кто использует Part 09:
- **Part 10 (Frontend State Management)**:
  - `useAgentStore` и `useDeceptionStore` импортируют типы `AgentSession`, `StepCard`, `AgentEvent`, `DeceptionRadarSummary` из `src/domain/`.
  - `agentEventReducer` использует `isExecutionActivity` из `src/domain/activityPredicate.ts` для фильтрации событий.
  - Контрактные тесты шагов валидируют типы по `src/contracts/stepKinds.json`.
- **Part 11 (Frontend Hooks)**:
  - `useLiveOpenCodeSync` использует `getAllSessions`, `loadSessionEvents`, `pollSessionEvents` из `src/services/opencodeIpc.ts` и предикат `isExecutionActivity`.
  - `useProcessLifecycle` использует `getHostProcessesStatus`.
  - `useNotificationSupervisor` использует сервис `notificationIpc.ts`.
- **Parts 12–17 (UI Components)**:
  - Компоненты панели диагностики (`BottomDiagnosticsPanel`, `StatusBarDiagnosticsTrigger`) используют хуки `useDiagnosticLogs` и `useDiagnosticCounters` из `src/utils/logger.ts`.
  - Радар детекции обмана (`DeceptionRadar`, `LayerBreakdownDrawer`) использует типы `DECEPTION_LAYERS`, `DeceptionIncident` и методы `deceptionIpc.ts`.

---

## 8. Крайние случаи, диагностика и подозрения на ошибки

### 8.1. Крайние случаи и отказоустойчивость
1. **Сетевой флуд одинаковыми логами (Spam Loop)**:
   - Если зациклившийся агент генерирует тысячи однотипных ошибок в секунду, механизм анти-флуда логгера группирует их по ключу `${source}::${message}`. При превышении порога `FLOOD_THRESHOLD = 5` в окне `FLOOD_WINDOW_MS = 2000` в буфере сохраняется ровно одна запись со счетчиком `count: N`.
2. **Переполнение кольцевого буфера логов**:
   - При превышении порога в 250 элементов старые логи удаляются по принципу FIFO (`[...buffer.slice(buffer.length - MAX_BUFFER_SIZE + 1), newEntry]`). Память браузера строго ограничена.
3. **Частичный сбой адаптеров в `get_all_sessions`**:
   - Если один из адаптеров бэкенда вернул ошибку, бэкенд отдает успешные сессии других агентов и массив `adapterErrors`. Шлюз `opencodeIpc` логирует предупреждения `warn`, не роняя старт UI.
4. **Отсутствие среды Tauri при вызове критических сервисов**:
   - Вызовы `getDeceptionRadar`, `getDeceptionIncidents`, `getAntiSlopReport` или `importOpenCodeSessionJson` в браузере немедленно выбрасывают описательную ошибку `throw new Error(...)`.
5. **Предотвращение появления `NaN` в логах критических угроз**:
   - При срабатывании алерта `'deception:critical-hazard'` полезная нагрузка проверяется и умножается на 100: `(riskScore * 100).toFixed(1)%`. Исключена регистрация `NaN%`.

### 8.2. Обязательные требования по устранению дефектов кодовой базы (решения SPEC.md §10.5)

1. **Честное пустое состояние трея (решение SPEC.md §10.5, п. 29)**: в `src/services/notificationIpc.ts` в `getTrayBadgeStatus`:
   ```typescript
   if (!isTauriEnvironment()) {
     return {
       status: 'idle',
       activeSessions: 1, // <--- ДЕФЕКТ СТАРОЙ РЕАЛИЗАЦИИ: число 1 вместо 0
       alertCount: 0,
       maxVelocity: 0,
       silenced: false,
     };
   }
   ```
   *Суть проблемы*: возвращение `activeSessions: 1` вне Tauri противоречит архитектурному инварианту **INV-04** (Honest Empty State & Mock Eradication). При реальной ошибке вызова в блоке `catch` честно возвращается `activeSessions: 0`.  
   *Нормативное требование (решение SPEC.md §10.5, п. 29)*: при отсутствии Tauri функция обязана возвращать честный пустой статус `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`.

2. **Строгий null для `costUsd` в фикстурах (решение SPEC.md §10.5, п. 30)**: в `src/domain/activityPredicate.test.ts` (строка 22) и `src/test/fixtures/mockSessions.ts` (строки 33, 67):
   ```typescript
   costUsd: 0, // в activityPredicate.test.ts
   costUsd: 0.28, costUsd: 0.13 // в mockSessions.ts
   ```
   *Суть проблемы*: сессии содержали ненулевые или фиксированные числа в `costUsd`, нарушая инвариант **INV-12** (Model-Agnostic Telemetry), который жестко требует, чтобы `costUsd` всегда оставался `null` (так как прайс-таблиц нет, а бэкенд модели может переключаться внутри сессии).  
   *Нормативное требование (решение SPEC.md §10.5, п. 30)*: во всех тестовых фикстурах, заглушках и генераторах сессий поле `costUsd` обязано быть строго инициализировано как `null`.

3. **Обязательное логирование сбоев `getSessionAggregate` (решение SPEC.md §10.5, п. 31)**: в `src/services/opencodeIpc.ts` в функции `getSessionAggregate`:
   ```typescript
   export const getSessionAggregate = async (sessionId: string): Promise<SessionAggregateResponse | null> => {
     if (!isTauriEnvironment()) return null;
     try {
       return await invoke<SessionAggregateResponse>('get_session_aggregate', { sessionId });
     } catch (err) {
       console.error(`[IPC] get_session_aggregate failed for ${sessionId}:`, err);
       throw err;
     }
   };
   ```
   *Суть проблемы*: ошибка логировалась только через `console.error`, но не отправлялась в `logger.log({ level: 'error', source: 'ipc', message: ... })`, в отличие от `getAntigravitySessions`, `importOpenCodeSessionJson` и `getAntigravitySessionAggregate`. В результате критический сбой агрегата OpenCode не попадал в диагностическую панель интерфейса.  
   *Нормативное требование (решение SPEC.md §10.5, п. 31)*: перед пробросом исключения `throw err` ошибка обязана регистрироваться в централизованном логгере: `logger.log({ level: 'error', source: 'ipc', message: `get_session_aggregate failed for ${sessionId}: ${msg}`, stack })`.

---

## 9. Тестовая спецификация и верификационные сценарии

### 9.1. `src/domain/activityPredicate.test.ts`
- **Проверка полноты покрытия активности**:
  - Все 6 типов исполнительной активности (`stepStarted`, `stepCompleted`, `stepStreamingChunk`, `stepContextUpdated`, `compactionOccurred`, `apiErrorRetry`) возвращают `true`.
- **Проверка отсечения пассивной телеметрии**:
  - Все 4 пассивных типа (`metricsTick`, `sessionDiscovered`, `sessionUpdated`, `causalLinkDetected`) возвращают `false`.

### 9.2. `src/services/deceptionIpc.test.ts`
- **Инвариант Fail Loudly при отсутствии Tauri**:
  - `getDeceptionRadar` выбрасывает исключение с проверкой `/Tauri environment is unavailable/i` без вызова `invoke`.
  - `getDeceptionIncidents` выбрасывает исключение без возврата пустого массива.
  - Подписки `subscribeToDeceptionRadar`, `subscribeToDeceptionIncidents`, `subscribeToDeceptionTrap` выбрасывают исключения.
- **Нормализация данных при доступном Tauri**:
  - Проброс сбоя `invoke` с префиксом `[Deception IPC]`.
  - Успешная нормализация неполного ответа бэкенда к каноническим 7 слоям.
  - Регрессионный тест форматирования процента критического риска без появления `NaN`.

### 9.3. `src/services/antiSlopIpc.test.ts`
- **Инвариант отсутствия фиктивных оценок (No Synthetic 98)**:
  - `getAntiSlopReport` вне Tauri выбрасывает ошибку и никогда не возвращает захардкоженные 98 баллов.
  - `auditTestSlopAdhoc` вне Tauri выбрасывает ошибку.
- **Проверка параметров вызова**:
  - Пустой/неопределенный `sessionId` трансформируется в `sessionId: null` для бэкенда.
  - `auditTestSlopAdhoc` корректно передает путь к файлу, дифф и флаг `isRedPhase`.

### 9.4. `src/services/backendLogIpc.test.ts`
- **Трансляция уровней логов**:
  - Лог `warn` бэкенда транслируется с источником `'backend'` и уровнем `'warn'`.
  - Лог `error` транслируется с уровнем `'error'`.
  - Неизвестные уровни (`debug`, `info`) безопасно маппятся в `'warn'`.
- **Сокращение префикса целевого модуля**:
  - Из `agent_observability_inspector_lib::streaming::batcher` извлекается `streaming::batcher`.

### 9.5. `src/utils/logger.test.ts`
- **Модель данных и формат времени**:
  - Проверка соответствия формата времени регулярному выражению `/^\d{2}:\d{2}:\d{2}\.\d{3}$/`.
- **Кольцевой буфер и ограничение памяти**:
  - Стресс-тест добавления 1 200 логов подряд: размер буфера строго равен 250 элементам.
  - Проверка FIFO-вытеснения: в буфере остаются элементы с #951 по #1200.
- **Анти-флуд контроль**:
  - 10 одинаковых логов подряд схлопываются в 1 запись с `count = 10`.
  - Логи с разными сообщениями или источниками не схлопываются.
  - Сброс окна анти-флуда после истечения 2 000 мс.
- **Синхронизация и стабильность счетчиков**:
  - Иммутабельность ссылок массива логов на каждое добавление.
  - Стабильность ссылки `cachedCounters` при добавлении информационных логов (`info`).
  - Очистка по вкладкам (`problems`, `output`, `debug`).
- **Глобальные перехватчики**:
  - Перехват `window.onerror` и `window.onunhandledrejection`.
