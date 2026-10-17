# Отчёт аудита и исправлений плана реализации для Part 03 (Antigravity Protobuf & Transcripts)

> **Объект аудита**: `implementation_plan.md` (в контексте подсистемы Part 03: Ingestion Adapter — Antigravity & Protobuf Wire-Format)  
> **Первичные эталонные спецификации**:
> - [`spec/parts/part03_antigravity_protobuf.md`](file:///f:/AI/Verification/spec/parts/part03_antigravity_protobuf.md)
> - [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (§4.2, §5.1, §10.2, §11.1)
> - [`spec/review/TARGETED_FIXES.md`](file:///f:/AI/Verification/spec/review/TARGETED_FIXES.md) (§1)
> - [`spec/review/sync_part03.md`](file:///f:/AI/Verification/spec/review/sync_part03.md) и [`spec/review/SYNC.md`](file:///f:/AI/Verification/spec/review/SYNC.md)
>
> **Ограничение этапа**: Код проекта не пишется, тесты не запускаются, другие файлы не изменяются.

---

## 1. Сводная таблица выявленных расхождений плана с требованиями Part 03

| № | Категория | Область | Что в плане `implementation_plan.md` | Что требует спецификация Part 03 / SPEC.md | Требуется решение пользователя |
|:---:|---|---|---|---|:---:|
| 1 | **Потеря / Выдумка** | IPC-команды Antigravity (§6.2, строки 431–434) | Выдуманы `get_antigravity_session_details` и `get_antigravity_session_events`. Потеряны `get_antigravity_db_status` и `poll_antigravity_session_events`. | Канонический набор из 4 команд: `get_antigravity_db_status`, `get_antigravity_sessions`, `get_antigravity_session_aggregate`, `poll_antigravity_session_events`. | **Нет** |
| 2 | **Самовольное решение** | `gen_metadata` и `model_id` (§1.2 п. 3, строка 69) | План объявил возврат `"unknown"` утверждённым решением для Antigravity в «Неблокирующих вопросах». Игнорирован статус `data BLOB`. | Схема реальной БД: `(idx, data BLOB, size)`. Структура `data BLOB` не исследована. Хардкод `"gemini-2.0-flash"` — легаси-деталь. Поведение `model_id` — **ОТКРЫТЫЙ ВОПРОС**. | **ДА** |
| 3 | **Искажение / Потеря** | Protobuf Wire-Format (§5 Фаза 2, строка 211) | Описан только путь `(140, 2) -> (2, 2) -> (1, 2)`. | Пропущены: вложенные инструменты TD-05 (`(5, 2)` и `(20, 2)`), устранение коллизии тега `(2, 2)` по §10.2.11, fallback `(140, 2)`, фильтрация бинарного шума, режимы `decode`/`decode_lossy`. | **Нет** |
| 4 | **Искажение / Потеря** | Парсинг транскриптов (§5 Фаза 2, строка 212) | Упомянут только `transcript.jsonl` и очистка тегов. | Пропущен приоритет `transcript_full.jsonl`, 5 типов карточек `StepCard`, обогащение ToolCall выводами/кодами возврата, загрузка логов задач `file:///...`, требование к `StepKind` в синтетической схеме (§10.2.10). | **Нет** |
| 5 | **Усечение / Потеря** | Расчет токенов (§5 Фаза 2, строка 214) | Декларативное «Разделение токенов: cumulative vs active». | Пропущены формулы эвристик из `gen_metadata` (`size / 4`, `gen_count * 150`, active `size > 5000`, резерв `1200`), заполнение `DetailedTokenBreakdown`, инвариант INV-12 (`cost_usd = None`). | **Нет** |
| 6 | **Пропуск модуля** | Команды и кэш адаптера (§5 Фаза 2, Фаза 4) | Модуль `commands/antigravity.rs` не упомянут ни в Фазе 2, ни в Фазе 4. | Обязательный модуль: потокобезопасный кэш `ANTIGRAVITY_CACHE`, функция `find_antigravity_db`, IPC-хэндлеры агрегата и поллинга. | **Нет** |
| 7 | **Потеря контракта** | Субагенты и инварианты сессий (§5 Фаза 2) | Не упомянуты `subagents`, INV-08, ABORT-01, NOISE-01, побочные вопросы. | Нормативный возврат `subagents: Vec<AgentSession>` в агрегате (SPEC.md §11.1.4), защита от петель INV-08, отсечение нулевых сессий ABORT-01, очистка Side Questions, подавление таймеров NOISE-01. | **Нет** |

---

## 2. Детальные находки и точные замены

### Находка 1: Искажение и выдумывание IPC-команд Antigravity в Реестре 34 команд (Таблица 6.2)

- **Точный фрагмент плана** (`implementation_plan.md`, §6.2, строки 431–434):
  ```markdown
  | 7 | `get_antigravity_sessions` | Получение сессий Antigravity | Фаза 2 / Фаза 4 |
  | 8 | `get_antigravity_session_details` | Получение деталей сессии Antigravity | Фаза 2 / Фаза 4 |
  | 9 | `get_antigravity_session_events` | Получение событий сессии Antigravity | Фаза 2 / Фаза 4 |
  | 10 | `get_antigravity_session_aggregate` | Получение агрегата сессии Antigravity | Фаза 2 / Фаза 4 |
  ```
- **Источник требования**:
  - `spec/SPEC.md` §5.1 (Таблица всех 34 команд Tauri, строки 1000, 1002, 1019, 1020);
  - `spec/parts/part03_antigravity_protobuf.md` §1 (строка 24), §4.6 (строки 631–666);
  - Реализация в кодовой базе: `src-tauri/src/commands/antigravity.rs` и `src-tauri/src/commands/mod.rs`.
- **Что неверно**:
  1. **Потеряна команда `get_antigravity_db_status`**: (команда №3 в канонической таблице SPEC.md). Проверяет физическое наличие каталога сессий через `AntigravityLocator` и возвращает `AntigravityDbStatus { found: bool, path: Option<String>, session_count: usize }`. Без неё фронтенд не может определить статус адаптера.
  2. **Потеряна команда `poll_antigravity_session_events`**: (команда №23 в SPEC.md). Осуществляет инкрементальный опрос событий сессии по аргументам `(sessionId: String, afterSequenceId: u64)`.
  3. **Выдумана несуществующая команда `get_antigravity_session_details`**: Antigravity не использует отдельную команду деталей сессии; метаданные сессии и список событий загружаются атомарно через `get_antigravity_session_aggregate`, либо через routed-шлюз `load_session_events`.
  4. **Выдумана несуществующая команда `get_antigravity_session_events`**: вместо канонического инкрементального поллинга `poll_antigravity_session_events`.
- **Точная предлагаемая замена** для Таблицы 6.2 `implementation_plan.md`:
  Заменить строки 423–434 на канонический список команд с корректными именами и назначением:
  ```markdown
  | № | Название команды | Назначение команды | Фаза реализации |
  |:---:|---|---|:---:|
  | 1 | `deterministic_verify` | Контрольный гейт детерминизма сборки | Фаза 4 |
  | 2 | `get_opencode_db_status` | Опрос статуса базы данных OpenCode | Фаза 2 / Фаза 4 |
  | 3 | `get_antigravity_db_status` | Опрос статуса каталога баз данных Antigravity | Фаза 2 / Фаза 4 |
  | 4 | `get_opencode_sessions` | Получение списка сессий OpenCode | Фаза 2 / Фаза 4 |
  | 5 | `get_antigravity_sessions` | Получение списка всех сессий Antigravity | Фаза 2 / Фаза 4 |
  ...
  | 22 | `get_antigravity_session_aggregate` | Получение сессии, дочерних агентов, событий и токенов Antigravity | Фаза 2 / Фаза 4 |
  | 23 | `poll_antigravity_session_events` | Инкрементальный опрос событий сессии Antigravity по sequence_id | Фаза 2 / Фаза 4 |
  ```
- **Требуется ли решение пользователя**: **Нет**. Состав и сигнатуры 34 команд зафиксированы в `spec/SPEC.md` §5.1 и `part03_antigravity_protobuf.md` §4.6.

---

### Находка 2: Самовольное объявление решения по `model_id` и игнорирование статуса `gen_metadata.data`

- **Точный фрагмент плана** (`implementation_plan.md`, §1.2 Неблокирующие вопросы, п. 3, строка 69):
  ```markdown
  3. **Идентификатор модели при отсутствии данных (Part 02, 03, Фаза 2)**: Для OpenCode и Antigravity при отсутствии явного имени модели в БД возвращать литерал `"unknown"` согласно инварианту INV-12 (Model-Agnostic Telemetry), исключив хардкод `"gemini-2.0-flash"`.
  ```
  а также §2 (строка 87):
  ```markdown
  | 2 | **Antigravity Schema** | Утверждалось, что таблица `gen_metadata` содержит только `(idx, size)`. | Документирована реальная физическая схема `(idx, data BLOB, size)`. Статус `data` помечен как неисследованный; хардкод `"gemini-2.0-flash"` исключен. |
  ```
- **Источник требования**:
  - `spec/review/TARGETED_FIXES.md` §1 (строки 8–52);
  - `spec/SPEC.md` §4.2.2 (строка 850);
  - `spec/parts/part03_antigravity_protobuf.md` §3.1 (строки 81–88), §4.5 (строка 576);
  - `spec/review/sync_part03.md` §3 (строки 72–78).
- **Что неверно**:
  1. **Самовольная фильтрация и подмена открытого вопроса утверждённым решением**: План самовольно утвердил возврат `"unknown"` для Antigravity и поместил его в категорию неблокирующих согласованных вопросов («Для OpenCode и Antigravity... возвращать литерал "unknown"`).
  2. В спецификациях (`TARGETED_FIXES.md` §1.3, `SPEC.md` §4.2.2, `part03_antigravity_protobuf.md` §4.5) прямо зафиксировано: целевое поведение для неизвестной модели Antigravity остаётся **ОТКРЫТЫМ ВОПРОСОМ**, требующим явного решения пользователя. В OpenCode литерал `"unknown"` утверждён в §10.2.7, но для Antigravity такое решение не принималось.
  3. **Статус `gen_metadata` и `data BLOB`**: Полная схема реальной SQLite БД Antigravity содержит три колонки: `CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL DEFAULT 0)`. Адаптер выбирает только `(idx, size)` для эвристики токенов. Поле `data BLOB` физически присутствует в БД, но его внутренняя структура не исследована, и возможность извлечения идентификатора модели из него не установлена.
  4. Хардкод `"gemini-2.0-flash"` (в реальной схеме) и `"gemini-2.0"` (в синтетической схеме) — это деталь старой/текущей реализации прототипа, а не нормативное решение. План не должен маскировать этот открытый вопрос под готовое решение.
- **Точная предлагаемая замена**:
  1. Из §1.2 п. 3 исключить упоминание Antigravity (оставив там только OpenCode):
     ```markdown
     3. **Идентификатор модели при отсутствии данных в OpenCode (Part 02, Фаза 2)**: Для OpenCode при отсутствии явного имени модели в БД возвращать литерал `"unknown"` согласно решению SPEC.md §10.2.7 и инварианту INV-12.
     ```
  2. Добавить в §1.1 (Блокирующие вопросы / Вопросы на решение пользователя) отдельный вопрос:
     ```markdown
     #### Вопрос Б-5: Идентификатор модели (model_id) и статус gen_metadata.data в Antigravity (Part 03, Фаза 2)
     - **Контекст проблемы**: В реальной SQLite БД Antigravity таблица gen_metadata имеет физическую схему `(idx, data BLOB, size)`. Адаптер читает только `(idx, size)` для расчёта токенов. Структура `data BLOB` не исследована. Старый код адаптера возвращал захардкоженное значение `model_id: "gemini-2.0-flash"` (и `"gemini-2.0"` в синтетической схеме), что не является подтверждённой моделью сессии. Инвариант INV-12 запрещает хардкод цен и окон контекста, предписывая честное отображение данных.
     - **Варианты решения для утверждения пользователем**:
       - *Вариант 1 (Рекомендуемый)*: Возвращать литерал `"unknown"` в поле `AgentSession.model_id` при отсутствии данных о модели в сессии Antigravity (единообразно с OpenCode и UI-инвариантом INV-12, без изменения DTO).
       - *Вариант 2*: Перевести поле `AgentSession.model_id` в тип `Option<String>` и возвращать `None` (`null` в TypeScript), сигнализируя об отсутствии данных на уровне системы типов.
       - *Вариант 3*: Запланировать в рамках Фазы 2 отдельную исследовательскую задачу (research spike) по исследованию бинарной структуры `data BLOB` в реальных базах Antigravity на предмет наличия Protobuf-сообщения с идентификатором модели перед фиксацией значения в адаптере.
     ```
- **Требуется ли решение пользователя**: **ДА**, блокирует точную реализацию логики `AntigravityAdapter::load_trajectories_with_meta` и тестов `antigravity_adapter_test.rs`.

---

### Находка 3: Искажение и редукция декодера Protobuf Wire-Format

- **Точный фрагмент плана** (`implementation_plan.md`, §5 Фаза 2, строка 211):
  ```markdown
  - `proto.rs`: декодирование сырого wire-формата Protobuf: парсинг полей `(140, 2) -> (2, 2) -> (1, 2)` для извлечения stdout/stderr и кодов возврата команд. Инвариант Fail Loudly при повреждении Protobuf-байт.
  ```
  и строка 400 (Таблица 6.1):
  ```markdown
  | **Part 03** | Ingestion Adapter: Antigravity | **Фаза 2** | 7 | Protobuf Wire Decoder (140/2->2/2->1/2), Task Logs, Transcript Parser, Token Tracking |
  ```
- **Источник требования**:
  - `spec/parts/part03_antigravity_protobuf.md` §2 (INV-03, TD-05), §4.1 (строки 294–379);
  - `spec/SPEC.md` §4.2.3 (строки 854–875), §10.2 п. 11.
- **Что неверно**:
  1. **Сведение декодера к единственной цепочке тегов**: план упоминает исключительно `(140, 2) -> (2, 2) -> (1, 2)`, создавая ложное впечатление, что декодер обрабатывает только этот тег.
  2. **Потеря требования TD-05 (Resilient Tool Call Recovery)**: извлечение имени инструмента и аргументов из глубоко вложенных полей `(5, 2) -> (4, 2) -> { (2, 2): tool_name, (3, 2): tool_input }` и `(20, 2) -> (7, 2)` полностью пропущено.
  3. **Потеря решения SPEC.md §10.2, пункт 11 (коллизия тега (2, 2))**: в старой реализации строка тега `(2, 2)` ошибочно записывалась в `tool_output`, если `tool_output.is_none()`. Нормативное требование обязывает конкатенировать многострочные рассуждения в `thought` (при валидации через `is_valid_thought_chunk`), а `tool_output` заполнять **строго** при наличии маркеров CLI (`"The command exited with code"`).
  4. **Потеря fallback для тега `(140, 2)`**: если структура подсообщения не распознана, срез напрямую сохраняется в `tool_output`, если является валидной строкой UTF-8 без бинарного шума.
  5. **Потеря фильтра бинарного шума**: метод `contains_binary_control_chars` (отсечение байтов `0x00..0x08`, `0x0B..0x0C`, `0x0E..0x1F`, `0x7F`) для защиты от бинарных протокольных фрагментов.
  6. **Потеря дуализма `decode` / `decode_lossy`**: строгий режим `decode` (Fail Loudly по INV-03) для валидации и нестрогий `decode_lossy` для живого стриминга с генерацией плейсхолдеров `[Streaming Step]`.
- **Точная предлагаемая замена**:
  Заменить строку 211 на:
  ```markdown
  - `proto.rs`: автономный Protobuf Wire-кодек (без зависимости от `protoc`):
    - Легковесный `ProtobufReader`: декодирование Varint LEB128 (до 10 байт, защита `VarintOverflow`) и wire types `0, 1, 2, 5`.
    - Извлечение вызовов инструментов (TD-05): разбор вложенных сообщений `(5, 2) -> (4, 2) -> { (2, 2): tool_name, (3, 2): tool_input }` и `(20, 2) -> (7, 2)`.
    - Разделение мыслей и CLI-вывода (решение SPEC.md §10.2.11): конкатенация чанков CoT тега `(2, 2)` в `thought`; запись в `tool_output` и `exit_code` строго при наличии маркера `"The command exited with code "`.
    - Декодирование результата инструмента `(140, 2)`: подсообщение `(2, 2) -> (1, 2)` с fallback на прямой строковый срез UTF-8 без бинарного шума.
    - Фильтрация бинарного протокольного шума: `contains_binary_control_chars` (`0x00..0x08`, `0x0B..0x0C`, `0x0E..0x1F`, `0x7F`).
    - Два режима декодирования: строгий `decode` (INV-03 Fail Loudly) и отказоустойчивый `decode_lossy` для живого стриминга.
  ```
- **Требуется ли решение пользователя**: **Нет**. Требования полностью специфицированы в `part03_antigravity_protobuf.md` §4.1 и `SPEC.md` §10.2.11.

---

### Находка 4: Усечение парсера транскриптов и потеря маппинга событий

- **Точный фрагмент плана** (`implementation_plan.md`, §5 Фаза 2, строка 212):
  ```markdown
  - `transcript.rs`: парсинг `transcript.jsonl`, удаление открывающего `<USER_REQUEST>` и парного `</USER_REQUEST>`.
  ```
- **Источник требования**:
  - `spec/parts/part03_antigravity_protobuf.md` §4.2 п. 8 (строка 433), §4.3 (строки 442–500), §4.5 п. 12.3 (строки 620–623);
  - `spec/SPEC.md` §4.2.1, §4.2.3, §10.2 пп. 9, 10.
- **Что неверно**:
  1. **Игнорирован канонический источник `transcript_full.jsonl`**: в плане указан только `transcript.jsonl`. По спецификации (§4.2.8) первичным источником с полными CoT-рассуждениями является `transcript_full.jsonl`, а компактный `transcript.jsonl` используется только как fallback.
  2. **Потеряны правила генерации карточек `StepCard` по 5 типам записей транскрипта**:
     - `thinking` $\rightarrow$ `StepKind::Reasoning` (превью первых 60 символов, расчёт длительности, синтез русскоязычного контекста `CotSynthesizer::synthesize`);
     - `tool_calls` $\rightarrow$ `StepKind::ToolCall` (с префиксами `BASH: <cmd>`, путями или `toolAction`);
     - `USER_INPUT` $\rightarrow$ `StepKind::UserPrompt` (срезание обоих тегов `<USER_REQUEST>` и `</USER_REQUEST>` по §10.2.9);
     - `GENERIC` / `SYSTEM_MESSAGE` $\rightarrow$ `StepKind::ToolResult`;
     - `PLANNER_RESPONSE` / `CHAT_MESSAGE` $\rightarrow$ `StepKind::AssistantText`.
  3. **Потерян механизм Tool Call Enrichment**: при разборе `ToolResult` выполняется обратный поиск по событиям (`events.iter_mut().rev()`), связывание с последним `ToolCall` без вывода, простановка `exit_code` и смена статуса на `StepStatus::Failed` при ненулевом коде возврата.
  4. **Потеряна подгрузка полных логов задач**: чтение файлов логов с диска при обнаружении ссылок `Task logs are available at: file:///...`.
  5. **Потеряно нормативное требование SPEC.md §10.2, пункт 10**: в синтетической схеме тестов карточка шага получает `StepKind::ToolCall` строго при наличии инструмента, шаги с одними мыслями получают `StepKind::Reasoning`, иначе `AssistantText`. Безусловный `ToolCall` из старого кода запрещён.
- **Точная предлагаемая замена**:
  Заменить строку 212 на:
  ```markdown
  - `transcript.rs`: парсинг хронологических потоковых транскриптов JSON Lines:
    - Приоритет источников: `transcript_full.jsonl` (полный CoT), fallback на `transcript.jsonl`.
    - Построение карточек `StepCard`:
      * `Reasoning`: превью первых 60 символов очищенного текста, длительность `duration_ms.max(100)`, интеграция с `CotSynthesizer` (генерация `human_thought_ru`, `intent_action_ru`).
      * `ToolCall`: форматирование команд `BASH: <cmd>`, путей файлов и действий `toolAction`.
      * `UserPrompt`: гарантированное срезание обоих тегов `<USER_REQUEST>` и `</USER_REQUEST>` (решение SPEC.md §10.2.9).
      * `ToolResult`: обогащение предыдущей карточки `ToolCall` (обратный поиск, простановка `exit_code`, статус `Failed` при ошибке); считывание полных логов задач с диска по `file:///...`.
      * `AssistantText`: ответы модели пользователю.
    - Соблюдение решения SPEC.md §10.2.10: назначение `StepKind::ToolCall` строго при наличии вызова инструмента (шаги с одними рассуждениями получают `StepKind::Reasoning`).
  ```
- **Требуется ли решение пользователя**: **Нет**.

---

### Находка 5: Недетализированный расчет токенов и отсутствие формул эвристик

- **Точный фрагмент плана** (`implementation_plan.md`, §5 Фаза 2, строка 214):
  ```markdown
  - Разделение токенов: `session_cumulative_tokens` vs `active_context_tokens`.
  ```
- **Источник требования**:
  - `spec/parts/part03_antigravity_protobuf.md` §2 (INV-12), §3.1 (строки 81–88), §4.5 п. 9 (строки 582–601);
  - `spec/SPEC.md` §4.2.4 (строки 876–879).
- **Что неверно**:
  План не специфицирует алгоритмические формулы расчёта токенов, что создаёт риск расхождения с тестами и фронтендом:
  1. В реальной схеме Antigravity расчёт выполняется по таблице `gen_metadata`:
     - Накопительные токены (`session_cumulative_tokens`): `input = total_size / 4`, `output = gen_count * 150`, `cache_read = input / 3`, `total = input + output`.
     - Токены активного контекста (`active_context_tokens`): размер последнего шага с системным контекстом (`size > 5000` байт, либо последнего шага): `active_input = size / 4`, `active_output = 1200` (фиксированный резерв ответа модели), `active_cache = active_input / 3`.
  2. Заполнение сегментированной структуры `DetailedTokenBreakdown` (`system: 0`, `messages: input`, `total: total`).
  3. В синтетической схеме: точное суммирование `prompt_tokens`, `completion_tokens`, `cached_tokens` из `gen_metadata JOIN steps`.
  4. Инвариант INV-12: `cost_usd = None`, окно контекста не рассчитывается из имени модели.
- **Точная предлагаемая замена**:
  Заменить строку 214 на:
  ```markdown
  - Модуль расчёта токенов (`calculate_token_metrics`) с математическим разделением метрик:
    - Реальная схема Antigravity (по таблице `gen_metadata`):
      * `session_cumulative_tokens`: `input = total_size / 4`, `output = gen_count * 150`, `cache_read = input / 3`.
      * `active_context_tokens`: шаг с системным контекстом `size > 5000` байт (или последний шаг), `active_input = size / 4`, фиксированный буфер ответа `active_output = 1200`.
      * Формирование сегментов `DetailedTokenBreakdown` (messages, total).
    - Синтетическая схема: агрегация колонок `gen_metadata`.
    - Инвариант Model-Agnostic Telemetry (INV-12): `cost_usd = None`, окно контекста не выводится из имени модели.
  ```
- **Требуется ли решение пользователя**: **Нет**.

---

### Находка 6: Пропуск реализации IPC-модуля `commands/antigravity.rs`

- **Точный фрагмент плана** (`implementation_plan.md`, §5 Фаза 2, строки 209–214; Фаза 4, строки 274–278):
  В Фазе 2 и Фазе 4 модуль `commands/antigravity.rs` не упоминается вовсе. В Фазе 4 перечислены только `universal.rs`, `session_resolver.rs`, `window.rs`, `deception.rs`, `anti_slop.rs`, `conflict.rs`, `notifications.rs`.
- **Источник требования**:
  - `spec/parts/part03_antigravity_protobuf.md` §1 (строка 24), §4.6 (строки 631–666);
  - `src-tauri/src/commands/antigravity.rs`.
- **Что неверно**:
  Файл `src-tauri/src/commands/antigravity.rs` является ключевым компонентом Part 03 (один из 7 заявленных файлов части). Пропуск его описания приводит к разрыву между адаптером и IPC-слоем Tauri.
- **Точная предлагаемая замена**:
  Добавить в Фазу 2 явное описание модуля команд:
  ```markdown
  - `commands/antigravity.rs`: обработчики IPC-команд адаптера Antigravity:
    - Кэш путей к базам сессий `ANTIGRAVITY_CACHE: LazyLock<RwLock<HashMap<String, PathBuf>>>`.
    - Функция быстрого разрешения `find_antigravity_db(session_id)` с отсечением префиксов сторонних агентов (`ses_`, `cline_`, `cursor_`).
    - Команда `get_antigravity_session_aggregate(sessionId: String) -> Result<SessionAggregateResponse, String>`.
    - Команда `poll_antigravity_session_events(sessionId: String, afterSequenceId: u64) -> Result<Vec<AgentEvent>, String>`.
    - Регистрация в `commands/mod.rs`: команды `get_antigravity_db_status` и `get_antigravity_sessions`.
  ```
- **Требуется ли решение пользователя**: **Нет**.

---

### Находка 7: Потеря нормативного контракта субагентов и архитектурных инвариантов сессий

- **Точный фрагмент плана** (`implementation_plan.md`, §5 Фаза 2, строки 209–214):
  В описании адаптера отсутствуют требования по сборке дерева субагентов, инвариантам INV-08, ABORT-01, NOISE-01 и побочным вопросам.
- **Источник требования**:
  - `spec/parts/part03_antigravity_protobuf.md` §2 (INV-01, INV-06, INV-08, NOISE-01, ABORT-01), §4.2, §4.4, §4.5, §4.6 (строка 648), §7 (строки 770–774);
  - `spec/SPEC.md` §11.1 вопрос 4; `spec/review/sync_part03.md` §2.4.
- **Что неверно**:
  1. **Нормативное решение SPEC.md §11.1, вопрос 4**: в агрегате `get_antigravity_session_aggregate` поле `subagents: Vec<AgentSession>` обязано возвращать реальные базовые заголовки дочерних сессий, а не пустой вектор `Vec::new()`. События субагентов загружаются клиентом лениво по ID. В плане это требование пропущено.
  2. **Инвариант INV-08 (Self-Loop Parent Guard)**: извлечение 36-значного UUID родителя из бинарного блоба `parent_references` (`"2$<parent_uuid>"`), проверка ровно 4 дефисов и отсечение самореференций (`parent_id != id && parent_id != cascade_id`).
  3. **Инвариант ABORT-01 (Aborted Cascade Discard)**: отсечение сессий с 0 шагов (`step_count == 0`), остающихся после сбоев старта Gemini.
  4. **Инвариант NOISE-01 (`tasks.rs`)**: отсечение шума сервисных таймеров планировщика (`is_service_timer_noise`: `"check if "`, `"scheduled one-shot timer"` и др.) и отбрасывание файлов таймеров.
  5. **Очистка заголовков Side Questions**: при наличии `"This is a side question from the user"` вырезание текста после `"Here is the question:"` с fallback на `"Уточняющий вопрос"`.
  6. **Наследование рабочего каталога**: дочерние сессии со значением `"Conversations"` наследуют рабочую директорию родительской сессии.
  7. **Zero-Lock открытие INV-01**: `mode=ro`, `query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON; mmap_size = 0`.
- **Точная предлагаемая замена**:
  Дополнить пункт адаптера Antigravity в Фазе 2 следующими подпунктами:
  ```markdown
  - `discovery.rs`: кроссплатформенный поиск каталогов (`ANTIGRAVITY_CONVERSATIONS_DIR`, `%USERPROFILE%`, POSIX `$HOME`, `%APPDATA%`), чтение каталога сессий `conversation_summaries.db`, декодирование `workspace_uris` (срез `file:///`, `urlencoding::decode`, приведение буквы диска к верхнему регистру), учет mtime только для `.db-wal` с размером `len > 0`.
  - `tasks.rs`: сканирование фоновых задач `.system_generated/tasks/`, жёсткая фильтрация шума таймеров NOISE-01 (`is_service_timer_noise`), 4 шаблона извлечения CoT (XML `<thought>`, `[THOUGHT]`, JSON, префикс строки).
  - `mod.rs`: оркестрация `AntigravityAdapter`:
    * Доступ Zero-Lock SQLite INV-01 (`mode=ro`, `query_only=ON`, `wal_autocheckpoint=0`, `busy_timeout=3000`, `mmap_size=0`).
    * Разрешение `id` сессии: `cascade_id` -> `file_stem` -> `trajectory_id` -> `"cascade"`.
    * Извлечение родителя из `parent_references` и защита от петель самореференции INV-08 (`parent_id != id`).
    * Очистка заголовков побочных сессий (Side Questions) с fallback на `"Уточняющий вопрос"`.
    * Отсечение прерванных сессий с 0 шагов ABORT-01 (`step_count == 0`).
    * Сборка графа сессий: заполнение `subagent_ids`, наследование `working_directory` от родителя.
    * Решение SPEC.md §11.1.4: заполнение `SessionAggregateResponse.subagents` базовыми структурами `AgentSession` дочерних агентов (без старой заглушки `Vec::new()`).
    * Монотонная переиндексация событий INV-06 (`1..N`).
  ```
- **Требуется ли решение пользователя**: **Нет**.

---

## 3. Вопросы, требующие решения пользователя (User Decisions)

На основе анализа спецификаций Part 03 сформирован один обязательный вопрос, требующий утверждения пользователем:

### Вопрос: Целевое значение `model_id` и необходимость исследования `gen_metadata.data` в Antigravity

- **Суть проблемы**:
  1. В реальной SQLite-базе Antigravity таблица `gen_metadata` содержит физическую схему `(idx integer, data blob, size integer NOT NULL DEFAULT 0, PRIMARY KEY (idx))`.
  2. Адаптер читает только `(idx, size)` для оценки токенов. Структура поля `data BLOB` не исследована.
  3. Старый код адаптера возвращал жёстко заданную строку `"gemini-2.0-flash"` (и `"gemini-2.0"` в синтетической схеме), что нарушает принцип честности телеметрии (INV-12).
  4. План `implementation_plan.md` самовольно объявил утверждённым решением возврат `"unknown"`. Хотя это разумный вариант, согласующийся с OpenCode, в проектных документах статус этого решения остаётся открытым вопросом.
- **Варианты для выбора пользователем**:
  - **Вариант А (Рекомендуемый)**: Возвращать литерал `"unknown"` в поле `AgentSession.model_id` для Antigravity при отсутствии данных о модели. (Полная совместимость с текущим DTO `AgentSession.model_id: String` и OpenCode).
  - **Вариант Б**: Изменить тип `model_id` в Rust `AgentSession` и TypeScript `domain/types.ts` на `Option<String>` (`modelId?: string | null`) и возвращать `None` (`null`), если модель неизвестна.
  - **Вариант В**: Выполнить в начале Фазы 2 исследовательскую задачу (research spike) по парсингу структуры `data BLOB` в реальных базах Antigravity на диске, чтобы попытаться извлечь подлинное имя модели из Protobuf-данных шага генерации.
- **Зависимые задачи в плане**:
  - Фаза 2 (`src-tauri/src/adapters/antigravity/mod.rs` `load_trajectories_with_meta`);
  - Фаза 5 (`src/domain/types.ts`);
  - Тесты `antigravity_adapter_test.rs`.

---

## 4. Итоговое резюме для обновления `implementation_plan.md`

Для приведения `implementation_plan.md` в 100% соответствие со спецификацией Part 03 требуется внести следующие правки:
1. **В §1.1**: Добавить блокирующий вопрос пользователю по `model_id` Antigravity и исследованию `gen_metadata.data`.
2. **В §1.2**: Удалить упоминание Antigravity из п. 3 (снять самовольное утверждение `"unknown"`).
3. **В §5 Фаза 2 (п. 2)**: Полностью развернуть спецификацию модулей Antigravity (`discovery.rs`, `proto.rs`, `transcript.rs`, `tasks.rs`, `mod.rs`, `commands/antigravity.rs`), включив требования TD-05, решение §10.2.11 по тегу `(2, 2)`, решение §10.2.10 по синтетической схеме, решение §11.1.4 по `subagents`, инварианты INV-01, INV-08, ABORT-01, NOISE-01 и формулы расчёта токенов.
4. **В §6.2 (Таблица 34 IPC-команд)**: Заменить строки 431–434 на канонические команды `get_antigravity_db_status`, `get_antigravity_sessions`, `get_antigravity_session_aggregate`, `poll_antigravity_session_events`, исключив выдуманные `_details` и `_events`.
