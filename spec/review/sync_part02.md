# Отчет о синхронизации Part 02 (Ingestion: OpenCode) с SPEC.md

> **Дата проведения сверки**: 16 октября 2026 г.  
> **Сверяемый документ**: `spec/parts/part02_ingestion_opencode.md`  
> **Эталонный документ**: `spec/SPEC.md` (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Верификация по кодовой базе**: `src-tauri/src/adapters/opencode/`, `src-tauri/src/commands/opencode_import.rs`, `src/services/opencodeIpc.ts`, `src-tauri/src/domain/model.rs`

---

## 1. Замененные термины (унификация с глоссарием SPEC.md)

В документе `spec/parts/part02_ingestion_opencode.md` выполнена замена терминов на строго канонические:

1. **Синтезатор мыслей**:
   - *Было*: «вызовом легковесного синтезатора намерений `CotSynthesizer` (<1 мс)» (§1, п. 20).
   - *Стало*: «вызовом легковесного синтезатора мыслей `CotSynthesizer` (<1 мс)» (канонический термин из глоссария: *CotSynthesizer — Синтезатор мыслей, Tier-1 CoT Classifier*).
2. **Сессия агента**:
   - *Было*: `pub title: String, // Название задачи / сессии` (§3.1, `RawSession`).
   - *Стало*: `pub title: String, // Название сессии агента` (устранен устаревший термин *Task/Dialogue*, запрещенный глоссарием).
3. **Радар детекции обмана**:
   - *Было*: «для многоуровневого аудита обмана (Layers 0–6)» (§6.2).
   - *Стало*: «для радара детекции обмана (`Deception Radar`, Layers 0–6)» (канонический термин глоссария: *Deception Radar — Радар детекции обмана, 7-уровневый радар*).
4. **Устранение термина диалога в UI**:
   - *Было*: «Кнопку и диалог импорта `import-session-json-button` в `SessionSelector.tsx`» (§6.2).
   - *Стало*: «Кнопку и выбор файла импорта `import-session-json-button` в `SessionSelector.tsx`» (во избежание смешения с понятием *Dialogue*).
5. **Нумерация инвариантов (приведение к разделу 9 SPEC.md)**:
   - `INV-04 Fail Loudly & No Silent Fallbacks` заменен на канонический `INV-03 Fail Loudly & No Silent Fallbacks` (SPEC.md §9).
   - `INV-05 Honest Empty State` заменен на канонический `INV-04 Honest Empty State` (SPEC.md §9).
   - Пункт тестирования на реальных фикстурах переименован в `RULE-08 Anti-Synthetic Protocol & Real Fixtures` (правило `.agents/rules/invariants.md`), исключая коллизию с `INV-08 Self-Loop Prevention` из SPEC.md §9.

---

## 2. Внесенные решения из разделов 10 и 11 SPEC.md

В спецификацию Part 02 внесены следующие целевые архитектурные требования со ссылками на пункты `SPEC.md`:

### 2.1. Вопрос 3 раздела 11 (SPEC.md §11.3) и дефект §10.2.7: Сохранение модели и роли агента в `SessionDagAssembler`
- **Проверка по коду**:
  - В `src-tauri/src/adapters/opencode/schema.rs` структура `RawSession` корректно считывает `pub model: Option<String>` и `pub agent: Option<String>`.
  - В `src-tauri/src/adapters/opencode/dag.rs` (строка 61) обнаружен дефект старой реализации: поле `model_id` принудительно затиралось литералом `"unknown".to_string()`, а роль сводилась только к бинарному `"orchestrator"` / `"subagent"`.
- **Решение**: Решение координатора из SPEC.md §11.3 полностью подтверждено: это дефект. Решение не противоречит замыслу и внесено в спецификацию Part 02 (§4.2, §6.3):
  - Поле `raw.model` обязано сохраняться в `session.model_id` (fallback на `"unknown"` разрешен строго при `None` в БД) — **(решение SPEC.md §11.3, §10.2.7)**.
  - Поле `raw.agent` используется для инициализации `session.agent_role` (при `None` — дефолт по наличию родителя `"orchestrator"` / `"subagent"`) — **(решение SPEC.md §10.2.7)**.
  - Сохраняется строгое соблюдение инварианта `INV-12 Model-Agnostic Telemetry`: размер контекстного окна и стоимость из имени модели никогда не выводятся.
- **Статус в §6.3**: Открытый вопрос переведен в категорию «Разрешенные открытые вопросы (Статус решений)».

### 2.2. Решение SPEC.md §10.2.6: Чистая сигнатура парсера сырых частей
- **Решение**: В раздел 3.2 внесено требование: сигнатура функции парсера сырых частей `parse_from_raw(raw: &RawPart) -> PartPayload` должна быть чистой функцией без фиктивной обертки `Result`, устраняя мертвый вариант `OpenCodeParseError::PayloadDeserializationFailed`. Жесткие ошибки валидации (`ExportJsonInvalid`, `ExportIntegrity`, `ExportIo`) концентрируются строго в парсере файлов экспорта.

### 2.3. Решение SPEC.md §10.2.8: Извлечение типа части в схеме v1
- **Решение**: В раздел 4.5.3 внесено требование: в канонической схеме v1 тип части `RawPart.part_type` обязан извлекаться из JSON-поля `$.type` колонки `data` (`json_extract(p.data, '$.type')`), исключая хардкод искусственного заполнителя `"data"`.

### 2.4. Решение SPEC.md §10.4.27: Расчет реальных счетчиков экспортной статистики
- **Решение**: В раздел 4.8.6 внесено требование: при построении `SessionExportStats` в агрегате сессии запрещено возвращать нули. Все счетчики (`user_turns`, `assistant_messages`, `llm_steps_start`, `llm_steps_finish`, `peak_step_context_tokens`, `snapshot_patches`, `file_diff_stats`) обязаны рассчитываться из реального набора событий и частей сессии.

### 2.5. Решение SPEC.md §10.6.42: Приоритет группировки сессий в SessionSelector
- **Решение**: В раздел 5.2 добавлено требование: при группировке в `SessionSelector` проверка флага `isImported` имеет наивысший приоритет над проверкой `parentId`, что исключает попадание дочерних субагентов импортированных архивов в чужие локальные родительские папки.

### 2.6. Решения SPEC.md §10.5.35, §10.5.37, §10.5.38: Стабилизация хука фонового опроса `useLiveOpenCodeSync`
- **Решение**: В раздел 5.3 внесены требования:
  - Использование единого монотонного счетчика `tick++` с независимыми проверками `tick % 4 === 0` (реконсиляция) и `tick % 5 === 0` (опрос процессов), исключая критический баг зацикливания тиков `2 -> 4 -> 2 -> 4` — **(решение SPEC.md §10.5.35)**.
  - Удаление неиспользуемых селекторов `ingestBatch` и `flushPendingEvents` из массива зависимостей `useEffect` — **(решение SPEC.md §10.5.37)**.
  - Подавление вызова загрузки сессии внутри `refreshSessions` в режиме целевой сессии (`targetSessionId`) для защиты от гонки поколений — **(решение SPEC.md §10.5.38)**.

---

## 3. Выявленные расхождения между SPEC.md и кодовой базой проекта

При сверке выявлен ряд неточностей в `SPEC.md`, где каноническая реализация кода и Part 02 расходятся со сводным документом:

| № | Сущность / Область | Описание в SPEC.md | Реализация в коде и Part 02 | Подтверждение в коде | Статус / Вердикт |
|---|---|---|---|---|---|
| **1** | IPC-команда `import_opencode_session_json` | В таблице §5.1 (строка 21) указаны аргумент `jsonContent: String` и возвращаемый тип `ImportOpencodeSessionResult`. | Команда принимает два аргумента: `file_name: String, contents: String` и возвращает `Result<SessionAggregateResponse, String>`. Структуры `ImportOpencodeSessionResult` в проекте не существует. | `src-tauri/src/commands/opencode_import.rs:408-416`, `src/services/opencodeIpc.ts:355-366` | **Код проекта и Part 02 верны**. В `SPEC.md §5.1` устаревшая сигнатура. |
| **2** | Статус карточки шага `PartPayload::StepStart` | В §4.1.4 (п. 1) указано: «StepStart: порождает StepKind::Start, статус Completed». | Порождает событие `AgentEvent::StepStarted` со статусом карточки `StepStatus::Running`. Стартующий шаг не может иметь статус Completed до завершения. | `src-tauri/src/adapters/opencode/events.rs:104-128` (`events.push(AgentEvent::StepStarted { ... card: StepCard { status: StepStatus::Running ... } })`) | **Код проекта и Part 02 верны**. В `SPEC.md §4.1.4` ошибка статуса. |
| **3** | Доменное событие для `PartPayload::Compaction` | В §4.1.4 (п. 7) указано: «Compaction: маркер StepKind::CompactionBoundary, фиксирует сжатие контекста». | Маппер порождает отдельный вариант перечисления верхнего уровня `AgentEvent::CompactionOccurred { record: CompactionRecord, ... }`, не упаковывая его в `StepCard`. | `src-tauri/src/adapters/opencode/events.rs:344-367`, `src-tauri/src/domain/events.rs` | **Код проекта и Part 02 верны**. В `SPEC.md §4.1.4` упрощение. |
| **4** | Обработка частей `PartPayload::Patch` | В §4.1.4 (п. 4) указано: «Patch: извлекает модификации файлов и unified diff». | В потоке событий маппера часть `Patch` пропускается (`PartOutcome::Skipped { reason: PartSkipReason::PatchInDiffHistory }`) и агрегируется в `SnapshotPatchSummary` для метаданных экспорта `SessionExportStats`. | `src-tauri/src/adapters/opencode/events.rs:376-383`, `src-tauri/src/commands/opencode_import.rs:341-350` | **Код проекта и Part 02 верны**. Отдельный `StepCard` для `Patch` не создается. |
| **5** | Полезная нагрузка `PartPayload::File` | В перечне §4.1.4 перечислены только 7 типов (`step-start`, `reasoning`, `tool`, `patch`, `step-finish`, `text`, `compaction`). Тип `file` отсутствует. | Тип `PartPayload::File { path, action, byte_length, mime, url }` полноценно поддерживается и маппится в `AgentEvent::StepCompleted` со статусом `Completed` и заголовком `FILE {ACTION}: {PATH}`. | `src-tauri/src/adapters/opencode/parts.rs:278-290`, `src-tauri/src/adapters/opencode/events.rs:305-343` | **Код проекта и Part 02 верны**. В `SPEC.md §4.1.4` пропущен тип `File`. |
| **6** | Нумерация инвариантов | В §9 инварианты `Fail Loudly` и `Honest Empty State` имеют номера `INV-03` и `INV-04`. | В старой редакции Part 02 они нумеровались как `INV-04` и `INV-05`. | `spec/SPEC.md §9` | **Синхронизировано в Part 02**: нумерация приведена в соответствие с `SPEC.md §9`. |

---

## Итог

1. Файл `spec/parts/part02_ingestion_opencode.md` полностью синхронизирован со `SPEC.md`: обновлена терминология, внесены решения координатора по вопросу 3 раздела 11 и раздела 10, закрыт статус открытого вопроса по имени модели.
2. Код проекта остался на 100% нетронутым (правило `КОД ПРОЕКТА НЕ МЕНЯЙ!` соблюдено).
3. Все расхождения между `SPEC.md` и кодом каталогизированы с подтверждением по строкам исходного кода.
