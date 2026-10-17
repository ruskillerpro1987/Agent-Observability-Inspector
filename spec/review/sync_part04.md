# Отчет о синхронизации Part 04 (Ingestion: Claude Code, Cline, Roo-Code, Cursor & CoT Synthesizer) с SPEC.md

> **Дата проведения сверки**: 16 октября 2026 г.  
> **Сверяемый документ**: `spec/parts/part04_ingestion_claude_cline_cursor.md`  
> **Эталонный документ**: `spec/SPEC.md` (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Верификация по кодовой базе**: `src-tauri/src/adapters/claude_code/`, `src-tauri/src/adapters/cline/`, `src-tauri/src/adapters/cursor/`, `src-tauri/src/adapters/cot_synthesizer.rs`, `src-tauri/src/commands/universal.rs`, `src-tauri/src/domain/model.rs`, `src-tauri/src/domain/events.rs`

---

## 1. Замененные термины (унификация с глоссарием SPEC.md)

В документе `spec/parts/part04_ingestion_claude_cline_cursor.md` выполнена замена терминов на строго канонические:

1. **Шаги сессии вместо «ходов диалога»**:
   - *Было*: «монотонное упорядочивание ходов сессии через синтетические временные метки» (§1, п. 21).
   - *Стало*: «монотонное упорядочивание шагов сессии через синтетические временные метки» (устранены устаревшие термины *Turn / Dialogue*, запрещенные глоссарием; канонические термины — *AgentSession, StepCard*).
2. **Граф и история сессии вместо диалога**:
   - *Было*: `parent_uuid: Option<String> — идентификатор родительского конверта в графе диалога` (§3.2, `RawEnvelope`).
   - *Стало*: `parent_uuid: Option<String> — идентификатор родительского конверта в графе сессии`.
   - *Было*: `conversation_history_index: Option<u64> — индекс в истории диалога` (§3.3, `RawClineMessage`).
   - *Стало*: `conversation_history_index: Option<u64> — индекс в истории сессии`.
3. **Шаги пузырей в Composer**:
   - *Было*: `conversation: Option<Vec<RawComposerBubble>> — массив ходов/пузырей диалога` (§3.4, `RawComposerSession`).
   - *Стало*: `conversation: Option<Vec<RawComposerBubble>> — массив шагов/пузырей сессии`.
   - *Было*: `Отдельный ход диалога в сессии Composer:` (§3.4, `RawComposerBubble`).
   - *Стало*: `Отдельный шаг (пузырь) в сессии Composer:`.
   - *Было*: `model_type: Option<String> — модель, использованная для данного хода` (§3.4).
   - *Стало*: `model_type: Option<String> — модель, использованная для данного шага`.
4. **Текстовый шаг и шаг ассистента**:
   - *Было*: `1. **Текстовый ход**:` (§4.4.3, `CursorParser::composer_to_step_cards`).
   - *Стало*: `1. **Текстовый шаг**:`.
   - *Было*: `- Ход ассистента с вызовом инструмента и мыслями:` (§6.2, пример JSON транскрипта Claude Code).
   - *Стало*: `- Шаг ассистента с вызовом инструмента и мыслями:`.
   - *Было*: `Пузыри диалога Cursor не содержат миллисекундных таймстемпов` (§8, п. 8).
   - *Стало*: `Пузыри сессии Cursor не содержат миллисекундных таймстемпов`.
5. **Сессии Cline и Roo-Code вместо задач**:
   - *Было*: `Загрузка до 50 последних задач Cline`, `Загрузка до 50 последних задач Roo-Code` (§6.1, таблица IPC-команд).
   - *Стало*: `Загрузка до 50 последних сессий Cline`, `Загрузка до 50 последних сессий Roo-Code` (канонический термин *AgentSession*).
6. **Нумерация инвариантов (приведение к разделу 9 SPEC.md)**:
   - `INV-04 Fail Loudly & No Silent Fallbacks` заменен на канонический `INV-03 Fail Loudly & No Silent Fallbacks` (согласно SPEC.md §9).
   - Добавлен `INV-04 Honest Empty State` (честное пустое состояние при отсутствии баз на хосте).

---

## 2. Внесенные решения из разделов 10 и 11 SPEC.md

В спецификацию Part 04 внесены следующие нормативные архитектурные требования со ссылками на пункты `SPEC.md`:

### 2.1. Вопрос 5 раздела 11 (SPEC.md §11.1.5) и дефект §10.2.12: Интеграция `CotSynthesizer` в адаптеры Claude Code, Cline, Roo-Code и Cursor
- **Проверка по коду**:
  - В `src-tauri/src/adapters/claude_code/parser.rs:577-578` (блоки `thinking`), `src-tauri/src/adapters/cline/parser.rs:208-210` (блоки `reasoning`) и `src-tauri/src/adapters/cursor/parser.rs:166-168` (блоки рассуждений ассистента) поля `human_thought_ru`, `intent_action_ru` и `structured_context` захардкожены в `None`.
  - В адаптерах OpenCode (`adapters/opencode/parts.rs`) и Antigravity (`adapters/antigravity/transcript.rs`) модуль `CotSynthesizer::synthesize()` вызывается штатно.
- **Решение**: Решение координатора из SPEC.md §11.1.5 и §10.2.12 подтверждено анализом архитектуры и кода. В коде старой реализации эти адаптеры действительно содержали дефект невызова синтезатора.
- **Внесено в Part 04**:
  - В раздел 1 (п. 16), раздел 2 (инвариант `COT-01`), раздел 4.2.4 (Claude Code), раздел 4.3.3 (Cline), раздел 4.4.3 (Cursor) и раздел 9 (чеклист) внесено нормативное требование:  
    *«Адаптеры обязаны вызывать `CotSynthesizer::synthesize()` для всех извлеченных рассуждений модели (блоки `thinking`, `reasoning`, сообщения размышлений), заполняя поля `human_thought_ru`, `intent_action_ru` и `structured_context` (решение SPEC.md §11.1.5, §10.2.12)»*.
  - Формулировки «⚠️ Подозрение на ошибку в коде» заменены на обязательные нормативные требования.

### 2.2. Противоречие 6 раздела 11 (SPEC.md §11.2.6): Трансляция реального статуса шагов и ошибок в универсальном фасаде `universal.rs`
- **Проверка по коду**:
  - В `src-tauri/src/commands/universal.rs:61-65, 79-83, 97-101, 129-133, 143-147, 159-163` фасад зондирования сессий и инкрементального опроса безусловно заворачивает все полученные `StepCard` в `AgentEvent::StepCompleted { sequence_id, timestamp_ms: card.start_ms, card }`, игнорируя реальный статус `card.status` (даже если он `StepStatus::Running` или `Failed`).
- **Решение**: Решение координатора из SPEC.md §11.2.6 подтверждено: универсальный фасад обязан транслировать шаги с сохранением жизненного статуса, исключая преждевременную доставку незавершенных шагов как `Completed`.
- **Внесено в Part 04**:
  - В раздел 2 (инвариант `FACADE-01`), раздел 5.2 (п. 784-785) и раздел 9.5 (п. 934) внесено нормативное требование:  
    *«Универсальный фасад `universal.rs` обязан транслировать шаги с учетом их реального статуса (`StepStarted` для незавершенных со статусом `Running`, `StepCompleted` для готовых), поддерживая события `ApiErrorRetry` при наличии ошибок рантайма (решение SPEC.md §11.2.6)»*.

### 2.3. Решение SPEC.md §10.2.14: Синхронизация статусов `ToolCallRecord` и `StepCard` в Cline
- **Проверка по коду**:
  - В `src-tauri/src/adapters/cline/parser.rs:127` для сообщений `("say", Some("command"))` вложенный `ToolCallRecord` создается с жестким `status: StepStatus::Running`, в то время как оборачивающий `StepCard` на строке 189 получает `StepStatus::Completed` (если `msg.partial != Some(true)`).
- **Решение**: Решение SPEC.md §10.2.14 полностью подтверждено кодом (наличие дефекта рассинхронизации).
- **Внесено в Part 04**:
  - В раздел 1 (п. 20), раздел 2 (инвариант `STATUS-01`), раздел 4.3.3 и раздел 9.3 внесено требование:  
    *«Статус вложенного инструмента `ToolCallRecord` обязан строго соответствовать статусу оборачивающей карточки шага `StepCard` (`Running` только при `partial == true`, иначе `Completed`). Запрещен хардкод `StepStatus::Running` для завершенных команд (решение SPEC.md §10.2.14)»*.

### 2.4. Решение SPEC.md §10.2.13: Строгий предикат `is_cursor_task`
- **Проверка по коду**:
  - В `src-tauri/src/commands/universal.rs:38-40` функция реализована как:
    ```rust
    fn is_cursor_task(session_id: &str) -> bool {
        session_id.starts_with("cursor_") || CursorLocator::locate_workspace_storage_dir().is_some()
    }
    ```
    Вторая часть условия (`CursorLocator::locate_workspace_storage_dir().is_some()`) возвращает `true` на любой машине разработчика, где установлен Cursor, превращая функцию в безусловный `true` для любых идентификаторов других агентов.
- **Решение**: Решение SPEC.md §10.2.13 полностью подтверждено кодом.
- **Внесено в Part 04**:
  - В раздел 1 (п. 21), раздел 2 (инвариант `CURSOR-01`), раздел 5.2 и раздел 9.5 внесено требование:  
    *«Предикат `is_cursor_task` обязан проверять наличие конкретного ID задачи в кэше сессий Cursor или префикс `'cursor_'` / `'comp_'`, исключая ложные срабатывания по факту существования папки `workspaceStorage` (решение SPEC.md §10.2.13)»*.

### 2.5. Решение SPEC.md §11.1.2 и §10.1.3: Мониторинг процессов `ClaudeCode`
- **Решение**: В раздел 1 (п. 19) и раздел 2 (инвариант `PROC-01`) внесено требование: процессы `claude.exe` отслеживаются детектором хост-процессов через вариант перечисления `AgentKind::ClaudeCode` для честного отражения в `HostProcessesStatus.total_running_agents` **(решение SPEC.md §11.1.2, §10.1.3)**.

### 2.6. Решение SPEC.md §11.1.20: Лейбл базы данных Claude Code в строке статуса
- **Решение**: В раздел 2 (инвариант `STATUSBAR-01`) внесено требование: для сессий Claude Code в статусной строке источника данных отображается лейбл `'claude-transcripts.jsonl'` **(решение SPEC.md §11.1.20)**.

---

## 3. Выявленные расхождения между SPEC.md и кодовой базой проекта

При сверке выявлен ряд неточностей и различий между текстом `SPEC.md` и реализацией в коде:

| № | Сущность / Область | Описание в SPEC.md | Реализация в коде и Part 04 | Подтверждение в коде | Статус / Вердикт |
|---|---|---|---|---|---|
| **1** | Таймаут SQLite прагмы `busy_timeout` | В `SPEC.md §9` (INV-01) и `§4.6` указан `busy_timeout = 3000`. | В коде `cline/discovery.rs:177` и `cursor/mod.rs:55` жестко зафиксировано `PRAGMA busy_timeout = 2000;`. | `src-tauri/src/adapters/cline/discovery.rs:177`, `src-tauri/src/adapters/cursor/mod.rs:55` | **Код проекта и Part 04 согласованы (2000 мс)**. В `SPEC.md` указано 3000 мс как общий норматив для SQLite WAL. Расхождение несущественно, но зафиксировано. |
| **2** | Варианты `SessionLifecycle` (Rust бэкенд vs SPEC.md) | В `SPEC.md §3.1` перечисление `SessionLifecycle` включает 5 вариантов: `Active`, `Idle`, `Compacting`, `Archived`, `Crashed`. | В Rust-коде `src-tauri/src/domain/model.rs:21-26` перечисление `SessionLifecycle` содержит строго 4 варианта: `Active`, `Compacting`, `Archived`, `Crashed`. Варианта `Idle` в бэкенде Rust нет. | `src-tauri/src/domain/model.rs:21-26` | **Код проекта и Part 04 верны**. Статус `idle` синтезируется исключительно на фронтенде в Zustand-сторе (`useLiveOpenCodeSync.ts`) при отсутствии активности > 60 секунд. |
| **3** | Возвращаемые типы и статус IPC-команд адаптеров | В таблице `SPEC.md §5.1` (строки 6–9) в колонке «Возвращаемый тип» указан чистый `Vec<AgentSession>`. | В Rust-коде IPC-команд `get_claude_code_sessions`, `get_cline_sessions`, `get_roo_sessions`, `get_cursor_sessions` функции возвращают `Result<Vec<AgentSession>, String>`. Команда `get_claude_code_sessions` зарегистрирована в манифесте Tauri (`src-tauri/src/lib.rs:77`) и реализована в `src-tauri/src/commands/mod.rs:45`, а также вызывается бэкендом внутри `get_all_sessions`. На фронтенде отдельная обёртка в `src/services/opencodeIpc.ts` отсутствует (опрос сессий Claude Code идёт через `getAllSessions`). | `src-tauri/src/lib.rs:77`, `src-tauri/src/commands/mod.rs:45`, `src-tauri/src/commands/universal.rs:10-22` | **Код проекта и Part 04 верны**. В `SPEC.md §5.1` опущена сигнатурная обертка `Result<..., String>`, стандартная для команд Tauri; команда зарегистрирована в общем пуле из 34 команд Tauri. |
| **4** | Формат сериализации `StepKind::UserPrompt` | В `SPEC.md §3.1` и `CONTRACT-01` каноническим строковым значением в JSON объявлено `"user_text"`, а `"user_prompt"` — алиасом чтения. | В Rust-коде `src-tauri/src/domain/model.rs:36-37`: `#[serde(rename = "user_text", alias = "user_prompt")] UserPrompt`. | `src-tauri/src/domain/model.rs:36-37` | **Код проекта и Part 04 верны**. Имя Rust-варианта `UserPrompt`, сериализуемое в JSON как `"user_text"`. |
| **5** | Вызов `CotSynthesizer` в адаптерах Part 04 | В `SPEC.md §10.2.12` и `§11.1.5` предписан вызов `CotSynthesizer::synthesize()` для всех рассуждений модели. | В коде старого прототипа адаптеров Part 04 вызов `CotSynthesizer` отсутствовал, поля `human_thought_ru` оставались `None`. | `claude_code/parser.rs:577`, `cline/parser.rs:208`, `cursor/parser.rs:166` | **Дефект подтвержден кодом**. Решение SPEC.md устраняет дефект; в спецификацию Part 04 внесено обязательное нормативное требование. |
| **6** | Синхронизация статусов шага и инструмента в Cline | В `SPEC.md §10.2.14` требуется синхронизация статуса `ToolCallRecord` со статусом `StepCard`. | В коде `cline/parser.rs:127` статус инструмента захардкожен в `StepStatus::Running`, создавая рассинхрон с карточкой шага. | `src-tauri/src/adapters/cline/parser.rs:127, 189` | **Дефект подтвержден кодом**. Решение SPEC.md устраняет дефект; в спецификацию Part 04 внесено обязательное нормативное требование. |
| **7** | Предикат `is_cursor_task` | В `SPEC.md §10.2.13` требуется проверка конкретного ID сессии или префикса. | В коде `commands/universal.rs:39` присутствует ложное срабатывание по проверке наличия папки `workspaceStorage`. | `src-tauri/src/commands/universal.rs:39` | **Дефект подтвержден кодом**. Решение SPEC.md устраняет дефект; в спецификацию Part 04 внесено обязательное нормативное требование. |
| **8** | Обёртка событий в `universal.rs` | В `SPEC.md §11.2.6` требуется дифференциация `StepStarted` и `StepCompleted` с поддержкой `ApiErrorRetry`. | В коде `commands/universal.rs:61-65, 79-83, 97-101` все шаги заворачиваются исключительно в `AgentEvent::StepCompleted`. | `src-tauri/src/commands/universal.rs:61-65` | **Ограничение подтверждено кодом**. Решение SPEC.md устраняет ограничение; в спецификацию Part 04 внесено нормативное требование. |

---

## Итог

1. Файл `spec/parts/part04_ingestion_claude_cline_cursor.md` полностью синхронизирован со `SPEC.md`: обновлена терминология (устранены устаревшие синонимы *Turn, Dialogue, Task*), внесены решения координатора по вопросу 5 раздела 11, противоречию 6 и дефектам раздела 10.
2. Код проекта остался на 100% нетронутым (правило `КОД ПРОЕКТА НЕ МЕНЯЙ!` строго соблюдено).
3. Все расхождения между `SPEC.md` и кодом каталогизированы с подтверждением по строкам исходного кода.
