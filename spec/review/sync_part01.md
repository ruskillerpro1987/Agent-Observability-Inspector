# Отчет о синхронизации Part 01 (Backend Core) с SPEC.md

> **Дата проведения сверки**: 16 октября 2026 г.  
> **Сверяемый документ**: `spec/parts/part01_backend_core.md`  
> **Эталонный документ**: `spec/SPEC.md` (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Верификация по кодовой базе**: `src-tauri/src/domain/`, `src-tauri/src/storage/`, `src-tauri/src/streaming/`, `src-tauri/src/process/`, `src-tauri/src/timetravel/`, `src-tauri/src/commands/universal.rs`  
> **Ограничение задачи**: КОД ПРОЕКТА НЕ ИЗМЕНЯЛСЯ (100% Read-Only верификация).

---

## 1. Замененные термины (унификация с глоссарием SPEC.md)

В документе `spec/parts/part01_backend_core.md` выполнена замена терминов на строго канонические из глоссария `SPEC.md`:

1. **Движок перемотки истории (`Time-Travel Engine`)**:
   - *Было*: «Движок перемотки истории (Time-Travel History Replay Engine)» (§1, п. 9), «нарушение очередности запросов Time-Travel скруббера» (§7, п. 6), «методы скруббинга истории Time-Travel» (§6), «эпохи скруббинга» (§1, п. 9; §4.9).
   - *Стало*: «Движок перемотки истории (`Time-Travel Engine`)», «эпоха перемотки истории (`scrub_to`)», «нарушение очередности запросов перемотки истории Time-Travel» (устранены запрещенные глоссарием устаревшие термины *Replay engine*, *Historical scrubber*).
2. **Карточка шага (`StepCard`)**:
   - *Было*: «Канонические разновидности карточки хода агента» (§3.1).
   - *Стало*: «Канонические разновидности карточки шага агента» (устранен устаревший термин *Turn/EventCard/MessageStep*, запрещенный глоссарием).
3. **Запись сжатия контекста (`CompactionRecord`)**:
   - *Было*: «### 3.4. Карточка шага (`StepCard`) и запись компакции (`CompactionRecord`)», «Запись события компакции (сжатия) контекста» (§3.4).
   - *Стало*: «### 3.4. Карточка шага (`StepCard`) и запись сжатия контекста (`CompactionRecord`)», «Запись события сжатия контекста (`CompactionRecord`)» (унифицировано с каноническим термином глоссария).
4. **Открепленное окно (`Detached Window`)**:
   - *Было*: «события в целевые окна и Popouts» (§6).
   - *Стало*: «события в целевые окна и Detached Windows (открепленные окна)» (устранен устаревший термин *Popout window*, приведен к каноническому термину глоссария *Detached Window*).
5. **Потоковый микро-батчер (`Streaming Micro-Batcher`)**:
   - *Было*: «Высокопроизводительный микро-батчер 60 FPS» (§1, п. 6).
   - *Стало*: «Высокопроизводительный микро-батчер 60 FPS (`Streaming Micro-Batcher`)» (устранено потенциальное смешение с запрещенным термином *Event buffer / 60 FPS batcher*).
6. **Синхронизация реестра инвариантов с разделом 9 SPEC.md**:
   - В таблицу раздела 2 добавлены обязательные глобальные инварианты `INV-03 Fail Loudly & No Silent Fallbacks`, `INV-04 Honest Empty State`, `INV-05 Zero-Fake-Stub Invariant`.
   - Добавлен инвариант контроля верхней границы истории Time-Travel `TT-02 Sequence History Bound Guard` (решение SPEC.md §11.1).

---

## 2. Внесенные решения из разделов 10 и 11 SPEC.md

В спецификацию Part 01 внесены целевые архитектурные требования со ссылками на соответствующие пункты `SPEC.md`:

### 2.1. Вопрос 1 раздела 11 (SPEC.md §11.1) и дефект §10.1.2: Строгая ошибка `SequenceOutOfRange` в Time-Travel
- **Проверка по коду**:
  - В `src-tauri/src/timetravel/engine.rs:12` ошибка `SequenceOutOfRange(u64)` объявлена в перечислении `TimeTravelError`.
  - В методе `scrub_to(seq, epoch)` (строки 51–82) проверка `seq > max_seq` фактически отсутствует: метод выполняет `for (&delta_seq, delta) in self.deltas.range(start_seq..=seq)` и в конце безусловно выставляет `state.sequence_id = seq`, молча создавая состояние с фиктивным будущим sequence ID.
- **Анализ решения**:
  - Решение координатора из SPEC.md §11.1: *«Строгая ошибка `Err(TimeTravelError::SequenceOutOfRange)`. Это предотвращает работу с невалидным будущим временем»*.
  - Решение полностью подтверждено кодом, не противоречит замыслу системы и защищает целостность истории.
- **Внесено в Part 01**:
  - В раздел 2 добавлен инвариант `TT-02 Sequence History Bound Guard` — **(решение SPEC.md §11.1)**.
  - В раздел 4.9 в алгоритм `scrub_to` добавлен обязательный шаг валидации: `if seq > self.current_state.sequence_id { return Err(TimeTravelError::SequenceOutOfRange(seq)); }` — **(решение SPEC.md §11.1)**.
  - В раздел 7 добавлен крайний случай №8 (запрос перемотки в будущее).
  - В раздел 8 пункт 1 обновлен с пометкой о принятом целевом решении.

### 2.2. Вопрос 2 раздела 11 (SPEC.md §11.2) и дефект §10.1.3: Включение `ClaudeCode` в `AgentKind` и корректный расчет `total_running_agents`
- **Проверка по коду**:
  - В `src-tauri/src/process/detector.rs:11-19` перечисление `AgentKind` содержит ровно 7 вариантов: `OpenCodeDesktop`, `OpenCodeCli`, `OpenCodeNodeRuntime`, `AntigravityIde`, `AntigravityLanguageServer`, `Cursor`, `VSCode`. Вариант `ClaudeCode` отсутствует.
  - В методе `scan_running_agents()` (строки 77–225) процессы Claude Code не детектируются и не добавляются в вектор `detected: Vec<DetectedAgent>`.
  - В методе `get_host_processes_status()` (строки 245–270) флаг `claude_code_running` проверяется отдельным проходом по системным процессам, однако `total_running_agents: agents.len()` берется из длины вектора `detected`. В результате, если на машине запущен только Claude Code, `claude_code_running == true`, но `total_running_agents == 0` (занижение числа процессов).
- **Анализ решения**:
  - Решение координатора из SPEC.md §11.2: *«Вариант `ClaudeCode` включен в перечисление `AgentKind`. Процессы `claude.exe` детектируются наравне с другими агентами»*.
  - Решение полностью устраняет системную коллизию и не противоречит архитектуре.
- **Внесено в Part 01**:
  - В раздел 3.10 в `AgentKind` добавлен 8-й вариант `ClaudeCode` — **(решение SPEC.md §11.2)**.
  - В раздел 4.8 в алгоритм `scan_running_agents()` добавлена эвристика детекции Claude Code (`claude.exe`, `claude-code.exe`, либо `node.exe` с аргументами `@anthropic-ai` / `claude-code`) с генерацией `DetectedAgent { kind: AgentKind::ClaudeCode, ... }` — **(решение SPEC.md §11.2)**.
  - В раздел 4.8 зафиксировано, что `total_running_agents` честно включает в себя обнаруженные процессы Claude Code.
  - В раздел 8 пункт 2 обновлен с пометкой о принятом целевом решении.

### 2.3. Противоречие 6 раздела 11 (SPEC.md §11.2.6): Трансляция статусов шагов `StepCard` в события `AgentEvent`
- **Проверка по коду**:
  - В `src-tauri/src/domain/events.rs:20-100` перечисление `AgentEvent` поддерживает полнофункциональные полиморфные события: `StepStarted`, `StepCompleted`, `ApiErrorRetry`, `StepStreamingChunk`, `StepContextUpdated` и др.
  - В `src-tauri/src/commands/universal.rs:126-168` фасад опрашивал адаптеры Cline, Roo, Cursor (`poll_events`) и безусловно упаковывал все возвращенные карточки в `AgentEvent::StepCompleted` (строки 129–133, 143–147, 157–161), игнорируя реальный статус `card.status`.
- **Анализ решения**:
  - Решение координатора из SPEC.md §11.2.6: *«Универсальный фасад `universal.rs` обязан транслировать шаги с учетом их реального статуса (`StepStarted` для незавершенных, `StepCompleted` для готовых), поддерживая события `ApiErrorRetry` при наличии ошибок рантайма»*.
  - Решение опирается на возможности доменной модели Part 01 (`AgentEvent`), устраняет потерю статуса промежуточных шагов и не противоречит замыслу.
- **Внесено в Part 01**:
  - В раздел 3.8 добавлено нормативное правило трансляции: при `card.status == StepStatus::Running | Pending` эмиттируется `AgentEvent::StepStarted`, при `Completed | Failed` — `AgentEvent::StepCompleted`, сбои сети транслируются в `AgentEvent::ApiErrorRetry` — **(решение SPEC.md §11.2.6)**.
  - В раздел 6 обновлено описание контракта взаимодействия фасада и адаптеров с доменными событиями Part 01 — **(решение SPEC.md §11.2.6)**.

### 2.4. Решение SPEC.md §10.1.1: Архитектура Zero-Lock запросов и отказ от таблицы `agent_events`
- **Проверка по коду**:
  - В `src-tauri/src/storage/sqlite_wal.rs:96-100` метод `query_incremental_records` выполняет жесткий SQL-запрос к таблице `agent_events`.
  - В реальных агентных базах таблицы `agent_events` нет (OpenCode использует `session`/`part`, Antigravity — `trajectory_meta`, Cursor — `ItemTable`).
- **Внесено в Part 01**:
  - В разделы 3.6 и 4.2 внесено пояснение: метод `query_incremental_records` и структура `RawAgentRecord` являются устаревшим кодом прототипа. В целевой архитектуре модуль `sqlite_wal` предоставляет универсальное открытое соединение `open_connection_with_retry` и построитель URI `build_sqlite_wal_uri`, а конкретные SQL-запросы вынесены в адаптеры источников — **(решение SPEC.md §10.1.1)**.
  - В раздел 8 добавлен пункт 5 с фиксацией решения.

### 2.5. Решение SPEC.md §10.1.4: Обновление recency в LRU кольцевом буфере `EventDeduplicator`
- **Проверка по коду**:
  - В `src-tauri/src/streaming/dedup.rs:29` метод `is_unique_hash` вызывает `guard.contains(&hash)`. В библиотеке `lru::LruCache` метод `contains` не обновляет позицию элемента в очереди недавности.
- **Внесено в Part 01**:
  - В раздел 4.6 внесено требование: для проверки уникальности вызывать `guard.get(&hash).is_some()`, что автоматически перемещает хэш в голову LRU-очереди и предотвращает преждевременное вытеснение дубликатов — **(решение SPEC.md §10.1.4)**.
  - В раздел 8 пункт 3 обновлен со ссылкой на решение.

### 2.6. Решение SPEC.md §10.1.5: Кроссплатформенная нормализация SQLite URI (Windows vs POSIX)
- **Проверка по коду**:
  - В `src-tauri/src/storage/sqlite_wal.rs:136` выполняется `trim_start_matches('/')`, что на POSIX удаляет корневой слэш абсолютного пути.
- **Внесено в Part 01**:
  - В раздел 4.2 внесено требование раздельного формирования URI для Windows (`file:///C:/...`) и POSIX (`file:///path/...`) — **(решение SPEC.md §10.1.5)**.
  - В раздел 8 пункт 4 обновлен со ссылкой на решение.

---

## 3. Выявленные расхождения между SPEC.md и кодовой базой проекта

При сопоставлении `SPEC.md` со спецификацией Part 01 и реальным исходным кодом бэкенда (`src-tauri/`) зафиксированы следующие расхождения:

| № | Сущность / Поле | Описание в SPEC.md | Реализация в коде Rust и Part 01 | Подтверждение в коде | Статус / Вердикт |
|---|---|---|---|---|---|
| **1** | Тип поля `claude_code_running` в `HostProcessesStatus` | В SPEC.md §3.9 указано: `pub claude_code_running: Option<bool>`. | В коде и Part 01 поле имеет тип `bool` (не опциональное): `pub claude_code_running: bool`. | `src-tauri/src/process/detector.rs:29` (`pub claude_code_running: bool`) | **Код проекта и Part 01 верны**. В `SPEC.md §3.9` допущена опечатка в типе (Option<bool> вместо bool). Значение вычисляется детерминированно. |
| **2** | Перечисление вариантов `SessionLifecycle` | В SPEC.md §3.1 указаны 5 вариантов: `Active`, `Idle`, `Compacting`, `Archived`, `Crashed`. | В коде и Part 01 объявлены ровно 4 варианта: `Active`, `Compacting`, `Archived`, `Crashed`. Вариант `Idle` в коде отсутствует. | `src-tauri/src/domain/model.rs:21-26` (`pub enum SessionLifecycle { Active, Compacting, Archived, Crashed }`) | **Код проекта и Part 01 верны**. Вариант `Idle` является запланированным в SPEC.md концептом, но в реальной кодовой базе Rust пока не существует. В Part 01 сохранены 4 канонических варианта кода. |
| **3** | Количество вариантов в `AgentKind` | В SPEC.md §3.9 указаны 8 вариантов (включая `ClaudeCode`). | В текущем коде объявлены 7 вариантов (без `ClaudeCode`). Метод `scan_running_agents` не детектирует Claude Code. | `src-tauri/src/process/detector.rs:11-19` | **Расхождение подтверждено кодом (дефект кода)**. В SPEC.md §10.1.3 и §11.2 это признано дефектом старой реализации. В Part 01 внесено целевое требование о добавлении 8-го варианта `ClaudeCode` согласно решению SPEC.md §11.2. |
| **4** | Метод `query_incremental_records` и таблица `agent_events` | В SPEC.md §10.1.1 зафиксировано, что таблицы `agent_events` не существует ни в одной реальной БД. | В коде `sqlite_wal.rs:96-100` метод `query_incremental_records` читает таблицу `agent_events`. | `src-tauri/src/storage/sqlite_wal.rs:96-100` | **Расхождение подтверждено кодом (артефакт прототипа)**. В Part 01 метод помечен как устаревший прототипный, а целевым требованием закреплено делегирование запросов адаптерам. |
| **5** | Проверка верхней границы шагов в `scrub_to` | В SPEC.md §11.1 принято решение: отклонять запросы с `seq > max_seq` строгой ошибкой `SequenceOutOfRange`. | В текущем коде `src-tauri/src/timetravel/engine.rs:51-82` проверка верхней границы отсутствует, `state.sequence_id = seq` присваивается безусловно. | `src-tauri/src/timetravel/engine.rs:51-82` | **Расхождение подтверждено кодом (дефект кода)**. Ошибка `SequenceOutOfRange` объявлена, но не возвращается. В Part 01 внесено целевое архитектурное требование согласно решению SPEC.md §11.1. |

---

## Итог

1. Файл `spec/parts/part01_backend_core.md` полностью синхронизирован со `SPEC.md`:
   - Приведена к строгому стандарту глоссария терминология (`Time-Travel Engine`, `StepCard`, `CompactionRecord`, `Detached Window`, `Streaming Micro-Batcher`).
   - Внесены решения координатора по вопросам 1 и 2 раздела 11 (строгая ошибка `SequenceOutOfRange` в `scrub_to`, вариант `ClaudeCode` в `AgentKind`).
   - Внесено решение по противоречию 6 раздела 11 (трансляция `StepCard` в `AgentEvent::StepStarted` / `StepCompleted` / `ApiErrorRetry` по реальному статусу шага).
   - Отражены решения раздела 10 (§10.1.1, §10.1.4, §10.1.5) по архитектуре SQLite WAL и LRU-дедупликации.
2. Проектный код (`src/`, `src-tauri/`) **НЕ ИЗМЕНЯЛСЯ** (правило `КОД ПРОЕКТА НЕ МЕНЯЙ!` выполнено безукоризненно).
3. Все расхождения между `SPEC.md`, кодом и спецификацией Part 01 задокументированы с указанием строк кода.
