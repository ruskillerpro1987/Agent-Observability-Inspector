# Отчёт аудита плана реализации для Part 04 (Ingestion: Claude Code, Cline, Roo-Code, Cursor & CoT Synthesizer)

> **Целевой документ аудита**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`  
> **Эталонные источники**:  
> 1. `spec/parts/part04_ingestion_claude_cline_cursor.md`  
> 2. `spec/SPEC.md` (§4.3, §4.4, §4.5, §5.1)  
> 3. `spec/review/part04.md` и `spec/review/sync_part04.md`  
> 4. `spec/review/TARGETED_FIXES.md` (§2)  
> 5. `spec/review/SYNC.md` (§1, §2)  
> 6. Исходный код: `src-tauri/src/lib.rs`, `src-tauri/src/commands/universal.rs`, `src-tauri/src/commands/mod.rs`, `src-tauri/src/adapters/cline/discovery.rs`, `src-tauri/src/adapters/cursor/mod.rs`  
> **Статус**: Аудит завершён. Выявлены критические искажения, потери требований и самовольные допущения плана.

---

## 1. Сводка выявленных проблем в плане

| № | Находка | Категория дефекта | Влияние на архитектуру | Статус решения |
|:---:|---|---|---|:---:|
| **1** | Потеря отдельной IPC-команды `get_roo_sessions` и слияние с `get_cline_sessions` | Потеря требования / Искажение реестра IPC | Нарушение контракта диспетчера Tauri и манифеста прав | Утверждённое требование |
| **2** | Самовольное объявление закрытым решением клиентской TS-обёртки `getClaudeCodeSessions()` | Самовольное допущение вместо открытого вопроса | Ложная фиксация скоупа Фазы 5 без решения пользователя | Открытый вопрос |
| **3** | Игнорирование `busy_timeout = 2000` и `mmap_size = 0` для SQLite `state.vscdb` (Cline/Cursor) | Искажение инварианта INV-01 | Риск блокировок VS Code / Cursor и перерасхода памяти | Утверждённое требование |
| **4** | Самовольное объявление закрытым решением модели событий Б-2 (пары `StepStarted` -> `StepCompleted`) | Архитектурный домысел без утверждения | Ломает трейты адаптеров Part 04 и удваивает поток событий | Открытый вопрос |
| **5** | Искажение назначения и охвата `CotSynthesizer` («для агентов без нативного CoT») | Искажение логики модуля / Потеря Cursor и Roo | Исключение рассуждений Cursor/Roo из семантического анализа | Утверждённое требование |
| **6** | Потеря Roo-Code и ключевых механизмов адаптеров в сводной матрице и описании Фазы 2 | Неполнота описания фазы реализации | Риск потери сканирования 5 IDE, OOM-гардов и предикатов | Утверждённое требование |
| **7** | Искажение состава 34 IPC-команд Tauri в части адаптеров универсальных агентов | Десинхронизация реестра команд | Несоответствие реестра плана фактическому коду `lib.rs` | Утверждённое требование |

---

## 2. Детальный реестр находок и требуемых исправлений

---

### Находка 1: Потеря отдельной IPC-команды `get_roo_sessions` и слияние её с `get_cline_sessions`

- **Точный фрагмент плана**:  
  Раздел 6.2 («Реестр всех 34 IPC-команд Tauri»), строка 436:
  ```markdown
  | 12 | `get_cline_sessions` | Получение сессий Cline / Roo-Code | Фаза 2 / Фаза 4 |
  ```
  *(Команда `get_roo_sessions` полностью отсутствует в реестре команд и в тексте плана)*.

- **Источник**:  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (§6.1, строка 805; §9.5, строка 936):
  ```markdown
  | `get_roo_sessions` | `commands/universal.rs` | нет | `Result<Vec<AgentSession>, String>` | Загрузка до 50 последних сессий Roo-Code. |
  ```
  `spec/SPEC.md` (§5.1, строка 1005):
  ```markdown
  | 8 | `get_roo_sessions` | нет | `Vec<AgentSession>` | `Err(String)` при ошибке чтения globalStorage |
  ```
  Код проекта: `src-tauri/src/commands/universal.rs:14-17`:
  ```rust
  #[tauri::command]
  pub async fn get_roo_sessions() -> Result<Vec<AgentSession>, String> {
      Ok(RooAdapter::load_sessions(50))
  }
  ```
  и регистрация в `src-tauri/src/lib.rs:75`:
  ```rust
  commands::universal::get_cline_sessions,
  commands::universal::get_roo_sessions,
  commands::universal::get_cursor_sessions,
  ```

- **Что неверно**:  
  План слил адаптеры Cline и Roo-Code в одну команду `get_cline_sessions` («Получение сессий Cline / Roo-Code»), полностью потеряв команду `get_roo_sessions`. В действительности Cline и Roo-Code имеют разные каталоги расширений (`saoudrizwan.claude-dev` vs `rooveterinaryinc.roo-cline`), разные переменные окружения (`CLINE_STORAGE_DIR` vs `ROO_STORAGE_DIR`), разные роли агентов (`cline-assistant` vs `roo-coder`) и **две самостоятельные IPC-команды Tauri**, зарегистрированные в `lib.rs:74-75`.

- **Точная замена в плане**:  
  В разделе 6.2 (таблица команд) и в описании Фазы 2 / Фазы 4 разделить вызовы на две независимые команды:
  ```markdown
  | 12 | `get_cline_sessions` | Получение сессий Cline (saoudrizwan.claude-dev) | Фаза 2 / Фаза 4 |
  | 13 | `get_roo_sessions` | Получение сессий Roo-Code (rooveterinaryinc.roo-cline) | Фаза 2 / Фаза 4 |
  | 14 | `get_cursor_sessions` | Получение сессий Cursor Composer | Фаза 2 / Фаза 4 |
  ```

- **Статус решения пользователя**:  
  **Утверждённое требование** кодовой базы и спецификации.

---

### Находка 2: Самовольное объявление закрытым решением клиентской TS-обёртки `getClaudeCodeSessions()`

- **Точный фрагмент плана**:  
  Раздел 1.2 («Неблокирующие вопросы»), пункт 10, строка 76:
  ```markdown
  10. **Симметрия клиентского сервиса IPC (Part 09, Фаза 5)**: Добавление метода `getClaudeCodeSessions()` в `src/services/opencodeIpc.ts` в дополнение к универсальному вызову `getAllSessions()`.
  ```
  Раздел 2 («Каталог устранённых противоречий»), строка 88:
  ```markdown
  | 3 | **Claude Code IPC** | В SYNC.md ошибочно заявлялось, что команды `get_claude_code_sessions` нет в Tauri. | Команда существует, зарегистрирована в диспетчере (всего ровно 34 команды). На фронтенде доступна как напрямую, так и через `getAllSessions`. |
  ```

- **Источник**:  
  `spec/review/TARGETED_FIXES.md` (§2.1–§2.4, строки 55–108):
  > *«§2.4. Оставшиеся открытые вопросы: 1. Симметрия клиентского IPC-сервиса: Требуется ли добавить выделенный метод `getClaudeCodeSessions(): Promise<AgentSession[]>` в `src/services/opencodeIpc.ts` для симметрии с адаптерами Cline, Roo и Cursor, либо текущая архитектура с получением всех сессий через `getAllSessions()` утверждается как окончательная?»*  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (§6.1, строка 803):
  > *«Зарегистрирована в Tauri (`src-tauri/src/lib.rs:77`), вызывается бэкендом в `get_all_sessions`. На фронтенде отдельная TS-обёртка в `opencodeIpc.ts` отсутствует (вызовы объединяются через `getAllSessions`).»*

- **Что неверно**:  
  План самовольно объявил решение о добавлении метода `getClaudeCodeSessions()` в `opencodeIpc.ts` утверждённым. На бэкенде команда `get_claude_code_sessions` реально зарегистрирована (`lib.rs:77`, `commands/mod.rs:45`) и возвращает `Result<Vec<AgentSession>, String>`. Отсутствие отдельной TS-обёртки не ломает функционал, так как фронтенд опрашивает все сессии через `getAllSessions()`. Вопрос добавления отдельного клиентского метода — это **ОТКРЫТЫЙ ВОПРОС симметрии API**, зафиксированный в `TARGETED_FIXES.md` §2.4, а не закрытое директивное решение.

- **Точная замена в плане**:  
  Перенести пункт 10 из раздела 1.2 в блок открытых архитектурных вопросов:
  ```markdown
  #### Вопрос: Необходимость отдельной TS-обёртки getClaudeCodeSessions() в opencodeIpc.ts
  - **Контекст**: Команда бэкенда `get_claude_code_sessions` зарегистрирована в Tauri (`lib.rs:77`) и возвращает `Result<Vec<AgentSession>, String>`, но в коде `opencodeIpc.ts` отдельной функции нет — сессии Claude Code поступают через `getAllSessions()`.
  - **Статус**: Открытый вопрос симметрии клиентского API. Требуется решение пользователя: добавлять ли `getClaudeCodeSessions(): Promise<AgentSession[]>` в `src/services/opencodeIpc.ts` ради единообразия с `getClineSessions`/`getCursorSessions`, либо сохранить текущую архитектуру централизованного опроса через `getAllSessions()`.
  ```

- **Статус решения пользователя**:  
  **Открытый вопрос**, требующий утверждения пользователем.

---

### Находка 3: Игнорирование `busy_timeout = 2000` и `mmap_size = 0` для SQLite `state.vscdb` (Cline/Cursor)

- **Точный фрагмент плана**:  
  Раздел 3 («Архитектурные инварианты системы»), строка 101:
  ```markdown
  - **INV-01 (Zero-Lock SQLite Reads)**: Все подключения к базам агентов используют режим: `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`.
  ```
  Раздел 5, Фаза 1, строка 167:
  ```markdown
  `sqlite_wal.rs`: подключение к SQLite в режиме `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`.
  ```
  *(В описании адаптеров Cline и Cursor в Фазе 2 параметры прагм пропущены)*.

- **Источник**:  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (§2, строка 32, инвариант `INV-01`; §4.3.2, строка 602; §4.4.1, строка 676; §8, строка 883):
  > *«INV-01: Любой доступ к базам данных VS Code / Cursor `state.vscdb` выполняется строго с флагами `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX` и выполнением прагм: `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 2000; read_uncommitted = ON; mmap_size = 0;`.»*  
  `spec/review/sync_part04.md` (§3, таблица 3, строка 103):
  > *«В коде `cline/discovery.rs:177` и `cursor/mod.rs:55` жестко зафиксировано `PRAGMA busy_timeout = 2000;`. Код проекта и Part 04 согласованы (2000 мс).»*  
  `spec/review/SYNC.md` (§2, строка 63, расхождение №21):
  > *«В адаптерах Cline и Cursor в коде установлено `PRAGMA busy_timeout = 2000;`.»*

- **Что неверно**:  
  План унифицировал инвариант INV-01 до `busy_timeout = 3000` для всех баз данных. Для баз VS Code / Cursor `state.vscdb` (в отличие от OpenCode и Antigravity WAL) жестко специфицирован и подтвержден кодом таймаут `busy_timeout = 2000` мс в сочетании с `mmap_size = 0` и флагами `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX`. Это предотвращает длительные зависания инспектора при активной записи расширениями и снижает потребление виртуальной памяти.

- **Точная замена в плане**:  
  В разделе 3 (инвариант INV-01) и в описании Фазы 2 зафиксировать явное разделение:
  ```markdown
  - **INV-01 (Zero-Lock SQLite Reads)**:
    - Для баз OpenCode и Antigravity WAL: `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`.
    - Для баз VS Code / Cursor `state.vscdb` (Cline, Roo-Code, Cursor): открытие строго через `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX` с прагмами `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 2000; read_uncommitted = ON; mmap_size = 0;`.
  ```

- **Статус решения пользователя**:  
  **Утверждённое требование** спецификации Part 04 и существующей кодовой базы.

---

### Находка 4: Самовольное объявление закрытым решением модели событий Б-2 (пары `StepStarted` -> `StepCompleted`)

- **Точный фрагмент плана**:  
  Раздел 1.1 («Блокирующие вопросы»), строки 29–36:
  ```markdown
  #### Вопрос Б-2: Модель полиморфизма событий от адаптеров агентов к шине событий (Адаптеры -> Facade -> Состояние)
  ...
  - **Предлагаемое решение (Рекомендуемое)**:
    Унифицировать выходной интерфейс всех адаптеров: каждый адаптер реализует внутренний маппинг в универсальный поток событий `Vec<AgentEvent>`. Для адаптеров с файловым хранением состояний (Cline/Cursor) генерировать пару `StepStarted` -> `StepCompleted` с привязкой к монотонным HLC-таймстемпам, сохраняя консистентность событийного графа.
  ```

- **Источник**:  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (§2, инвариант `FACADE-01`, строка 40; §4.3.1, строки 580–584; §4.4.1, строки 669–674; §5.2, строки 783–786; §9.5, строки 936–938):
  > *«FACADE-01: Универсальный фасад `universal.rs` обязан транслировать шаги с учетом их реального статуса (`StepStarted` для незавершенных со статусом Running, `StepCompleted` для готовых), поддерживая события `ApiErrorRetry` при наличии ошибок рантайма (решение SPEC.md §11.2.6).»*  
  `spec/review/sync_part04.md` (§2.2, строки 59–66):
  > *«В коде `src-tauri/src/commands/universal.rs:61-65` все полученные StepCard заворачиваются исключительно в AgentEvent::StepCompleted. Решение координатора устраняет ограничение, требуя трансляции StepStarted для незавершённых шагов.»*  
  `spec/review/SYNC.md` (§3.2, строка 83):
  > *«В разделе 11 у каждого из 17 решений и 6 противоречий добавлена пометка «решение координатора, не проверено по коду — утвердить пользователю».»*

- **Что неверно**:  
  1. В спецификации Part 04 адаптеры Cline, Roo-Code и Cursor возвращают `Result<Vec<StepCard>, String>`, а не `Vec<AgentEvent>`. Конвертация в `AgentEvent` происходит в фасаде `commands/universal.rs`.  
  2. Требование `FACADE-01` предписывает маппить шаги по их **реальному текущему статусу** (`Running` $\to$ `StepStarted`, `Completed`/`Failed` $\to$ `StepCompleted`).  
  3. План в вопросе Б-2 самовольно предложил:  
     а) полностью переписать интерфейсы адаптеров Part 04 с возврата `StepCard` на `AgentEvent`;  
     б) принудительно синтезировать **пару событий** `StepStarted` $\to$ `StepCompleted` для каждого шага Cline и Cursor. Для исторических логов это означает генерацию сотен фиктивных `StepStarted` событий с искусственными HLC-таймстемпами и раздувание шины событий в 2 раза.  
  4. Это предложение является **неутверждённым архитектурным вопросом**, требующим решения пользователя, а не директивной основой плана.

- **Точная замена в плане**:  
  Изменить статус Вопроса Б-2, отразив реальное положение дел:
  ```markdown
  #### Вопрос Б-2: Модель полиморфизма событий от адаптеров агентов к шине событий (ОТКРЫТЫЙ ВОПРОС)
  - **Текущий утверждённый контракт Part 04**: Адаптеры Cline, Roo-Code и Cursor возвращают `Result<Vec<StepCard>, String>`. Фасад `universal.rs` упаковывает незавершённые шаги (`status == Running`) в `AgentEvent::StepStarted`, а завершённые — в `AgentEvent::StepCompleted` (инвариант FACADE-01).
  - **Альтернативное предложение**: Унифицировать все адаптеры на возврат `Vec<AgentEvent>` и генерировать синтетическую пару `StepStarted` -> `StepCompleted` для каждого завершённого шага файловых адаптеров.
  - **Статус**: Архитектурный вопрос открыт. Требуется утверждение пользователя: сохранять ли возврат StepCard с маппингом реального статуса в universal.rs (минимальные изменения, нет синтетических событий), либо переводить все адаптеры на нативный AgentEvent с генерацией пар StepStarted -> StepCompleted.
  ```

- **Статус решения пользователя**:  
  **Открытый архитектурный вопрос** (требует утверждения пользователем).

---

### Находка 5: Искажение назначения и охвата Tier-1 CoT Synthesizer (`cot_synthesizer.rs`)

- **Точный фрагмент плана**:  
  Раздел 1.2 («Неблокирующие вопросы»), пункт 4, строка 70:
  ```markdown
  4. **Синтезатор CoT для Claude Code и Cline (Part 04, Фаза 2)**: Вызов `CotSynthesizer::synthesize()` для блоков `thinking` и `reasoning` для формирования полей `human_thought_ru` и `intent_action_ru`.
  ```
  Раздел 5, Фаза 2 («Multi-Agent Ingestion Adapters»), пункт 3, строка 219:
  ```markdown
  - `cot_synthesizer.rs`: генерация структурированных мыслей CoT (`human_thought_ru`, `intent_action_ru`) для агентов без нативного CoT.
  ```

- **Источник**:  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (§1, строки 16, 22; §2, инвариант `COT-01`, строка 37; §4.1, строки 314–403; §4.4.3, строка 722; §9.1, §9.4):
  > *«COT-01: Все адаптеры (Claude Code, Cline, Roo-Code, Cursor) обязаны вызывать `CotSynthesizer::synthesize()` для всех рассуждений модели, заполняя `human_thought_ru`, `intent_action_ru` и `structured_context` (решение SPEC.md §11.1.5, §10.2.12).»*  
  > *«Модуль спроектирован как общий сервис для всех адаптеров кодовой базы: он обязан вызываться при обработке мыслей модели во всех адаптерах (Claude Code, Cline, Roo-Code, Cursor, OpenCode, Antigravity).»*  
  `spec/SPEC.md` (§10.2.12, §11.1.5).

- **Что неверно**:  
  1. **Искажение назначения**: Формулировка «генерация мыслей для агентов без нативного CoT» полностью искажает суть модуля. `CotSynthesizer` ничего не генерирует и не придумывает для агентов, у которых нет мыслей. Это детерминированный анализатор и нормализатор **фактических сырых мыслей модели** (`thinking`, `reasoning`, размышления ассистента): он срезает псевдо-заголовки (`Thought: [Step 12]`), нормализует склейки путей файлов (`RE_PATH_BOUNDARY`), дедуплицирует сущности (`entities`) и классифицирует намерение на русском языке (`intent_action_ru`).  
  2. **Потеря Cursor Composer и Roo-Code**: План упомянул только Claude Code и Cline. Однако Cursor Composer (пузыри размышлений ассистента в `composer_to_step_cards`, §4.4.3 строка 722) и Roo-Code (сообщения `reasoning`) также обязаны передавать текст в `CotSynthesizer::synthesize()`. Модуль является общесистемным сервисом для всех 6 адаптеров кодовой базы (`COT-01`).

- **Точная замена в плане**:  
  Скорректировать описание в Фазе 2 и пункте 4 раздела 1.2:
  ```markdown
  - `cot_synthesizer.rs`: детерминированный (< 1 мс) семантический анализатор и нормализатор сырых рассуждений модели (очистка от псевдо-заголовков шагов, исправление склеек путей файлов, извлечение до 8 сущностей в бэктиках, классификация интента по 8 категориям). Обязательно вызывается для рассуждений во всех адаптерах: Claude Code (`thinking`), Cline и Roo-Code (`reasoning`), Cursor (`assistant bubbles`), OpenCode и Antigravity (инвариант COT-01).
  ```

- **Статус решения пользователя**:  
  **Утверждённое требование** спецификации (`COT-01`, SPEC.md §10.2.12, §11.1.5).

---

### Находка 6: Потеря Roo-Code и ключевых механизмов адаптеров в сводной матрице и описании Фазы 2

- **Точный фрагмент плана**:  
  Раздел 6.1 («Покрытие частей спецификации»), строка 401:
  ```markdown
  | **Part 04** | Ingestion Adapters: Claude, Cline, Cursor | Фаза 2 | 15 | Claude 2-Pass JSONL, Cline JSON Auto-Repair, Cursor SQLite, CoT Synthesizer |
  ```
  Раздел 5, Фаза 2, строки 215–219:
  ```markdown
  3. **Адаптеры Claude Code, Cline, Roo-Code, Cursor** (`src-tauri/src/adapters/`):
     - `claude_code/`: двухпроходный парсер JSONL с дедупликацией UUID (last-wins), 3-уровневой дедупликацией токенов (L0, L1, L2), сборкой unified diff из `structuredPatch` и защитой от переполнения памяти при удалении `originalFile`.
     - `cline/`: парсинг потокового `ui_messages.json` с отказоустойчивым восстановлением фрагментированного JSON.
     - `cursor/`: извлечение сессий и сообщений из баз SQLite `state.vscdb`.
     - `cot_synthesizer.rs`: генерация структурированных мыслей CoT (`human_thought_ru`, `intent_action_ru`) для агентов без нативного CoT.
  ```

- **Источник**:  
  `spec/parts/part04_ingestion_claude_cline_cursor.md` (заголовок документа; §1, строки 18–22; §2, инварианты `STATUS-01`, `CURSOR-01`, `MEM-01`, `SEC-01`, `UTF8-01`; §4.3.2; §4.4.1; §4.4.3; §9), `spec/SPEC.md` (§4.3, §4.4, §4.5).

- **Что неверно**:  
  1. В названии части в Таблице 6.1 плана потеряно семейство агентов **Roo-Code** (полное название: *Claude Code, Cline, Roo-Code, Cursor*).  
  2. В описании адаптера `cline/` опущены ключевые проектные механизмы:
     - поиск `globalStorage` по 5 средам IDE (`Code`, `Code - Insiders`, `VSCodium`, `Windsurf`, `Cursor`);
     - извлечение метаданных и токенов из таблицы `ItemTable` базы `state.vscdb` (ключ `{ext_id}.taskHistory`);
     - суммирование токенов из сообщений `api_req_finished`;
     - инвариант `STATUS-01`: строгая синхронизация статуса `ToolCallRecord` со статусом `StepCard` (`Running` только при `partial == true`, запрет вечного `Running` для завершённых команд `say: command`).  
  3. В описании адаптера `cursor/` опущены:
     - чтение альтернативного ключа `'workbench.panel.composermessages.composers'` в `ItemTable`;
     - побайтовое процентное декодирование URI путей воркспейсов (`decode_workspace_uri`);
     - эвристический расчет токенов `(char_count / 4).max(100)` с разбиением 75% input / 25% output;
     - синтетические временные метки `base_ts + (seq * 100)` для обеспечения причинно-следственной монотонности (INV-06);
     - инвариант `CURSOR-01`: строгий предикат `is_cursor_task` с проверкой кэша задач или префиксов `'cursor_'` / `'comp_'` (устранение ложных срабатываний по наличию папки `workspaceStorage`).  
  4. В описании `claude_code/` опущены:
     - безопасное чтение `<persisted-output>` через seek (4 КБ head + 16 КБ tail) с проверкой подстроки `/tool-results/` (SEC-01, MEM-01);
     - ограничение синтеза all-additions diff для создаваемых файлов лимитом `MAX_CREATED_FILE_PATCH_LINES = 2000`;
     - char-safe усечение заголовков сессий (> 60 $\to$ 57 + `...`) по границам символов UTF-8 (`UTF8-01`).

- **Точная замена в плане**:  
  Дополнить пункт 3 Фазы 2 исчерпывающим перечнем архитектурных механизмов адаптеров Part 04:
  ```markdown
  3. **Адаптеры Claude Code, Cline, Roo-Code, Cursor** (`src-tauri/src/adapters/`):
     - `claude_code/`: двухпроходный парсер JSONL с дедупликацией UUID (last-wins), отслеживанием `reparented_uuids`, 3-уровневой дедупликацией токенов по `message.id`, синтезом unified diff из `structuredPatch` и all-additions diff (до 2000 строк), удалением `originalFile` для защиты от OOM (MEM-01), безопасным частичным чтением `<persisted-output>` (seek 4 КБ head + 16 КБ tail с изоляцией `/tool-results/`, SEC-01), отсечением сервисных сообщений гарнисса (`isMeta: true`), распознаванием exit-кодов CLI и char-safe усечением заголовков сессий (UTF8-01).
     - `cline/` (Cline & Roo-Code): потоковый парсер `parse_ui_messages_resilient` с обратным поиском `}` и замыканием `]`; сканирование каталогов `globalStorage` для 5 IDE (`Code`, `Insiders`, `VSCodium`, `Windsurf`, `Cursor`); чтение истории задач и токенов из SQLite `state.vscdb` (`ItemTable`) через Zero-Lock прагмы (`busy_timeout = 2000; mmap_size = 0;`); суммирование токенов из `api_req_finished`; строгая синхронизация статуса `ToolCallRecord` со статусом `StepCard` (инвариант STATUS-01); специализация ролей `cline-assistant` и `roo-coder`.
     - `cursor/`: обнаружение воркспейсов `workspaceStorage`, побайтовое процентное декодирование URI путей (`decode_workspace_uri`), Zero-Lock чтение сессий Composer из `state.vscdb` по ключам `'composer.composerData'` и `'workbench.panel.composermessages.composers'`; эвристическая оценка токенов `(char_count / 4).max(100)` (75% input / 25% output); синтетические монотонные таймстемпы `base_ts + (seq * 100)` (INV-06); строгий предикат `is_cursor_task` по кэшу задач или префиксу `'cursor_'` / `'comp_'` (CURSOR-01).
     - `cot_synthesizer.rs`: высокоскоростной (< 1 мс) детерминированный движок семантического анализа и структурирования мыслей модели для всех адаптеров (COT-01).
  ```

- **Статус решения пользователя**:  
  **Утверждённое требование** спецификации Part 04.

---

### Находка 7: Искажение состава 34 IPC-команд Tauri в части универсальных адаптеров

- **Точный фрагмент плана**:  
  Раздел 6.2 («Реестр всех 34 IPC-команд Tauri»), строки 423–459:  
  План приводит искусственно скомпонованную таблицу из 34 команд, где команды универсальных адаптеров искажены:
  - объединена строка Cline и Roo-Code (`get_cline_sessions`);
  - добавлены фиктивные команды (`get_sessions`, `get_session_details`, `get_antigravity_session_details`, `scrub_timetravel_state`, `get_deception_layer_details`, `evaluate_step_deception`, `focus_window`, `reset_session_state`);
  - потеряны реальные зарегистрированные в коде команды адаптеров и системы (`get_roo_sessions`, `get_opencode_db_status`, `get_antigravity_db_status`, `get_tray_badge_status`, `simulate_stagnation_alert`, `get_blast_radius_matrix`).

- **Источник**:  
  `src-tauri/src/lib.rs:54-89` (исходный диспетчер `tauri::generate_handler!`), `src-tauri/src/commands/universal.rs:9-22`, `spec/SPEC.md` (§5.1), `spec/parts/part04_ingestion_claude_cline_cursor.md` (§6.1).

- **Что неверно**:  
  План подогнал состав команд под число 34 за счёт выбрасывания реальных зарегистрированных команд адаптеров Part 04 (`get_roo_sessions`). В коде `src-tauri/src/lib.rs` зарегистрировано ровно 34 команды, и среди них для Part 04 присутствуют **строго 4 выделенные команды**:
  1. `commands::get_claude_code_sessions` (`lib.rs:77`, `commands/mod.rs:45`)
  2. `commands::universal::get_cline_sessions` (`lib.rs:74`, `commands/universal.rs:10`)
  3. `commands::universal::get_roo_sessions` (`lib.rs:75`, `commands/universal.rs:15`)
  4. `commands::universal::get_cursor_sessions` (`lib.rs:76`, `commands/universal.rs:20`)
  а также универсальный агрегатор `commands::get_all_sessions` (`lib.rs:61`).

- **Точная замена в плане**:  
  Синхронизировать реестр команд плана в части адаптеров Part 04 строго по `src-tauri/src/lib.rs` и `part04_ingestion_claude_cline_cursor.md` §6.1:
  ```markdown
  | № | Имя команды Tauri | Модуль бэкенда | Возвращаемый тип | Назначение |
  |:---:|---|---|---|---|
  | 1 | `get_claude_code_sessions` | `commands/mod.rs` | `Result<Vec<AgentSession>, String>` | Сессии Claude Code (до 50 последних) |
  | 2 | `get_cline_sessions` | `commands/universal.rs` | `Result<Vec<AgentSession>, String>` | Сессии Cline (до 50 последних) |
  | 3 | `get_roo_sessions` | `commands/universal.rs` | `Result<Vec<AgentSession>, String>` | Сессии Roo-Code (до 50 последних) |
  | 4 | `get_cursor_sessions` | `commands/universal.rs` | `Result<Vec<AgentSession>, String>` | Сессии Cursor Composer (до 50 последних) |
  | 5 | `get_all_sessions` | `commands/mod.rs` | `Result<AllSessionsResult, String>` | Объединенный реестр сессий всех агентов |
  ```

- **Статус решения пользователя**:  
  **Утверждённое требование** кодовой базы (`src-tauri/src/lib.rs`).

---

## 3. Чеклист для обновления плана реализации (`implementation_plan.md`)

Перед переходом к фазе написания кода в `implementation_plan.md` необходимо внести следующие правки:

- [ ] **1. Реестр команд (Раздел 6.2)**: Восстановить `get_roo_sessions` как отдельную IPC-команду, устранив слияние с `get_cline_sessions`.
- [ ] **2. Клиентский IPC (Раздел 1.2)**: Перевести добавление обёртки `getClaudeCodeSessions()` в `opencodeIpc.ts` из утверждённого статуса в **открытый вопрос** симметрии API.
- [ ] **3. Инвариант INV-01 (Разделы 3 и 5.1)**: Зафиксировать дифференциацию прагм: `busy_timeout = 2000` и `mmap_size = 0` для `state.vscdb` (Cline, Roo-Code, Cursor) vs `busy_timeout = 3000` для OpenCode и Antigravity WAL.
- [ ] **4. Вопрос Б-2 (Раздел 1.1)**: Снять статус «рекомендуемого решения» с генерации пар `StepStarted` -> `StepCompleted` для Cline/Cursor и изменения трейтов адаптеров; оформить как **открытый архитектурный вопрос**, ожидающий явного решения пользователя.
- [ ] **5. Роль `CotSynthesizer` (Разделы 1.2 и 5.2)**: Исправить формулировку назначения модуля с «генерации мыслей для агентов без нативного CoT» на «семантический анализатор и нормализатор сырых мыслей модели»; явно включить Cursor Composer и Roo-Code в охват модуля (`COT-01`).
- [ ] **6. Описание Фазы 2 (Разделы 5.2 и 6.1)**: Включить Roo-Code в заголовок Part 04; дополнить описание адаптеров механизмами сканирования 5 IDE, синхронизации статусов `STATUS-01`, процентного декодирования URI воркспейсов, эвристики токенов 75/25, предикатом `is_cursor_task` и защитой от OOM (`originalFile`, seek 4 КБ + 16 КБ для `<persisted-output>`).
- [ ] **7. Реестр 34 команд Tauri (Раздел 6.2)**: Привести список команд в полное соответствие с диспетчером `src-tauri/src/lib.rs`.
