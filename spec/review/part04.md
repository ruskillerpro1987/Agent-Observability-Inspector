# Отчёт ревью спецификации Part 04: Ingestion Adapters — Claude Code, Cline, Roo-Code, Cursor & CoT Synthesizer

> **Файл спецификации**: `spec/parts/part04_ingestion_claude_cline_cursor.md`  
> **Дата проверки**: 2026-10-11  
> **Статус**: Проверено по коду 15 файлов части, все найденные несоответствия устранены в спецификации.

---

## 1. Сводка находок по категориям (Пункты 1–6)

| № | Категория | Число находок | Краткое описание |
|---|---|---|---|
| 1 | **Пропуски** | **13** | Пропущены DTO `RawAttachment`, `RawFileDetails`, `RawWorkspaceConfig`, `RawUri`, структуры чата Cursor, список 5 IDE в Cline, логика синтетических таймстемпов Cursor `base_ts + seq*100`, расчет длительности `duration_ms`, дедупликация инструментов по `seen_tool_use_ids`, фикстурные пути `ClaudeCodeLocator`, второй ключ `'workbench.panel.composermessages.composers'`. |
| 2 | **Выдумки** | **2** | Удалено утверждение о статусе реализации в шапке (п. 7 правил); исправлено придуманное безусловное усечение до 57 символов (в коде действует порог `> 60`). |
| 3 | **Неточности** | **5** | Рассинхронизация статусов `StepCard` vs `ToolCallRecord` в командах Cline, логика фоллбэка жизненного цикла Cursor, расчет `total` в `TokenUsage` Claude Code (строго `input + output`), отсутствие привязки к модели в `usage_input_includes_cache`, возврат `Vec<StepCard>` вместо `AgentEvent` в универсальных фасадах. |
| 4 | **Расплывчатость** | **3** | Заменены общие фразы на точные формулы: расчет токенов в Cursor `(char_count / 4).max(100)` (75/25), точный SQL-запрос и ключ таблицы `ItemTable` в Cline, 8 приоритетных веток ключевых слов интентов в `CotSynthesizer`. |
| 5 | **Заглушки** | **2** | Поля `human_thought_ru` и `intent_action_ru` во всех StepCard Part 04 оставлены `None`; структуры вкладок AI Chat Cursor (`RawChatData`, `RawChatTab`, `RawChatBubble`) объявлены в схеме, но не запрашиваются адаптером. |
| 6 | **Подозрения на ошибки в коде** | **3** | Неинтегрированность `CotSynthesizer` в адаптерах Part 04; чересчур широкий предикат `is_cursor_task` в `commands/universal.rs`; рассинхронизация статусов шага (`Completed`) и инструмента (`Running`) для `say: command` в `cline/parser.rs`. |

---

## 2. Список исправлений (Что было → Что стало)

1. **Шапка документа (п. 7 правил)**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (15 файлов реализации, 2 737 LOC Rust; тесты: ... — 27 тестов суммарно)`.
   - *Стало*: `> **Область спецификации**: Ingestion-адаптеры сбора телеметрии Claude Code, Cline, Roo-Code, Cursor Composer и Tier-1 синтезатор рассуждений Chain-of-Thought (CoT).`
2. **Структуры `RawAttachment` и `RawFileDetails` (`claude_code/schema.rs`)**:
   - *Было*: Однострочное упоминание в `RawEnvelope` без описания полей структуры.
   - *Стало*: Добавлены полные структуры с полями `type_name`, `file`, `content`, `snapshot` (environment), `identity` (claimed model), `context` (gitStatus) и `file_path`.
3. **Фикстурные пути Claude Code (`claude_code/discovery.rs`)**:
   - *Было*: Упоминание только сканирования `locate_projects_dir()`.
   - *Стало*: Добавлено сканирование кандидатов тестовых фикстур (`tests/fixtures/claude_code`, `../tests/fixtures/claude_code`, `F:/AI/Verification/tests/fixtures/claude_code`) с дедупликацией и сортировкой `files.dedup()`.
4. **Усечение заголовка сессии (`claude_code/parser.rs`)**:
   - *Было*: «первая строка первого пользовательского промпта, безопасно усеченная до 57 символов UTF-8 через .chars().take(57).collect() + "..."».
   - *Стало*: Описано точное условие: если `first_line.chars().count() > 60`, то усекается до 57 символов + `"..."`; если `<= 60`, сохраняется целиком; при пустой строке — `"Claude Code {session_id[..8]}"`.
5. **Сумма токенов `total` в `TokenUsage` (`claude_code/parser.rs`)**:
   - *Было*: Расплывчатое описание «суммарные токены сессии».
   - *Стало*: Уточнено, что `total = total_input + total_output`, а `cache_read` и `cache_write` пишутся в отдельные поля; в `tokens.breakdown.messages` записывается `total_tokens`.
6. **Вычисление длительности и таймингов шагов (`claude_code/parser.rs`)**:
   - *Было*: Не было описано, как заполняются `start_ms`, `end_ms` и `duration_ms`.
   - *Стало*: Добавлен расчет `end_ms = result.map(|r| r.timestamp_ms).unwrap_or(ts)`, `duration_ms = end_ms.saturating_sub(ts)`, и `duration_ms = Some(0)` для шагов речи/рассуждения.
7. **Дедупликация вызовов инструментов (`claude_code/parser.rs`)**:
   - *Было*: Не упомянут фильтр повторных tool_use блоков.
   - *Стало*: Добавлено описание `seen_tool_use_ids: HashSet<String>`, отсекающее дублирование шагов `StepCompleted` для одного и того же вызова инструмента.
8. **Поиск globalStorage для Cline (`cline/discovery.rs`)**:
   - *Было*: «Windows %APPDATA%».
   - *Стало*: Детализирован поиск по 5 средам: `"Code"`, `"Code - Insiders"`, `"VSCodium"`, `"Windsurf"`, `"Cursor"`, а также переменные `VSCODE_CONFIG_DIR` и `CLINE_STORAGE_DIR`.
9. **Формирование аргументов инструментов по умолчанию (`cline/parser.rs`)**:
   - *Было*: Описано только чтение готового `arguments`.
   - *Стало*: Добавлен алгоритм сборки аргументов по умолчанию `{path, command, content, diff, serverName}` при отсутствии `arguments` в полезной нагрузке инструмента, и `{raw: text}` при ошибке парсинга JSON.
10. **Статусы для команды `say: command` (`cline/parser.rs`)**:
    - *Было*: «статус Running, аргументы {"command": text}».
    - *Стало*: Уточнено, что статус `Running` получает вложенный `ToolCallRecord`, а сам `StepCard` получает статус `Completed` (если `msg.partial != Some(true)`).
11. **Схемы `workspace.json`, `RawUri` и Chat Cursor (`cursor/schema.rs`)**:
    - *Было*: Отсутствовали `RawWorkspaceConfig`, `RawUri`, `RawChatData`, `RawChatTab`, `RawChatBubble`.
    - *Стало*: Добавлены все структуры и поля, помечено, что структуры чата пока не опрашиваются адаптером.
12. **Алгоритм декодирования URI (`cursor/discovery.rs`)**:
    - *Было*: «процентное декодирование».
    - *Стало*: Пошагово расписан алгоритм снятия префиксов `file:///`, шестнадцатеричной конвертации байт `%XX` и нормализации путей Windows (`C:\...`).
13. **Эвристика токенов Cursor (`cursor/parser.rs`)**:
    - *Было*: «эвристическая оценка распределения токенов».
    - *Стало*: Зафиксирована точная формула: `estimated_tokens = (char_count / 4).max(100)`, 75% input, 25% output, `cost_usd = None`.
14. **Синтетические таймстемпы Cursor (`cursor/parser.rs`)**:
    - *Было*: Не описаны временные рамки шагов.
    - *Стало*: Добавлена формула монотонных временных меток `base_ts + (seq * 100)` с шагом 100 мс для соблюдения инварианта причинно-следственной монотонности INV-06.
15. **Запасной ключ SQLite Cursor (`cursor/mod.rs`)**:
    - *Было*: В таблицах форматов указан только ключ `'composer.composerData'`.
    - *Стало*: Добавлен альтернативный ключ `'workbench.panel.composermessages.composers'`, опрашиваемый в SQL-запросе.
16. **Возвращаемые типы фасадов universal (`commands/universal.rs`)**:
    - *Было*: Размытое описание возвращаемых событий.
    - *Стало*: Четко разделено: `ClaudeCodeAdapter` возвращает нативный поток `Vec<AgentEvent>`, тогда как `ClineAdapter`, `RooAdapter` и `CursorAdapter` возвращают `Vec<StepCard>`, которые фасад `universal.rs` конвертирует в `AgentEvent::StepCompleted`.

---

## 3. Подозрения на ошибки в коде

1. **⚠️ Неинтегрированность `CotSynthesizer` в адаптерах Part 04**:
   - *Файлы*: `src-tauri/src/adapters/claude_code/parser.rs`, `src-tauri/src/adapters/cline/parser.rs`, `src-tauri/src/adapters/cursor/parser.rs`.
   - *Проблема*: Модуль `CotSynthesizer` (`adapters/cot_synthesizer.rs`) расположен в общем каталоге `adapters/` и используется в `OpenCode` (Part 02) и `Antigravity` (Part 03), однако внутри адаптеров Claude Code, Cline и Cursor поля `human_thought_ru` и `intent_action_ru` во всех создаваемых `StepCard` жестко оставлены равными `None`.
   - *Как должно быть по замыслу*: При обработке блоков `thinking` (Claude Code) и `reasoning` (Cline) должен вызываться `CotSynthesizer::synthesize(...)` для заполнения очищенной мысли на русском языке и стандартизированного намерения агента.
2. **⚠️ Нестрогий предикат `is_cursor_task`**:
   - *Файл*: `src-tauri/src/commands/universal.rs`, строки 38–40.
   - *Проблема*: Функция `is_cursor_task(session_id: &str)` возвращает `session_id.starts_with("cursor_") || CursorLocator::locate_workspace_storage_dir().is_some()`. Если на машине пользователя установлен Cursor (существует папка `workspaceStorage`), предикат возвращает `true` для **любого** неизвестного `session_id`. Это приводит к ненужному циклическому сканированию SQLite баз данных всех рабочих пространств Cursor при любом вызове неизвестной сессии.
   - *Как должно быть по замыслу*: Предикат должен проверять префикс `"cursor_"`, `"comp_"` либо кэшировать список известных ID сессий Cursor.
3. **⚠️ Рассинхронизация статуса шага и статуса инструмента в `cline/parser.rs`**:
   - *Файл*: `src-tauri/src/adapters/cline/parser.rs`, строки 118–139 и 184–190.
   - *Проблема*: Для сообщений `("say", "command")` создается внутренний `ToolCallRecord` со статусом `StepStatus::Running`, но при этом оборачивающий `StepCard` получает статус `Completed` (если `msg.partial != Some(true)`). В UI карточка отображается как завершенная, а вложенный инструмент — как все еще исполняющийся.
   - *Как должно быть по замыслу*: Статус вложенного вызова инструмента должен согласовываться со статусом сообщения или переходить в `Running` только при `msg.partial == Some(true)`.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Интеграция CoT Synthesizer в Part 04**:
   - *Вопрос*: Планируется ли подключение `CotSynthesizer` к потокам `thinking` Claude Code и `reasoning` Cline в будущих версиях, либо адаптеры Part 04 намеренно отдают сырой текст без синтеза? В спецификации текущее состояние зафиксировано как заглушка (`None`).
2. **Маршрутизация `get_session_aggregate` и `poll_session_events` в Part 08**:
   - *Связь*: Адаптеры Cline, Roo и Cursor возвращают `StepCard`, а не полиморфные события `AgentEvent`. Фасад `universal.rs` упаковывает их исключительно в `AgentEvent::StepCompleted`. Это означает, что события компакции (`CompactionOccurred`) и ошибок API (`ApiErrorRetry`) поддерживаются только для Claude Code (через нативный `AgentEvent` конвейер). Связь задокументирована в разделе 5 спецификации.
3. **Обработка под-агентов Claude Code (`subagents/`)**:
   - *Связь*: Каталоги `subagents/` исключаются локатором Claude Code (`ClaudeCodeLocator`), чтобы не засорять список верхнеуровневых сессий. В текущей версии события под-агентов не подмешиваются в родительскую сессию. Зафиксировано в разделе 4.2.2.
