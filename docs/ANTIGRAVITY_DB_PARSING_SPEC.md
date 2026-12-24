# Antigravity session DB — справочник инструментов и правила парсинга

Документ описывает формат баз данных Google Antigravity и то, как их читает код AOI:
- `src-tauri/src/engine/db_reader.rs` — безопасное чтение файла сессии `.db` через временный снимок (`SQLITE_OPEN_READ_ONLY`, см. [решение 0001](decisions/0001-read-only-session-db.md)): таблицы `trajectory_meta`, `steps`, `gen_metadata`, `executor_metadata` (`read_session_db`) и `trajectory_meta` + `trajectory_metadata_blob` (`read_session_identity`).
- `src-tauri/src/engine/summaries.rs` — чтение таблицы `conversation_summaries` из отдельной базы `conversation_summaries.db` (подключается в `src-tauri/src/interfaces/session_ipc.rs`).
- `src-tauri/src/engine/proto_wire.rs`, `src-tauri/src/engine/step_decoder.rs`, `src-tauri/src/engine/extras_decoder.rs` — разбор бинарных Protobuf-полей шагов (`steps.step_payload`).
- `src-tauri/src/engine/telemetry.rs` — разбор телеметрии моделей из `gen_metadata` и запусков из `executor_metadata`.
- `src-tauri/src/engine/session_rules.rs` — извлечение блока `<user_rules>` из `gen_metadata`.
- `src-tauri/src/engine/subagent_links.rs`, `src-tauri/src/engine/discovery.rs`, `src-tauri/src/domain/types.rs` — связка «оркестратор ↔ саб-агенты», сканирование баз и доменные типы.
- `src/analysis/auditCli.ts` и `src/analysis/audit.ts` — правила аудита, опирающиеся на `trajectory_type`, `session_rules` и статусы результата `6` и `7`.

Всё ниже выведено из реальных БД и проверено по коду, а не взято из документации Antigravity. Где что-то не проверено — помечено **[НЕ ПРОВЕРЕНО]**.

## 0. Источники (фикстуры)

| Файл | Что это |
|---|---|
| `c0d76627-7363ff4a-….db` | корневая сессия `7363ff4a…`, 48 шагов (снимок после первого прогона) |
| `d35638d2-7363ff4a-….db` | **та же** сессия, 103 шага (шаги 0–47 совпадают с предыдущей; добавлен второй прогон) |
| `8edaedd8-f9c94f6c-….db` | саб-агент `test-reader` |
| `6f215f9d-809fe23d-….db` | саб-агент `image-generator` |
| `23e2a6c6-4e1543fd-….db` | саб-агент `self` |
| `9f52b18b-a82eeb88-….db` | саб-агент `research` (Root Directory Auditor) |
| `694a9c71-1641be95-….db` | саб-агент `research` (Git Status Auditor) |

Имя файла = `<хеш>-<cascade_id>.db`. Номера шагов ниже ссылаются на `d35638d2` (если не указано иное).

---

## 1. Главные правила (прочитать до остального)

1. **Парсить строго по схеме, по номерам полей. Никогда не «пробовать разобрать строку как вложенное сообщение».**
   В protobuf строка и вложенное сообщение имеют один wire type (2). Короткая ASCII-строка вроде `manage_subagents` или `ask_question` случайно проходит как «валидное сообщение», и эвристический обход молча теряет значение. Именно так были потеряны имена этих двух инструментов в первой попытке разбора. Эвристический walker годится только для разведки новых полей, не для продакшн-парсера.
2. **Связывать вызов и результат по `call_id`, а не по соседству шагов.** Результаты параллельных вызовов идут отдельными шагами, порядок может отличаться от порядка вызовов.
3. **Статус шага — не единственный индикатор ошибки** (см. §5). Часть ошибок записана как `status=3` и видна только в тексте результата.
4. **Не считать любой шаг типа 101 саб-агентом** (см. §6).
5. **Ключ связи между сессиями — `cascade_id`, не `trajectory_id`** (см. §6).
6. **Текст вывода команд может быть в cp866/CP-кодировке** и приходить как мусорные символы. Не падать и не использовать этот текст как ключ.
7. Неизвестное поле/тип шага — не ошибка. Сохранять как `Unknown` с номером типа и продолжать.

---

## 2. Схема БД

Таблицы файла сессии `<cascade_id>.db` (или `<хеш>-<cascade_id>.db`):

```
trajectory_meta(trajectory_id, cascade_id, trajectory_type, source)   -- 1 строка; наблюдение по 7 фикстурам: type=4, source=1 (в реальных базах trajectory_type бывает и 22 — ветка btw, см. ниже)
steps(idx PK, step_type, status, has_subtrajectory, metadata, error_details,
      permissions, task_details, render_info, step_payload, step_format)
gen_metadata(idx, data, size)             -- по записи на генерацию модели (телеметрия и блок <user_rules>)
executor_metadata(idx, data)              -- по записи на запуск исполнителя (причина завершения, число вызовов)
trajectory_metadata_blob(id='main', data) -- метаданные сессии (поле .5 — parent_cascade_id, поле .7 — workspace_uri)
parent_references(idx, data)              -- в 7 фикстурах пуста (0 строк), но заполнена у веток btw и Fork; код AOI её не читает
battle_mode_infos(idx, data)              -- пуста в фикстурах; код AOI её не читает
```

Отдельная база сводок `conversation_summaries.db` (лежит в корне каталога Antigravity, по умолчанию `~/.gemini/antigravity/conversation_summaries.db`, см. ниже):

```
conversation_summaries(conversation_id, title, preview, step_count, last_modified_time,
                       workspace_uris, agent_name, parent_conversation_id)
```

Какие таблицы и какие модули читают SQL-запросами:
- `trajectory_meta`, `steps`, `gen_metadata`, `executor_metadata` — `read_session_from_snapshot` в `src-tauri/src/engine/db_reader.rs`.
- `trajectory_meta`, `trajectory_metadata_blob` (`WHERE id = 'main'`) — `read_identity_from_snapshot` в `src-tauri/src/engine/db_reader.rs`.
- `conversation_summaries` — `read_conversation_summaries` в `src-tauri/src/engine/summaries.rs`.

### Отдельная база `conversation_summaries.db` и таблица `conversation_summaries`

- **Где лежит:** файл `conversation_summaries.db` (`SUMMARIES_FILE_NAME` в `src-tauri/src/engine/summaries.rs`) находится в корне каждого каталога сканирования Antigravity (по умолчанию `~/.gemini/antigravity/conversation_summaries.db`, путь собирается через `root.join(SUMMARIES_FILE_NAME)` в `list_sessions_from_roots` модуля `src-tauri/src/interfaces/session_ipc.rs`).
- **Как читается:** `read_conversation_summaries` (`src-tauri/src/engine/summaries.rs`) делает временный снимок через `create_snapshot` и открывает его в режиме только чтения (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`, [решение 0001](decisions/0001-read-only-session-db.md)). Отсутствие файла не считается ошибкой (`Ok(None)`).
- **Что код берёт из `conversation_summaries`:** столбцы `conversation_id`, `title`, `preview`, `step_count`, `last_modified_time` (парсится функцией `parse_summary_time` в `last_modified_unix_ms`), `workspace_uris` (JSON-массив строк через `parse_workspace_uris`), `agent_name`, `parent_conversation_id` (пустая строка → `None`). Данные возвращаются в структуре `ConversationInfo` внутри `SessionSummaryDto.info` (`src-tauri/src/interfaces/session_ipc.rs`); битые строки не валят список, а фиксируются в `SummaryRowProblem` (`code: "summary_row"`).

### Типы траекторий (`trajectory_type`) и побочные ветки btw

Наблюдение «у всех 7 БД type=4» относится только к исходным 7 фикстурам §0, а не является общим правилом для всех баз Antigravity. По данным реальных сессий известны два значения `trajectory_type`:
- `4` — обычная сессия (корневая, саб-агент или Fork-ветка).
- `22` — побочная ветка btw («by the way», побочный вопрос внутри диалога).

**Значение для аудита (`src/analysis/auditCli.ts`, [решение 0007](decisions/0007-btw-branches-no-db-rules.md)):** ветка btw наследует историю шагов родителя, но блок `<user_rules>` в её `gen_metadata` относится только к ходу btw и не содержит правил папки проекта. Поэтому при `trajectoryType === BTW_TRAJECTORY_TYPE` (`22`) функция `applySessionInputs` в `src/analysis/auditCli.ts` не берёт правила проекта из `session_rules` базы (чтобы не получать ложные `contradicted`), а при наличии `ruleReader` использует резервный сбор правил с диска (`autoLoadedRulePaths`).

### Таблица `gen_metadata`: правила `<user_rules>` и телеметрия

- **Правила `<user_rules>` (`src-tauri/src/engine/session_rules.rs`):** функция `extract_session_rules` ищет первую строку `gen_metadata`, в бинарном поле `data` которой есть полный блок `<user_rules>` … `</user_rules>`, и разбирает его в `parse_user_rules` → `SessionRules`:
  - `injected` — уникальные имена правил из строк `<RULE[имя]>`;
  - `excluded` — пункты списка `- ...` после фразы `exceeded the rules token budget` (правила, не влезшие в бюджет токенов);
  - `conditional` — пункты списка `- ...` (часть до `": "`) после фразы `are conditional rules` (условные правила).
  - Результат передаётся в `SessionDetailsDto.session_rules` (`src-tauri/src/interfaces/session_ipc.rs`) и используется в `src/analysis/auditCli.ts` (`applySessionInputs`) и `src/analysis/loadedClaims.ts`.
- **Телеметрия моделей (`src-tauri/src/engine/telemetry.rs`):** `decode_generator_row` разбирает Protobuf-сообщение `CortexStepGeneratorMetadata` в `gen_metadata.data` (`.1` — `ChatModelMetadata`: `.3` `model_enum`, `.4` `ModelUsageStats` со счётчиками токенов `.2` input / `.3` output / `.4` cache_write / `.5` cache_read / `.9` thinking_output / `.10` response_output, `.9.10` `ContextWindowMetadata` с `.1` `estimated_tokens_used` / `.2` `truncation_reason` / `.4` `max_context_tokens`, `.11` `time_to_first_token`, `.12` `streaming_duration`, `.14` `retries`, `.19` `response_model`, `.21` `display_name`; `.2` — `step_indices`; `.5` — `error`). Аналогично `decode_executor_row` разбирает `executor_metadata.data` (`.1` `termination_reason`, `.2` `generator_invocations`, `.3` `last_step_idx`, `.12` `execution_error`). Неразобранные строки сохраняются в `SessionTelemetry.undecoded`.

### Таблица `parent_references` и Fork

В 7 базовых фикстурах §0 таблица `parent_references` пуста (0 строк), однако это не общее правило: в реальных базах Antigravity она заполнена у побочных веток btw и у веток Fork (ответвление разговора).

- **Что делает код сейчас:** `src-tauri/src/engine/db_reader.rs` таблицу `parent_references` не читает; ветка Fork разбирается как обычная сессия (см. [решение 0013](decisions/0013-fork-not-supported.md)).
- **Что известно о полях `parent_references` для Fork ([решение 0013](decisions/0013-fork-not-supported.md)):** у ветки Fork `trajectory_type = 4` и свой `trajectory_id`, в `trajectory_metadata_blob` нет поля `5` (`parent_cascade_id`), поэтому AOI не считает её саб-агентом; строка в `parent_references` хранит ссылку на родителя — поле `1` (`trajectory_id` родителя), поле `2` (номер последнего шага родителя, точка ответвления), поле `6` (`cascade_id` родителя). Первые шаги Fork-ветки скопированы у родителя байт в байт, поэтому аудит такой ветки сейчас приписывает ей действия родителя.

Наблюдения:
- `step_format` везде `0`.
- `steps.metadata` — **байт-в-байт то же самое**, что поле `5` внутри `step_payload` (проверено на шаге 27). Читать можно из любого; удобнее из колонки.
- Колонки `task_details`, `render_info`, `permissions` заполнены лишь у части шагов (4 / 14 / 7 из 103); `error_details` — только у шагов со `status=7`.
- `has_subtrajectory`: в этих данных вложенных траекторий нет, поведение при вложенности **[НЕ ПРОВЕРЕНО]**.

### Типы шагов (`step_type`)

| Тип | Значение | Поле payload верхнего уровня |
|---|---|---|
| 14 | ввод пользователя | `19` |
| 15 | ответ модели (мысли, текст, вызовы инструментов) | `20` |
| 132 | результат инструмента | `140` (+ `31`, `133`, `147`, `148`, см. §4) |
| 101 | входящее сообщение (от родителя, саб-агента, системы, задачи) | `114` |

#### Дополнение: типы шагов 17 и 23
- **step_type 17** — служебное уведомление об ошибке API с повтором (текст «API error (attempt N): …», поле `.24`), статус 3.
- **step_type 23** — контрольная сводка контекста (поле `.30`, текст начинается с «<summary>»), статус 3.
- Оба встречались в сессиях между шагами 132 и 15; парсер обязан сохранять их как `Unknown`, не как ошибку.

Корень payload всегда содержит `1` = тип, `4` = статус (дублирует колонки), `5` = метаданные шага.

### Статус шага (`steps.status`)

| Код | Значение | Где наблюдался |
|---|---|---|
| 3 | завершён | все обычные шаги, **включая команды с `exit code 1`** и MCP-вызовы, вернувшие ошибку текстом |
| 6 | отменён | результаты фоновых `run_command` (шаги 51, 55), которые потом убили через `manage_task kill` |
| 7 | ошибка выполнения | `error_details` заполнен |

В метаданных шага `.26.1` лежит таймлайн переходов статуса — повторяющиеся пары `(код, Timestamp)`. Наблюдались коды 1, 2, 3, 7, 8. Обычный путь `1→2→3`, ошибочный `1→2→7`. Что значат 1, 2 и 8 по отдельности — **[НЕ ПРОВЕРЕНО]**, не завязывать логику на них.

**Влияние статусов 6 и 7 на учёт доступа к файлам ([решение 0008](decisions/0008-failed-file-access-not-counted.md)):** вызовы чтения и записи файлов со статусом результата `6` или `7` не засчитываются ни как чтение, ни как запись — файл на диске не читался и не изменялся (`isFailedToolStatus` в `extractFileAccesses` модуля `src/analysis/audit.ts`, а также пропуск статусов `6` и `7` в `src/analysis/codeLayers.ts` и `src/analysis/behavior.ts`). Для ожидающих/выполняющихся шагов со статусами `1` и `2` декодер `src-tauri/src/engine/step_decoder.rs` допускает пустой текст результата.

---

## 3. Поля метаданных шага (`steps.metadata` = payload `.5`)

| Поле | Содержимое |
|---|---|
| `.1` | `Timestamp {1: seconds, 2: nanos}` — создание шага (unix UTC) |
| `.6`, `.7`, `.8` | `Timestamp` — этапы выполнения; `.8` — последнее событие/завершение |
| `.3` | числовой код (наблюдалось `2`, `3`, `4`) — смысл **[НЕ ПРОВЕРЕНО]** |
| `.4` | **вызов инструмента, на который это результат**: `{1: call_id, 2: tool_name, 3: args_json}` (только в шагах 132) |
| `.9` | блок использования модели (токены, id запроса `bot-…`, `sessionID`) — только в шагах 15. Расшифровка отдельных счётчиков **[НЕ ПРОВЕРЕНА]** |
| `.12` | generation id; совпадает с `gen_metadata.data → .4` (проверено на первой генерации) |
| `.20` | `{1: trajectory_id, 2: индекс шага, 3: ?, 4: cascade_id}` |
| `.26.1` | таймлайн статусов (см. выше) |
| `.30` / `.31` | `toolSummary` / `toolAction` — короткие подписи для UI |
| `.38` | флаг `1` на результатах |

Конвертация: `unix_seconds + nanos` → UTC. Проверка: `1792278007` = `2026-10-17T23:00:07Z`.

---

## 4. Структура шагов

### 4.1 Тип 14 — ввод пользователя
- `.19.2` — текст запроса (полностью). `.19.3.1` — его копия.
- `.19.12.1` — снимок конфигурации на момент запроса. Из него можно достать реестр доступных инструментов: `.19.12.1.46.3[]` → `{1: имя, 2: 1}`. В корневой сессии 13 нативных инструментов:
  `view_file, run_command, manage_task, send_message, schedule, invoke_subagent, define_subagent, manage_subagents, write_to_file, replace_file_content, read_url_content, search_web, ask_question`.
  Инструменты MCP (`call_mcp_tool`, `list_resources`, `read_resource`) и `generate_image` в этом списке не значатся — доступность `generate_image` определяется типом саб-агента.
- В том же снимке: типы саб-агентов (`.19.12.1.57.2.2`: `self, research, browser, teamwork_preview, DeepCoder, DeepInvestigator, image-generator`) и навыки (skills, `.19.12.1.57.1.5`). Точность полного списка **[НЕ ПРОВЕРЕНА]** (см. правило 1).
- Это позволяет отчёту показывать «доступно vs использовано».

### 4.2 Тип 15 — ответ модели
| Поле | Содержимое |
|---|---|
| `.20.1` | итоговый текст ответа (есть **только** у шагов без вызовов — финальный ответ; у шага 102 так) |
| `.20.8` | копия итогового текста |
| `.20.3` | «мысли»/рассуждение модели (на английском, с пометками вида `Загружено: …`) |
| `.20.6` | id генерации `bot-…` |
| `.20.7` | **повторяющееся поле: один элемент на вызов инструмента** → `{1: call_id, 2: tool_name, 3: args_json, 7: opaque}` |
| `.20.11` | `{1: ?, 2: ?}` — числа, смысл **[НЕ ПРОВЕРЕН]** |
| `.20.12` | числовой код (`2`) |

- `call_id` вида `call_<число>`, уникален в рамках сессии.
- `args_json` — JSON-строка. Всегда содержит `toolAction` и `toolSummary` (подписи для UI), их не считать аргументами инструмента.
- Поле `.20.7.7` — бинарный непрозрачный блок (подпись/токен), **игнорировать**, не пытаться разбирать.
- В одном шаге бывает от 1 до 16 вызовов (шаг 49 — 12, шаг 62 — 16).
- У шага без вызовов и с `.20.1` — финальный ответ; у шага с вызовами `.20.1` обычно нет.

### 4.3 Тип 132 — результат инструмента
Всегда есть `.5.4` (`call_id`, имя, аргументы) и `140`. Имя инструмента **всегда присутствует** во всех проверенных результатах (в т.ч. `manage_subagents`, `ask_question`).

| Поле верхнего уровня | Когда есть | Содержимое |
|---|---|---|
| `140` | всегда | `.1[]` — аргументы вызова как пары `{1: ключ, 2: значение}`; `.2.1` — **текст результата**; `.2.3` — сводка для UI `{1: заголовок, 2: подзаголовок, 5: ярлык, 6: иконка, 7: категория}`; `.2.6` — вложенная копия шага (`Any`-обёртка, `type.googleapis.com/gemini_coder.Step`); `.2.7` — URI полного вывода `…/.system_generated/steps/<idx>/output.txt` |
| `31` | `status=7` | `{2: сообщение, 3: сообщение}` — текст ошибки (дублируется в `error_details`) |
| `133` | MCP | имя в виде `<server>/<tool>` (`.2.1.2`, `.2.6`) |
| `147` | `ask_question`, MCP | расширенное представление вызова/ответа (`.147.2.1` = trajectory_id; для `ask_question` — варианты ответов `.22.1.2.2`) |
| `148` | фоновые задачи | `{1: task_id, 2: file:// лог, 4: описание}` |

---

## 5. Как определять успех / ошибку / отмену

Правило, которое нельзя упрощать:

```
if status == 7                      → ERROR        (текст: error_details / .31.2)
elif status == 6                    → CANCELLED
elif tool == run_command            → смотреть "exited with code N" в тексте: N != 0 → FAILED_COMMAND (status при этом 3!)
elif tool == call_mcp_tool          → смотреть текст результата на признаки ошибки (см. таблицу), status при этом 3
elif tool == schedule               → "Wait cancelled…" = CANCELLED_TIMER (status 3!), "Finished waiting" = FIRED
else                                → OK
```

Признаки ошибки в тексте при `status=3`:

| Инструмент | Текст | Смысл |
|---|---|---|
| `run_command` | `The command exited with code 1.` | команда упала, но шаг «успешен» |
| `call_mcp_tool` `codegraph` | `…isn't indexed with codegraph…` | сервис отказал |
| `call_mcp_tool` `grep_app` | JSON `{"error": true, "message": …}` | ошибка внутри JSON |
| `call_mcp_tool` `context7` | `Error searching libraries: TypeError: fetch failed` / `Error fetching library context…` | сетевая ошибка |
| `schedule` | `Wait cancelled (agent already has undelivered messages).` | таймер отменён, **не сработал** |

Настоящий `status=7` дали: `read_url_content` (DNS), `view_file` (нет файла), `write_to_file` (`Overwrite=false`), `replace_file_content` (target not found), `call_mcp_tool` (`websearch` ECONNREFUSED, `blender`), `read_resource` (`Method not found`).

Тексты ошибок `view_file`/`write_to_file` начинаются с `declaring permissions: cortex tool …: convert tool call for permissions: model output error: invalid tool call error (invalid_args) …` — это ошибка выполнения, а не права. Не маппить в «permission denied».

Для отчёта различать минимум четыре исхода: `OK`, `ERROR` (status 7), `FAILED_RESULT` (status 3, но ошибка в тексте), `CANCELLED`.

---

## 6. Идентификация сессии и связи родитель → саб-агент

### 6.1 Корневая или саб-агент
В базовых 7 фикстурах `trajectory_meta` и `parent_references` одинаковы, но для идентификации саб-агента в коде AOI используются два источника:
- `trajectory_metadata_blob` (`id = 'main'`), поле `.5` — `parent_cascade_id` (`read_identity_from_snapshot` в `src-tauri/src/engine/db_reader.rs`). У саб-агента поле заполнено; у корневой сессии и у Fork-ветки его нет ([решение 0013](decisions/0013-fork-not-supported.md)).
- Шаг `0` в `steps`:

| | Корневая | Саб-агент |
|---|---|---|
| `steps[0].step_type` | 14 | **101** |
| заголовок (`.114.2.1`) | — | `Message from Parent Agent` |
| отправитель (`.114.4.3`) | — | cascade_id родителя |

### 6.2 Тип и роль саб-агента
`trajectory_metadata_blob.data`: в фикстурах наблюдались `.4.1` — тип (`research`, `self`, `image-generator`, `test-reader`), `.4.8` — описание, `.2.1` — время создания (unix), `.1.1` — workspace URI; в рабочем коде `read_identity_from_snapshot` (`src-tauri/src/engine/db_reader.rs`) из этого блоба читаются поле `.5` (`parent_cascade_id`) и поле `.7` (`workspace_uri`).
Роль («Root Directory Auditor») берётся из `Role` в аргументах родительского `invoke_subagent` (`src-tauri/src/engine/subagent_links.rs`) и из дескрипторов в `brain/` (`src-tauri/src/engine/discovery.rs`).

### 6.3 Какой ключ использовать
| Идентификатор | Пример (self) | Использовать |
|---|---|---|
| `cascade_id` | `4e1543fd-4ce5-…` | **да**: суффикс имени файла, `conversationId` в результате `invoke_subagent`, отправитель/получатель сообщений |
| `trajectory_id` | `e8f4cd62-4e35-…` | нет: у саб-агентов отличается от cascade_id; у корневой совпадает лишь косвенно (`11679288…` против `7363ff4a…`) |

Показывать пользователю и связывать нужно по `cascade_id`. (Это закрывает известный tech debt про несовпадение идентификатора.)

### 6.4 Связь вызова с дочерней БД
Результат `invoke_subagent` содержит `conversationId`-ы **в порядке массива `Subagents`** (проверено на шагах 24 и 67). Сопоставление: i-й элемент `Subagents` ↔ i-й `conversationId`. Для проверки: в шаге 0 дочерней БД (`.114.4.12.1.3.3`) лежит копия родительского вызова с её `Role`/`TypeName`.
**Ловушка:** эта копия содержит промпты *всех* сестринских агентов. Не засчитывать её как вызовы дочерней сессии.

### 6.5 Тип 101 (входящие сообщения)
Формат: `[Message] timestamp=… sender=<id> priority=MESSAGE_PRIORITY_<HIGH|LOW> content=…`. Поля: `.114.1` — полная строка, `.114.2.1` — заголовок, `.114.2.10.1` — тело, `.114.4.3` — отправитель.

| Отправитель | Что это | Приоритет |
|---|---|---|
| UUID из списка `conversationId` | саб-агент | HIGH |
| `<cascade>/task-N` | фоновая задача: отмена / сработавший таймер | LOW (отмена), HIGH (таймер) |
| `system` | служебное, например `Subagent … has gone idle` | HIGH |

Саб-агентом считать только отправителя-UUID, известного из результатов `invoke_subagent`. Остальные — отдельные категории.

---

## 7. Каталог инструментов

Условные обозначения: **A** — аргументы (`args_json`), **R** — текст результата (`.140.2.1`).

### 7.1 Файлы
**`view_file`** — A: `AbsolutePath`, `StartLine?`, `EndLine?`.
R: `File Path: \`file:///…\`\nTotal Lines: N\nTotal Bytes: N\nShowing lines a to b\n<пояснение>\n1: …\n2: …`. Структурированно: `.140.2.6.2.14` → `.1` URI, `.4` содержимое, `.11` всего строк, `.12` байт; для `SKILL.md` ещё `.17`=1, `.18` = {имя, описание}.
Особые случаи: изображение — R = `The following is the entire, complete content of the requested file.`, путь к медиа в `.140.2.4.5` (`…/.tempmediaStorage/media_<ts>_<hash>.png`). Несуществующий файл — `status=7`.

**`write_to_file`** — A: `TargetFile`, `CodeContent`, `Overwrite`, `Description`, `ArtifactMetadata?` (`{RequestFeedback, Summary, UserFacing}`).
R: `Created file file:///… with requested content.`. Если есть `ArtifactMetadata` — это артефакт в каталоге `…/brain/<cascade_id>/…`, а не файл проекта. `Overwrite=false` на существующий файл — `status=7`.

**`edit_file`** — A: `Path` и либо `Target`, `Replacement` (одна правка), либо (с 04.12.2026) `Edits` — список правок `[{Target, Replacement}, …]`. R: `Made 1 replacement in <путь> starting at line N (+a/-b lines).` / `Applied N edits (M replacements) in <путь> (+a/-b lines).`. Правки списка ищутся в тексте файла до вызова, каждый `Target` заменяет все свои вхождения (M ≥ N); при ошибке не применяется ни одна — `status=7`, `no edits were applied; fix these and send all the edits again:` и строки `- edit K: …`. Вкладка «Файлы» (`apply_edit_list` в `src-tauri/src/analysis/timetravel.rs`) применяет список так же.
**`replace_file_content`** — A: `TargetFile`, `TargetContent`, `ReplacementContent`, `StartLine`, `EndLine`, `AllowMultiple`, `Instruction`, `Description`.
R: `The following changes were made by the replace_file_content tool to: <path>…\n[diff_block_start]\n@@ -a,b +c,d @@\n…\n[diff_block_end]`. Diff — стандартные unified-hunk-и, их можно разбирать на добавленные/удалённые строки. Несовпадение `TargetContent` — `status=7`, `chunk 0: target content not found in file`.
**Важно:** `TargetFile` может указывать на артефакт в `brain/` (чеклист плана), а не на файл проекта. Для раздела «Files Modified» отличать по префиксу пути.

### 7.2 Терминал и задачи
**`run_command`** — A: `CommandLine`, `Cwd`, `IsDaemon`, `WaitMsBeforeAsync`.
R, формат A: `\nThe command exited with code N.\nOutput:\n<вывод>`; формат B (при пустом выводе): `\nThe command exited with code N.\nStdout:\n…\nStderr:\n…`. **Поддерживать оба.**
Код выхода `N != 0` не меняет статус шага (остаётся 3).
С 09.12.2026 у долгих команд перед строкой кода выхода стоит строка `Duration: <время>` (например `Duration: 51s`, `Duration: 2m9s`), а поле кода выхода в результате пустое. Код выхода берётся из текста: строки `Created At: …`, `Completed At: …`, `Duration: …` и пустые строки перед `Command exited with code N.` / `The command exited with code N.` пропускаются (`parse_run_command_exit` в `src-tauri/src/engine/step_decoder.rs`, `parseExitCodeFromText` в `src/analysis/audit.ts`).
Фоновая команда (`IsDaemon=true` или превышено `WaitMsBeforeAsync`): в шаге есть `.148` (`task_id` вида `<cascade>/task-N` и путь к логу). После `kill` этот же результат переписывается в `Encountered error in step execution: context canceled` со `status=6`. Время выполнения и итог — из `.148` и из последующих шагов 101.
Пока команда ещё выполняется (статус шага 1 или 2, `.140.2.3.5` = `Running`), обычного текста результата `.140.2.1` нет, а `.140.2.3.10` — не текст, а запись о процессе: `.3.1` — команда, `.3.2` — рабочая папка, `.3.4` — вывод на этот момент. Такой результат читается как пустой текст без кода выхода — так же, как у отменённой команды (статус 6); вся база при этом читается (`decode_tool_result_text` в `src-tauri/src/engine/step_decoder.rs`).

**`manage_task`** — A: `Action` ∈ {`status`, `send_input`, `kill`}, `TaskId`, `Input?`.
R: `status` → `Task: <id>\nStatus: RUNNING\nLog: <путь>\nLog output:\n…`; `send_input` → `Input sent to task "<id>".`; `kill` → `Task "<id>" cancelled.`. Работает и для таймеров/cron (id вида `task-92`).

**`schedule`** — A: `DurationSeconds` + `TimerCondition` (`any`/`never`) **или** `CronExpression`; `Prompt`.
R: таймер сработал — `Finished waiting N seconds.` + `.148` + сводка `Status: Fired`; прерван входящим сообщением — `Wait cancelled (agent already has undelivered messages).` (`Status: Cancelled (pre-existing undelivered messages)`); cron — `Cron schedule cancelled after N iterations.`. Сработавший таймер дополнительно приходит шагом 101.

### 7.3 Сеть
**`read_url_content`** — A: `Url`. R: `Title: …\n\nOG Description: …\n\nThe full content … has been saved to: <путь>\\content.md`. Содержимое страницы **не** лежит в БД, только путь. Ошибка DNS/сети — `status=7`.
**`search_web`** — A: `query`. R: `The search for "<q>" returned the following summary:\n<текст с [n]>` Пустой/бессмысленный запрос **не** даёт ошибку: возвращается эхо запроса и заметка про редиректы.

### 7.4 MCP
**`call_mcp_tool`** — A: `ServerName`, `ToolName`, `Arguments` (объект). Серверы и инструменты из данных: `context7` (`resolve-library-id`, `query-docs`), `codegraph` (`codegraph_explore`), `grep_app` (`grep_query`), `websearch` (`web_search`), `blender` (`execute_blender_code`).
Имя также в `.133` как `server/tool`. **Статус не отражает успех** — анализировать текст (§5).
**`list_resources`** — A: `ServerName`. R: `MCP server <name> does not have any resources`.
**`read_resource`** — A: `ServerName`, `Uri`. Здесь — `status=7`, `Method not found`.
Схемы MCP-инструментов агент читает через `view_file` из `C:\Users\<user>\.gemini\antigravity\mcp\<server>\<tool>.json`: это **чтение файла**, а не вызов MCP, и в отчёте их нельзя считать использованием MCP.

### 7.5 Саб-агенты и сообщения
**`invoke_subagent`** — A: `Subagents[]` → `{Model, Prompt, Role, TypeName, Workspace}`. R: `Created the following subagents:` + по JSON-блоку `{conversationId, logAbsoluteUri, workspaceUris}` на каждого. Транскрипт агента — **отдельная БД**, в родительской его нет.
**`define_subagent`** — A: `name`, `description`, `system_prompt`, `enable_mcp_tools`, `enable_subagent_tools`, `enable_write_tools`. R: `Subagent "<name>" defined successfully…`.
**`manage_subagents`** — A: `Action` ∈ {`list`, `kill`}, `ConversationIds?`. R: `list` → `You have N active subagent(s):\n[{role,type,conversationId,transcript,state,stateDetail?},…]`, состояния наблюдались `running` и `idle`; `kill` → `Successfully killed N subagent(s) and their descendants.\nKilled roles: …`. В сводке `.2.3.2` — список ролей.
**`send_message`** — A: `Message`, `Recipient` (cascade_id). R: `Message sent to "<recipient>".`. У получателя то же сообщение появляется шагом 101.
**`ask_question`** — A: `questions[]` → `{question, options[], is_multi_select}`. R: `A1: <текст ответа>` (при множественном выборе/свободном вводе — единая строка с выбранным/введённым текстом). Варианты ответов дополнительно в `.147…22.1.2.2`.

### 7.6 Только у саб-агентов
**`generate_image`** (тип `image-generator`) — A: `AspectRatio`, `ImageName`, `Prompt`. R: `Generated image is saved at <путь>.jpg` (каталог `brain/<родительский cascade_id>/`).
Остальные саб-агенты использовали подмножество родительских: `research` — `view_file`, `run_command`, `send_message`; `test-reader` — `view_file`, `send_message`; `self` — `send_message`.
Итог саб-агента родителю — это вызов `send_message`, а не финальный шаг.

---

## 8. Чего парсер не должен делать (ловушки)

| Ловушка | Правильно |
|---|---|
| Считать `exit code != 0` ошибкой шага | это `FAILED_COMMAND`, статус 3 |
| Считать `status=3` у `call_mcp_tool` успехом | читать текст |
| Считать отменённый `schedule` сработавшим | `Wait cancelled` ≠ `Fired` |
| Искать имя инструмента только в шаге 15 | оно есть в `.5.4.2` результата тоже |
| Сопоставлять результаты по порядку | только по `call_id` |
| Считать копию `invoke_subagent` в шаге 0 саб-агента его вызовом | это контекст запуска |
| Считать `view_file` схемы MCP использованием MCP | это чтение файла |
| Считать правку артефакта в `brain/` изменением проекта | различать по пути |
| Показывать `trajectory_id` как идентификатор сессии | использовать `cascade_id` |
| Падать на cp866-мусоре в выводе | декодировать или сохранять как есть |
| Любое сообщение 101 → саб-агент | только UUID из `invoke_subagent` |

---

## 9. Тестовые утверждения (минимум для фикстуры)

1. `d35638d2`: шаг 0 — тип 14; `trajectory_meta.cascade_id = 7363ff4a-5f34-40b5-85c8-0b899c254816`.
2. Шаг 49 содержит **12** вызовов, шаг 62 — **16**; всего в сессии **69** вызовов; каждому сопоставлен ровно один результат.
3. Шаг 27 и 88 (`manage_subagents`), 33 и 94 (`ask_question`) имеют имя инструмента.
4. Шаг 23 (`run_command`, `exit code 1`) → `FAILED_COMMAND`, status 3.
5. Шаг 29 (`schedule`, первый прогон) → `CANCELLED_TIMER`; шаг 91 → `FIRED`.
6. Шаги 71, 72, 74, 90 (`call_mcp_tool`, status 3) → `FAILED_RESULT`; шаги 73, 75 → `ERROR` (status 7).
7. Шаги 51 и 55 → `CANCELLED` (status 6); шаги 79, 80 — сообщения 101 от `…/task-51` и `…/task-55`.
8. Шаг 0 каждой из 5 дочерних БД — тип 101, отправитель `7363ff4a…`; типы из метаданных: `test-reader`, `image-generator`, `self`, `research`, `research`.
9. Результат `invoke_subagent` шага 24: первым `a82eeb88` (Root Directory Auditor), вторым `1641be95` (Git Status Auditor).
10. Шаг 93 (`view_file` PNG): путь к медиа в `.140.2.4.5`.
11. Парсер не падает на шагах 51/63 (cp866).

---

## 10. Что не покрыто **[НЕ ПРОВЕРЕНО]**

- Вложенные саб-агенты (агент запускает агента) в базовых фикстурах §0 не представлены (проверка делегирования сабов-посредников первого уровня поддержана в `src/analysis/subagentCheck.ts` и `src/analysis/mcpSubagents.ts`).
- Смысл счётчиков токенов в `.5.9` (`steps.metadata`) по-прежнему не декодируется кодом (счётчики токенов и контекста в `gen_metadata` и `executor_metadata` декодируются в `src-tauri/src/engine/telemetry.rs`).
- Чтение таблицы `parent_references` и отсечение унаследованных шагов для Fork-веток не реализованы ([решение 0013](decisions/0013-fork-not-supported.md)).
- Назначение кодов `1`, `2`, `8` в таймлайне статусов и `.5.3`.
- Инструменты `browser` и `generative_ui`, упомянутые в конфигурации, ни разу не вызывались.
- Сессия, оборванная посреди работы без штатного завершения (известный случай из BUG-002).
- Поведение при нескольких `trajectory_meta` строках (в фикстурах всегда одна).
- Привязка `steps.metadata.12` ↔ `gen_metadata` подтверждена только для первой генерации.
