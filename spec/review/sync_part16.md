# Отчёт о сверке Part 16 (UI Audit & Export) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026  
> **Объект сверки**: [`spec/parts/part16_ui_audit_export.md`](file:///f:/AI/Verification/spec/parts/part16_ui_audit_export.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур**: Исходный код `src/components/export/`, `src/components/cot/`, `src/domain/deceptionTypes.ts`, `src/store/agentEventReducer.ts`, `src/components/modals/AppModals.tsx`  
> **Статус кода проекта**: Код проекта не изменялся (строго соблюдён запрет на правки кода).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part16_ui_audit_export.md` проведен аудит на соответствие единой системе терминов из Глоссария `SPEC.md`. Устранены все контекстные синонимы и нерекомендованные термины:

| Строка / Раздел Part 16 | Исходная формулировка | Заменено на каноническую | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| §1, абзац 2 (строка 11) | `криптографической печатью SHA-256` | `Криптографической печатью (Cryptographic Seal) SHA-256` | Канонический термин: **`Cryptographic Seal` / Криптографическая печать**. Запрещены: *Audit hash, Integrity seal*. |
| §1, абзац 2 (строка 11) | `скрытые мысли агента` | `рассуждения модели (CoT)` | Канонический термин: **`CoT (Chain-of-Thought)` / Рассуждения модели, Мысли, Thought**. Запрещены: *Scratchpad, Hidden reasoning*. |
| §1, п. 1.1 (строка 16) | `таблицами слоев детектора обмана` | `таблицами слоев Радара детекции обмана (Deception Radar)` | Канонический термин: **`Deception Radar` / Радар детекции обмана, 7-уровневый радар**. Запрещены: *Anti-cheat radar, Risk radar*. |
| §1, п. 2 (строка 19) | `структурирование скрытых мыслей агента` | `структурирование рассуждений модели (CoT)` | Приведение к канонической терминологии Chain-of-Thought (CoT). |
| §1, п. 4 (строка 29) | `хэша целостности сессии` | `хэша Криптографической печати (Cryptographic Seal)` | Унификация терминологии криптографического опечатывания снимка. |
| §1, п. 5 (строка 31) | `числа ходов` | `числа шагов (Total Turns)` | Канонический термин: **`StepCard` / Карточка шага, Шаг, Step**. Запрещённый устаревший термин: *Turn*. |
| §1, п. 5 (строка 31) | `индекса честности (antiSlopScore)` | `индекса честности Anti-Slop Guardian (antiSlopScore)` | Канонический термин: **`Anti-Slop Guardian` / Инспектор анти-слопа**. Запрещены: *Code health checker, Test auditor*. |
| §2, Таблица (строка 41) | Инвариант `INV-04` (Fail Loudly) | `INV-03` Fail Loudly & No Silent Fallbacks | Синхронизация нумерации с разделом 9 `SPEC.md`, где `INV-03` — Fail Loudly, а `INV-04` — Honest Empty State. |
| §2, Таблица (строка 43) | `Snapshot Freezing Invariant` | `Cryptographic Seal Freezing` (`SEAL-01`) | Точное совпадение с наименованием инварианта `SEAL-01` в SPEC.md §9. |
| §3.1, DTO (строка 61) | `радар безопасности и инциденты` | `Радар детекции обмана (Deception Radar, Layers 0–6)` | Канонический термин: **`Deception Radar` / Радар детекции обмана**. |
| §6.3, п. 2 (строка 846) | `2. **Total Turns**: число` | `2. **Total Turns (Число шагов)**: число` | Устранение двусмысленности термина Turn в UI телеметрии. |
| §6.3, п. 6 (строка 850) | `6. **Anti-Slop Score**` | `6. **Anti-Slop Score (Инспектор анти-слопа)**` | Канонический термин: **`Anti-Slop Guardian` / Инспектор анти-слопа**. |
| §9, диаграмма (строка 929) | `cotHumanizer (deduplicateContent...)` | `CotSynthesizer (deduplicateContent...)` | Канонический термин: **`CotSynthesizer` / Синтезатор мыслей, Tier-1 CoT Classifier**. Запрещённый синоним: *CoT Humanizer*. |
| §10.2, п. 1 (строка 984) | `Пустая сессия (0 ходов, ...)` | `Пустая сессия (0 шагов, ...)` | Замена термина *ходов* на канонический *шагов*. |

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 16 внесены и формализованы нормативные архитектурные требования, утвержденные в разделах 10 и 11 `SPEC.md`:

### 2.1. Вынос `formatTimestamp` в `src/utils/time.ts` (решения SPEC.md §11.1.16 и §11.1.19)
- **Контекст и проверка по коду**:
  - В существующем коде редьюсер `src/store/agentEventReducer.ts:6` импортирует `formatTimestamp` из UI-компонента `src/components/cot/cotExporter.ts`. Это прямое нарушение слоистой архитектуры (зависимость слоя состояния от слоя представления).
  - Компонент `src/components/cot/CotStreamView.tsx:11` (Part 13) также импортирует `formatTimestamp` из `cotExporter.ts` (Part 16), создавая нежелательную циклическую связность между параллельными частями UI.
  - Модуль `src/utils/logger.ts:31` содержит дублирующую реализацию функции `formatTimestamp`.
- **Оценка решения координатора**: Решение координатора вынести общую функцию форматирования времени в независимый модуль ядра `src/utils/time.ts` полностью обосновано, решает архитектурный дефект и устраняет дублирование.
- **Внесено в Part 16 (§1, §5.1, §9, §10.3 п. 5)**:
  - Закреплено нормативное требование: функция `formatTimestamp` принадлежит независимому модулю `src/utils/time.ts` и реэкспортируется из `cotExporter.ts` только для сохранения обратной совместимости.
  - В карте связей подсистем (§9) зафиксирован модуль `Core Utilities (src/utils/time.ts)` как общий поставщик для `agentEventReducer.ts`, `CotStreamView.tsx` и `cotExporter.ts`.

### 2.2. Удаление мертвого пропа `metrics` из `ExportReportModalProps` (решения SPEC.md §11.2.4 и §10.6.54)
- **Контекст и проверка по коду**:
  - В `src/components/export/ExportReportModal.tsx:61` проп `metrics` принимается, но немедленно затеняется переменной `_metrics` и игнорируется в пользу прямого IPC-запроса `exportSessionReportJson(sessionId)`.
  - В `src/components/modals/AppModals.tsx:158` родительский контейнер передает `metrics={exportMetrics}`.
  - Это затенение было введено как временный предохранитель от утечки активных эвристических метрик фронтенда (инвариант INV-12).
- **Оценка решения координатора**: Решение координатора исключить проп `metrics` из интерфейса модального окна и брать канонические данные исключительно из нормализованного снимка бэкенда Rust полностью соответствует целевому принципу чистой архитектуры без мертвых привязок.
- **Внесено в Part 16 (§2, §3.4, §6.1, §10.3 п. 1)**:
  - Интерфейс `ExportReportModalProps` очищен от свойства `metrics?: { ... }`.
  - Закреплено нормативное требование: модальное окно экспорта потребляет исключительно канонические данные снимка бэкенда Rust `CanonicalRustSessionExportPayload`, блокируя просачивание локальных метрик фронтенда.

### 2.3. Очистка сигнатур генераторов отчетов от мертвого параметра `metrics` (решение SPEC.md §10.6.55)
- **Контекст и проверка по коду**:
  - В `src/components/export/reportGenerator.ts` функции `synthesizeMarkdownReport` и `synthesizeHtmlReport` объявляли во входных параметрах `metrics?: { ... }`, но в теле функций этот параметр ни разу не читался, так как базовые шаблоны, полученные от Rust, уже содержат сформированную шапку метрик.
- **Внесено в Part 16 (§4.4, §4.5, §10.3 п. 2)**:
  - Из сигнатур `synthesizeMarkdownReport` и `synthesizeHtmlReport` удален мертвый параметр `metrics`.

### 2.4. Нормализация путей в `synthesizeJsonReport` (решение SPEC.md §10.6.56)
- **Контекст и проверка по коду**:
  - В `src/components/export/reportGenerator.ts:514` функция `synthesizeJsonReport` не вызывала `normalizeFilePath` и не принимала `projectRoot`. Из-за этого пути файлов не приводились к единому регистру буквы диска Windows (`c:` vs `C:`) и не склеивались с корнем проекта, порождая дубликаты.
- **Внесено в Part 16 (§4.6, §10.3 п. 3)**:
  - В сигнатуру `synthesizeJsonReport` добавлен параметр `projectRoot?: string`.
  - Закреплено требование: все пути `diffHistoryEntries` обязаны нормализоваться через `normalizeFilePath(entry.filePath, projectRoot)` перед добавлением в JSON-структуру.

### 2.5. Динамическая генерация даты фоллбэка снимка (решение SPEC.md §10.6.57)
- **Контекст и проверка по коду**:
  - В `src/components/export/ExportReportModal.tsx:130` и `src/components/export/reportGenerator.ts:472` при отсутствии замороженного снимка или метки времени подставлялась жесткая константа `'2026-09-18T00:00:00.000Z'`.
- **Внесено в Part 16 (§4.6, §6.1, §10.1, §10.3 п. 4)**:
  - Зафиксировано требование: использовать исключительно динамический вызов `new Date().toISOString()`, гарантируя соответствие даты экспорта реальному моменту выгрузки.

---

## 3. Выявленные расхождения между SPEC.md и кодовой базой Part 16

При глубокой сверке спецификации Part 16 с разделами 3, 5, 9, 10, 11 `SPEC.md` выявлены следующие расхождения:

### Расхождение №1: Размер белого списка расширений `ALLOWED_FILE_EXTENSIONS` (SPEC.md §5.3.3 vs Код)
- **В SPEC.md §5.3.3 (строка 1074)**: Указано: *«Белый список включает 37 расширений: rs, ts, tsx, js, json, toml, yaml, md, py, sql, lock, gitignore, env, proto и др.»*
- **В коде проекта (`src/components/export/reportGenerator.ts:32-39`) и тестах (`ExportReportModal.test.tsx`)**: Белый список содержит ровно **39 уникальных расширений**:
  ```typescript
  export const ALLOWED_FILE_EXTENSIONS = new Set([
    'rs', 'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs',
    'json', 'jsonc', 'toml', 'yaml', 'yml',
    'md', 'markdown', 'txt', 'log', 'html', 'htm', 'css', 'scss',
    'sh', 'bash', 'ps1', 'bat', 'cmd',
    'py', 'pyw', 'go', 'c', 'cpp', 'h', 'hpp',
    'xml', 'svg', 'sql', 'lock', 'gitignore', 'env', 'proto',
  ]);
  ```
- **Вердикт**: В `SPEC.md §5.3.3` указана неточная цифра «37». Согласно руководящему правилу сверки (*«правильным считай то, что подтверждается кодом»*), правильным и каноническим является значение **39 расширений**, как в реальном коде `reportGenerator.ts` и юнит-тестах. В спецификации Part 16 зафиксировано 39 расширений с явным примечанием о расхождении.

### Расхождение №2: Устаревшая схема `DeceptionIncident` в старой версии Part 16
- **В старой редакции Part 16 (§3.3.2)**: Описывался черновой интерфейс `DeceptionIncident` с полями `layerId: number`, `description: string`, `timestamp: number` и 4 уровнями `severity: 'low' | 'medium' | 'high' | 'critical'`.
- **В коде проекта (`src/domain/deceptionTypes.ts:104`) и SPEC.md §3.10**: Канонический контракт имеет совершенно иной вид:
  ```typescript
  export interface DeceptionIncident {
    id: string; // UUID v7
    sessionId: string;
    stepId: string;
    timestampMs: number;
    category: DeceptionCategory;
    severity: DeceptionSeverity; // 'info' | 'notice' | 'warning' | 'high' | 'critical'
    confidenceScore: number;
    filePath: string;
    lineNumber?: number;
    diffSnippet: string;
    explanationRu: string;
    explanationEn: string;
    layerSource: number; // 0 .. 6
    remediationRecommendation?: string;
  }
  ```
- **Вердикт**: Интерфейс в Part 16 приведен в полное соответствие с каноническим типом из `src/domain/deceptionTypes.ts` и `SPEC.md §3.10`, который реально используется генератором отчетов `reportGenerator.ts`.

### Расхождение №3: Нумерация инварианта Fail Loudly (SPEC.md §9 vs Part 16)
- **В старой редакции Part 16 (§2)**: Инвариант Fail Loudly ошибочно имел идентификатор `INV-04`.
- **В SPEC.md §9**:
  - `INV-03`: **Fail Loudly & No Silent Fallbacks**
  - `INV-04`: **Honest Empty State**
- **Вердикт**: Идентификатор в Part 16 исправлен на канонический `INV-03`, а для пустого состояния добавлен `INV-04`.

### Расхождение №4: Состояние текущей кодовой базы vs Целевые нормативные требования
- В существующем коде проекта:
  1. Модуль `src/utils/time.ts` физически отсутствует; `formatTimestamp` пока лежит в `cotExporter.ts` и дублируется в `logger.ts`.
  2. `ExportReportModal.tsx` всё ещё содержит затенение пропа `metrics: _metrics`.
  3. `reportGenerator.ts` объявляет мертвый параметр `metrics` в двух функциях.
  4. `synthesizeJsonReport` не принимает `projectRoot` и не нормализует пути.
  5. В двух файлах содержится исторический хардкод даты `'2026-09-18'`.
- **Вердикт**: Данные расхождения представляют собой зафиксированный в разделах 10 и 11 техдолг текущей реализации. Спецификация Part 16 теперь нормативно фиксирует целевое эталонное состояние по каждому из этих пунктов. Сам код проекта в соответствии с системной инструкцией **не изменялся**.

---

## 4. Резюме

Документ [`spec/parts/part16_ui_audit_export.md`](file:///f:/AI/Verification/spec/parts/part16_ui_audit_export.md) полностью приведен в соответствие с мастер-спецификацией [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md):
1. **Терминология**: Полностью устранена устаревшая и синонимичная лексика; внедрены канонические термины `AgentSession`, `StepCard`, `CoT`, `CotSynthesizer`, `Deception Radar`, `Anti-Slop Guardian`, `Cryptographic Seal`.
2. **Решения разделов 10 и 11**: Интегрированы решения §11.1.16, §11.1.19 (вынос `formatTimestamp` в `src/utils/time.ts`), §11.2.4 и §10.6.54 (удаление пропа `metrics`), §10.6.55 (очистка сигнатур генераторов), §10.6.56 (нормализация путей в JSON-синтезаторе), §10.6.57 (динамическая дата фоллбэка).
3. **Расхождения**: Зафиксировано и аргументировано кодом расхождение по белому списку расширений (39 в коде против 37 в SPEC.md), обновлен DTO `DeceptionIncident` и синхронизирована нумерация инвариантов.
4. **Код проекта**: Не модифицировался (строго в рамках задачи).
