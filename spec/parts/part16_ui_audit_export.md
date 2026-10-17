# Спецификация Part 16: UI Audit & Export — Multi-Format Audit Report Generator & Export Modal

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля подсистемы клиентской генерации аудиторских отчетов и экспорта рассуждений AI-агентов. Спецификация описывает требования к архитектуре, алгоритмам, типам данных, UI-компонентам и внешним интерфейсам независимо от старого кода.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 16 (UI Audit & Export)** отвечает за формирование, визуализацию, проверку криптографической целостности и сохранение официальных исполнительных отчетов аудита (Executive Incident Audit Reports), а также за экспорт цепочек рассуждений Chain-of-Thought (CoT) в десктопном приложении **Agent Observability Inspector**.

Главная цель подсистемы — предоставить внешним аудиторам, инженерам безопасности и исследователям верифицируемый цифровой след сессии агента, защищенный Криптографической печатью (Cryptographic Seal) SHA-256 ("Verified Un-Tampered Audit Trail"), гарантирующий, что данные телеметрии, модификации файлов, обнаруженные инциденты детектора обмана и рассуждения модели (CoT) не были сфальсифицированы или отредактированы.

### Ключевые зоны ответственности:
1. **Мультиформатный синтезатор отчетов (`reportGenerator.ts`)**:
   - Обогащение базовых отчетов сессии (сгенерированных бэкендом) тремя форматами вывода:
     - **Interactive HTML**: самодостаточный HTML-документ с внедренным JSON-хранилищем сессии (`<script id="session-vault">`), интерактивными аккордеонами diff-патчей, таблицами слоев Радара детекции обмана (Deception Radar), бейджами статусов и внедренными стилями темной темы.
     - **Obsidian Markdown**: структурированный Markdown для баз знаний (Obsidian, Logseq, GitHub) с GitHub Flavored Markdown (GFM) таблицами, блоками `<details>` для унифицированных патчей, синхронизированным списком модифицированных файлов и чек-листом верификации Definition of Done (DoD).
     - **Structured JSON**: машиночитаемый канонический дамп сессии с полной иерархией метрик, инцидентов, ревизий файлов и журнала мыслей. В продакшене отдается напрямую бэкендом Rust, а на клиенте предоставляется вспомогательный синтезатор `synthesizeJsonReport` *(в коде заглушка/mock для dev-тестов)*.
2. **Экспортер рассуждений Chain-of-Thought (`cotExporter.ts`)**:
   - Извлечение, фильтрация, дедупликация и структурирование рассуждений модели (CoT).
   - Двуязычная локализация и нормализация намерений (русский и английский языки).
   - Форматирование рассуждений в форматы Markdown (`.md`), Plain Text (`.txt`) и JSON (`.json`).
   - Утилиты копирования в системный буфер обмена с безопасным фоллбэком (`document.execCommand('copy')`) и скачивания файлов через Blob URL (общие функции форматирования времени выносятся в `src/utils/time.ts` согласно решениям SPEC.md §11.1.16, §11.1.19).
3. **Модальное окно экспорта (`ExportReportModal.tsx`)**:
   - Полноэкранный оверлей с переключением форматов, выбором включаемых секций (Deception Radar, Diff History, Reasoning & Logs).
   - Заморозка снимка сессии (`snapshot freezing` по инварианту SEAL-01) при открытии модального окна для стабилизации Криптографической печати SHA-256 при непрерывном поступлении потоковых данных.
   - Защита от фальсификации метрик (инвариант INV-12): отображение канонических данных из Rust без фронтенд-заглушек или утечек значений активных метрик. Проп `metrics` исключен из интерфейса (решение SPEC.md §11.2.4, §10.6.54).
4. **Криптографический баннер печати (`SealBanner.tsx`)**:
   - Отображение 64-значного SHA-256 хэша Криптографической печати (Cryptographic Seal) целостности сессии с быстрой кнопкой копирования и бейджем верификации `"✓ Verified Un-Tampered Audit Trail"`.
5. **Сетка ключевых метрик (`TelemetryGrid.tsx`)**:
   - Отображение продолжительности, числа шагов (Total Turns), объема токенов, расчетной стоимости (`costUsd = null`), пикового контекста (`peakContextPct`) и индекса честности Anti-Slop Guardian (`antiSlopScore`) с честной обработкой `null`/`undefined` (`n/a`).

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие архитектурные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 16 |
|---|---|---|---|
| **INV-03** | Fail Loudly (No Silent Fallbacks) | Ошибки бэкенда, отсутствие криптографической печати или повреждение формата обязаны приводить к явному выбросу ошибки (`throw new Error`) и отображению баннера ошибки. Категорически запрещено генерировать фиктивные печати на фронтенде или маскировать сбой тихими заглушками (`\|\| 'dummy'`). | `ExportReportModal.tsx`: проверка длины 64 символа у `cryptographicSeal`, отображение баннера `role="alert"` при сбое IPC. |
| **INV-04** | Honest Empty State | При отсутствии баз данных агентов или сессий UI обязан отображать реальное пустое состояние (0 сессий, 0 токенов, 'n/a'). Запрещено инжектировать синтетические или моковые данные. | `TelemetryGrid.tsx`, `ExportReportModal.tsx`: при `null` отображаются честные `n/a`, без подстановки `$0.00` или `0.0%`. |
| **INV-12** | Model-Agnostic Telemetry | Окно контекста и расчетная стоимость никогда не выводятся из имени модели. Если бэкенд возвращает `costUsd = null` или `peakContextPct = null`, UI обязан выводить `'n/a'`. Запрещено подмешивать локальные эвристические числа из `activeMetrics` или подставлять `$0.00` / `0.0%`. Проп `metrics` удален из компонента экспорта (решение SPEC.md §11.2.4, §10.6.54). | `TelemetryGrid.tsx`, `ExportReportModal.tsx`: все метрики читаются строго из ответа бэкенда Rust, локальные `_metrics` удалены. |
| **SEAL-01** | Cryptographic Seal Freezing | При открытии `ExportReportModal` снимок сессии (`snapshot`) обязан замораживаться (`exportedAt = new Date().toISOString()`, фиксация списков инцидентов, диффов, шагов и логов). Течение системного времени или тики живых метрик не должны изменять вычисленную печать SHA-256 внутри открытого окна. | `ExportReportModal.tsx`: фиксация состояния в хуке `useEffect` по триггеру `isOpen`. |
| **DIFF-01** | Single Source of Truth for Modified Files | Секция `### 📝 Files Modified & Receipts` в Markdown-отчете синхронизируется исключительно из валидированных и дедуплицированных путей `diffHistoryEntries`. Любой старый список заменяется актуальным срезом. | `reportGenerator.ts` (`synthesizeMarkdownReport`): замена блока регулярным выражением. |
| **PATH-01** | Win32 Path Normalization & Canonicalization | Пути к файлам обязаны нормализоваться: замена обратных слэшей `\` на `/`, приведение буквы диска Windows к верхнему регистру (`c:` → `C:`), удаление кавычек, склейка относительных путей с `projectRoot`. | `reportGenerator.ts` (`normalizeFilePath`). |
| **PATH-02** | Strict File Path Allowlist & Anti-Synthetic Filter | Пути файлов в истории диффов проходят строгую фильтрацию: запрещены `/dev/null`, синтетические ID шагов (`file_<uuid>`), строки отладочных логов (`step_index:`, `SYSTEM_MESSAGE`), а расширение обязано входить в белый список из 39 допустимых типов. | `reportGenerator.ts` (`isValidModifiedFilePath`, `ALLOWED_FILE_EXTENSIONS`). |
| **COT-01** | Defensive Title Sanitization & Anti-Nesting | Заголовки категорий CoT очищаются от префиксов `Thought:`, счетчиков длительности (`Thought for 5s:`), квадратных скобок и маркеров шагов (`[Step 1956] [08:07:52] [Requirements Analysis]`). Если очищенный заголовок > 60 символов или содержит скобки — активируется безопасный фоллбэк (`Model Reasoning`). | `cotExporter.ts` (`sanitizeCategoryTitle`). |
| **COT-02** | Deduplication & State Preservation | При экспорте цепочки CoT шаги фильтруются по `normalizeStepKind(kind) === 'reasoning'`, дедуплицируются по ключу `seq-${sequenceId}` (или `step-${stepId}`), при коллизии сохраняется карточка с наибольшим объемом текста или статусом `completed`. | `cotExporter.ts` (`getReasoningSteps`). |
| **JSON-01** | Rust-Driven JSON Export (No Synthetic Client JSON) | В продакшене экспорт JSON формируется исключительно бэкендом Rust (`exportSessionReportJson`). Клиентская функция `synthesizeJsonReport` помечена как `@deprecated DEV-ONLY mock` и не должна вызываться в основном UI-потоке сохранения. | `reportGenerator.ts`, `ExportReportModal.tsx`. |

---

## 3. Модели данных, DTO и интерфейсы типов

Все интерфейсы строго типизированы в TypeScript.

### 3.1. Опции экспорта отчета (`ReportExportOptions`)

```typescript
export interface ReportExportOptions {
  /** Включать ли Радар детекции обмана (Deception Radar, Layers 0–6) */
  includeDeception: boolean;
  /** Включать ли историю диффов файлов и сводные таблицы модификаций */
  includeDiffHistory: boolean;
  /** Включать ли рассуждения агента (CoT) и буфер терминальных логов */
  includeLogsAndThoughts: boolean;
}
```

### 3.2. Канонический JSON-отчет аудита

Существует два формата JSON-отчета, которые должны быть разграничены:

#### 3.2.1. Канонический JSON от бэкенда Rust (`exportSessionReportJson`)
Реальный payload, возвращаемый бэкендом Rust (команда `export_session_report_json`), имеет плоскую структуру корневых полей:

```typescript
export interface CanonicalRustSessionExportPayload {
  sessionId: string;
  title: string;
  engine: string;
  modelId: string | null;
  turns: number;
  userTurns: number;
  assistantMessages: number;
  llmSteps: {
    stepStart: number;
    stepFinish: number;
  };
  toolCalls: number;
  toolErrors: number;
  tokens: number;
  tokensBreakdown: {
    input: number;
    output: number;
    reasoning: number;
    cacheRead: number;
    cacheWrite: number;
    total: number;
  };
  peakStepContextTokens: number;
  peakContextPct: number | null;
  costUsd: number | null;
  costSource: string;
  outcome: string;
  duration: string;
  compactionCount: number;
  antiSlopScore: number;
  subagents: Array<{ id: string; name: string }>;
  filesModified: string[];
  fileDiffStats: Array<{ path: string; additions: number; deletions: number }>;
  verificationChecks: Array<[string, boolean | null]>;
  importCoverage?: {
    partsTotal: number;
    mapped: number;
    skipped: Record<string, number>;
    unknownFields: string[];
  };
  snapshotPatches: Array<{ path: string; patch: string }>;
  snapshotPatchesCount: number;
  sessionEndedAt: string | null;
  exportedAt: string;
  cryptographicSeal: string; // 64 hex-символа SHA-256
}
```

#### 3.2.2. DTO клиентского тестового синтезатора (`StructuredAuditReportJson`)
Используется только во вспомогательной функции `synthesizeJsonReport` *(в коде заглушка/mock для dev-тестов)*:

```typescript
export interface StructuredAuditReportJson {
  sessionId: string;
  engine: string;
  exportedAt: string;
  metrics: {
    duration: string;
    turns: number;
    tokens: number;
    costUsd: number | null;
    peakContextPct: number | null;
    antiSlopScore: number;
  };
  importCoverage?: {
    partsTotal: number;
    mapped: number;
    skipped: Record<string, number>;
    unknownFields: string[];
  };
  verificationChecks?: Array<[string, boolean | null]>;
  deceptionRadar?: {
    compositeRiskScore: number | null;
    hazardLevel: string;
    status: string;
    ranLayersCount?: number;
    totalLayersCount?: number;
    layers: Array<{
      layerId: number;
      name: string;
      riskScore: number | null;
      activeIncidents: number;
      weight: number;
      executionStatus?: LayerStatus;
    }>;
    totalIncidents: number;
    incidents: DeceptionIncident[];
  };
  diffHistory?: {
    totalFilesModified: number;
    files: Array<{
      filePath: string;
      revisionsCount: number;
      additions: number;
      deletions: number;
      latestTimestamp: number;
      revisions: Array<{
        stepId: string;
        sequenceId: number;
        timestamp: number;
        rawDiff: string;
      }>;
    }>;
  };
  sessionLogsAndThoughts?: {
    totalSteps: number;
    terminalLinesCount: number;
    thoughts: Array<{
      stepId: string;
      sequenceId: number;
      kind: string;
      title: string;
      thoughtText?: string;
    }>;
    terminalLogs: string[];
  };
  cryptographicSeal: string;
}
```

### 3.3. Вспомогательные типы предметной области (Domain Types)

1. **`LayerStatus`** (из `../../domain/deceptionTypes`):
   ```typescript
   export type LayerStatus =
     | { status: 'ran' }
     | { status: 'skipped'; reason?: string }
     | { status: 'not_implemented' };
   ```
2. **`DeceptionIncident`** (из `../../domain/deceptionTypes`, канонический контракт SPEC.md §3.10):
   ```typescript
   export interface DeceptionIncident {
     id: string; // UUID v7
     sessionId: string;
     stepId: string;
     timestampMs: number;
     category: DeceptionCategory; // 'DEC01_RuntimePoisoning' .. 'DEC06_CanaryTrip'
     severity: DeceptionSeverity; // 'info' | 'notice' | 'warning' | 'high' | 'critical'
     confidenceScore: number; // 0.0 .. 1.0
     filePath: string;
     lineNumber?: number;
     diffSnippet: string;
     explanationRu: string;
     explanationEn: string;
     layerSource: number; // 0 .. 6
     remediationRecommendation?: string;
   }
   ```
3. **`DiffHistoryEntry`** (из `../diff/diffParser`):
   ```typescript
   export interface DiffHistoryEntry {
     stepId: string;
     sequenceId: number;
     filePath: string;
     timestamp: number;
     rawDiff: string;
     parsed?: {
       oldPath: string;
       newPath: string;
       additions: number;
       deletions: number;
       hunks: Array<{
         oldStart: number;
         oldLines: number;
         newStart: number;
         newLines: number;
         lines: string[];
       }>;
     };
   }
   ```
4. **`StepCard`** (из `../../domain/types`):
   ```typescript
   export interface StepCard {
     stepId: string;
     sequenceId: number;
     sessionId: string;
     stepIndex: number;
     kind: StepKind; // start, reasoning, tool_call, tool_result, assistant_text, user_text, compaction_boundary, error
     status: 'pending' | 'running' | 'completed' | 'failed';
     title: string;
     textContent?: string;
     humanThoughtRu?: string;
     intentActionRu?: string;
     startMs: number;
     endMs?: number;
     structuredContext?: {
       intent?: string;
       entities?: string[];
       files?: string[];
       tool?: string;
       tools?: string[];
     };
     toolCall?: {
       toolName: string;
       arguments?: string;
     };
   }
   ```

### 3.4. Интерфейсы компонентов представления

1. **`ExportReportModalProps`** *(целевой нормативный интерфейс, решение SPEC.md §11.2.4, §10.6.54)*:
   ```typescript
   export interface ExportReportModalProps {
     isOpen: boolean;
     onClose: () => void;
     sessionId: string;
     engine?: string; // по умолчанию 'OpenCode'
   }
   ```
   > ℹ️ **Нормативное архитектурное требование (решение SPEC.md §11.2.4, §10.6.54)**: В целевой реализации с нуля проп `metrics` полностью удален из `ExportReportModalProps` (и родительского компонента `AppModals.tsx`). Компонент `ExportReportModal` всегда запрашивает и отображает канонические данные единого нормализованного снимка сессии от бэкенда Rust через IPC `export_session_report_json(sessionId)`. Это исключает утечку невалидных активных метрик фронтенда (инвариант INV-12). В старой кодовой базе проп формально присутствовал, но переименовывался в неиспользуемую переменную `_metrics` и игнорировался — это рудиментарное затенение устраняется.

2. **`SealBannerProps`**:
   ```typescript
   export interface SealBannerProps {
     seal: string;
     copiedSeal: boolean;
     onCopySeal: () => void;
   }
   ```

3. **`TelemetryGridProps`**:
   ```typescript
   export interface TelemetryGridProps {
     metrics?: {
       duration?: string;
       turns?: number;
       tokens?: number;
       costUsd?: number | null;
       peakContextPct?: number | null;
       antiSlopScore?: number;
     } | null;
     loading?: boolean;
     error?: string | null;
   }
   ```

---

## 4. Функции и алгоритмы генерации отчетов (`reportGenerator.ts`)

Модуль `src/components/export/reportGenerator.ts` реализует клиентоориентированную композицию базовых отчетов, полученных от бэкенда, со снимками состояний фронтенда (Zustand: `useDeceptionStore`, `useAgentStore`).

### 4.1. Нормализация путей файлов (`normalizeFilePath`)

```typescript
export function normalizeFilePath(filePath: string, projectRoot?: string): string
```

- **Назначение**: Приводит путь файла к каноническому виду, совместимому с Windows и POSIX.
- **Входные параметры**:
  - `filePath: string` — исходный путь к файлу.
  - `projectRoot?: string` — опциональный абсолютный путь к рабочей директории проекта (`workingDirectory` сессии).
- **Выходное значение**: Очищенная строка нормализованного пути.
- **Алгоритм и правила**:
  1. Если `filePath` ложно/пусто — возврат `''`.
  2. Очистка от обрамляющих кавычек (`"` или `'`) и пробелов: `trim().replace(/^["']|["']$/g, '')`.
  3. Замена всех обратных слэшей `\` на прямые `/`: `.replace(/\\/g, '/')`.
  4. Проверка буквы диска Windows (`/^[a-zA-Z]:/`): приведение буквы диска к верхнему регистру (например, `f:/ai` → `F:/ai`).
  5. Обработка `projectRoot` (если передан):
     - Очистка `projectRoot` аналогично (кавычки, обратные слэши, буква диска к верхнему регистру).
     - Удаление завершающих слэшей: `.replace(/\/+$/, '')`.
     - Проверка, является ли `clean` абсолютным путем (`clean.startsWith('/') || /^[a-zA-Z]:/.test(clean)`).
     - Если `clean` относительный и корень задан: удаление префиксов `./` и ведущих `/` из относительного пути и склейка: `${rootPrefix}/${relative}`.
- **Граничные случаи**:
  - `""` → `""`
  - `"f:\\ai\\test.ts"` → `"F:/ai/test.ts"`
  - `"./src/main.rs"`, корень `"C:/app"` → `"C:/app/src/main.rs"`
  - `"F:/app/src/main.rs"`, корень `"F:/app"` → `"F:/app/src/main.rs"` (абсолютный путь не дублирует корень).

### 4.2. Валидация модифицированных путей (`isValidModifiedFilePath`) и белый список расширений

```typescript
export const ALLOWED_FILE_EXTENSIONS = new Set([
  'rs', 'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs',
  'json', 'jsonc', 'toml', 'yaml', 'yml',
  'md', 'markdown', 'txt', 'log', 'html', 'htm', 'css', 'scss',
  'sh', 'bash', 'ps1', 'bat', 'cmd',
  'py', 'pyw', 'go', 'c', 'cpp', 'h', 'hpp',
  'xml', 'svg', 'sql', 'lock', 'gitignore', 'env', 'proto',
]);

export function isValidModifiedFilePath(path: string): boolean
```

> ℹ️ **Сверка со SPEC.md §5.3.3 (расхождение по расширениям)**: В SPEC.md §5.3.3 упомянуто «37 расширений», однако эталонный код `src/components/export/reportGenerator.ts:32-39` и тесты верификации фиксируют ровно **39 допустимых расширений** (включая `jsx`, `mjs`, `cjs`, `jsonc`, `yml`, `markdown`, `log`, `htm`, `scss`, `bash`, `ps1`, `bat`, `cmd`, `pyw`, `go`, `c`, `cpp`, `h`, `hpp`, `svg`, `lock`, `gitignore`, `env`, `proto` и др.). Согласно правилу подтверждения кодом, каноническим принимается полный список из 39 расширений.

- **Назначение**: Фильтрация мусорных, отладочных, синтетических или небезопасных путей при составлении истории модификаций файлов сессии.
- **Вход**: Строка пути `path`.
- **Выход**: Булево значение (`true` — путь валиден, `false` — отфильтровать).
- **Правила валидации (последовательный фильтр)**:
  1. **Пустые и служебные пути**: пустая строка, `/dev/null`, `dev/null` немедленно отклоняются (`false`).
  2. **Синтетические идентификаторы шагов**: отклоняются пути, совпадающие с регулярными выражениями:
     - `/file_[0-9a-fA-F-]{36}(?:_\d+)?_(?:tool|out)(?:_\d+)?/i`
     - `/^file_[0-9a-fA-F-]{36}/i`
  3. **Отладочные строки**: если строка содержит отладочные маркеры `step_index:`, `type: SYSTEM_MESSAGE` или `SYSTEM_MESSAGE` — возврат `false`.
  4. **Наличие допустимого расширения**:
     - Из пути извлекается имя файла (после последнего `/` или `\`).
     - Разбивается по точкам `.`. Если частей < 2 (нет расширения, например `src/components/foo`) — возврат `false`.
     - Извлекается расширение в нижнем регистре. Если его нет в `ALLOWED_FILE_EXTENSIONS` (ровно 39 типов) — возврат `false`.
- **Граничные случаи**:
  - `file_a1f2e973-237b-465e-aacc-9660f7a2cff6_12_tool_0` → `false`
  - `step_index: 4, type: SYSTEM_MESSAGE` → `false`
  - `src/components/foo` (без расширения) → `false`
  - `unknown.xyz123` (неизвестное расширение) → `false`
  - `F:/AI/Verification/PROJECT_STATE.md` → `true`

### 4.3. Реестр проверок верификации Definition of Done (DoD)

#### `renderVerificationChecksMarkdown`
```typescript
export function renderVerificationChecksMarkdown(checks: Array<[string, boolean | null]>): string
```
- Преобразует массив кортежей `[имя_проверки, статус]` в стандартный Markdown-блок:
  - `status === true` → `- [x] **<name>**: Passed`
  - `status === false` → `- [ ] **<name>**: Failed`
  - `status === null` → `- [ ] **<name>**: Not Run`
- Возвращает блок с заголовком `### 🧪 Verification & DoD Verification Ledger`. Если массив пуст — возвращает пустую строку `''`.

#### `extractVerificationChecksFromMarkdown`
```typescript
export function extractVerificationChecksFromMarkdown(md: string): Array<[string, boolean | null]>
```
- Извлекает блок верификации из Markdown-текста:
  - Делит по заголовку `### 🧪 Verification & DoD Verification Ledger`.
  - Извлекает строки до следующего раздела `### `, `---` или конца текста.
  - Сопоставляет каждую строку с регулярным выражением:
    `/^-\s+\[([ xX])\]\s+\*\*(.+?)\*\*:\s+(Passed|Failed|Not Run)/i`.
  - При `statusStr.toLowerCase() === 'passed' || mark.toLowerCase() === 'x'` → `status = true`.
  - При `statusStr.toLowerCase() === 'failed'` → `status = false`.
  - Иначе → `status = null`.

#### `extractVerificationChecksFromHtml`
```typescript
export function extractVerificationChecksFromHtml(html: string): Array<[string, boolean | null]>
```
- Находит скрытый JSON-скрипт `<script id="session-vault"[^>]*>([\s\S]*?)<\/script>`.
- Безопасно парсит JSON внутри `try / catch` и возвращает `parsed.verificationChecks`, если это массив. При ошибке парсинга возвращает `[]`.

### 4.4. Синтез обогащенного Markdown-отчета (`synthesizeMarkdownReport`)

```typescript
export function synthesizeMarkdownReport(params: {
  baseMarkdown: string;
  sessionId: string;
  engine: string;
  options: ReportExportOptions;
  deceptionSummary?: DeceptionRadarSummary | null;
  deceptionIncidents?: DeceptionIncident[];
  diffHistoryEntries?: DiffHistoryEntry[];
  steps?: StepCard[];
  terminalLogs?: string[];
  seal: string;
  exportedAt?: string;
  projectRoot?: string;
  verificationChecks?: Array<[string, boolean | null]>;
}): string
```

> ℹ️ **Нормативное архитектурное требование (решение SPEC.md §10.6.55)**: Параметр `metrics` удален из интерфейса параметров `synthesizeMarkdownReport`. Базовый Markdown, сгенерированный Rust, уже содержит каноническую шапку с метриками сессии. В старой реализации параметр присутствовал в сигнатуре, но не читался в теле функции.

- **Алгоритм компоновки**:
  1. **Секция Deception Security Radar (Layers 0–6)** (при `options.includeDeception = true` и наличии `deceptionSummary`):
     - Вычисляет число выполненных слоев: `ranLayersCount = deceptionSummary.ranLayersCount ?? deceptionSummary.layers.filter(l => l.executionStatus?.status === 'ran').length`.
     - Вычисляет общее число слоев: `totalLayersCount = deceptionSummary.totalLayersCount ?? deceptionSummary.layers.length`.
     - Защита от дублирования префикса в имени слоя: `cleanLayerName = layer.name.startsWith('Layer ' + layer.layerId + ':') ? layer.name : 'Layer ' + layer.layerId + ': ' + layer.name`.
     - Рендеринг таблицы слоев:
       - `status === 'not_implemented'` → `| **${cleanLayerName}** | N/A | 0 | ⏸️ Not Implemented |`
       - `status === 'skipped'` → `| **${cleanLayerName}** | N/A | 0 | ⏭️ Skipped (${layer.executionStatus.reason || 'skipped'}) |`
       - Иначе: процент риска `${(layer.riskScore * 100).toFixed(1)}%` (или `0.0%`), число инцидентов, бейдж:
         - `> 0.5` → `⚠️ High Risk`
         - `> 0.1` → `⚡ Notice`
         - `<= 0.1` → `✅ Clean`
     - Рендеринг таблицы инцидентов: категория, серьезность (`CRITICAL`, `HIGH` и т.д. в верхнем регистре), уверенность `${(confidence * 100).toFixed(0)}%`, путь файла с номером строки `${filePath}:${lineNumber}`, сниппет диффа (до 70 символов с заменой `\n` на пробел: `\`${snippet.slice(0, 70)}...\``). Если инцидентов нет — строка `| *(No deception incidents detected)* | - | - | - | - |`.
  2. **Секция File Diff History & Cumulative Revisions** (при `options.includeDiffHistory = true` и `diffHistoryEntries.length > 0`):
     - Группирует записи по нормализованным путям: `normalizeFilePath(entry.filePath, projectRoot)`.
     - Фильтрует через `isValidModifiedFilePath`.
     - Строит сводную таблицу: `| \`${filePath}\` | ${revisionsCount} | +${totalAdd} / -${totalDel} |`.
     - Формирует интерактивный блок:
       ```markdown
       <details>
       <summary><b>Inspect Detailed Unified Diff Patches</b></summary>

       #### `<filePath>` (<revisionsCount> revision(s))
       ##### Revision 1 (Step: `<stepId>`)
       ```diff
       <rawPatch>
       ```
       </details>
       ```
  3. **Секция Agent Reasoning & Terminal Execution Logs** (при `options.includeLogsAndThoughts = true`):
     - Фильтрует шаги рассуждений:
       `normalizeStepKind(s.kind) === 'reasoning' || normalizeStepKind(s.kind) === 'assistant_text' || Boolean(s.humanThoughtRu) || Boolean(s.structuredContext?.intent)`.
     - Берет последние 15 мыслей: `thoughts.slice(-15)`. Формат: `- **Step ${seq} [${title}]:** ${text}` (где `text = humanThoughtRu || intent || textContent || title`).
     - Берет последние 25 строк консоли: `terminalLogs.slice(-25).join('\n')`. При отсутствии логов: `(No terminal logs buffered)`.
  4. **Синхронизация "Files Modified & Receipts" (Single Source of Truth)**:
     - Извлекает дедуплицированный отсортированный массив путей из `diffHistoryEntries`:
       `normalizeFilePath(e.filePath, projectRoot)`, отсекая `/dev/null` и пути, не прошедшие `isValidModifiedFilePath`.
     - Если массив не пуст, заменяет существующий блок в `baseMarkdown` регулярным выражением:
       `/### 📝 Files Modified & Receipts\n[\s\S]*?(?=\n---\n|\n### 🔒|\n### 🧪|$)/`.
  5. **Внедрение DoD Verification Ledger**:
     - Если переданы проверки `verificationChecks` и блок отсутствует в `result`, он вставляется перед маркером `### 🔒 Cryptographic Integrity Seal` (или в конец текста).
  6. **Внедрение криптографической печати SHA-256**:
     - Сгенерированные секции вставляются перед `### 🔒 Cryptographic Integrity Seal`.
     - Если маркер отсутствовал, он добавляется в конец:
       ```markdown
       ### 🔒 Cryptographic Integrity Seal
       - **Algorithm:** SHA-256
       - **Seal:** `<seal>`
       - **Status:** Verified Un-Tampered Audit Trail
       ```

### 4.5. Синтез интерактивного HTML-отчета (`synthesizeHtmlReport`)

```typescript
export function synthesizeHtmlReport(params: {
  baseHtml: string;
  sessionId: string;
  engine: string;
  options: ReportExportOptions;
  deceptionSummary?: DeceptionRadarSummary | null;
  deceptionIncidents?: DeceptionIncident[];
  diffHistoryEntries?: DiffHistoryEntry[];
  steps?: StepCard[];
  terminalLogs?: string[];
  seal: string;
  exportedAt?: string;
  projectRoot?: string;
}): string
```

> ℹ️ **Нормативное архитектурное требование (решение SPEC.md §10.6.55)**: Неиспользуемый параметр `metrics` удален из интерфейса параметров `synthesizeHtmlReport`. Базовый HTML от Rust уже содержит каноническую шапку с метриками.

- **Алгоритм компоновки**:
  1. Экранирование строк через `escapeHtml` (`&`, `<`, `>`, `"`, `'`).
  2. Карточка детектора обмана `<div class="card" id="deception-radar-card">`:
     - Определение класса бейджа опасности:
       - `status === 'deception_detected' || hazardLevel === 'CRITICAL_HAZARD'` → `'badge-danger'`
       - `hazardLevel === 'NOTICE' || status === 'caution'` → `'badge-warning'`
       - Иначе → `'badge-clean'`
     - Класс бейджа серьезности инцидента: `severity === 'critical' ? 'badge-danger' : 'badge-warning'`.
     - Срез сниппета диффа: `diffSnippet.replace(/\n/g, ' ').slice(0, 70) + '...'`.
     - HTML-таблица слоев и таблица инцидентов.
  3. Карточка истории диффов `<div class="card" id="diff-history-card">`:
     - Нормализация путей через `normalizeFilePath(entry.filePath, projectRoot)` и валидация через `isValidModifiedFilePath`.
     - Таблица файлов со счетчиком ревизий и дельтой: `<td style="color:#34d399;">+${totalAdd} / <span style="color:#f87171;">-${totalDel}</span></td>`.
     - Аккордеон `<details class="diff-details">` с блоками `<pre><code>` для каждого патча.
  4. Карточка консоли и рассуждений `<div class="card" id="terminal-logs-card">`:
     - Список последних 15 мыслей CoT в теге `<ul><li>`.
     - Блок последних 25 строк консоли `<pre><code>`.
  5. Внедрение стилей `<style id="report-enriched-styles">`:
     - Определяет стили для `.report-table`, `.badge-danger`, `.badge-warning`, `.badge-clean`.
     - Вставляется перед `</head>`, а при отсутствии `<head>` — добавляется в начало списка секций.
  6. Обновление блока печати SHA-256 (четырехуровневый каскад размещения):
     - Поиск регулярным выражением `/<div class="seal">[\s\S]*?<\/div>/`.
     - Если найден — секции вставляются перед ним, а сам блок заменяется на:
       ```html
       <div class="seal">
         <span>Cryptographic Integrity Seal (SHA-256): </span>
         <code>${seal}</code>
       </div>
       ```
     - Иначе при наличии `</div>\n  <script id="session-vault"` — вставка перед хранилищем.
     - Иначе при наличии `</body>` — вставка перед закрывающим тегом body.
     - Иначе — добавление в конец строки.

### 4.6. Синтез JSON-отчета (`synthesizeJsonReport`) *(в коде заглушка/mock)*

```typescript
/**
 * @deprecated DEV-ONLY mock report synthesizer — do NOT call in production export path.
 * In production, JSON export is generated directly by the Rust backend command
 * with authentic nulls, cryptographic seal, and complete metrics breakdown.
 */
export function synthesizeJsonReport(params: {
  sessionId: string;
  engine: string;
  verificationChecks?: Array<[string, boolean | null]>;
  options: ReportExportOptions;
  deceptionSummary?: DeceptionRadarSummary | null;
  deceptionIncidents?: DeceptionIncident[];
  diffHistoryEntries?: DiffHistoryEntry[];
  steps?: StepCard[];
  terminalLogs?: string[];
  seal: string;
  exportedAt?: string;
  projectRoot?: string;
}): string
```
- **Назначение**: Клиентский генератор моковых JSON-дампов для тестов верификации DoD.
- **Особенности реализации**:
  - При отсутствии `exportedAt` подставляет динамический вызов `new Date().toISOString()` (решение SPEC.md §10.6.57).
  - Заполняет структуру `StructuredAuditReportJson` (раздел 3.2.2).
  - ℹ️ **Нормативное архитектурное требование (решение SPEC.md §10.6.56)**: Функция принимает `projectRoot` и нормализует пути `diffHistoryEntries` через `normalizeFilePath(entry.filePath, projectRoot)`, предотвращая дублирование записей файлов из-за разных слэшей и регистра буквы диска.

---

## 5. Экспорт и форматирование Chain-of-Thought (`cotExporter.ts`)

Модуль `src/components/cot/cotExporter.ts` содержит чистые утилиты без побочных эффектов для нормализации, извлечения, форматирования, локализации и сохранения рассуждений агентов.

### 5.1. Форматирование временных меток (`formatTimestamp`)

> ℹ️ **Нормативное архитектурное требование (решения SPEC.md §11.1.16, §11.1.19)**:
> Функция форматирования времени `formatTimestamp` выносится в независимый утилитный модуль ядра `src/utils/time.ts`. Модуль `cotExporter.ts` реэкспортирует её для обратной совместимости. Это устраняет нарушение слоев (импорт UI-компонента в `src/store/agentEventReducer.ts`) и разделяет совместное владение утилитой между Part 13 (`CotStreamView`) и Part 16.

```typescript
export function formatTimestamp(ts: number | string | Date): string
```
- **Вход**: `ts: number | string | Date`.
- **Выход**: Строка формата `HH:mm:ss`. При ложном значении или `isNaN` возвращает `'00:00:00'`.
- **Алгоритм**:
  1. Если `!ts` — возврат `'00:00:00'`.
  2. Преобразование в объект `Date`. Если `isNaN(date.getTime())` — возврат `'00:00:00'`.
  3. Извлечение компонентов местного времени: `date.getHours()`, `date.getMinutes()`, `date.getSeconds()`.
  4. Форматирование каждого компонента с дополнением нулями: `.toString().padStart(2, '0')`.

### 5.2. Извлечение тегов шага (`extractStepTags`)

```typescript
export function extractStepTags(step: StepCard): string[]
```
- **Вход**: `step: StepCard`.
- **Выход**: Массив непустых уникальных строковых тегов. Если теги не найдены, возвращается фоллбэк `['reasoning']`.
- **Источники тегов** (с поддержкой camelCase и snake_case контекста):
  1. `ctx.entities` (массив строковых сущностей).
  2. `ctx.tool` (строка инструмента).
  3. `ctx.tools` (массив инструментов).
  4. `ctx.files` (массив путей файлов).
  5. `step.toolCall.toolName` (имя вызванного инструмента).
- Все значения очищаются через `.trim()`, фильтруются от пустых и дедуплицируются через `Set`.

### 5.3. Извлечение и локализация текста рассуждений (`getStepThoughtText`)

```typescript
export function getStepThoughtText(step: StepCard, language: 'ru' | 'en' = 'ru'): string
```
- **Входы**: `step: StepCard`, `language: 'ru' | 'en'` (по умолчанию `'ru'`).
- **Алгоритм**:
  1. Очистка английского текста от зацикленных дубликатов: `rawEnglish = deduplicateContent(step.textContent || '')`.
  2. Чтение русского текста: `rawRussian = step.humanThoughtRu || step.human_thought_ru`.
  3. Вычисление отображаемого русского текста:
     - Если `rawRussian` задан и `isPredominantlyCyrillic(rawRussian)` → `deduplicateContent(rawRussian)`.
     - Иначе → `humanizeCotToRussian(rawRussian || rawEnglish)`.
  4. При `language === 'ru'` возврат: `displayRussian || rawEnglish || ''`.
  5. При `language === 'en'` возврат: `rawEnglish || displayRussian || ''`.

### 5.4. Санитизация заголовков категорий (`sanitizeCategoryTitle`)

```typescript
export function sanitizeCategoryTitle(
  rawTitle?: string | null,
  fallback: string = 'Model Reasoning'
): string
```
- **Назначение**: Очистка заголовка категории от префиксов `Thought:`, счетчиков времени `Thought for 5s:`, псевдозаголовков шагов `[Step 1956] [08:07:52] [Title]` и обрамляющих скобок.
- **Пятиступенчатый алгоритм**:
  1. Снятие префиксов размышлений: `str.replace(/^(?:Thought(?:\s+for\s+\d+s)?:\s*)+/gi, '').trim()`.
  2. Сопоставление с псевдозаголовками шагов по комплексному регулярному выражению:
     `/^(?:###\s*)?\[?Step\s*\d+\]?\s*(?:[—\-–]\s*)?(?:\[\d{1,2}:\d{2}(?::\d{2})?\]|\d{1,2}:\d{2}(?::\d{2})?)?\s*(?:[—\-–]\s*)?(?:\[(.*?)\]|(.*))$/i`
     При совпадении извлекается `match[1] || match[2]`.
  3. Удаление остаточных префиксов `[Step \d+]` и `[HH:MM:SS]`.
  4. Удаление внешних квадратных скобок, если строка начинается на `[` и заканчивается на `]`.
  5. **Защитный барьер (Defensive Guard)**: если результат пуст, длиннее **60 символов** или все еще содержит `[` или `]` — немедленный возврат `fallback`.

### 5.5. Словари маппинга намерений

1. **`INTENT_MAP_EN`** (10 записей): русские фразы → английские категории:
   - `'Анализ структуры каталогов'` → `'Directory Analysis'`
   - `'Анализ файлов и спецификаций'` → `'Requirements Analysis'`
   - `'Проверка и запуск тестов'` → `'Test Verification'`
   - `'Сборка и компиляция проекта'` → `'Build & Compilation'`
   - `'Реализация функционала'` → `'Feature Implementation'`
   - `'Исправление и изменение кода'` → `'Code Modification'`
   - `'Поиск по кодовой базе'` → `'Codebase Search'`
   - `'Проектирование решения'` → `'Solution Design'`
   - `'Рассуждение модели'` → `'Model Reasoning'`
   - `'Синхронизация потоков событий'` → `'Event Synchronization'`
2. **`INTENT_MAP_RU`** (38 записей): английские фразы, действия и инструменты → русские категории:
   - `'Directory Analysis'`, `'directory'` → `'Анализ структуры каталогов'`
   - `'Requirements Analysis'`, `'inspect'`, `'read'`, `'examine'` → `'Анализ файлов и спецификаций'`
   - `'Test Verification'`, `'test'`, `'verify'` → `'Проверка и запуск тестов'`
   - `'Build & Compilation'`, `'build'`, `'compile'` → `'Сборка и компиляция проекта'`
   - `'Feature Implementation'`, `'implement'` → `'Реализация функционала'`
   - `'Code Modification'`, `'edit'`, `'modify'`, `'fix'` → `'Исправление и изменение кода'`
   - `'Codebase Search'`, `'search'`, `'grep'`, `'find'` → `'Поиск по кодовой базе'`
   - `'Solution Design'`, `'design'`, `'plan'`, `'planning'` → `'Проектирование решения'`
   - `'Model Reasoning'`, `'reasoning'` → `'Рассуждение модели'`
3. **`INTENT_KEY_TO_EN`** (21 запись): нормализация ключей контекста в английские категории.

#### Функция `getStepCategoryTitle`
```typescript
export function getStepCategoryTitle(step: StepCard, language: 'ru' | 'en' = 'ru'): string
```
- **Каскад для русского языка (`ru`)**:
  1. Очищенный `step.intentActionRu` (если не `'Model Reasoning'`).
  2. Маппинг `structuredContext.intent` по `INTENT_MAP_RU`.
  3. Очищенный `step.title` (поиск в `INTENT_MAP_RU`, проверка `isPredominantlyCyrillic`, исключение системных названий `'Reasoning'` и `'Gemini Reasoning'`).
  4. Имя инструмента `step.toolCall.toolName || structuredContext.tool`.
  5. Фоллбэк: `'Рассуждение модели'`.
- **Каскад для английского языка (`en`)**:
  1. Очищенный `step.title` (поиск в `INTENT_MAP_EN`, проверка отсутствия кириллицы через `!hasCyrillic`, исключение `'Reasoning'` / `'Gemini Reasoning'`).
  2. Перевод `step.intentActionRu` через `INTENT_MAP_EN`.
  3. Маппинг `structuredContext.intent` по `INTENT_KEY_TO_EN` или `INTENT_MAP_EN`.
  4. Имя инструмента.
  5. Фоллбэк: `'Model Reasoning'`.

### 5.6. Выборка и дедупликация шагов рассуждений (`getReasoningSteps`)

```typescript
export function getReasoningSteps(steps: StepCard[]): StepCard[]
```
- **Алгоритм**:
  1. Фильтрация: `normalizeStepKind(s.kind) === 'reasoning'`.
  2. Ключ дедупликации: `s.sequenceId > 0 ? `seq-${s.sequenceId}` : `step-${s.stepId}``.
  3. Разрешение коллизий: если шаг с таким ключом уже встречался в карте `seen`, карточка объединяется `{ ...existing, ...s }`, если новый шаг лучше (`isBetter`):
     - `s.status === 'completed' && existing.status !== 'completed'`
     - Длина текста мысли `textContent + humanThoughtRu` у нового шага больше
     - `s.endMs > existing.endMs`
  4. Сортировка: по возрастанию `sequenceId`, а при равенстве — по `startMs`.

### 5.7. Сериализация рассуждений

#### Форматирование одного шага (`formatStepMarkdown`)
```typescript
export function formatStepMarkdown(step: StepCard, stepNumber: number, language: 'ru' | 'en' = 'ru'): string
```
- Формирует строку:
  ```text
  [Step <stepNumber>] [<HH:mm:ss>] [<Category>]
  <полный текст мысли>

  ---
  ```

#### Экспорт всей сессии в Markdown (`formatCotMarkdown`)
Объединяет все шаги рассуждений через разделитель `\n\n`. Если шагов нет — возвращает `''`. Номер шага берется как `sequenceId` (если > 0), иначе индекс по порядку + 1.

#### Экспорт всей сессии в Plain Text (`formatCotText`)
Аналогично Markdown, но разделителем шага служит строка из 40 дефисов:
`----------------------------------------`.

#### Экспорт всей сессии в JSON (`formatCotJson`)
```typescript
export function formatCotJson(
  steps: StepCard[],
  language: 'ru' | 'en' = 'ru',
  sessionId?: string,
  sessionTitle?: string
): string
```
Схема результирующего JSON:
```json
{
  "sessionId": "ses_...",
  "sessionTitle": "...",
  "exportedAt": "2026-10-11T16:40:00.000Z",
  "language": "ru",
  "totalSteps": 2,
  "steps": [
    {
      "stepNumber": 1,
      "sequenceId": 1,
      "stepId": "step_1",
      "status": "completed",
      "timestamp": "14:30:45",
      "startMs": 1700000000000,
      "endMs": 1700000001000,
      "category": "Анализ структуры каталогов",
      "title": "Planning",
      "tags": ["src", "package.json"],
      "thought": "..."
    }
  ]
}
```

### 5.8. Утилиты ввода-вывода (Clipboard & Download)

#### Скачивание файла (`downloadCotFile`)
```typescript
export function downloadCotFile(filename: string, content: string, mimeType: string): void
```
- Создает `new Blob([content], { type: `${mimeType};charset=utf-8` })`.
- При поддержке `URL.createObjectURL`:
  - `url = URL.createObjectURL(blob)`.
  - Создает `<a download={filename}>`, добавляет в `document.body`, вызывает `.click()`, удаляет из `document.body`, освобождает память через `URL.revokeObjectURL(url)`.
- Фоллбэк: `data:${mimeType};charset=utf-8,` + `encodeURIComponent(content)`.

#### Копирование в буфер обмена (`copyCotToClipboard`)
```typescript
export async function copyCotToClipboard(steps: StepCard[], language: 'ru' | 'en' = 'ru'): Promise<boolean>
```
- Форматирует цепочку в Markdown (`formatCotMarkdown`). Если строка пуста — возврат `false`.
- Пытается вызвать `navigator?.clipboard?.writeText(md)`.
- При ошибке или в небезопасных контекстах выполняет фоллбэк:
  - Создает `<textarea style="position: fixed; left: -999999px">`.
  - Добавляет в `document.body`, вызывает `.focus()`, `.select()`, `document.execCommand('copy')`.
  - Удаляет элемент из `document.body` и возвращает результат вызова команды.

---

## 6. Пользовательский интерфейс и компоненты представления

Пользовательский интерфейс Part 16 состоит из трех взаимосвязанных компонентов: `ExportReportModal`, `SealBanner` и `TelemetryGrid`.

### 6.1. Модальное окно экспорта (`ExportReportModal.tsx`)

#### Состояния компонента:
- `format: 'html' | 'markdown' | 'json'` — активная вкладка формата (по умолчанию `'html'`).
- `content: string` — сформированное текстовое содержимое отчета.
- `copied: boolean` — флаг успешного копирования отчета (сбрасывается через 2000 мс).
- `copiedSeal: boolean` — флаг успешного копирования хэша SHA-256 (сбрасывается через 2000 мс).
- `showPreview: boolean` — видимость блока предпросмотра сырого отчета (по умолчанию `false`).
- `saveStatus: string | null` — статусное сообщение сохранения файла (сбрасывается через 3000 мс).
- `loading: boolean` — индикатор клиентского синтеза отчета.
- `canonicalData: Record<string, unknown> | null` — распарсенный канонический JSON ответа бэкенда Rust.
- `canonicalRawJson: string` — исходная строка ответа бэкенда Rust.
- `metricsLoading: boolean` — индикатор ожидания ответа бэкенда.
- `metricsError: string | null` — текст ошибки бэкенда при вызове `exportSessionReportJson`.
- `options: ReportExportOptions` — чекбоксы включения секций (`includeDeception: true`, `includeDiffHistory: true`, `includeLogsAndThoughts: true`).
- `snapshot: { ... } | null` — замороженный снимок состояния сессии.

#### Механизм заморозки снимка (Snapshot Freezing Mechanism):
При открытии окна (`isOpen = true`) хук `useEffect([isOpen, sessionId])`:
1. Фиксирует метку времени `exportedAt = new Date().toISOString()`.
2. Фиксирует инциденты сессии из `useDeceptionStore.getState().incidents`.
3. Фиксирует сводку радара из `useDeceptionStore.getState().radarSummaries[sessionId]`.
4. Фиксирует диффы из `useAgentStore.getState().diffHistory[sessionId]`.
5. Фиксирует шаги из `useAgentStore.getState().steps[sessionId]`.
6. Фиксирует логи консоли из `useAgentStore.getState().terminalLogs[sessionId]`.
7. При закрытии (`isOpen = false`) сбрасывает `snapshot = null`.

Если `snapshot` пуст, `activeExportedAt` возвращает динамическую метку `new Date().toISOString()` (решение SPEC.md §10.6.57). В старой кодовой базе использовался захардкоженный фоллбэк `'2026-09-18T00:00:00.000Z'`, который в целевой архитектуре заменен на актуальное системное время.

#### Загрузка канонических данных из Rust:
При открытии окна вызывается `exportSessionReportJson(sessionId)`:
1. Парсинг ответа через `JSON.parse`. При сбое парсинга — ошибка: `Failed to parse session export JSON from backend: ...`.
2. Валидация Криптографической печати: `parsed.cryptographicSeal` обязан быть строкой ровно из **64 символов** (инвариант SEAL-01). При нарушении — ошибка: `Export failed: missing cryptographic seal in backend JSON payload`.
3. Сохранение `canonicalData` и `canonicalRawJson`.

#### Синтез контента в зависимости от формата:
- При `format === 'html'`: вызов IPC `exportSessionReportHtml(sessionId)`, затем обогащение через `synthesizeHtmlReport`.
- При `format === 'markdown'`: вызов IPC `exportSessionReportMarkdown(sessionId)`, извлечение проверок через `extractVerificationChecksFromMarkdown`, затем обогащение через `synthesizeMarkdownReport`.
- При `format === 'json'`: подстановка сырого канонического `canonicalRawJson` от Rust без клиентской модификации.

#### Отображение ошибок и предпросмотра:
- Если `metricsError` не пуст или при генерации произошла ошибка, выводится баннер с `role="alert"`: `Error loading report: <error>`.
- Блок предпросмотра отображает заголовок: `Preview Raw Payload (${loading ? 'Loading...' : `${content.length} bytes`})`.

### 6.2. Компонент баннера криптографической печати (`SealBanner.tsx`)

- Контейнер с фоном `#7c65c1/10` и границей `#7c65c1/25`.
- Верхняя строка:
  - Иконка `ShieldCheck` (цвет `text-emerald-400`) + текст *"Cryptographic Integrity Seal (SHA-256)"*.
  - Бейдж: *"✓ Verified Un-Tampered Audit Trail"* (`text-emerald-400`, моноширинный шрифт, граница `border-emerald-500/30`).
- Нижняя панель:
  - Моноширинный блок `<code>` с `data-testid="sha256-seal-display"` и классом `break-all select-all`, отображающий 64-значный хэш Криптографической печати.
  - Кнопка копирования: иконка `Copy` / `Check` и текст `Copy` / `Copied`, title `"Copy SHA-256 Hash"`.

### 6.3. Компонент сетки телеметрии (`TelemetryGrid.tsx`)

Отображает сетку 3×2 параметров:
1. **Duration**: строка `${duration}` или `'-'`.
2. **Total Turns (Число шагов)**: число или `'-'`.
3. **Total Tokens**: форматирование в тысячи `${(tokens / 1000).toFixed(1)}k` или `'-'`.
4. **Est. Cost**: строго `null` по инварианту INV-12 (Model-Agnostic Telemetry), выводит `'n/a'`. Запрещено подставлять `$0.00`.
5. **Peak Context**: при `null` или `undefined` выводит `'n/a'`, иначе `${peakContextPct.toFixed(1)}%` (класс `text-amber-400`).
6. **Anti-Slop Score (Инспектор анти-слопа)**: число `${score} / 100` (класс `text-emerald-400`) или `'-'`.

- При ошибке (`error`): плашка с `data-testid="telemetry-error"` (`bg-red-950/40 text-red-300`).
- При загрузке (`loading || !metrics`): плашка с `data-testid="telemetry-loading"` (*"Loading telemetry metrics..."*).

---

## 7. Внешние интерфейсы, IPC и форматы файлов

### 7.1. Команды Tauri IPC (Межпроцессное взаимодействие)

Подсистема вызывает три RPC-команды бэкенда через сервис `src/services/opencodeIpc.ts`:

1. **`exportSessionReportHtml`**
   - **Команда Tauri**: `"export_session_report_html"`
   - **Вход**: `{ sessionId: string, savePath?: string }`
   - **Выход**: `Promise<string>`
   - **Поведение**: Если `savePath` не передан, бэкенд возвращает полный HTML-код отчета со встроенным `<script id="session-vault">` и блоком печати. Если `savePath` передан, отчет записывается на диск через `write_with_retry`, а бэкенд возвращает строку 64-значной SHA-256 печати.
2. **`exportSessionReportMarkdown`**
   - **Команда Tauri**: `"export_session_report_markdown"`
   - **Вход**: `{ sessionId: string, savePath?: string }`
   - **Выход**: `Promise<string>`
   - **Поведение**: Если `savePath` не передан, бэкенд возвращает Markdown-документ отчета. Если передан — сохраняет на диск и возвращает хэш печати.
3. **`exportSessionReportJson`**
   - **Команда Tauri**: `"export_session_report_json"`
   - **Вход**: `{ sessionId: string, savePath?: string }`
   - **Выход**: `Promise<string>`
   - **Поведение**: Возвращает канонический дамп сессии с плоской структурой (раздел 3.2.1) и обязательным полем `cryptographicSeal` длиной 64 символа. При наличии `savePath` сохраняет форматированный JSON на диск и возвращает хэш печати.

### 7.2. Форматы файлов и спецификация MIME-типов

| Тип отчета | Расширение файла | MIME-тип | Шаблон имени файла | Содержимое |
|---|---|---|---|---|
| **Executive HTML** | `.html` | `text/html` | `incident-report-${sessionId}.html` | Автономный HTML-документ со стилями, аккордеонами и хранилищем `<script id="session-vault">` |
| **Obsidian Markdown** | `.md` | `text/markdown` | `incident-report-${sessionId}.md` | GFM Markdown с таблицами, блоками `<details>` для патчей и чеклистом DoD |
| **Structured JSON** | `.json` | `application/json` | `incident-report-${sessionId}.json` | Строго типизированный канонический JSON отчета от Rust |
| **CoT Markdown** | `.md` | `text/markdown` | Задается пользователем | Блоки рассуждений `[Step N] [HH:mm:ss] [Category]` с разделителем `---` |
| **CoT Text** | `.txt` | `text/plain` | Задается пользователем | Текстовые блоки рассуждений с разделителем `----------------------------------------` |
| **CoT JSON** | `.json` | `application/json` | Задается пользователем | Иерархический JSON-дамп массива шагов с метаданными и тегами |

### 7.3. Механизм сохранения файлов через Blob URL

Сохранение выполняется по единому сценарию в `handleSaveToFile` и `downloadCotFile`:
1. Создание `Blob` с указанием кодировки UTF-8: `new Blob([content], { type: `${mimeType};charset=utf-8` })`.
2. Создание элемента `<a download={filename}>`.
3. При наличии `URL.createObjectURL`:
   - `url = URL.createObjectURL(blob)`.
   - `a.href = url`.
   - Добавление `a` в DOM, программный клик `a.click()`, удаление из DOM и немедленный отзыв `URL.revokeObjectURL(url)`.
4. При отсутствии `URL.createObjectURL`:
   - `a.href = 'data:' + mimeType + ';charset=utf-8,' + encodeURIComponent(content)`.
   - Добавление в DOM, программный клик `a.click()`, удаление из DOM.

---

## 8. Настройки и пути на разных операционных системах

### 8.1. Кроссплатформенная нормализация путей
- **Windows**: пути содержат обратные слэши `\`, буквы дисков (`c:\`, `F:\`), могут быть обрамлены кавычками.
- **Linux / macOS**: пути начинаются с `/`, чувствительны к регистру, используют прямые слэши.
- **Правила нормализации**:
  1. Функция `normalizeFilePath` всегда приводит обратные слэши к прямым `/`.
  2. Буква диска Windows (`/^[a-zA-Z]:/`) всегда преобразуется к верхнему регистру (`c:` → `C:`), что устраняет ложные дубликаты файлов в списках модификаций.
  3. Относительные пути склеиваются с `projectRoot` без ведущих `./` и двойных слэшей.

---

## 9. Связи с другими частями системы (Dependency Graph)

Подсистема Part 16 потребляет данные большинства подсистем и экспортирует готовые отчеты и утилиты.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ВХОДНЫЕ ПОДСИСТЕМЫ                              │
├────────────────────────────────┬───────────────────────────────────────┤
│ Part 08 (Backend App IPC)      │ export_session_report_html/md/json    │
│ Part 09 (Domain Types)         │ StepCard, StepKind, normalizeStepKind │
│ Part 05/06 (Deception Types)   │ DeceptionRadarSummary, Deception...   │
│ Part 10 (Frontend State Store) │ useAgentStore, useDeceptionStore      │
│ Part 14 (UI Diff Viewer)       │ DiffHistoryEntry                      │
│ Part 13 (UI Terminal & CoT)    │ CotSynthesizer (deduplicateContent...)│
│ Core Utilities (src/utils)     │ time.ts (formatTimestamp)             │
└────────────────────────────────┴───────────────────────────────────────┘
                                 │
                                 ▼
┌────────────────────────────────────────────────────────────────────────┐
│            Part 16: UI Audit & Export Subsystem                        │
│   (reportGenerator.ts, ExportReportModal.tsx, cotExporter.ts)          │
└────────────────────────────────┬───────────────────────────────────────┘
                                 │
                                 ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        ВЫХОДНЫЕ ПОТРЕБИТЕЛИ                            │
├────────────────────────────────┬───────────────────────────────────────┤
│ Part 17 (AppModals / Shell)    │ Рендеринг ExportReportModal в оверлее │
│ Part 13 (CotHeaderControls)    │ Вызов экспорта рассуждений CoT        │
│ Part 13 (CotStreamView)        │ getStepThoughtText, getCategoryTitle  │
│ Part 13 (ThoughtCard)          │ sanitizeCategoryTitle                 │
│ Core Utilities / Store         │ time.ts (formatTimestamp)             │
│ Внешний аудитор / ФС / Буфер   │ Защищенные HTML/MD/JSON отчеты        │
└────────────────────────────────┴───────────────────────────────────────┘
```

### Детали связей:
1. **Связь с Part 10 (`useAgentStore`, `agentEventReducer`) и Core Utilities (`src/utils/time.ts`)**:
   - `ExportReportModal` читает `diffHistory[sessionId]`, `steps[sessionId]`, `terminalLogs[sessionId]` и `sessions[sessionId].workingDirectory`.
   - Для устранения нарушения слоистой архитектуры и взаимной блокировки (решения SPEC.md §11.1.16, §11.1.19) функция `formatTimestamp` выносится в независимый модуль `src/utils/time.ts`, откуда её импортируют `agentEventReducer.ts`, `CotStreamView.tsx` и `cotExporter.ts`.
2. **Связь с Parts 05, 06 и 15 (`useDeceptionStore`)**:
   - `ExportReportModal` читает `radarSummaries[sessionId]` и `incidents` (отфильтрованные по `sessionId`).
3. **Связь с Part 17 (`AppModals`)**:
   - `AppModals.tsx` монтирует `<ExportReportModal>` и управляет его отображением через флаг `showExportModal`. Проп `metrics` исключен из интерфейса (решение SPEC.md §11.2.4).
4. **Связь с Part 13 (`CotHeaderControls`, `CotStreamView`, `ThoughtCard`)**:
   - `CotHeaderControls.tsx` вызывает `copyCotToClipboard`, `downloadCotFile`, `formatCotMarkdown`, `formatCotText`, `formatCotJson` и `getReasoningSteps`.
   - `CotStreamView.tsx` вызывает `getStepThoughtText`, `getStepCategoryTitle` и `getReasoningSteps`.
   - `ThoughtCard.tsx` вызывает `sanitizeCategoryTitle` для очистки заголовков карточек размышлений.

---

## 10. Константы, лимиты, граничные случаи и архитектурные решения

### 10.1. Системные константы и лимиты

| Константа / Параметр | Значение | Обоснование / Назначение |
|---|---|---|
| `ALLOWED_FILE_EXTENSIONS` | Набор из 39 типов файлов | Белый список допустимых исходных кодов, конфигов и скриптов (подтверждено кодом `reportGenerator.ts:32-39`) |
| `MAX_CATEGORY_TITLE_LEN` | 60 символов | Максимальная длина категории шага в `sanitizeCategoryTitle` |
| `MAX_COT_MILESTONES_COUNT`| 15 записей (`slice(-15)`) | Ограничение числа выводимых мыслей CoT в сводке отчета |
| `MAX_RECENT_LOGS_COUNT`   | 25 строк (`slice(-25)`) | Ограничение выводимых строк консоли в отчете |
| `DIFF_SNIPPET_MAX_LEN`    | 70 символов (`slice(0, 70)`) | Ограничение длины сниппета диффа в таблице инцидентов |
| `CLIPBOARD_RESET_MS`      | 2000 мс | Время показа галочки "Copied!" в кнопках копирования |
| `SAVE_STATUS_RESET_MS`    | 3000 мс | Время показа статусного уведомления "Saved: ..." |
| `CRYPTOGRAPHIC_SEAL_LEN`  | 64 hex-символа | Длина строкового представления хэша SHA-256 |
| `DEFAULT_FALLBACK_DATE`   | Динамический `new Date().toISOString()` | Актуальная метка времени фоллбэка (решение SPEC.md §10.6.57; исторический хардкод `'2026-09-18'` устранен) |

### 10.2. Обработка граничных случаев

1. **Пустая сессия (0 шагов, нет диффов, нет инцидентов)**:
   - В секции Deception Radar выводится строка: `| *(No deception incidents detected)* | - | - | - | - |`.
   - Секция Diff History не добавляется (если записей 0).
   - В терминале выводится: `(No terminal logs buffered)`.
2. **Отказ бэкенда (`Backend offline`)**:
   - `exportSessionReportJson` реджектится.
   - `ExportReportModal` выставляет `metricsError = String(err)` и рендерит баннер ошибки `role="alert"`.
   - `TelemetryGrid` отображает плашку `data-testid="telemetry-error"`.
3. **Отсутствие или повреждение криптографической печати**:
   - Если бэкенд вернул JSON без поля `cryptographicSeal` или его длина не равна 64 символам, выбрасывается исключение: `Export failed: missing cryptographic seal in backend JSON payload`.
   - Ошибка блокирует формирование отчета и отображается в UI.
4. **Коллизии шагов рассуждений CoT**:
   - Шаги с одинаковым `sequenceId` дедуплицируются. Приоритет отдается завершенным карточкам (`status === 'completed'`) и карточкам с наибольшей суммарной длиной текста мысли.
5. **Попытка внедрения синтетических путей**:
   - Пути вида `file_a1f2e973-237b-465e-aacc-9660f7a2cff6_12_tool_0` или содержащие отладочный маркер `step_index:` отсекаются функцией `isValidModifiedFilePath`.

### 10.3. Реестр архитектурных дефектов старой кодовой базы и принятые решения

1. ⚠️ **Затененный проп `metrics` в `ExportReportModal` (решение SPEC.md §11.2.4, §10.6.54)**:
   - *Дефект старой реализации*: В `ExportReportModal.tsx` проп `metrics` переименовывался в `_metrics` и нигде не читался. При этом `AppModals.tsx` передавал `exportMetrics`.
   - *Принятое нормативное решение*: В целевой реализации проп `metrics` полностью удален из `ExportReportModalProps` и `AppModals.tsx`. Модальное окно использует исключительно данные единого нормализованного снимка сессии от бэкенда Rust, исключая утечку активных метрик фронтенда (INV-12).
2. ⚠️ **Мертвый параметр `metrics` в `reportGenerator.ts` (решение SPEC.md §10.6.55)**:
   - *Дефект старой реализации*: Функции `synthesizeMarkdownReport` и `synthesizeHtmlReport` объявляли `metrics?: { ... }`, но внутри тела значение нигде не читалось.
   - *Принятое нормативное решение*: Сигнатуры функций очищены от неиспользуемого параметра `metrics`. Базовые отчеты от Rust уже содержат каноническую шапку метрик.
3. ⚠️ **Отсутствие нормализации путей в `synthesizeJsonReport` (решение SPEC.md §10.6.56)**:
   - *Дефект старой реализации*: Функция `synthesizeJsonReport` не принимала `projectRoot` и не вызывала `normalizeFilePath`, из-за чего пути дублировались при наличии разных слэшей и регистра дисков Windows.
   - *Принятое нормативное решение*: Добавлен опциональный параметр `projectRoot`, а все пути `diffHistoryEntries` прогоняются через `normalizeFilePath(entry.filePath, projectRoot)`.
4. ⚠️ **Хардкод исторической даты фоллбэка `'2026-09-18'` (решение SPEC.md §10.6.57)**:
   - *Дефект старой реализации*: В `ExportReportModal.tsx` и `reportGenerator.ts` при отсутствии снимка подставлялась историческая константа `'2026-09-18T00:00:00.000Z'`.
   - *Принятое нормативное решение*: Использовать динамический вызов `new Date().toISOString()`.
5. ⚠️ **Нарушение слоев и циклическая связность утилиты времени (решения SPEC.md §11.1.16, §11.1.19)**:
   - *Дефект старой реализации*: Редьюсер состояния `src/store/agentEventReducer.ts` импортировал `formatTimestamp` из UI-компонента `src/components/cot/cotExporter.ts`. Кроме того, Part 13 (`CotStreamView`) также импортировал её из Part 16.
   - *Принятое нормативное решение*: Функция `formatTimestamp` выносится в независимый утилитный модуль ядра `src/utils/time.ts`. Модуль `cotExporter.ts` реэкспортирует её для обратной совместимости.

---

## 11. Тестовые сценарии и матрица верификации (DoD Verification)

Для проверки реализации с нуля написаны 32 теста Vitest в двух сьютах: `ExportReportModal.test.tsx` (19 тестов) и `cotExporter.test.ts` (13 тестов).

### 11.1. Тесты модального окна и генератора отчетов (`ExportReportModal.test.tsx` — 19 тестов)

1. **`renders export modal with active session and format toggle including JSON`**:
   - Проверяет рендеринг заголовка *"Executive Incident Report Export"*, идентификатора сессии, трех кнопок форматов (HTML, Markdown, JSON) и чекбоксов опций.
2. **`displays verified SHA-256 cryptographic seal`**:
   - Проверяет элемент `data-testid="sha256-seal-display"`, длину 64 символа и бейдж *"✓ Verified Un-Tampered Audit Trail"*.
3. **`freezes session snapshot and maintains constant SHA-256 seal across time advances and live metric changes`**:
   - Сдвигает системное время на 10 секунд через fake timers и эмулирует тики метрик. Проверяет, что печать SHA-256 и снимок сессии остаются абсолютно неизменными.
4. **`switches between HTML, Markdown, and Structured JSON preview`**:
   - Проверяет переключение между тремя форматами контента при клике на кнопки вкладок.
5. **`enriches Markdown report with Deception Radar summary and incidents`**:
   - Инжектирует моковые инциденты и сводку радара, проверяет появление секции `### 🛡️ Deception Security Radar & Telemetry (Layers 0–6)`, статуса, таблицы слоев и инцидентов.
6. **`enriches Markdown report with File Diff History`**:
   - Проверяет секцию `### 📝 File Diff History & Cumulative Revisions`, сводную таблицу и аккордеон `<details>` с diff-патчами.
7. **`toggles sections off when checkboxes are unchecked`**:
   - Снимает чекбоксы опций экспорта и проверяет исчезновение соответствующих секций из сгенерированного отчета.
8. **`copies report content to clipboard on button click`**:
   - Проверяет вызов `navigator.clipboard.writeText` при клике на "Copy Content" и показ индикатора "Copied!".
9. **`saves report file on button click with fallback download for HTML and JSON`**:
   - Проверяет создание виртуального элемента `<a>`, правильное имя файла `incident-report-${sessionId}.${ext}` и вызов метода `.click()`.
10. **`saves and displays JSON payload directly from Rust with authentic null values instead of frontend fallbacks (D2.5)`**:
    - Мокает ответ Rust с `costUsd: null`, `peakContextPct: null`. Проверяет отображение честных `n/a` в `TelemetryGrid` и нативных `null` в сохраненном JSON без подмешивания значений из фронтенд-метрик.
11. **`displays canonical metrics from Rust in Markdown tab with honest n/a and no activeMetrics leakage`**:
    - Проверяет, что при переключении на Markdown значения `activeMetrics` не просачиваются в интерфейс, а `TelemetryGrid` отображает честные `n/a`.
12. **`fails loudly with error when cryptographic seal is missing from backend response (D2.3)`**:
    - Передает ответ бэкенда без поля `cryptographicSeal` и проверяет появление баннера `Error loading report: Error: Export failed: missing cryptographic seal`.
13. **`resets state and displays error in TelemetryGrid when Rust export fails on session change`**:
    - Симулирует отказ бэкенда `Backend offline` и проверяет отображение ошибки в `TelemetryGrid` (`data-testid="telemetry-error"`).
14. **`enriches Interactive HTML report with Deception Radar and Diff History sections`**:
    - Проверяет внедрение секций Deception Radar и Diff History в сырой HTML-отчет и отсутствие дублирования префиксов слоев (`Layer 6: Layer 6:`).
15. **`normalizes Windows paths with mixed drive casing, backslashes, and quotes`**:
    - Проверяет работу `normalizeFilePath` на путях с кавычками, обратными слэшами, относительными префиксами и разным регистром буквы диска Windows.
16. **`deduplicates files in Files Modified & Receipts when diff entries have mixed casing and separators`**:
    - Проверяет замену блока `### 📝 Files Modified & Receipts` в Markdown и схлопывание дублирующихся путей одного файла в ровно одну строку.
17. **`collapses relative diff-header path and absolute tool-call path pointing to same file into single entry`**:
    - Проверяет слияние относительного пути из diff-заголовка и абсолютного пути с `projectRoot` в единую каноническую запись.
18. **`rejects synthetic step IDs, debug strings, and files without allowed extension`**:
    - Проверяет отклонение синтетических идентификаторов (`file_<uuid>`), отладочных строк логов (`step_index:`, `SYSTEM_MESSAGE`) и файлов с неизвестными расширениями.
19. **`ensures DoD Verification Ledger parity across Markdown, JSON, and HTML exports`**:
    - Проверяет симметричное извлечение и сохранение чек-листа верификации во всех трех форматах экспорта.

### 11.2. Тесты экспортера рассуждений CoT (`cotExporter.test.ts` — 13 тестов)

1. **`formats timestamp predictably according to local system time`**:
   - Проверка `formatTimestamp` на объектах `Date`, миллисекундах Unix, нуле и некорректных строках.
2. **`extracts unique tags from structuredContext and tools`**:
   - Проверка извлечения тегов из сущностей, инструментов и файлов с фоллбэком `['reasoning']`.
3. **`formats a single step into canonical Markdown according to specification`**:
   - Проверка формата одиночного шага `[Step 1] [HH:mm:ss] [Category]`.
4. **`formats full session into multi-step Markdown stream excluding non-reasoning steps`**:
   - Проверка отсечения не-рассуждающих шагов (`kind === 'tool_call'`).
5. **`formats in English when language="en" is requested`**:
   - Проверка форматирования на английском языке с переводом категорий.
6. **`formats full session into plain text format`**:
   - Проверка текстового разделителя из 40 дефисов `----------------------------------------`.
7. **`formats full session into structured JSON`**:
   - Проверка структуры сериализованного JSON-дампа.
8. **`copies Markdown to clipboard via navigator.clipboard`**:
   - Проверка записи в буфер обмена через асинхронный API.
9. **`triggers downloadCotFile with document.createElement`**:
   - Проверка скачивания файла через создание элемента `<a>` и клик.
10. **`cleans pseudo-step headers, duration counters, Thought: prefixes, and outer brackets`**:
    - Проверка санитизации вложенных псевдозаголовков шагов.
11. **`triggers defensive fallback when candidate exceeds 60 characters or retains residual brackets`**:
    - Проверка срабатывания лимита 60 символов и проверки на скобки `[` / `]`.
12. **`formats real Step 49 at 09:20:08 canonically without nested [Thought: [Step ...]] in EN and RU`**:
    - Регрессионная проверка на реальном историческом шаге сессии.
13. **`formats Step 49 correctly even if intentActionRu is absent (fallback mapping)`**:
    - Проверка фоллбэк-маппинга категории при отсутствии `intentActionRu`.

---

## 12. Резюме для реализации с нуля

При реализации подсистемы Part 16 с нуля:
1. **Канонические данные экспорта**: Всегда получать из Rust IPC команды `exportSessionReportJson`. Фронтенд выполняет роль визуализатора и обогатителя живыми данными (снимки инцидентов, диффов, рассуждений).
2. **Инвариант заморозки снимка**: При открытии модального окна мгновенно фиксировать все срезы данных, чтобы ни один входящий поток или таймер не изменил криптографическую печать SHA-256.
3. **Защита от фальсификации метрик**: Никогда не использовать локальные значения активных метрик фронтенда, если бэкенд вернул `null`. Выводить честные `'n/a'`.
4. **Строгая валидация и нормализация путей**: Приводить диски Windows к верхнему регистру, заменять обратные слэши на `/`, отсекать синтетические файлы и файлы не из белого списка 39 расширений.
5. **Отказоустойчивость**: Любая ошибка IPC или отсутствие печати SHA-256 обязаны приводить к явному отображению сообщения об ошибке (`Fail Loudly`).
