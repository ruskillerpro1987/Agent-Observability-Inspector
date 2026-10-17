# Отчёт ревью и сверки спецификации Part 02: Ingestion Adapter — OpenCode

> **Спецификация**: [spec/parts/part02_ingestion_opencode.md](file:///f:/AI/Verification/spec/parts/part02_ingestion_opencode.md)  
> **Часть**: Part 02 — Ingestion Adapter — OpenCode (WAL & JSON Import)  
> **Файлы реализации**:
> - `src-tauri/src/adapters/opencode/schema.rs`
> - `src-tauri/src/adapters/opencode/discovery.rs`
> - `src-tauri/src/adapters/opencode/parts.rs`
> - `src-tauri/src/adapters/opencode/dag.rs`
> - `src-tauri/src/adapters/opencode/events.rs`
> - `src-tauri/src/adapters/opencode/mod.rs`
> - `src-tauri/src/adapters/opencode/json_import.rs`
> - `src-tauri/src/commands/opencode_import.rs`
> - Сопутствующие интеграции: `src-tauri/src/commands/mod.rs`, `src-tauri/src/commands/session_resolver.rs`, `src/services/opencodeIpc.ts`, `src/components/session/SessionSelector.tsx`, `src/hooks/useLiveOpenCodeSync.ts`.

---

## 1. Число находок по категориям (Пункты 1–6)

| № | Категория находок | Количество |
|---|---|---|
| 1 | **Пропуски** (функции, поля, константы, лимиты, ошибки, крайние случаи) | **12** |
| 2 | **Выдумки** (несуществующие вайлдкарды, придуманные статусы и метрики) | **2** |
| 3 | **Неточности** (расхождения логики, сигнатур, типов и порядка шагов) | **6** |
| 4 | **Расплывчатость** (неконкретные формулировки, обобщения без деталей) | **4** |
| 5 | **Заглушки** (пустые векторы, неиспользуемые поля, захардкоженные заглушки) | **3** |
| 6 | **Подозрения на ошибки в коде** (недостижимые ошибки, потерянные поля БД) | **3** |

---

## 2. Список исправлений (что было → что стало)

1. **Шапка и статус документа (Пункт 7)**:
   - *Было*: Утверждения о текущем статусе реализации («Реализовано и верифицировано, 8 файлов, 2 054 LOC, 50 тестов»).
   - *Стало*: Нормативное руководство и эталонная архитектурная спецификация для воспроизведения подсистемы с нуля.
2. **Иерархия ошибок `OpenCodeParseError` (Пункт 1)**:
   - *Было*: Ошибки упоминались вскользь без перечисления вариантов.
   - *Стало*: Специфицированы все 5 вариантов (`PayloadDeserializationFailed`, `ExportIo`, `ExportJsonInvalid`, `ExportIntegrity`, `DatabaseError`) с их контекстными полями и строковыми шаблонами.
3. **Метод `OpenCodePart::parse_from_json_part` (Пункт 1)**:
   - *Было*: Описан только метод `parse_from_raw(&raw)`.
   - *Стало*: Добавлена спецификация метода `parse_from_json_part` со всеми аргументами (`part_value`, `part_id`, `message_id`, `session_id`, `sequence_id`, `created_at_ms`, `role`).
4. **Публичные методы `OpenCodeAdapter` (Пункт 1)**:
   - *Было*: Пропущены методы `new`, `load_parts_for_session`, `calculate_session_tokens`, `load_events_for_session`.
   - *Стало*: Все 4 метода детально описаны с сигнатурами, алгоритмами агрегации токенов и маппинга событий.
5. **Файловые операции импорта в `opencode_import.rs` (Пункт 1)**:
   - *Было*: Описаны только `save_parsed`, `load_imported_at` и `scan_imported_sessions`.
   - *Стало*: Добавлены спецификации `save_import`, `load_imported_by_id` (с fallback-сканированием), `import_session_into`, `clear_import_cache_for_tests`, а также константа regex валидации `SESSION_ID_REGEX` (`^[A-Za-z0-9_-]{1,128}$`).
6. **Чтение файла экспорта `parse_session_export_file` (Пункт 1)**:
   - *Было*: Описан только разбор из строки `parse_session_export_str`.
   - *Стало*: Добавлена спецификация файлового чтения с маппингом IO-ошибки в `ExportIo`.
7. **Предикаты полей и точный состав `IGNORED_FIELDS` (Пункты 1, 2, 3)**:
   - *Было*: `IGNORED_FIELDS` содержал выдуманные вайлдкарды `messages[].info.model.*`, `messages[].info.tokens.*`, `messages[].info.error.data.*`.
   - *Стало*: Выдуманные вайлдкарды удалены. Приведен полный список всех 56 литеральных записей `IGNORED_FIELDS`, а также специфицированы функции `is_used_field_path`, `is_ignored_field_path`, `is_known_field_path` и 2 реальных префиксных вайлдкарда (`state.input.*`, `state.metadata.*`).
8. **Обработка сбоя SQL при подсчёте сжатий контекста (Пункты 1, 4)**:
   - *Было*: «Подсчитывает события сжатия контекста» без указания поведения при ошибке.
   - *Стало*: Описано, что при ошибке запроса к таблице `part` (prepare, query_map, row error) результат переводится в `None`, и у всех сессий `compaction_count` выставляется в честный `None` (а не `Some(0)`).
9. **Форматирование заголовка инструмента `format_tool_title` (Пункт 3)**:
   - *Было*: Ограничено инструментами `bash` и `run_command` с аргументом `command`.
   - *Стало*: Добавлена поддержка `execute_command`, проверка альтернативного аргумента `CommandLine`, а для поиска — поддержка `query` наряду с `pattern`.
10. **Ключи `FileDiffStats` (Пункт 3)**:
    - *Было*: Не было указано, что ключом является только имя файла, а не полный путь.
    - *Стало*: Явно специфицировано выделение `file_name()` из пути и возвращение `BTreeMap<String, FileDiffStats>`.
11. **Поведение `OpenCodePart` при ошибке десериализации (Пункт 3)**:
    - *Было*: Утверждалось, что `parts.rs` выбрасывает ошибку при битом JSON по инварианту INV-04.
    - *Стало*: Уточнено, что парсер частей изолирует битый JSON в `PartPayload::Unknown` и не прерывает работу; жесткие ошибки выбрасываются парсером JSON-экспорта (`ExportIntegrity`).
12. **Строковые значения причин пропуска в `ImportCoverage` (Пункт 1)**:
    - *Было*: Указаны только названия enum вариантов `PartSkipReason`.
    - *Стало*: Описаны строковые представления `Display` (`"step-finish: tokens only"`, `"patch: snapshot only"`, `"unknown_type: {t}"`), используемые в JSON-покрытии.
13. **Статический архив и подавление поллинга D18 (Пункты 1, 4)**:
    - *Было*: Краткое упоминание без описания контракта в коде хука.
    - *Стало*: Специфицирован контракт `useLiveOpenCodeSync.ts` (`importedIdsRef`), блокирующий вызовы `pollSessionEvents` для сессий с `is_imported === true`.
14. **Инварианты тестирования и мутационная чувствительность (Пункты 4, 7)**:
    - *Было*: Перечисление сиюминутных чисел тестов из старого прогона ("50 тестов суммарно...").
    - *Стало*: Сформулированы нормативные сценарии верификации, требования к фикстурам A и B, тесты отказоустойчивости и 3 мутационных теста чувствительности (Kill Verification).

---

## 3. Подозрения на ошибки в коде

1. ⚠️ **Недостижимый вариант ошибки `OpenCodeParseError::PayloadDeserializationFailed`**:
   - **Файл**: `src-tauri/src/adapters/opencode/parts.rs:13`.
   - **Суть проблемы**: В перечислении `OpenCodeParseError` объявлен вариант `PayloadDeserializationFailed`. Однако обе функции `OpenCodePart::parse_from_raw` и `OpenCodePart::parse_from_json_part` при ошибке `serde_json` перехватывают её и возвращают `Ok(Self { payload: PartPayload::Unknown { ... }, .. })`. Код никогда не конструирует и не возвращает `PayloadDeserializationFailed`.
   - **Как должно быть по замыслу**: Если архитектура требует изоляции поврежденных частей сессии без падения — сигнатура парсера должна быть `pub fn parse_from_raw(raw: &RawPart) -> Self` без фиктивного `Result`. Если же требуется строгое соблюдение Fail Loudly при искажении JSON — при отсутствии обязательного поля `type` должна возвращаться ошибка `Err(OpenCodeParseError::PayloadDeserializationFailed)`.

2. ⚠️ **Потеря полей `model` и `agent` из SQLite при сборке сессий**:
   - **Файлы**: `src-tauri/src/adapters/opencode/mod.rs:178` и `src-tauri/src/adapters/opencode/dag.rs:27`.
   - **Суть проблемы**: При чтении реальной схемы OpenCode v1 запрос извлекает поля `agent` и `model` (`SELECT ... agent, model ...`) и записывает их в `RawSession`. Но `SessionDagAssembler::assemble` их полностью игнорирует: `model_id` и `provider_id` всегда жестко выставляются в `"unknown".to_string()`, а роль агента вычисляется исключительно по проверке `parent_id.is_none()`. В итоге реальные имена моделей и агентов из живой базы OpenCode теряются.
   - **Как должно быть по замыслу**: `raw.model` должен переноситься в `session.model_id` (при наличии), а `raw.agent` — учитываться при формировании `agent_role` или заголовка сессии.

3. ⚠️ **Захардкоженный маркер `RawPart.part_type = "data"`**:
   - **Файл**: `src-tauri/src/adapters/opencode/mod.rs:279`.
   - **Суть проблемы**: Для схемы OpenCode v1 строка таблицы `part` упаковывается в `RawPart` со строкой `part_type: "data".to_string()`. Реальный тип части находится внутри JSON в колонке `data` (`$.type`). Это не ломает парсер, но делает поле `RawPart.part_type` искусственным и семантически неверным.
   - **Как должно быть по замыслу**: `part_type` должен либо извлекаться через `json_extract(data, '$.type')`, либо в документации `RawPart` должно быть явно указано, что для схемы v1 это поле является заполнителем.

---

## 4. Нерешённые вопросы и непонятные связи с другими частями

1. **Согласование `model_id` с инвариантом Model-Agnostic Telemetry (INV-12)**:
   - В коде JSON-импорта `session.model_id` честно заполняется из `info.model.id` (например, `"gemini-3.8-flash-high"`), а `cost_usd` устанавливается в `None`.
   - Однако в SQLite-адаптере `SessionDagAssembler` затирает `model_id` в `"unknown"`.
   - **Вопрос**: Является ли затирание `model_id` в `"unknown"` для живой БД багом реализации или преднамеренным сокрытием? Если багом, то `SessionDagAssembler` должен считывать `raw.model`.
