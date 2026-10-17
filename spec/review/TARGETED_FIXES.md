# TARGETED_FIXES.md — Отчёт о точечных исправлениях документации spec/

> **Статус документа:** Исправление трёх конкретных расхождений, выявленных при проверке сессии синхронизации.
> **Ограничение скоупа:** Не является новым аудитом проекта. Код проекта не изменялся. Сборка, тесты и приложение не запускались. Изменения внесены исключительно в файлы документации `spec/`.

---

## 1. Исправление описания Antigravity `gen_metadata` и `model_id`

### 1.1. Источник утверждения и расследования
- **Откуда взялось утверждение о двух колонках `(idx, size)`**:
  Утверждение возникло из-за смешения колонок, выбираемых SQL-запросами адаптера (`src-tauri/src/adapters/antigravity/mod.rs:461, 493, 498`):
  ```sql
  SELECT COALESCE(SUM(size), 0), COUNT(*) FROM gen_metadata
  SELECT COALESCE(size, 0) FROM gen_metadata WHERE size > 5000 ORDER BY idx DESC LIMIT 1
  ```
  и упрощённой иллюстративной схемы в `part03_antigravity_protobuf.md` с полной физической схемой таблицы в SQLite.
- **Фактическая схема в реальной БД**:
  В реальной SQLite-базе Antigravity (`src-tauri/tests/antigravity_real_db_test.rs:35-47`, исследование реальной БД `.gemini/antigravity/conversations/*.db`) таблица создаётся с тремя колонками:
  ```sql
  CREATE TABLE `gen_metadata` (
      `idx` integer,
      `data` blob,
      `size` integer NOT NULL DEFAULT 0,
      PRIMARY KEY (`idx`)
  );
  ```
  Колонка `data BLOB` физически присутствует в таблице.
- **Статус `data BLOB`**:
  Внутренняя структура бинарного блоба `data` на данный момент не исследована и не декомпилирована. Возможность извлечения имени модели из `data BLOB` **не установлена**. Утверждать о наличии модели в `data` до проведения отдельного исследования запрещено.
- **Статус значения `"gemini-2.0-flash"`**:
  Жёстко заданная строка `"gemini-2.0-flash"` в `src-tauri/src/adapters/antigravity/mod.rs:356` (и `"gemini-2.0"` в fallback-ветке синтетической схемы: line 420) описана как деталь старой/текущей прототипной реализации в адаптере, а не подтверждённая модель из данных сессии и не нормативное требование для будущей реализации.
- **Заявленное поведение для неизвестной модели**:
  В проектных архитектурных инвариантах (`invariants.md`, `INV-12` Model-Agnostic Telemetry) зафиксировано общее правило:
  > *«Окно контекста, цена и семантика токенов никогда не выводятся из имени модели — только из данных самой сессии; нет данных → null/unknown в UI. Прайс-таблиц нет, costUsd всегда null.»*
  
  В `SPEC.md` (§3.5, §8.1.1, §10.2.7) для OpenCode нормативно предписан fallback `"unknown"` при пустом значении модели. Однако для сессий Antigravity точное нормативное значение `model_id` при неизвестной модели проектными документами прямо не специфицировано.

### 1.2. Что было → Что стало

| Документ | Что было | Что стало |
|---|---|---|
| **`spec/SPEC.md`** (§4.2.2, строка 850) | `gen_metadata (idx, size). Поскольку таблица gen_metadata содержит только размер блоба, адаптер выставляет стандартный model_id: "gemini-2.0-flash".` | Указана реальная схема `gen_metadata (idx, data, size)`. Разъяснено, что текущий адаптер выбирает только `(idx, size)`, структура `data BLOB` не исследована, хардкод `"gemini-2.0-flash"` — деталь старой реализации, а поведение для неизвестной модели — открытый вопрос. |
| **`spec/parts/part03_antigravity_protobuf.md`** (§3.1, строки 81–86) | Схема таблицы `CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, size INTEGER);` | Приведена полная схема таблицы реальной БД: `CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL DEFAULT 0);` с примечанием о частичной выборке SQL-запроса адаптера. |
| **`spec/parts/part03_antigravity_protobuf.md`** (§4.2, строка 576; §5.1, строка 673) | Безусловное требование назначения `model_id = "gemini-2.0-flash"`. | Добавлено явное указание, что `"gemini-2.0-flash"` — деталь старой реализации адаптера, не подтверждённая моделью из сессии, а целевое поведение оставлено открытым вопросом. |
| **`spec/review/SYNC.md`** (строка 44, расхождение №2) | `В схеме Antigravity таблица gen_metadata содержит только (idx, size). Адаптер выставляет стандартный "gemini-2.0-flash".` | Исправлено: в реальной БД схема содержит `(idx, data, size)`; адаптер выбирает только `(idx, size)`; статус `data BLOB` не исследован; хардкод — деталь старой реализации. |
| **`spec/review/sync_part03.md`** (§3, расхождение №2) | Утверждение о двух колонках `(idx, size)` и легитимности хардкода `"gemini-2.0-flash"`. | Полностью переписано: раскрыт источник ошибки, зафиксирована реальная схема с `data BLOB`, сняты утверждения о возможности извлечения модели из `data`, хардкод переведён в статус детали старой реализации. |

### 1.3. Оставшиеся открытые вопросы
1. **Целевое значение `model_id` для Antigravity**: Какое значение должно нормативно возвращаться в поле `AgentSession.model_id`, если в базе Antigravity модель не определена — литерал `"unknown"` (по аналогии с OpenCode и UI-инвариантом INV-12), пустая строка `""` или `null` (требует изменения типа поля в DTO с `String` на `Option<String>`)?
2. **Исследование `data BLOB`**: Требуется ли в отдельной исследовательской задаче изучить бинарный формат поля `data` в таблице `gen_metadata` реальных баз Antigravity на предмет наличия Protobuf-метаданных с идентификатором модели?

---

## 2. Устранение противоречия `get_claude_code_sessions`

### 2.1. Анализ регистрации, функций бэкенда и клиентских вызовов
- **Регистрация Tauri-команд**:
  В `src-tauri/src/lib.rs:77` команда зарегистрирована в диспетчере:
  ```rust
  .invoke_handler(tauri::generate_handler![
      ...
      commands::get_claude_code_sessions,
      ...
  ])
  ```
  Всего в диспетчере зарегистрировано ровно **34 IPC-команды Tauri**.
- **Функция бэкенда**:
  В `src-tauri/src/commands/mod.rs:44-47`:
  ```rust
  #[tauri::command]
  pub async fn get_claude_code_sessions() -> Result<Vec<AgentSession>, String> {
      Ok(ClaudeCodeAdapter::load_sessions(50))
  }
  ```
  Функция существует, является полноценной командой Tauri и возвращает `Result<Vec<AgentSession>, String>`.
- **Внутренняя функция бэкенда**:
  В `src-tauri/src/commands/mod.rs:168-171` функция `get_claude_code_sessions()` вызывается внутри универсального сборщика `get_all_sessions()`:
  ```rust
  match get_claude_code_sessions().await {
      Ok(mut s) => all.append(&mut s),
      Err(e) => errors.push(format!("claude_code: {e}")),
  }
  ```
- **Клиентский вызов (TypeScript)**:
  В `src/services/opencodeIpc.ts` отдельная обёртка `getClaudeCodeSessions` не объявлена. Фронтенд вызывает метод `getAllSessions()`, который через IPC дёргает команду `get_all_sessions`, собирающую все сессии (включая Claude Code) централизованно.
- **Причина противоречия**:
  В предыдущей ревизии `spec/review/SYNC.md` (строка 69, расхождение №27) автор отчёта проверил только клиентский файл `opencodeIpc.ts`, увидел отсутствие отдельной функции `getClaudeCodeSessions` и ошибочно сделал вывод: *«Отдельной IPC-команды нет; сессии Claude Code агрегируются универсально в get_all_sessions»*. Это утверждение противоречило фактическому наличию команды в `src-tauri/src/lib.rs` и `src-tauri/src/commands/mod.rs`.

### 2.2. Разграничение контрактов
1. **Существующий IPC-контракт Tauri**: Команда `get_claude_code_sessions` реально существует, зарегистрирована в `src-tauri/src/lib.rs:77` и входит в заявленный перечень из 34 команд Tauri бэкенда.
2. **Внутренняя функция**: `get_claude_code_sessions().await` параллельно используется как внутренняя процедура сборки внутри агрегатора `get_all_sessions()`.
3. **Клиентский интерфейс**: В текущей версии `opencodeIpc.ts` отдельный вызов отсутствует, так как просмотр сессий Claude Code в UI полностью обеспечивается агрегатором `getAllSessions()`. Сам функционал просмотра сессий Claude Code в UI работает и не удаляется.

### 2.3. Что было → Что стало

| Документ | Что было | Что стало |
|---|---|---|
| **`spec/review/SYNC.md`** (строка 69, расхождение №27) | `Описана отдельная команда get_claude_code_sessions. — Отдельной IPC-команды нет; сессии Claude Code агрегируются универсально в get_all_sessions.` | Исправлено: утверждение об отсутствии команды опровергнуто. Команда реально существует, зарегистрирована в `lib.rs:77` и реализована в `commands/mod.rs:45`. На фронтенде отдельной обёртки нет, так как сессии опрашиваются через `getAllSessions`. |
| **`spec/SPEC.md`** (§5.1, строка 1003 таблицы) | `get_claude_code_sessions \| нет \| Vec<AgentSession> \| Err(String) (в коде агрегируется универсально в get_all_sessions)` | Уточнено: тип возврата `Result<Vec<AgentSession>, String>`. Зарегистрирована в `lib.rs:77`, вызывается внутри `get_all_sessions`. На фронтенде опрос идёт через `getAllSessions`. Количество команд сохранено: ровно 34. |
| **`spec/parts/part04_ingestion_claude_cline_cursor.md`** (§6.1, строка 803) | Краткая строка в таблице без пояснения статуса регистрации. | Добавлено примечание: зарегистрирована в `src-tauri/src/lib.rs:77`, вызывается бэкендом в `get_all_sessions`, на клиенте опрос идёт через `getAllSessions`. |
| **`spec/parts/part08_backend_app.md`** (§9.2, строка 464) | Описание только как внутренней вспомогательной команды. | Добавлено явное указание на регистрацию в диспетчере Tauri `lib.rs:77` и совмещение роли автономной IPC-команды и внутренней функции агрегатора. |
| **`spec/review/sync_part04.md`** (§3, строка 105) | Описание только расхождения по сигнатурной обёртке `Result`. | Дополнено описанием регистрации команды в `lib.rs:77`, реализации в `commands/mod.rs:45` и клиентского вызова через `getAllSessions`. |
| **`spec/review/sync_part09.md`** (§3, строка 61) | Описание не акцентировало факт реальной регистрации на бэкенде. | Уточнено: команда зарегистрирована на бэкенде Tauri среди 34 команд; отсутствие метода в `opencodeIpc.ts` не ломает функционал, так как вызовы объединяются через `getAllSessions`. |

### 2.4. Оставшиеся открытые вопросы
1. **Симметрия клиентского IPC-сервиса**: Требуется ли добавить выделенный метод `getClaudeCodeSessions(): Promise<AgentSession[]>` в `src/services/opencodeIpc.ts` для симметрии с адаптерами Cline, Roo и Cursor, либо текущая архитектура с получением всех сессий через `getAllSessions()` утверждается как окончательная?

---

## 3. Устранение расхождения `TestSlopAudit` / `TestSlopAuditResult`

### 3.1. Трассировка контракта `audit_test_slop_adhoc` от Rust до TypeScript
1. **Бэкенд Rust (`src-tauri/src/commands/anti_slop.rs:264-281`)**:
   - Сигнатура команды:
     ```rust
     #[tauri::command]
     pub fn audit_test_slop_adhoc(
         file_path: String,
         code_diff: String,
         is_red_phase: Option<bool>,
     ) -> Result<TestSlopAudit, String>
     ```
   - Проверяет лимит размера диффа (`MAX_AUDIT_DIFF_BYTES = 512 * 1024`).
   - Вызывает `audit_test_content(&file_path, &code_diff, is_red_phase.unwrap_or(false))`.
2. **Структура DTO Rust (`src-tauri/src/diagnostics/anti_slop.rs:18-23`)**:
   ```rust
   #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
   pub struct TestSlopAudit {
       pub is_slop: bool,
       pub violation_kind: Option<AuditViolationKind>,
       pub details: String,
   }
   ```
3. **Wire-протокол сериализации (JSON over Tauri IPC)**:
   При успешном выполнении Tauri сериализует `TestSlopAudit` в JSON:
   ```json
   {
       "is_slop": boolean,
       "violation_kind": string | null,
       "details": string
   }
   ```
   Поскольку у структуры `TestSlopAudit` нет атрибута `rename_all = "camelCase"`, поля сериализуются в стандартном snake_case.
4. **Фронтенд TypeScript (`src/services/antiSlopIpc.ts:9-20, 45-70`)**:
   - Клиентский интерфейс:
     ```typescript
     export interface TestSlopAuditResult {
       is_slop: boolean;
       violation_kind?:
         | 'tautological_assertion'
         | 'zero_assertion_test'
         | 'mock_self_passthrough'
         | 'TautologicalAssertion'
         | 'ZeroAssertionTest'
         | 'MockSelfPassthrough'
         | null;
       details: string;
     }
     ```
   - Вызов IPC:
     ```typescript
     export async function auditTestSlopAdhoc(
       filePath: string,
       codeDiff: string,
       isRedPhase?: boolean
     ): Promise<TestSlopAuditResult> {
       ...
       return await invoke<TestSlopAuditResult>('audit_test_slop_adhoc', {
         filePath,
         codeDiff,
         isRedPhase: isRedPhase ?? false,
       });
     }
     ```
5. **Преобразование между типами**:
   Runtime-преобразование **отсутствует**. Tauri IPC десериализует JSON-ответ бэкенда напрямую в объект TypeScript, удовлетворяющий интерфейсу `TestSlopAuditResult`. Имена и типы полей (`is_slop`, `violation_kind`, `details`) совпадают 1:1. Различие между `TestSlopAudit` и `TestSlopAuditResult` является **чисто номинальным** (имя структуры в Rust vs имя интерфейса в TypeScript).

### 3.2. Что было → Что стало

| Документ | Что было | Что стало |
|---|---|---|
| **`spec/SPEC.md`** (§5.1, строка 1025 таблицы) | `audit_test_slop_adhoc \| filePath: String, codeDiff: String, isRedPhase: Option<bool> \| TestSlopAuditResult \| Err(String) при ошибке парсера правил` | Возвращаемый тип бэкенда указан как `Result<TestSlopAudit, String>`. В описании зафиксировано, что на клиенте TS он типизируется как `TestSlopAuditResult`, а поля совпадают 1:1 без runtime-трансформации. |
| **`spec/parts/part07_diagnostics_notifications.md`** (§5.1.3, строка 790) | `Возвращаемое значение: TestSlopAudit.` | Добавлено пояснение: типизируется на клиенте TS в `antiSlopIpc.ts` как `TestSlopAuditResult`, поля `is_slop`, `violation_kind`, `details` передаются 1:1 без runtime-трансформаций. |
| **`spec/parts/part08_backend_app.md`** (§9.5, строка 505) | `audit_test_slop_adhoc` (без сигнатуры). | Указана точная сигнатура Rust `audit_test_slop_adhoc(filePath: String, codeDiff: String, isRedPhase: Option<bool>) -> Result<TestSlopAudit, String>` с пометкой о типизации на клиенте TS как `TestSlopAuditResult`. |
| **`spec/parts/part09_frontend_foundation.md`** (§3.4, строка 601; §5.1, строка 1096) | Отсутствовало пояснение связи `TestSlopAuditResult` с Rust-структурой. | Добавлено пояснение: интерфейс `TestSlopAuditResult` точно повторяет структуру DTO бэкенда Rust `TestSlopAudit` без промежуточных runtime-трансформаций. |
| **`spec/parts/part15_ui_deception_diagnostics.md`** (§4.1, строка 419) | В таблице не пояснялась связь между TS и Rust типами. | Добавлено примечание: `TestSlopAuditResult` десериализуется из возвращаемого Rust-командой `TestSlopAudit`. |
| **`spec/review/SYNC.md`** (строка 54, расхождение №12) | Описание представляло `TestSlopAuditResult` как ошибку в SPEC.md. | Уточнено: Rust-команда возвращает `Result<TestSlopAudit, String>`, а на клиенте результат типизирован как `TestSlopAuditResult`; поля совпадают 1:1 без runtime-преобразования. |
| **`spec/review/sync_part07.md`** (§3, строки 140–144) | Краткое замечание о разнице названий без анализа wire-протокола. | Добавлен детальный анализ точных типов, контракта и прямого прохождения wire JSON без runtime-трансформации. |
| **`spec/review/sync_part08.md`** (§3, строка 129) | Опечатка в коде: `Result<TestSlopAuditResult, String>`. | Исправлена опечатка в Rust-сигнатуре на `Result<TestSlopAudit, String>`, добавлено разъяснение номинального соответствия с `TestSlopAuditResult`. |

### 3.3. Оставшиеся открытые вопросы
- По данному пункту открытых вопросов нет: контракт и типизация полностью прослежены и согласованы во всей документации.

---

## 4. Контрольная верификация скоупа задачи

- **Затронутые файлы**:
  1. `spec/SPEC.md`
  2. `spec/parts/part03_antigravity_protobuf.md`
  3. `spec/parts/part04_ingestion_claude_cline_cursor.md`
  4. `spec/parts/part07_diagnostics_notifications.md`
  5. `spec/parts/part08_backend_app.md`
  6. `spec/parts/part09_frontend_foundation.md`
  7. `spec/parts/part15_ui_deception_diagnostics.md`
  8. `spec/review/SYNC.md`
  9. `spec/review/sync_part03.md`
  10. `spec/review/sync_part04.md`
  11. `spec/review/sync_part07.md`
  12. `spec/review/sync_part08.md`
  13. `spec/review/sync_part09.md`
  14. `spec/review/TARGETED_FIXES.md` (настоящий документ)
- **Изоляция изменений**:
  - Исходный код проекта (`src/`, `src-tauri/`) **не изменялся**.
  - Никакие другие файлы вне каталога `spec/` не модифицировались.
  - Чужие изменения в рабочем дереве не затрагивались и не включались в индекс.
- **Статус комплекта**:
  Проверены и согласованы **строго три указанных пункта**. Весь комплект документации `spec/` **не объявляется** полностью проверенным (в соответствии с указанием не расширять задачу).
