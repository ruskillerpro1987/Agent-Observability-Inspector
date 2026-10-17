# Отчёт о сверке Part 14 (UI Inspection & Replay — Diff Viewer, Time-Travel & Telemetry) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026  
> **Объект сверки**: [`spec/parts/part14_ui_inspection_replay.md`](file:///f:/AI/Verification/spec/parts/part14_ui_inspection_replay.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур**: Исходный код `src/components/diff/`, `src/components/timetravel/`, `src/components/telemetry/`, `src/components/swarm/`, `src/services/opencodeIpc.ts`, `src/domain/types.ts`, `src/store/useAgentStore.ts`, `src/store/agentEventReducer.ts`, `src/components/modals/AppModals.tsx`, `src-tauri/src/diagnostics/conflict_types.rs`  
> **Статус кода проекта**: Код проекта не изменялся (строго соблюдён запрет на правки кода).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part14_ui_inspection_replay.md` проведён аудит на соответствие единой системе терминов из Глоссария `SPEC.md`. Устранены устаревшие и контекстные синонимы, термины приведены к каноническим:

| Строка / Раздел Part 14 | Исходная формулировка | Заменено на каноническую | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| §1, заголовок (строка 9) | `мониторинг коллизий при параллельной работе роя субагентов (Swarm), интерактивную покадровую перемотку истории сессии` | `мониторинг коллизий при параллельной работе роя субагентов (Swarm Conflict Radar), интерактивную покадровую перемотку истории сессии (Time-Travel Engine)` | Канонические термины: **`Swarm Conflict Radar`** и **`Time-Travel Engine`**. |
| §1, п. 5 (строка 20) | `Радар конфликтов роя субагентов (SwarmConflictRadar.tsx)` | `Радар конфликтов роя (SwarmConflictRadar.tsx)` | Канонический термин: **`Swarm Conflict Radar` / Радар конфликтов роя**. Запрещённый устаревший термин: *Collision detector, Blast radius (как имя компонента)*. |
| §1, п. 6 (строка 21) | `Интерактивный скруббер истории Time-Travel (TimeTravelScrubber.tsx)` | `Компонент перемотки истории Time-Travel (TimeTravelScrubber.tsx)` | Канонический термин: **`Time-Travel Engine` / Движок перемотки истории**. Запрещённый устаревший термин: *Historical scrubber, Replay engine*. |
| §1, п. 6 (строка 24) | `сжатие контекста` | `запись сжатия контекста CompactionRecord` | Канонический термин: **`CompactionRecord` / Запись сжатия контекста**. Запрещённые устаревшие термины: *Context pruner, Summary record*. |
| §1, п. 7 (строка 32) | `Thinking` | `Thinking / CoT` | Канонический термин: **`CoT (Chain-of-Thought)` / Рассуждения модели**. |
| §1, п. 7 (строка 33) | `Журнал вех компакции (Compaction Ledger)` | `Журнал записей сжатия контекста (Compaction Ledger)` | Канонический термин: **`CompactionRecord` / Запись сжатия контекста**. |
| §2, табл. инвариантов (строка 44) | `INV-05 Honest Empty State` | `INV-04 Honest Empty State` | Исправление номера инварианта в соответствии с каноническим перечнем инвариантов из SPEC.md §9 (**`INV-04`** — Honest Empty State, **`INV-05`** — Zero-Fake-Stub). |
| §2, табл. инвариантов (строка 49) | `TT-01 Historical State Isolation` | `TT-UI-01 Historical State Isolation` | Устранение коллизии идентификаторов с инвариантом SPEC.md §9 (**`TT-01`** закреплён за Monotonic Epoch Guard на бэкенде). |
| §3.1, `DiffHistoryEntry` (строка 105) | `stepId: string; // Идентификатор карточки шага агента` | `stepId: string; // Идентификатор карточки шага агента (StepCard)` | Канонический термин: **`StepCard` / Карточка шага**. Запрещённые устаревшие термины: *Turn, EventCard, MessageStep*. |
| §3.2, заголовок и пины (строка 160, 168) | `Структуры Time-Travel Scrubber`, `compaction // Сжатие/суммаризация контекста сессии` | `Структуры Time-Travel Engine`, `compaction // Сжатие контекста сессии (CompactionRecord)` | Канонические термины: **`Time-Travel Engine`**, **`CompactionRecord`**. |
| §3.3, `DetailedTokens` (строка 222) | `thinking: number; // Скрытые рассуждения модели (Chain-of-Thought)` | `thinking: number; // Рассуждения модели (CoT / Chain-of-Thought)` | Канонический термин: **`CoT (Chain-of-Thought)` / Рассуждения модели**. Запрещённые устаревшие термины: *Scratchpad, Hidden reasoning*. |
| §3.3, `CompactionMilestone` (строка 244) | `CompactionMilestone` | `CompactionMilestone (UI DTO) / CompactionRecord (Domain Model)` | Фиксация соответствия интерфейса UI-компонента канонической доменной сущности **`CompactionRecord`** по решению SPEC.md §11.17. |
| §5.4, заголовок (строка 599) | `Модальное окно супервизора конфликтов и матрицы радиуса поражения роя субагентов` | `Модальное окно Радара конфликтов роя (Swarm Conflict Radar) и матрицы радиуса поражения (Blast Radius Matrix)` | Унификация терминологии по каноническому глоссарию. |
| §5.5, заголовок (строка 615) | `Интерактивный скруббер истории выполнения сессии` | `Компонент визуализации и управления Time-Travel Engine (перемотка истории выполнения сессии)` | Устранение устаревшего термина *скруббер истории* в пользу канонического **`Time-Travel Engine`**. |
| §5.6, п. 5 (строка 665) | `Журнал компакций (CompactionLedger)` | `Журнал записей сжатия контекста (CompactionLedger)` | Канонический термин: **`CompactionRecord` / Запись сжатия контекста**. |
| §5.8, заголовок (строка 685) | `Инспекционный реестр событий сжатия контекста` | `Инспекционный реестр записей сжатия контекста (CompactionRecord / CompactionLedger)` | Канонический термин по глоссарию. |

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 14 интегрированы все нормативные архитектурные решения из разделов 10 и 11 `SPEC.md`, касающиеся подсистемы инспекции диффов, перемотки истории и радаров телеметрии:

### 2.1. Агрегация записей сжатия контекста `CompactionRecord[]` в Zustand Store (решение SPEC.md §11.17)
- **Контекст вопроса 17 в SPEC.md §11.1**: «*Источник реальных вех сжатия `CompactionMilestone[]`: стор пока передает пустой массив `[]`. Открытый вопрос: Требуется агрегировать события `CompactionOccurred` в отдельный массив `compactions: CompactionRecord[]` внутри `useAgentStore`*».
- **Проверка по коду**:
  - В доменных типах `src/domain/types.ts:130-139` объявлен канонический интерфейс:
    ```typescript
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
    ```
  - В событии `AgentEvent` (`src/domain/types.ts:177-185`) событие сжатия определено как:
    ```typescript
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
    ```
  - В редукторе `src/store/agentEventReducer.ts:277-286` обработка события ограничивается только пересчётом скалярной величины:
    ```typescript
    case 'compactionOccurred': {
      const { sessionId, record } = event.payload;
      eventSessionId = sessionId;
      if (nextSessions[sessionId]) {
        nextSessions[sessionId] = {
          ...nextSessions[sessionId],
          contextFullnessRatio: 1.0 - record.reductionPercentage / 100,
        };
      }
      break;
    }
    ```
  - При этом в самом хранилище `useAgentStore` массив `compactions` отсутствует. В модальном окне `src/components/modals/AppModals.tsx:99` компонент монтируется без передачи вех сжатия: `<ContextHealthRadar snapshot={contextSnapshot} />`, из-за чего проп `compactions` в `ContextHealthRadar` и `CompactionLedger` безусловно принимает дефолтное значение `[]`.
  - В `src/components/telemetry/types.ts:27-36` объявлен локальный UI-тип `CompactionMilestone`, отличающийся от `CompactionRecord` именем временного поля (`timestamp: number` вместо `timestampMs: number`).
- **Оценка решения координатора**:
  - Решение **полностью соответствует архитектурному замыслу**: события сжатия контекста являются первоклассными артефактами жизненного цикла LLM и должны накапливаться в хранилище сессии аналогично `diffHistory` (`compactions: Record<SessionId, CompactionRecord[]>`).
  - Решение **не противоречит коду**, устраняет искусственную заглушку пустого массива в `AppModals` и гармонизирует доменный и UI типы.
- **Внесено в Part 14**:
  - В раздел 3.3 зафиксировано нормативное требование унификации `CompactionMilestone` с `CompactionRecord` (поле `timestampMs`).
  - В раздел 5.8 добавлен нормативный пункт с пометкой «*(решение SPEC.md §11.17)*».
  - В раздел 6.1 (Входящие зависимости) добавлен приём `compactions: Record<SessionId, CompactionRecord[]>` из `useAgentStore`.

### 2.2. Разрешение пути при удалении файла в `diffParser.ts` (решение SPEC.md §10.6, п. 48)
- **Контекст**: В старой реализации при удалении файла патч Unified Diff содержит `--- a/file.ts` и `+++ /dev/null`. Функция `parseUnifiedDiff` возвращает `parsed.oldPath = 'file.ts'` и `parsed.newPath = '/dev/null'`. Выражение `const rawPath = parsed.newPath || parsed.oldPath || argTarget` выбирало строку `'/dev/null'` (как непустую строку), в результате чего удалённый файл записывался в `DiffHistoryEntry` с именем `'/dev/null'`.
- **Проверка по коду**: Строки `src/components/diff/diffParser.ts:318-321` подтверждают ошибку.
- **Внесено в Part 14 (§4.5)**: Блок «Подозрение на ошибку в коде» переведён в статус нормативного требования: если `parsed.newPath === '/dev/null'`, приоритет выбора пути обязан отдаваться `parsed.oldPath || argTarget` с пометкой «*(решение SPEC.md §10.6, п. 48)*».

### 2.3. Расчёт безопасного времени при нулевой скорости сгорания в `velocity.ts` (решение SPEC.md §10.6, п. 49)
- **Контекст**: В старой реализации при $V_{\text{burn}} \le 0$ функция `calculateProjectedSafeSeconds` возвращала `null`, что в интерфейсе приводило к выводу `"n/a"`. Однако если лимит окна известен и текущее количество токенов ниже безопасного порога 85%, безопасный запас времени математически бесконечен ($\infty$). Вывод `"n/a"` дезориентировал пользователя, создавая ложное впечатление отсутствия сведений о модели.
- **Проверка по коду**: Строки `src/components/telemetry/velocity.ts:39-41` подтверждают возврат `null`.
- **Внесено в Part 14 (§4.8)**: Закреплено нормативное требование: при $V_{\text{burn}} \le 0$ и $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$ (при наличии известного $T_{\text{max}}$) возвращается маркер бесконечности, отображаемый в UI символом `"∞"`. Вывод `"n/a"` сохраняется строго для ситуаций, когда лимит окна модели неизвестен ($T_{\text{max}} = \text{null}$) согласно инварианту INV-12 с пометкой «*(решение SPEC.md §10.6, п. 49)*».

### 2.4. Вызов `onReturnToLive` при завершении автовоспроизведения в `TimeTravelScrubber.tsx` (решение SPEC.md §10.6, п. 50)
- **Контекст**: В старой реализации при автовоспроизведении истории в ветке с пустым массивом `availableSequences` по достижении конца сессии (`currentSequence >= maxSequence`) вызывался только метод `setIsPlaying(false)` без вызова `onReturnToLive()`. Из-за этого интерфейс не возвращался на живой рубеж (`LIVE EXECUTION HEAD`), зависая в режиме исторического чтения.
- **Проверка по коду**: Строки `src/components/timetravel/TimeTravelScrubber.tsx:58-62` подтверждают отсутствие вызова `onReturnToLive()`.
- **Внесено в Part 14 (§5.5)**: Закреплено нормативное требование: плеер обязан безусловно вызывать `onReturnToLive()` по завершении шкалы как при наличии дискретных шагов `availableSequences`, так и при непрерывной шкале с пометкой «*(решение SPEC.md §10.6, п. 50)*».

### 2.5. Отображение информационного плейсхолдера при повреждённом diff (решение SPEC.md §10.6, п. 41)
- **Контекст**: При получении некорректного diff-патча во вкладке `Diff` открывалась пустая серая панель без пояснений.
- **Внесено в Part 14 (§5.1, §6.2 п. 2)**: Зафиксировано нормативное требование: при ошибке структуры diff рендерить информационный плейсхолдер `Unable to parse unified diff structure` с пометкой «*(решение SPEC.md §10.6, п. 41)*».

---

## 3. Выявленные расхождения между SPEC.md, кодом и Part 14

При детальной сверке структуры моделей, типов данных и контрактных интерфейсов выявлены следующие расхождения:

### Расхождение №1: Название модального окна роя (`SwarmConflictRadarModal` в SPEC.md §6.3 vs `SwarmConflictRadar` в коде)
- **В SPEC.md §6.3, п. 5**: Модальное окно супервизора конфликтов роя названо `SwarmConflictRadarModal`.
- **В кодовой базе проекта**:
  - Файл компонента называется `src/components/swarm/SwarmConflictRadar.tsx`.
  - Компонент экспортируется как `SwarmConflictRadar` (`export const SwarmConflictRadar: React.FC<SwarmConflictRadarProps>`).
  - В контейнере модальных окон `src/components/modals/AppModals.tsx:10, 140` компонент импортируется и монтируется как `<SwarmConflictRadar isOpen={showSwarmConflicts} ... />`.
- **Правильным признано**: Имя **`SwarmConflictRadar`**, подтверждаемое физическим файлом и всеми импортами в исходном коде React.

### Расхождение №2: Строгая типизация `SwarmConflictDto` (Rust enums vs `String` в SPEC.md §3)
- **В SPEC.md §3 (строки 736–745)**: В структуре Rust поля объявлены как плоские строки:
  ```rust
  pub struct SwarmConflictDto {
      pub conflict_id: String,
      pub kind: String,
      pub severity: String,
      ...
  }
  ```
- **В кодовой базе проекта**:
  - В Rust (`src-tauri/src/diagnostics/conflict_types.rs:6-35`) поля строго типизированы перечислениями:
    ```rust
    pub enum ConflictSeverity { Low, Medium, High, Critical }
    pub enum ConflictKind { ConcurrentWriteCollision, OverlappingSearchWaste, BuildLockContention, ConflictingPatchDivergence }
    pub struct SwarmConflict { pub kind: ConflictKind, pub severity: ConflictSeverity, ... }
    ```
  - В TypeScript (`src/services/opencodeIpc.ts:290-299` и `part14_ui_inspection_replay.md:299-312`) объявлены соответствующие union-типы:
    `kind: 'concurrent_write_collision' | 'overlapping_search_waste' | 'build_lock_contention' | 'conflicting_patch_divergence'`  
    `severity: 'low' | 'medium' | 'high' | 'critical'`
- **Правильным признано**: Строгая типизация через перечисления Rust и строковые union-типы TypeScript, подтверждённая реальным кодом backend и frontend.

### Расхождение №3: `CompactionMilestone` (UI DTO) vs `CompactionRecord` (доменная модель)
- **В SPEC.md §3, §11.17 и `src/domain/types.ts:130`**: Сущность называется `CompactionRecord` и содержит поле `timestampMs: number`.
- **В коде компонентов телеметрии (`src/components/telemetry/types.ts:27`) и исходном тексте Part 14**: Тип называется `CompactionMilestone` и содержит поле `timestamp: number`.
- **Правильным признано**: По коду подтверждается наличие двух параллельных интерфейсов, при этом компонент `CompactionLedger.tsx` вообще не использует поле времени (отображает только дельты токенов, процент и ключи). По решению §11.17 типы синхронизируются, в качестве канонического поля таймштампа фиксируется `timestampMs: number`.

### Расхождение №4: Номера и назначение инвариантов (`INV-04/INV-05` и `TT-01/TT-UI-01`)
- **В SPEC.md §9**:
  - `INV-04`: Honest Empty State.
  - `INV-05`: Zero-Fake-Stub Invariant.
  - `TT-01`: Monotonic Epoch Guard (бэкенд-инвариант отклонения перемотки с `epoch < current_epoch`).
- **В исходном тексте Part 14**:
  - Honest Empty State был ошибочно помечен номером `INV-05`.
  - Требование изоляции исторического режима перемотки на клиенте было помечено как `TT-01`.
- **Правильным признано**: Приведение Honest Empty State к каноническому номеру **`INV-04`** (SPEC.md §9). Клиентский инвариант баннера истории и привязки шагов в Part 14 переименован в **`TT-UI-01` (Historical State Isolation)** во избежание коллизии с системным бэкенд-инвариантом `TT-01`.

---

## 4. Резюме

Спецификация [`spec/parts/part14_ui_inspection_replay.md`](file:///f:/AI/Verification/spec/parts/part14_ui_inspection_replay.md) полностью выверена и синхронизирована со [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md):
1. **Терминология**: Вся терминология приведена к канонической системе терминов глоссария `SPEC.md` (**`Swarm Conflict Radar`**, **`Time-Travel Engine`**, **`CompactionRecord`**, **`CoT`**, **`StepCard`**).
2. **Решение вопроса 17 (§11.17)**: Проверено по коду (`src/store/`, `src/domain/`, `src/components/telemetry/`, `src/components/modals/`), подтверждено и оформлено как нормативное требование агрегации записей `CompactionRecord` в `useAgentStore` и проброса в `ContextHealthRadar`.
3. **Решения раздела 10**: Все выявленные дефекты старой реализации переведены из статуса подозрений в обязательные нормативные требования со ссылками на пункты `SPEC.md`:
   - §10.6, п. 48 — выбор целевого пути при удалении файла в `diffParser.ts`;
   - §10.6, п. 49 — возврат маркера бесконечности при нулевой скорости расхода контекста в `velocity.ts`;
   - §10.6, п. 50 — безусловный вызов `onReturnToLive` при завершении автовоспроизведения в `TimeTravelScrubber.tsx`;
   - §10.6, п. 41 — плейсхолдер ошибки при повреждённом diff во вкладке `Diff`.
4. **Расхождения**: Выявленные различия в именах компонентов, типах полей и инвариантах задокументированы с обоснованием на основе фактического исходного кода и тестов проекта.
5. **Целостность кода**: Кодовая база проекта осталась на 100% нетронутой.
