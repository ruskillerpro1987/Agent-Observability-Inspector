# ТЗ: шаг 5.2-A — телеметрия модели: токены, модели, сжатие контекста, запуски агента

Автор: внешний верификатор, 2026-11-13. Шаг разбит: **5.2-A** (это ТЗ) — данные: разбор, выдача в окно программы (IPC) и в консольный аудит; **5.2-B** (отдельное ТЗ позже) — показ в окне программы (шапка сессии).

Цель: по базе сессии честно показать, какая модель работала, сколько токенов потрачено (точные числа из ответа модели), когда сжимался контекст (оценка Antigravity) и чем закончился каждый запуск агента. Модель не угадывается: показывается только то, что записано в базе.

Порядок ролей — новый (PROJECT_RULES §4): tester-сессия пишет тесты и заготовки, не коммитит; builder-сессия коммитит orchestrator → tester (красный прогон) → builder. Приёмка — `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 0. Источник формата (проверено верификатором)

Таблицы `gen_metadata` и `executor_metadata` базы сессии уже читаются (`engine/db_reader.rs`: `RawGenMetadataRow`, `RawExecutorMetadataRow`), но не разбираются. Формат — protobuf; номера полей взяты из описаний сообщений внутри Antigravity IDE (`resources/app/out/jetskiAgent/main.js`), имена ниже — оттуда же. Проверено на 22 базах сессий (Gemini 3.8 Flash и Gemini 4 Hydrogen).

Строка `gen_metadata.data` = `CortexStepGeneratorMetadata` (один вызов модели):
- 1 `chat_model` (сообщение `ChatModelMetadata`);
- 2 `step_indices` (uint32, repeated: может быть упакован — тип провода 2, или по одному — тип 0; поддержать оба);
- 4 `execution_id` (string);
- 5 `error` (string).

`ChatModelMetadata`:
- 3 `model` (enum, число);
- 4 `usage` (сообщение `ModelUsageStats`);
- 9 `chat_start_metadata` (сообщение `ChatStartMetadata`; из него нужно только поле 10 `context_window_metadata`);
- 11 `time_to_first_token` и 12 `streaming_duration` (`google.protobuf.Duration`: 1 seconds, 2 nanos);
- 14 `retries` (uint32);
- 19 `response_model` (string, например `gemini-3.8-flash-n`);
- 21 `model_display_name` (string, например `Gemini 4 Hydrogen (High)`; в старых базах его нет).

`ModelUsageStats` — **точные** числа от модели:
- 2 `input_tokens`;
- 3 `output_tokens`;
- 4 `cache_write_tokens`;
- 5 `cache_read_tokens`;
- 9 `thinking_output_tokens`;
- 10 `response_output_tokens`.

Отсутствующее числовое поле = 0 (правило proto3).

`ContextWindowMetadata` — **оценка** Antigravity:
- 1 `estimated_tokens_used`;
- 2 `truncation_reason` (0 нет, 1 `PROMPT_CACHE_TTL_EXPIRED`, 2 `MAX_TOKEN_LIMIT` — сжатие контекста);
- 4 `max_context_tokens`.

Строка `executor_metadata.data` = `ExecutorMetadata` (один запуск агента от сообщения пользователя до остановки):
- 1 `termination_reason` (enum);
- 2 `num_generator_invocations`;
- 3 `last_step_idx`;
- 12 `execution_error` (string).

Имена значений `termination_reason` — в фикстуре (`enums.termination_reason`).

Все остальные поля на всех уровнях пропускаются (в настоящих строках их много, включая вложенные сообщения на сотни КБ). Для разбора использовать существующий `engine/proto_wire.rs`.

## 1. Rust: `src-tauri/src/engine/telemetry.rs` (новый) и выдача

### 1.1 Типы (контракт; serde, имена полей в JSON — как ниже)
```rust
pub struct TokenUsage { pub input_tokens: u64, pub output_tokens: u64, pub cache_read_tokens: u64,
    pub cache_write_tokens: u64, pub thinking_output_tokens: u64, pub response_output_tokens: u64 }
pub struct ContextWindow { pub estimated_tokens_used: i64, pub max_context_tokens: i64, pub truncation_reason: i64 }
pub struct ModelIdentity { pub display_name: Option<String>, pub response_model: Option<String>,
    pub model_enum: Option<i64>, pub label: String }
pub struct ModelCall { pub gen_idx: i64, pub step_indices: Vec<u32>, pub model: ModelIdentity,
    pub usage: Option<TokenUsage>, pub context: Option<ContextWindow>,
    pub time_to_first_token_ms: Option<u64>, pub streaming_duration_ms: Option<u64>,
    pub retries: u32, pub error: Option<String> }
pub struct ExecutionRun { pub exec_idx: i64, pub termination_reason: i64, pub termination_name: String,
    pub generator_invocations: i64, pub last_step_idx: i64, pub execution_error: Option<String> }
pub struct ModelSummary { pub label: String, pub calls: u64, pub usage: TokenUsage }
pub struct ContextEvent { pub gen_idx: i64, pub step_indices: Vec<u32>, pub truncation_reason: i64,
    pub estimated_tokens_used: i64 }
pub struct UndecodedRow { pub table: String, pub idx: i64, pub reason: String }
pub struct SessionTelemetry { pub calls: Vec<ModelCall>, pub executions: Vec<ExecutionRun>,
    pub models: Vec<ModelSummary>, pub totals: TokenUsage, pub calls_with_usage: u64,
    pub compactions: Vec<ContextEvent>, pub undecoded: Vec<UndecodedRow> }
```
Derive: `Serialize, Deserialize, Debug, Clone, PartialEq, Eq`; `TokenUsage` ещё `Default`.

### 1.2 Функции
- `pub fn decode_generator_row(idx: i64, data: Option<&[u8]>) -> Result<ModelCall, String>`.
- `pub fn decode_executor_row(idx: i64, data: Option<&[u8]>) -> Result<ExecutionRun, String>`.
- `pub fn build_session_telemetry(gen: &[RawGenMetadataRow], exec: &[RawExecutorMetadataRow]) -> SessionTelemetry`.

### 1.3 Правила
1. **Модель без угадывания.**
   - `label` — первое непустое из: `display_name`; `response_model`; `unknown model (enum N)`, если есть `model_enum`; иначе `unknown model`.
   - Число `model_enum` в имя модели не переводится.
2. **Длительность.** `ms = seconds*1000 + nanos/1_000_000` (целочисленно). Поля Duration нет → `None`.
3. **Ошибки строки — громко, но без падения сессии.** Строка попадает в `undecoded` (`table` = `"gen_metadata"` / `"executor_metadata"`, `idx`, `reason` — непустая причина), остальные строки разбираются, сессия загружается. Это происходит, если:
   - `data` = NULL;
   - байты не разбираются как protobuf;
   - у строки `gen_metadata` нет поля 1;
   - у известного поля неверный тип провода (например, `usage` пришёл числом).

   Паника запрещена.
4. **`usage`.** Если в `chat_model` нет поля 4 → `usage: None`. Такой вызов есть в `calls`, но не входит в `totals` и `calls_with_usage`.
5. **Порядок и группировка.**
   - `calls` и `executions` — в порядке `idx`.
   - `models` — группировка по `label` в порядке первого появления: число вызовов и сумма `usage` по вызовам с `usage`.
   - `totals` — сумма `usage` по всем вызовам.
6. **`compactions`** — вызовы с `context.truncation_reason != 0`, в порядке `idx`.
7. **`termination_name`** — имя из таблицы `enums.termination_reason` фикстуры; неизвестное число N → `UNKNOWN(N)`.
8. **Выдача.**
   - `SessionDetailsDto` получает поле `telemetry: SessionTelemetry`. Его заполняют обе загрузки: `load_session_details_from_roots` и `open_session_db_from_path`.
   - `aoi_dump` выводит его автоматически (тот же DTO).
   - `pub mod telemetry;` — в `engine/mod.rs`.

## 2. TypeScript

1. **`src/types/telemetry.ts`** (новый) — те же типы, поля в snake_case, `Option` → `| null`, u64/i64 → `number`. В `src/types/sessions.ts` `SessionDetails` получает **необязательное** поле `telemetry?: SessionTelemetry`. Rust присылает его всегда, но старые тесты и данные из `--steps-json` строят `SessionDetails` без него. Код, который его читает, обязан обрабатывать отсутствие явно, а не подставлять нули.
2. **`src/analysis/telemetryReport.ts`** (новый) — `formatTelemetryMarkdown(t: SessionTelemetry): string`. Раздел начинается строкой `## Модели и токены`. В нём:
   - для каждой модели строка с `label` и числом вызовов;
   - итоги — вход, из кэша, запись в кэш, выход (размышления / ответ) — точными числами без округления;
   - строка про контекст: последний `estimated_tokens_used` / `max_context_tokens` со словом «оценка»;
   - сжатия контекста: номера шагов и причина (`MAX_TOKEN_LIMIT` → «лимит токенов», `PROMPT_CACHE_TTL_EXPIRED` → «истёк кэш») или «сжатий контекста не было»;
   - запуски агента: номер, `termination_name`, `last_step_idx`, `execution_error`, если есть;
   - вызовы с `error`: номер и текст;
   - если `undecoded` не пуст — строка «Не разобрано строк телеметрии: N» и список `table#idx: reason`.
3. **Консольный аудит** (`auditCli.ts`, `scripts/aoi_audit.mjs`):
   - параметр `--telemetry` (в справке);
   - `aoi_audit.mjs` передаёт `telemetry` из JSON (`aoi_dump` или `--steps-json`, если там объект с `telemetry`) в `runAuditCli` (`RunAuditCliInput.telemetry?: SessionTelemetry | null`);
   - с `--telemetry`:
     - md — раздел из п.2.2 в отчёте;
     - json — ключ `telemetry`, равный полученному объекту без изменений;
     - нет данных телеметрии (`--steps-json` с массивом шагов или объект без `telemetry`) → код 66 и сообщение со словом «телеметр»;
     - `undecoded` не пуст → итоговый код выхода не ниже 1 («аудит неполный»);
   - без `--telemetry` вывод и коды выхода прежние.
4. **Текст ошибки разбора.** Исключение в `runAuditCli`:
   - без `--repo` — сообщение «Ошибка разбора шагов сессии: …», код 66;
   - с `--repo` — прежнее «Ошибка при сверке с репозиторием: …».

   Сейчас `--steps-json` с содержимым `[null]` без `--repo` даёт неверное «Ошибка при сверке с репозиторием» (проверено верификатором).

## 3. Фикстуры (верификатор, уже в проекте)
`tests/fixtures/telemetry/telemetry_rows.json`:
- **`gen_metadata`** — 7 настоящих урезанных строк:
  - Hydrogen без `cache_read`;
  - Hydrogen со шагами 8–14;
  - сжатие контекста (59203904 #45, внутри большой вложенный `token_breakdown`, его надо пропустить);
  - смена модели `-p` → `-n` (7423b335 #28, #29; #29 тоже сжатие);
  - строка с `error` (ad874d40 #80);
  - строка без `display_name` (7363ff4a #0).
- **`executor_metadata`** — 3 строки, в том числе `USER_CANCELED` (ad874d40 #6: эту сессию прервал пользователь).
- **`enums`** — имена значений.
- **`fixture_db_7363ff4a`** — ожидаемые итоги по базе `tests/fixtures/antigravity/7363ff4a-…db`.

У каждой строки `origin` (сессия, idx, размер и SHA-256 исходной строки) и `expected` (независимый разбор).

Фикстуру не менять. Ожидаемые значения в тестах брать из неё, а не из вывода кода.

## 4. Тесты (пишет tester; не меньше перечисленного)

**Rust** (`src-tauri/tests/telemetry_test.rs`):
- каждая строка фикстуры → все поля равны `expected`;
- `step_indices` упакованные и по одному;
- длительность только из seconds и только из nanos;
- правила `label` (4 случая);
- 5 случаев `undecoded` из п.1.3.3 (свои байты — с пометкой `SYNTHETIC-FIXTURE`), при этом соседние строки разобраны;
- `UNKNOWN(N)`;
- группировка моделей и `compactions` на строках 7423b335 #28/#29 и 59203904 #45;
- `calls_with_usage` без вызова без `usage`;
- база 7363ff4a через `read_session_db` + `build_session_telemetry`, через `open_session_db_from_path(...).telemetry` и через вывод `aoi_dump` — равны `fixture_db_7363ff4a`.

**TS:**
- контракт ключей (`telemetry` в `SessionDetails`, ключи всех новых типов);
- `formatTelemetryMarkdown` на объектах, построенных из `expected` фикстуры: каждая строка п.2.2, числа без округления, «оценка», обе причины сжатия, «не было»;
- CLI:
  - разбор `--telemetry`;
  - md и json с `telemetry`;
  - без `--telemetry` раздела нет;
  - код 66 без данных;
  - код ≥ 1 при `undecoded`;
  - текст ошибки п.2.4 с `--repo` и без.

Тесты верификатора, фиксирующие точный список полей `SessionDetails`, верификатор уже обновил сам (ключ `telemetry`, с комментарием «Шаг 5.2-A (верификатор)»): `details_json_shape_has_exact_keys` в `src-tauri/tests/session_ipc_test.rs`, `o6_json_shape_has_exact_keys_and_roundtrips` в `src-tauri/tests/open_db_test.rs`, C7 в `tests/sessions_contract.test.ts`. Тесты верификатора tester не меняет. Если найдётся другой такой тест, остановись и спроси.

**Заготовки** (tester, каждая изменённая заготовка содержит строку `CONTRACT-STUB`; функции падают с «not implemented»):
- `engine/telemetry.rs` — типы полностью, функции падают;
- `engine/mod.rs`;
- `session_ipc.rs` — поле в DTO и вызов `build_session_telemetry`;
- `src/types/telemetry.ts`, `src/types/sessions.ts`;
- `src/analysis/telemetryReport.ts` — функция бросает «not implemented»;
- `src/analysis/auditCli.ts` — только типы `CliArgs.telemetry?` и `RunAuditCliInput.telemetry?`.

Builder убирает все маркеры.

## 5. Тест верификатора к правке правил
`tests/verify_task_rules2_extra.test.ts` (уже в проекте) коммитится в коммите `Role: tester` этого шага (PROJECT_RULES §8).

## 6. Доказательства (builder)
- Красный прогон полного набора на коммите тестов (`npm test`, `cargo test`) через evidence.
- Гейты на последнем коммите с кодом: `npm test`, `npm run typecheck`, `npm run build`, `cargo test`, `cargo fmt --check`, `cargo clippy -D warnings`.
- Мутации — по DoD п.4 на каждый изменённый файл с логикой (`telemetry.rs`, `session_ipc.rs`, `telemetryReport.ts`, `auditCli.ts`, `aoi_audit.mjs`).
- `verify_task --base <BASE>` без `--solo` → TASK DONE.
