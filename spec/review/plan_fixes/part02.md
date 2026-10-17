# Отчёт аудита плана реализации для Part 02: Ingestion OpenCode

> **Сверяемый план**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`  
> **Первичные спецификации**: [spec/parts/part02_ingestion_opencode.md](file:///f:/AI/Verification/spec/parts/part02_ingestion_opencode.md), [spec/SPEC.md](file:///f:/AI/Verification/spec/SPEC.md) (§4.1, §5.1)  
> **Материалы аудита и синхронизации**: [spec/review/part02.md](file:///f:/AI/Verification/spec/review/part02.md), [spec/review/sync_part02.md](file:///f:/AI/Verification/spec/review/sync_part02.md), [spec/review/SYNC.md](file:///f:/AI/Verification/spec/review/SYNC.md)  
> **Назначение отчёта**: Аудит плана реализации на предмет искажения, потери, самовольного дополнения требований Part 02, а также выявление предложений, необоснованно объявленных утверждёнными решениями.

---

## 1. Сводка результатов аудита

В ходе сверки плана реализации (`implementation_plan.md`) со спецификацией Part 02 и мастер-документом `SPEC.md` выявлено **6 существенных несоответствий**:
1. **Искажение и потеря точных IPC-команд OpenCode**: план потерял 4 канонические команды (`get_opencode_db_status`, `get_opencode_sessions`, `load_session_events`, `poll_session_events`) и выдумал 3 несуществующие (`get_sessions`, `get_session_details`, `get_session_events`).
2. **Отсутствие точной сигнатуры команды импорта `import_opencode_session_json`**: план не зафиксировал сигнатуру `(fileName: String, contents: String) -> Result<SessionAggregateResponse, String>`, создавая риск использования устаревшего черновика из ранних версий SPEC.md.
3. **Искажение маппинга полезной нагрузки `OpenCodePart` и выдуманные варианты `AgentEvent`**: в плане выдуманы события `TurnCompleted` и `ContextCompacted`, потерян тип `file`, потерян статус `StepStatus::Running` для `StepStart`, потерян пропуск `Patch` и `StepFinish`.
4. **Неполная формулировка извлечения модели и роли агента**: план сводит требование к возврату `"unknown"`, упуская главное утверждённое требование — обязательное считывание реальных полей `raw.model` и `raw.agent` из SQLite и JSON.
5. **Предложения, самовольно объявленные утверждёнными решениями**: план объявил согласованными свои предложения по `TauriUnavailableError`, `MockTauriBridge` и поведению для Antigravity.
6. **Упущенные ключевые алгоритмы и инварианты Part 02**: потеряны баланс покрытия D21, белый список D22, поддержка двух схем SQLite, нормализация `normalize_tool_state`, статистика диффов `FileDiffStats` и подавление поллинга D18.

---

## 2. Детальные находки и точные замены

### Находка 1: Искажение и потеря IPC-команд OpenCode
- **Точный фрагмент плана**:  
  `implementation_plan.md`, раздел 6.2 («Реестр всех 34 IPC-команд Tauri»), строки 425–428:
  ```markdown
  | 1 | `get_sessions` | Получение списка сессий OpenCode | Фаза 2 / Фаза 4 |
  | 2 | `get_session_details` | Получение деталей сессии OpenCode | Фаза 2 / Фаза 4 |
  | 3 | `get_session_events` | Получение событий сессии с фильтрацией по seq | Фаза 2 / Фаза 4 |
  | 4 | `get_session_aggregate` | Получение полного агрегата сессии OpenCode | Фаза 2 / Фаза 4 |
  ```
- **Источник требования**:
  - `spec/SPEC.md` §5.1 («Полный перечень всех 34 IPC-команд Tauri»):
    - №2: `get_opencode_db_status` (вход: *нет*, выход: `OpenCodeDbStatus`)
    - №4: `get_opencode_sessions` (вход: *нет*, выход: `Vec<AgentSession>`)
    - №11: `load_session_events` (вход: `sessionId: String`, выход: `Vec<AgentEvent>`)
    - №12: `get_session_aggregate` (вход: `sessionId: String`, выход: `SessionAggregateResponse`)
    - №13: `poll_session_events` (вход: `sessionId: String, afterSequenceId: u64`, выход: `Vec<AgentEvent>`)
    - №21: `import_opencode_session_json` (вход: `fileName: String, contents: String`, выход: `SessionAggregateResponse`)
  - `spec/parts/part02_ingestion_opencode.md`:
    - §1 (строка 24): эндпоинты `get_opencode_db_status`, `get_opencode_sessions`, `import_opencode_session_json`, внедрение в `get_all_sessions`, подавление поллинга `pollSessionEvents`
    - §5.1 (строки 939–955): клиентский IPC `getOpencodeDbStatus()`, `getOpencodeSessions()`, `getAllSessions()`, `importOpenCodeSessionJson()`
    - §5.3 (строки 980–986): `pollSessionEvents`
    - §6.2 (строки 1008–1011): IPC команды `get_opencode_db_status`, `get_opencode_sessions`, `import_opencode_session_json`
  - `spec/review/sync_part02.md` §3 строка 73.
- **Что неверно**:
  1. План полностью потерял команду `get_opencode_db_status` (проверка наличия базы SQLite на диске и числа сессий для статусного виджета и Honest Empty State).
  2. План потерял команду `get_opencode_sessions` и заменил её на несуществующую `get_sessions`.
  3. План потерял команду `load_session_events(sessionId)` и выдумал вместо неё две несуществующие команды `get_session_details` (детали сессии запрашиваются через агрегат `get_session_aggregate`) и `get_session_events`.
  4. План потерял команду `poll_session_events(sessionId, afterSequenceId)` — критический контракт инкрементального реактивного чтения дельт в цикле фонового опроса.
- **Точная предлагаемая замена**:
  В таблице §6.2 плана исправить строки 1–4 и связанные строки, восстановив канонические команды SPEC.md §5.1:
  ```markdown
  | 1 | `get_opencode_db_status` | Проверка обнаружения локальной БД OpenCode и числа сессий | Фаза 2 / Фаза 4 |
  | 2 | `get_opencode_sessions` | Получение списка сессий OpenCode из локальной базы данных | Фаза 2 / Фаза 4 |
  | 3 | `load_session_events` | Первичная загрузка полного набора событий сессии по sessionId | Фаза 2 / Фаза 4 |
  | 4 | `get_session_aggregate` | Получение полного агрегата сессии (сессия, субагенты, события, токены, export_stats) | Фаза 2 / Фаза 4 |
  ...
  | 13 | `poll_session_events` | Пошаговый опрос новых событий сессии после sequence_id (дельта) | Фаза 2 / Фаза 4 |
  | 15 | `import_opencode_session_json` | Однофайловый импорт JSON-сессии OpenCode | Фаза 2 / Фаза 4 |
  ```
  Удалить выдуманные строки `get_sessions`, `get_session_details`, `get_session_events`.
- **Требуется ли решение пользователя**: **Нет**. Состав команд зафиксирован в SPEC.md §5.1 и Part 02.

---

### Находка 2: Отсутствие спецификации сигнатуры команды `import_opencode_session_json`
- **Точный фрагмент плана**:  
  `implementation_plan.md`:
  - Раздел 6.2, строка 439:
    ```markdown
    | 15 | `import_opencode_session_json` | Однофайловый импорт JSON-сессии | Фаза 2 / Фаза 4 |
    ```
  - Описание Фазы 2, строка 207:
    ```markdown
    - json_import.rs: атомарный импорт JSON-экспорта сессий через временный файл .tmp в %LOCALAPPDATA%, кэш IMPORT_CACHE, быстрая проверка коллизий find_local_collision.
    ```
- **Источник требования**:
  - `spec/parts/part02_ingestion_opencode.md` §4.8.8 (строки 925–934):
    ```rust
    #[tauri::command]
    pub fn import_opencode_session_json(
        file_name: String,
        contents: String,
    ) -> Result<SessionAggregateResponse, String>
    ```
  - `spec/parts/part02_ingestion_opencode.md` §5.1 (строки 951–955):
    `importOpenCodeSessionJson(fileName: string, contents: string): Promise<SessionAggregateResponse>`
  - `spec/SPEC.md` §5.1, строка 1018 (п. 21).
  - `spec/review/sync_part02.md` §3 (строка 73), `spec/review/SYNC.md` §2 (строка 45).
- **Что неверно**:
  В плане отсутствует точная сигнатура команды. В черновике `SPEC.md §5.1` ранее фигурировала устаревшая ошибочная сигнатура `jsonContent: String -> ImportOpencodeSessionResult`, которая была официально признана неверной при синхронизации (`sync_part02.md` §3 п. 1): структуры `ImportOpencodeSessionResult` в проекте не существует; команда принимает ровно 2 строковых параметра (`file_name: String, contents: String`) и возвращает `Result<SessionAggregateResponse, String>`. Возврат полного агрегата сессии со всеми событиями, токенами и `export_stats` критичен для UI, так как позволяет мгновенно отрисовать импортированную сессию без повторных вызовов IPC. Отсутствие сигнатуры в плане оставляет риск реализации устаревшего черновика.
- **Точная предлагаемая замена**:
  В описание Фазы 2 (`commands/opencode_import.rs`) и таблицу §6.2 добавить точную сигнатуру:
  ```markdown
  - `import_opencode_session_json(file_name: String, contents: String) -> Result<SessionAggregateResponse, String>`
    Клиентский вызов (`src/services/opencodeIpc.ts`):
    `importOpenCodeSessionJson(fileName: string, contents: string): Promise<SessionAggregateResponse>`
    Возвращает готовый агрегат SessionAggregateResponse с рассчитанной export_stats, import_coverage и событиями.
  ```
- **Требуется ли решение пользователя**: **Нет**. Сигнатура канонизирована в `sync_part02.md` и `SYNC.md`.

---

### Находка 3: Искажение маппинга полезной нагрузки `OpenCodePart` и выдуманные варианты `AgentEvent`
- **Точный фрагмент плана**:  
  `implementation_plan.md`:
  - Строка 173 (Фаза 1):
    ```markdown
    - events.rs: полиморфные события AgentEvent (StepStarted, StepCompleted, TurnCompleted, ApiErrorRetry, ContextCompacted).
    ```
  - Строка 205 (Фаза 2):
    ```markdown
    - events.rs, parts.rs: разбор 7 полиморфных частей сообщений OpenCodePart, классификация полей по спискам USED_FIELDS, IGNORED_FIELDS. Разбор $.type из колонки data.
    ```
- **Источник требования**:
  - `spec/parts/part02_ingestion_opencode.md`:
    - §1 (строки 18–21), §3.3 (строки 198–299), §4.4 (строки 508–567)
  - `spec/SPEC.md`:
    - §3.6 (строки 459–542) — каноническое перечисление `AgentEvent`
    - §4.1.4 (строки 820–830) — типы частей OpenCode
  - `spec/review/sync_part02.md` §3 (строки 74–77), `spec/review/SYNC.md` §2 (строки 46–49)
- **Что неверно**:
  1. **Выдуманные варианты `AgentEvent`**: В строке 173 план указал `TurnCompleted` и `ContextCompacted`. Таких вариантов нет в спецификации. Каноническое событие сжатия контекста — `AgentEvent::CompactionOccurred { sequence_id, timestamp_ms, session_id, compacted_prior_to_msg, record: CompactionRecord }`. Варианта `TurnCompleted` в `AgentEvent` не существует.
  2. **Потеря полезной нагрузки `File`**: В строке 205 указано «разбор 7 полиморфных частей сообщений». Однако в `PartPayload` поддерживается тип `file` (`PartPayload::File { path, action, byte_length, mime, url }`), который был внесен при синхронизации (`sync_part02.md` §3 п. 5). Всего существует 8 активных типов плюс изолирующий `unknown`.
  3. **Потеря статуса `StepStatus::Running` для `StepStart`**: В `part02_ingestion_opencode.md` §4.4 и `sync_part02.md` §3 п. 2 часть `StepStart` маппится строго в `AgentEvent::StepStarted` со статусом карточки `StepStatus::Running` (в старом черновике ошибочно стоял `Completed`).
  4. **Потеря правил пропуска `Patch` и `StepFinish`**: `Patch` и `StepFinish` не должны порождать событий шагов в ленте. Они маппятся в `PartOutcome::Skipped { reason: PartSkipReason::PatchInDiffHistory }` и `PartOutcome::Skipped { reason: PartSkipReason::StepFinishAggregated }`, удовлетворяя инвариант баланса D21: `parts_total == mapped + sum(skipped)`.
  5. **Маппинг `File`**: полезная нагрузка `File` маппится в `AgentEvent::StepCompleted` со `StepKind::ToolCall`, статусом `Completed` и заголовком `FILE {ACTION}: {PATH}`.
- **Точная предлагаемая замена**:
  В Фазе 1 (строка 173) и Фазе 2 (строка 205) плана зафиксировать:
  ```markdown
  - events.rs (Фаза 1): канонический enum AgentEvent из 12 вариантов: SessionDiscovered, SessionUpdated, StepStarted, StepStreamingChunk, StepContextUpdated, StepCompleted, StreamLifecycle, Ping, CompactionOccurred, MetricsTick, CausalLinkDetected, ApiErrorRetry. Исключить TurnCompleted и ContextCompacted.
  - parts.rs, events.rs (Фаза 2): полиморфная десериализация всех 8 типов полезной нагрузки OpenCodePart и unknown:
    * StepStart -> AgentEvent::StepStarted (StepCard со статусом StepStatus::Running).
    * Reasoning -> AgentEvent::StepCompleted (StepKind::Reasoning, синтез CoT через CotSynthesizer: human_thought_ru, intent_action_ru).
    * Tool -> AgentEvent::StepCompleted (StepKind::ToolCall, нормализация raw state через normalize_tool_state, заголовок format_tool_title).
    * Text -> AgentEvent::StepCompleted (StepKind::UserPrompt при role="user", StepKind::AssistantText при role="assistant").
    * File -> AgentEvent::StepCompleted (StepKind::ToolCall, status: Completed, title: "FILE {ACTION}: {PATH}").
    * Compaction -> AgentEvent::CompactionOccurred { record: CompactionRecord }.
    * StepFinish -> PartOutcome::Skipped { reason: PartSkipReason::StepFinishAggregated } (агрегация токенов сессии).
    * Patch -> PartOutcome::Skipped { reason: PartSkipReason::PatchInDiffHistory } (агрегация в snapshot_patches).
    * Unknown -> PartOutcome::Skipped { reason: PartSkipReason::UnknownType(part_type) }.
  ```
- **Требуется ли решение пользователя**: **Нет**. Сопоставления утверждены в `part02_ingestion_opencode.md` и `sync_part02.md`.

---

### Находка 4: Неполная формулировка извлечения модели и роли агента (дефект затирания в "unknown")
- **Точный фрагмент плана**:  
  `implementation_plan.md`:
  - Раздел 1.2, пункт 3 (строка 69):
    ```markdown
    3. **Идентификатор модели при отсутствии данных (Part 02, 03, Фаза 2)**: Для OpenCode и Antigravity при отсутствии явного имени модели в БД возвращать литерал "unknown" согласно инварианту INV-12 (Model-Agnostic Telemetry), исключив хардкод "gemini-2.0-flash".
    ```
  - Описание Фазы 2, OpenCode (строка 208):
    ```markdown
    - При отсутствии данных о модели возвращается литерал "unknown".
    ```
- **Источник требования**:
  - `spec/parts/part02_ingestion_opencode.md`:
    - §4.2 (строки 433–434, 449, 458–461):
      «Принудительное выставление `model_id = "unknown"` в `SessionDagAssembler` для живых баз OpenCode признано дефектом старой реализации. *Целевое требование*: реальное имя модели из базы данных обязано сохраняться в `session.model_id` (fallback на `"unknown"` допускается строго при значении `None` в БД). Значение `raw.agent` из таблицы `session` сохраняется в `session.agent_role` (при отсутствии — дефолтное назначение `"orchestrator"` / `"subagent"` по `parent_id`). При этом соблюдается инвариант Model-Agnostic Telemetry (INV-12): из имени модели запрещено вычислять размер контекстного окна или стоимость.»
    - §6.3 (строки 1021–1023).
  - `spec/SPEC.md` §3.5 (строка 425), §4.1.3 (строка 817), §10.2.7, §11.3.
  - `spec/review/sync_part02.md` §2.1 (строки 37–46).
- **Что неверно**:
  Формулировка плана («при отсутствии данных о модели возвращается unknown») упускает суть утверждённого решения SPEC.md §11.3 и §10.2.7. В старой реализации существовал баг: `SessionDagAssembler` принудительно затирал имя модели в `"unknown"`, даже если колонка `model` в SQLite содержала реальное значение (например, `"gpt-4o"` или `"claude-3-5-sonnet"`).  
  План обязан зафиксировать прямое требование:
  1. Реальное значение `raw.model` из таблицы `session` SQLite и `info.model.id` из JSON-экспорта **обязано переноситься в `session.model_id`**.
  2. Реальное значение `raw.agent` **обязано переноситься в `session.agent_role`** (дефолт `"orchestrator"` / `"subagent"` по `parent_id` применяется только при `None`).
  3. Литерал `"unknown"` является строго fallback-значением при `raw.model.is_none()`.
  4. Соблюдается инвариант INV-12: `costUsd = null`, окно контекста не вычисляется из названия модели.
- **Точная предлагаемая замена**:
  Заменить пункт 3 в разделе 1.2 и строку 208 в Фазе 2 на:
  ```markdown
  - SessionDagAssembler (dag.rs): извлечение и перенос реальных идентификаторов модели и роли:
    * Значение raw.model из SQLite таблицы session и file.info.model.id из JSON-экспорта сохраняется в session.model_id. Fallback на литерал "unknown" допускается строго при значении None в источнике (решение SPEC.md §11.3).
    * Значение raw.agent сохраняется в session.agent_role (fallback на "orchestrator" / "subagent" по parent_id только при None, решение SPEC.md §10.2.7).
    * Для импортированных JSON: session.provider_id = file.info.model.providerID.
    * Инвариант INV-12 (Model-Agnostic Telemetry): строго запрещено угадывать размер контекстного окна или стоимость по имени модели (cost_usd = None, context_window = None, context_fullness_ratio = None).
  ```
- **Требуется ли решение пользователя**: **Нет**. Вопрос утверждён в SPEC.md §11.3 и закреплён в Part 02 §6.3.

---

### Находка 5: Предложения плана, самовольно объявленные утверждёнными решениями
- **Точные фрагменты плана**:
  1. Раздел 1.1, «Вопрос Б-1: Политика деградации и отказоустойчивости клиентских IPC-сервисов вне окружения Tauri WebView» (строки 23–27):
     ```markdown
     Строго утвердить инвариант INV-03 (Fail Loudly & Honest Empty State) для всех сервисов без исключений:
     1. В продакшн-коде IPC-вызовы вне окна Tauri обязаны выбрасывать типизированную ошибку TauriUnavailableError либо возвращать честный пустой результат (например, [] для списков сессий, 0 для счетчиков).
     2. Запретить синтетические моки с фейковыми криптографическими печатями в проде.
     3. Для Vitest-тестов предоставить изолированный MockTauriBridge в src/test/fixtures/...
     ```
  2. Раздел 1.1, «Вопрос Б-2: Модель полиморфизма событий от адаптеров агентов к шине событий» (строки 34–36):
     ```markdown
     Предлагаемое решение (Рекомендуемое): Унифицировать выходной интерфейс всех адаптеров: каждый адаптер реализует внутренний маппинг в универсальный поток событий Vec<AgentEvent>. Для адаптеров с файловым хранением состояний (Cline/Cursor) генерировать пару StepStarted -> StepCompleted...
     ```
  3. Раздел 1.2, пункт 3 (строка 69):
     Объединение OpenCode и Antigravity под общее «решение» о возврате `"unknown"`.
- **Источник требования**:
  - `spec/SPEC.md` §5.1 («Политика поведения IPC-шлюзов вне окружения Tauri» строки 1033–1041):
    Поведение строго дифференцировано по сервисам:
    * `deceptionIpc`, `antiSlopIpc` выбрасывают `throw new Error("Tauri environment is unavailable: operation cannot be safely mocked")`.
    * `opencodeIpc` возвращает честные пустые структуры: `{ found: false, path: null, sessionCount: 0 }` и `[]`.
    * Фоновые логгеры возвращают функцию отписки `() => {}`.
  - `spec/parts/part02_ingestion_opencode.md` §5.1 (строка 952):
    `importOpenCodeSessionJson` при отсутствии Tauri выбрасывает `Error('Import requires the Tauri desktop runtime')`.
  - `spec/review/SYNC.md` §1 (п. 2, строки 22–27), `spec/review/SYNC.md` §2 (п. 2, строки 44).
- **Что неверно**:
  1. **Самовольный класс `TauriUnavailableError` и инфраструктура `MockTauriBridge`**: В SPEC.md §5.1 уже зафиксирован конкретный контракт поведения для `opencodeIpc`: пустые списки и честный `found: false`, а для импорта — стандартный `Error`. Введение нового класса `TauriUnavailableError` и мока `MockTauriBridge` — это предложение автора плана, которое не согласовано пользователем и противоречит уже принятому контракту SPEC.md §5.1.
  2. **Смешивание OpenCode и Antigravity в вопросе 3**: План самовольно объявил утверждённым решение возвращать `"unknown"` для Antigravity. Однако в `SYNC.md §2 п. 2` чётко указано: схема таблицы `gen_metadata` в реальной БД Antigravity содержит `(idx, data BLOB, size)`. Структура `data BLOB` не исследована, возможность извлечения модели из него не установлена, и поведение для неизвестной модели Antigravity является открытым вопросом, не утверждённым пользователем.
  3. **Синтез пар `StepStarted -> StepCompleted` в Б-2**: Для OpenCode уже существует специфицированный `OpenCodeEventMapper`. Попытка автора плана объявить обязательной генерацию искусственных пар `StepStarted -> StepCompleted` для файловых адаптеров не должна влиять на нативный контракт OpenCode.
- **Точная предлагаемая замена**:
  1. В вопросе Б-1 скорректировать формулировку: «Для `opencodeIpc.ts` действуют канонические специфицированные контракты из SPEC.md §5.1 и Part 02 §5.1 без создания избыточных классов исключений: Honest Empty State для чтения сессий и Fail Loudly для импорта».
  2. В вопросе 1.2 п. 3 разделить OpenCode и Antigravity: «Для OpenCode реальное имя модели считывается из SQLite/JSON (SPEC.md §11.3). Для Antigravity поведение при неисследованном `gen_metadata.data` остаётся открытым вопросом и требует отдельного решения пользователя».
- **Требуется ли решение пользователя**: **Да** — по статусу модели Antigravity и созданию `MockTauriBridge` в тестах Vitest. По поведению `opencodeIpc` решение пользователя **не требуется** (оно зафиксировано в SPEC.md §5.1).

---

### Находка 6: Упущенные критические алгоритмы и инварианты Part 02 в описании Фазы 2
- **Точный фрагмент плана**:  
  `implementation_plan.md`, Фаза 2, строки 203–208:
  ```markdown
  1. **Адаптер OpenCode (WAL & JSON Import)** (`src-tauri/src/adapters/opencode/`):
     - Автоматическое обнаружение баз `opencode.db` в стандартных путях ОС.
     - `events.rs`, `parts.rs`: разбор 7 полиморфных частей сообщений `OpenCodePart`, классификация полей по спискам `USED_FIELDS`, `IGNORED_FIELDS`. Разбор `$.type` из колонки `data`.
     - `dag.rs`: сборка ориентированного ациклического графа сессий субагентов (`SessionDagAssembler`).
     - `json_import.rs`: атомарный импорт JSON-экспорта сессий через временный файл `.tmp` в `%LOCALAPPDATA%`, кэш `IMPORT_CACHE`, быстрая проверка коллизий `find_local_collision`.
     - При отсутствии данных о модели возвращается литерал `"unknown"`.
  ```
- **Источник требования**:
  - `spec/parts/part02_ingestion_opencode.md`:
    - §2 (строки 30–43): инварианты INV-01, INV-03, INV-04, RULE-08, INV-12, D14, D16, D17, D18, D21, D22.
    - §4.3 (строки 465–483): нормализация состояния инструментов `normalize_tool_state`.
    - §4.5 (строки 570–670): поддержка двух схем SQLite (v1 и устаревшая), оконная функция `ROW_NUMBER() OVER`, прагмы WAL, обработка сбоя подсчета сжатий (честный `None`).
    - §4.6 (строки 675–728): валидация целостности JSON-экспорта (Fail Loudly INV-03), расчет активного контекста по последнему `StepFinish`, строгий баланс покрытия D21.
    - §4.7 (строки 732–829): строго 61 `USED_FIELDS`, ровно 56 `IGNORED_FIELDS`, 2 префиксных вайлдкарда (`messages[].parts[].state.input.*`, `messages[].parts[].state.metadata.*` кроме `.diff`), запрет выдуманных вайлдкардов.
    - §4.8 (строки 834–922): валидация regex `^[A-Za-z0-9_-]{1,128}$` против Path Traversal, атомарный `save_parsed`, кэш `IMPORT_CACHE` (modified + len), отклонение коллизий с локальной БД (`find_local_collision`), быстрый резолвер D14 `find_imported_path`.
    - §4.8.6 (строки 895–910): расчет реальных счетчиков `SessionExportStats` (решение SPEC.md §10.4.27) и диффов `extract_file_diff_stats`.
    - §5.3 (строки 977–994): подавление поллинга D18 в `useLiveOpenCodeSync.ts` (`importedIdsRef`), монотонный счетчик тиков (решение SPEC.md §10.5.35).
- **Что неверно**:
  Описание в плане слишком краткое и упускает 8 ключевых архитектурных требований спецификации:
  1. **Инвариант D21 (Строгий баланс покрытия)**: строгий баланс `parts_total == mapped + sum(skipped)` и тождество множеств `outcome_part_ids == input_part_ids`.
  2. **Инвариант D22 (Белый список полей)**: ровно 61 поле `USED_FIELDS`, ровно 56 литеральных записей `IGNORED_FIELDS`, ровно 2 разрешенных вайлдкарда. Нераспознанные поля обязаны собираться в `unknown_fields`.
  3. **Поддержка двух схем SQLite**: каноническая v1 (`time_created`, `ROW_NUMBER() OVER`, `json_extract(p.data, '$.type')`) и устаревшая схема.
  4. **Безопасная обработка сбоя подсчета сжатий**: при ошибке SQL запрос к таблице `part` переводит `compaction_count` в `None` (а не `Some(0)`).
  5. **Нормализация состояния инструментов (`normalize_tool_state`)**: слияние аргументов, вывода, ошибок и diff из вложенного `RawToolState`.
  6. **Статистика диффов `extract_file_diff_stats`**: сборка `FileDiffStats` (revisions, created, additions, deletions) по именам файлов.
  7. **Защита дискового хранилища импорта**: валидация regex `^[A-Za-z0-9_-]{1,128}$` против Path Traversal, транзакционный `.tmp` -> `.json` с гарантированной очисткой, кэш `IMPORT_CACHE` (modified + len), отклонение коллизий с локальной БД (`find_local_collision`), быстрый резолвер D14 `find_imported_path`.
  8. **Подавление поллинга D18**: регистрация в `importedIdsRef` и исключение импортированных сессий из фонового опроса `pollSessionEvents` в `useLiveOpenCodeSync.ts`.
- **Точная предлагаемая замена**:
  Заменить подраздел OpenCode в Фазе 2 на структурированное описание:
  ```markdown
  1. **Адаптер OpenCode (WAL & JSON Import)** (`src-tauri/src/adapters/opencode/`, `commands/opencode_import.rs`):
     - `discovery.rs`: каскадный поиск opencode.db (OPENCODE_DB_PATH, USERPROFILE, HOME, LOCALAPPDATA).
     - `schema.rs`, `mod.rs`: подключение Zero-Lock WAL (PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON). Детекция двух схем SQLite: каноническая v1 (time_created, ROW_NUMBER() OVER, json_extract(data, '$.type')) и устаревшая схема. Безопасная обработка сбоя подсчета сжатий (честный Option::None).
     - `parts.rs`: десериализация TokenUsageWire (Standard и OpenCodeDb с cache.read/write), RawToolState, 8 вариантов PartPayload + Unknown. Нормализация состояния normalize_tool_state.
     - `events.rs`: OpenCodeEventMapper с вычислением PartOutcome (Mapped / Skipped) для всех 8 типов полезной нагрузки (включая file). Легковесный вызов CotSynthesizer (<1 мс), форматирование format_tool_title, извлечение статистики extract_file_diff_stats.
     - `dag.rs`: построение DAG субагентов SessionDagAssembler, вычисление жизненного цикла (порог 15 мин), перенос реальных raw.model в session.model_id и raw.agent в session.agent_role (fallback на "unknown" строго при None, INV-12).
     - `json_import.rs`: парсинг экспорта SessionExportFile, валидация целостности Fail Loudly (проверка sessionID, messageID, уникальности part ID, time.created), расчет активного контекста последнего шага StepFinish, инвариант баланса покрытия D21, классификация полей D22 (61 USED / 56 IGNORED / 2 вайлдкарда / unknown_fields).
     - `commands/opencode_import.rs`: атомарное сохранение save_parsed (.tmp -> .json с очисткой при ошибке), валидация regex ^[A-Za-z0-9_-]{1,128}$, проверка коллизий find_local_collision, быстрый резолвер find_imported_path, кэш IMPORT_CACHE (modified + len), построение агрегата build_imported_aggregate с реальной SessionExportStats (запрет нулей).
     - IPC команды: get_opencode_db_status, get_opencode_sessions, load_session_events, poll_session_events, get_session_aggregate, import_opencode_session_json(file_name, contents).
     - Frontend интеграция: opencodeIpc.ts (Honest Empty State), SessionSelector.tsx (кнопка импорта, скрытый input, алерт ошибок, приоритет группировки isImported), useLiveOpenCodeSync.ts (подавление поллинга D18 via importedIdsRef, монотонный счетчик тиков tick++).
  ```
- **Требуется ли решение пользователя**: **Нет**. Все требования нормативно закреплены в Part 02.

---

## 3. Реестр вопросов: требующие решения пользователя vs нормативные

| № | Область | Вопрос / Находка | Нормативный статус | Требуется ли решение пользователя |
|---|---|---|---|:---:|
| 1 | IPC-команды OpenCode | Замена `get_sessions`, `get_session_details`, `get_session_events` на канонические `get_opencode_db_status`, `get_opencode_sessions`, `load_session_events`, `poll_session_events`. | Зафиксировано в SPEC.md §5.1 и Part 02 §5.1, §6.2. | **Нет** (исправление ошибки плана) |
| 2 | Сигнатура импорта | Сигнатура `import_opencode_session_json(file_name: String, contents: String) -> Result<SessionAggregateResponse, String>`. | Зафиксировано в Part 02 §4.8.8, SPEC.md §5.1, SYNC.md §2 п. 3. | **Нет** (нормативное требование) |
| 3 | Маппинг частей OpenCode | Поддержка 8 типов (включая `file`), `StepStart -> Running`, `Compaction -> CompactionOccurred`, `Patch -> Skipped`. Устранение выдуманных `TurnCompleted` и `ContextCompacted`. | Зафиксировано в SPEC.md §3.6, Part 02 §4.4, sync_part02.md §3. | **Нет** (нормативное требование) |
| 4 | Модель и роль OpenCode | Перенос реального имени модели `raw.model` в `session.model_id` и `raw.agent` в `session.agent_role`. Fallback на `"unknown"` строго при `None`. | Зафиксировано в SPEC.md §11.3, §10.2.7, Part 02 §4.2, §6.3. | **Нет** (утверждённое решение) |
| 5 | Поведение IPC вне Tauri | Поведение `opencodeIpc` вне рантайма Tauri (честный пустой результат для сессий, `throw Error` для импорта). | Зафиксировано в SPEC.md §5.1 и Part 02 §5.1. | **Нет** (нормативное требование) |
| 6 | Модель Antigravity | Статус неизвестной модели в Antigravity из-за неисследованного `gen_metadata.data BLOB`. | Открытый вопрос в SYNC.md §2 п. 2. План самовольно объявил утверждённым возврат `"unknown"`. | **ДА** (требуется утверждение пользователем) |
| 7 | Архитектура MockTauriBridge | Введение специального класса `TauriUnavailableError` и тестового моста `MockTauriBridge` в `src/test/fixtures/`. | Предложение автора плана в вопросе Б-1. | **ДА** (требуется утверждение пользователем) |
| 8 | Алгоритмы и инварианты | Инварианты D21, D22, D14, D16, D17, D18, две схемы SQLite, `normalize_tool_state`, `extract_file_diff_stats`. | Зафиксировано в Part 02 (§2, §4, §5). | **Нет** (нормативное требование) |
