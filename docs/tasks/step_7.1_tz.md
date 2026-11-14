# ТЗ: шаг 7.1 — данные для окна: коды выхода и сводка сессий

Автор: внешний верификатор, 2026-11-13.

Шаг готовит данные для следующего шага 7.2 «удобство окна». Само окно в этом шаге не меняется.

1. **Коды выхода.**
   - Декодер `src-tauri/src/engine/step_decoder.rs` знает только старый вид результата `run_command`: `"\nThe command exited with code N."`.
   - Модели последних версий пишут иначе:
     - `"Command exited with code N."`;
     - с уведомлением об обрезке вывода перед этой строкой;
     - с 13.11.2026 — ещё и со строками `Created At: …` / `Completed At: …` сверху.
   - Верификатор проверил 698 результатов `run_command` из 32 сессий: код теряется у 682 (после правила G коды есть у 695, без кода — только 3 ошибки шага). Окно (ворота, лента, инспектор, находки) пишет «код неизвестен».
   - Консольный аудит (`parseExitCodeFromText` в `src/analysis/audit.ts`) понимает обрезку, но не понимает строки `Created At`/`Completed At`. Поэтому в свежих сессиях он тоже теряет коды.
2. **Сводка сессий.** Сейчас список в окне — это голые id. У Antigravity есть своя сводка `~/.gemini/antigravity/conversation_summaries.db`, таблица `conversation_summaries`: название, число шагов, время, проект, имя агента. Шаг добавляет чтение этой сводки в список сессий, только на чтение.

Не входит в шаг: изменения окна (`src/components/**`), поиск и сортировка списка — это 7.2.

Порядок ролей — как в 6.1 и 6.2 (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 1. Коды выхода: общее правило G

Одно правило для Rust (`parse_run_command_exit`) и TypeScript (`parseExitCodeFromText`). Сигнатуры не меняются.

Вход — текст результата `run_command`. В TypeScript он сначала проходит через `stripAnsi`, как сейчас.

1. **Уведомление об обрезке.** Если текст начинается (с позиции 0) с `The tool's output was truncated`:
   - уведомление заканчивается после первого вхождения `truncated:`, за которым сразу идёт `\n`, `\r\n` или конец текста. Перевод строки входит в уведомление;
   - если такого вхождения нет, уведомление — это первая строка вместе с её `\n`;
   - если в тексте нет `\n` вообще, кода нет.

   Дальше разбирается остаток после уведомления. Без уведомления разбирается весь текст.
2. **Строки.** Остаток делится по `\n`. У каждой строки отрезается один завершающий `\r`, если он есть.
3. **Пропуск.** По порядку пропускаются:
   - пустые строки: после отрезания `\r` строка пустая или состоит только из пробелов и табуляций (правка верификатора 1: так уже требует старый тест K7 в `auditRealData.test.ts`);
   - строки, начинающиеся с `Created At: ` или `Completed At: `.
4. **Строка кода L** — первая непропущенная строка.
   - Если строк не осталось — кода нет.
   - Если L начинается с `Command exited with code ` или `The command exited with code ` (регистр и пробелы — ровно так), хвост после префикса должен целиком совпадать с `-?[0-9]+\.`, а число — помещаться в i32.
     - Да → код = число (ведущие нули допустимы: `007.` → 7).
     - Нет → **битая строка кода**:
       - Rust: `Err(StepDecoderError::InvalidExitCode { step_idx, call_id, raw_line: L })`, где L — без `\r`;
       - TypeScript: `null`.
   - Иначе — кода нет. Rust: `Ok(CommandExitStatus::MissingExitCode)`; TypeScript: `null`.

Отличия от нынешнего поведения:
- Rust теперь принимает новый вид, обрезку, строки `Created At`/`Completed At` и пустые строки перед кодом.
  - `"The command exited with code 0.\n"` (без ведущего `\n`) и `"\n\nThe command exited with code 0.\n"` теперь дают код 0, а не «кода нет».
  - Старые проверки в `src-tauri/tests/step_decoder_steps_test.rs` (`parse_run_command_exit_cases`) tester правит под правило G.
- TypeScript теперь пропускает строки `Created At`/`Completed At`. Он строже к виду строки:
  - отступ перед `Command`, двойной пробел, текст после точки (`5.x`), число вне i32 → `null`.

**Общая таблица случаев:** `tests/fixtures/exit_codes/exit_cases.json`. Файл кладёт верификатор, агент его не меняет.
- Формат: `{ "_comment", "cases": [{ name, text, expect, raw_line? }] }`. `expect` — число, `null` или `"invalid"` (тогда есть `raw_line`).
- Случаи `real_*` — настоящие начала результатов из сессий агента. Все четыре вида и ошибки шага.

Обе реализации обязаны совпасть со всей таблицей:
- Rust: число → `Ok(ExitCode(n))`, `null` → `Ok(MissingExitCode)`, `"invalid"` → `Err(InvalidExitCode{ raw_line })`;
- TypeScript: число → число, `null` и `"invalid"` → `null`.

## 2. Сводка сессий

### 2.1 Модуль `src-tauri/src/engine/summaries.rs` (новый)

```rust
pub const SUMMARIES_FILE_NAME: &str = "conversation_summaries.db";

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ConversationInfo {
    pub title: String,
    pub preview: String,
    pub step_count: i64,
    pub last_modified_unix_ms: i64,
    pub workspace_uris: Vec<String>,
    pub agent_name: String,
    pub parent_conversation_id: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SummaryRowProblem { pub conversation_id: String, pub detail: String }

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ConversationSummaries {
    pub by_id: BTreeMap<String, ConversationInfo>,
    pub row_problems: Vec<SummaryRowProblem>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SummariesError {
    Io { path: String, detail: String },
    Db { path: String, detail: String },
}
// impl Display: Io → "summaries io error at {path}: {detail}", Db → "summaries db error at {path}: {detail}"

pub fn parse_summary_time(s: &str) -> Option<i64>;
pub fn parse_workspace_uris(s: &str) -> Option<Vec<String>>;
pub fn read_conversation_summaries(path: &Path) -> Result<Option<ConversationSummaries>, SummariesError>;
```

**`parse_summary_time`** — время из сводки в миллисекунды Unix (UTC).
- Вид: `YYYY-MM-DD` + (`' '` или `'T'`) + `HH:MM:SS` + необязательно (`.` и от 1 до 9 цифр) + смещение (`Z`, или `+HH:MM`, или `-HH:MM`). Больше ничего: ни пробелов по краям, ни лишних символов.
- Год — ровно 4 цифры. Месяц 1–12. День от 1 до числа дней в месяце, с учётом високосных лет: делится на 4 и не на 100, или делится на 400. Часы 0–23, минуты 0–59, секунды 0–59. Часы смещения 0–23, минуты смещения 0–59.
- Доли секунды отбрасываются до миллисекунд, без округления. Смещение `+01:00` значит, что UTC на час раньше.
- Любое нарушение → `None`. Паники нет.
- Без новых зависимостей: chrono и time не добавлять.

Примеры (обязательны в тестах):

| строка | результат |
|---|---|
| `2026-10-17 23:13:18.170343+00:00` | 1792278798170 |
| `2026-10-17 23:01:40.7919701+00:00` | 1792278100791 |
| `2026-11-13T21:39:21.6580244+00:00` | 1794605961658 |
| `2026-11-13 22:14:45+01:00` | 1794604485000 |
| `2026-01-01 00:30:00-01:00` | 1767231000000 |
| `2024-02-29 12:00:00Z` | 1709208000000 |
| `2000-02-29 23:59:59.5+05:30` | 951848999500 |
| `2026-03-01 00:00:00.999999999+00:00` | 1772323200999 |
| `1970-01-01 00:00:00+00:00` | 0 |
| `1969-12-31 23:59:59.999+00:00` | -1 |

`None` для каждого случая:
- `''`;
- `2026-02-29 00:00:00+00:00`;
- `1900-02-29 00:00:00+00:00`;
- `2026-13-01 00:00:00+00:00`;
- `2026-00-10 00:00:00+00:00`;
- `2026-04-31 00:00:00+00:00`;
- `2026-10-17 24:00:00+00:00`;
- `2026-10-17 23:60:00+00:00`;
- `2026-10-17 23:00:60+00:00`;
- `2026-10-17 23:01:40.+00:00`;
- `2026-10-17 23:01:40.1234567890+00:00`;
- `2026-10-17 23:01:40`;
- `2026-10-17 23:01:40+0000`;
- `2026-10-17 23:01:40+24:00`;
- `2026-10-17 23:01:40+00:60`;
- `2026-10-17 23:01:40+00:00 `;
- ` 2026-10-17 23:01:40+00:00`;
- `2026-10-17_23:01:40+00:00`;
- `26-10-17 23:01:40+00:00`;
- `2026-1-17 23:01:40+00:00`;
- `2026-10-17 23:01:40z`.

**`parse_workspace_uris`:**
- `""` → `Some([])`;
- JSON-массив строк → `Some(список)`, порядок сохраняется;
- всё остальное → `None`: не JSON, не массив, в массиве не строка (`[1]`, `["a",null]`), объект `{}`.

**`read_conversation_summaries(path)`:**
- Файла нет → `Ok(None)`.
- Оригинал не открывается. Читается снимок, как в `db_reader.rs`: копия файла и `-wal` (если есть) во временную папку, открытие `SQLITE_OPEN_READ_ONLY`. Папка снимка удаляется после чтения, в том числе при ошибке.
  - Можно сделать `create_snapshot`/`SnapshotDir` в `db_reader.rs` видимыми `pub(crate)` и использовать их. Других правок в `db_reader.rs` нет.
- Запрос: `SELECT conversation_id, title, preview, step_count, last_modified_time, workspace_uris, agent_name, parent_conversation_id FROM conversation_summaries ORDER BY conversation_id`.
- Ошибки:
  - ошибка копирования → `Err(Io)`;
  - любая ошибка SQLite (не база, нет таблицы, нет столбца) → `Err(Db)`.
  - В обоих случаях `path` = `path.display().to_string()` исходного файла, `detail` — текст ошибки.
- Строка сводки → `ConversationInfo` по правилам ниже. Если в строке что-то не так — `SummaryRowProblem`, строка пропускается, остальные читаются. Порядок `row_problems` — порядок строк запроса.
  - `conversation_id` `NULL` или `''` → проблема с `conversation_id: ""`, `detail: "empty conversation_id"`.
  - `title`, `preview`, `agent_name`, `parent_conversation_id`, `last_modified_time`, `workspace_uris` не текст (`NULL`, число) → `detail: "bad column <имя>"`.
  - `step_count` не целое (`NULL`, текст, дробное) → `detail: "bad column step_count"`.
  - Если плохих столбцов несколько — берётся первый в порядке `SELECT`.
  - `parse_summary_time` → `None` ⇒ `detail: "bad last_modified_time: <значение>"`.
  - `parse_workspace_uris` → `None` ⇒ `detail: "bad workspace_uris: <значение>"`.
  - `parent_conversation_id` `''` → `None`, иначе `Some`.
  - `title`, `preview`, `agent_name` берутся как есть, включая пустые.

### 2.2 Список сессий: `src-tauri/src/interfaces/session_ipc.rs`

- В `SessionSummaryDto` новое последнее поле `pub info: Option<ConversationInfo>`. В JSON оно присутствует всегда, `null` если сводки нет.
- `list_sessions_from_roots(roots)`: после обхода `discover_sessions_with` для каждого корня по порядку читается `root.join(SUMMARIES_FILE_NAME)`.
  - Сводки объединяются; если id есть в двух корнях, побеждает первый корень.
  - `info` сессии — запись с её `cascade_id`, иначе `None`.
  - Записи сводки для id, которых нет среди найденных сессий, игнорируются без проблем.
- Проблемы добавляются в `problems` после проблем обхода, по порядку корней:
  - `Err(e)` → `ProblemDto { path: <путь файла сводки>, code: "summaries", message: e.to_string() }`. Список сессий всё равно возвращается, у всех сессий этого корня `info` из этого файла нет;
  - каждая `SummaryRowProblem` → `ProblemDto { path: "<путь файла сводки>#<conversation_id>", code: "summary_row", message: detail }`;
  - файла нет → проблем нет.
- `engine/mod.rs`: `pub mod summaries;`.

### 2.3 Типы TypeScript: `src/types/sessions.ts`

```ts
export interface ConversationInfo {
  title: string;
  preview: string;
  step_count: number;
  last_modified_unix_ms: number;
  workspace_uris: string[];
  agent_name: string;
  parent_conversation_id: string | null;
}
// в SessionSummary:
  info?: ConversationInfo | null; // Rust присылает всегда; «?» — чтобы старые тестовые объекты собирались
```

## 3. Тесты (пишет tester; не меньше перечисленного)

**Коды выхода, Rust** (`src-tauri/tests/`):
- `parse_run_command_exit` на всей таблице `exit_cases.json` (файл читается через `serde_json`, проверяется каждая запись, с именем случая в сообщении);
- старые проверки `parse_run_command_exit_cases` приведены к правилу G;
- `decode_steps` целиком (через существующие помощники сборки шагов): результат `run_command` с текстом нового вида, с `Created At`/`Completed At` и с обрезкой + `Created At` → `tool_result.exit_code` = код; битая строка кода → `Err(InvalidExitCode)`;
- результат не `run_command` с текстом `Command exited with code 1.` → `exit_code: None`.

**Коды выхода, TypeScript:**
- `parseExitCodeFromText` на всей таблице `exit_cases.json`;
- `buildAuditPacket`: команда, у результата которой `exit_code: null`, а текст `Created At: …\nCompleted At: …\nCommand exited with code 1.` → `commands[0].exitCode === 1`;
- старые тесты `audit216`/`audit319`/`auditRealData` остаются зелёными без правок.

**Сводка, Rust:**
- `parse_summary_time` — все примеры и все случаи `None` из п.2.1;
- `parse_workspace_uris` — все случаи п.2.1;
- `read_conversation_summaries`:
  - нет файла → `Ok(None)`;
  - **настоящая сводка** `tests/fixtures/summaries/conversation_summaries.db` (кладёт верификатор: настоящая схема таблицы и 6 настоящих строк для сессий из `tests/fixtures/antigravity`) → ровно 6 записей;
    - `7363ff4a-…`: `title`/`preview` `"Comprehensive System Capabilities Test"`, `step_count` 103, `last_modified_unix_ms` 1792278798170, `workspace_uris` `["file:///f%3A/AI/Antigravity"]`, `agent_name` `""`, `parent_conversation_id` `None`;
    - `1641be95-…`: `title` `""`, `step_count` 6, 1792278100791, `agent_name` `"research"`, `parent_conversation_id` `Some("7363ff4a-5f34-40b5-85c8-0b899c254816")`;
    - времена всех шести: 1641be95 1792278100791, 4e1543fd 1792278674540, 7363ff4a 1792278798170, 809fe23d 1792278687317, a82eeb88 1792278115733, f9c94f6c 1792278717326;
    - `row_problems` пуст;
    - тест работает на копии во временной папке; после чтения у копии не появились `-wal`/`-shm`, а её SHA-256 не изменился;
  - выдуманная база во временной папке с настоящей схемой (`CREATE TABLE` берётся из фикстуры через `sqlite_master`) и строками:
    - хорошая;
    - с плохим временем;
    - с плохим `workspace_uris`;
    - с `conversation_id` `''`;
    - с числом в `title`;
    - с `NULL` в `step_count`;
    - с `workspace_uris` `''` (хорошая, `[]`).

    Проверяются точные `by_id` и `row_problems`;
  - база в режиме WAL, где строка есть только в `-wal`: соединение записи открыто, без checkpoint → строка прочитана;
  - файл не SQLite (текст) → `Err(Db)`; база без таблицы → `Err(Db)`; проверить `path` в ошибке.

**Список сессий, Rust** (`session_ipc_test.rs`):
- временный корень: `conversations/` с копиями 6 `.db` из `tests/fixtures/antigravity` и копией `conversation_summaries.db` → у всех 6 сессий `info` = значениям выше;
- корень без файла сводки → `info: null` у всех, лишних проблем нет;
- битая сводка → список есть, одна проблема `summaries` с путём файла, `info: null`;
- строка с плохим временем → проблема `summary_row`, путь `…conversation_summaries.db#<id>`, у этой сессии `info: null`, у остальных есть;
- два корня с разными сводками → `info` у сессий обоих корней; один id в обеих сводках → значение первого корня;
- эталон списка `tests/fixtures/ipc_sessions_golden.json`: генератор `gen_ipc_sessions_golden.py` добавляет `"info": null` (в этом макете сводки нет), эталон перегенерирован, тест `list_real_six_sessions_matches_golden` зелёный;
- `list_json_shape_has_all_keys_even_when_null` знает ключ `info`.

**Контракт TS** (`tests/sessions_contract.test.ts`):
- `summaryKeys` с `info`;
- `Record<keyof ConversationInfo, true>` с 7 ключами;
- объект с полями `ConversationInfo` из настоящей строки 7363ff4a присваивается типу без `as`.

**Заготовки** (tester), с `CONTRACT-STUB` в каждом изменённом файле `src-tauri/src/**`:
- `summaries.rs`: типы и константа настоящие, функции `todo!()`;
- `engine/mod.rs`: `pub mod summaries;`;
- `session_ipc.rs`: поле `info` в `SessionSummaryDto`, в `list_sessions_from_roots` заполняется `None`;
- `src/types/sessions.ts`: типы п.2.3.

`parse_run_command_exit` и `parseExitCodeFromText` не трогаются: их тесты на новые виды красные на старом коде.

## 4. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` и `cargo test` через evidence.
- Гейты на последнем коммите с кодом:
  - `npm test`, `npm run typecheck`, `npm run build`;
  - `cargo test`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`.
- Мутации, не меньше 4 KILLED на файл: `step_decoder.rs`, `summaries.rs`, `session_ipc.rs`, `audit.ts`.
- `Mutation-Exempt` (в коммите auditor) разрешён только для:
  - `src-tauri/src/engine/mod.rs` — только объявление модуля;
  - `src/types/sessions.ts` — только типы;
  - `src-tauri/src/engine/db_reader.rs` — если изменена только видимость `pub(crate)`.
- `verify_task` без `--solo` → TASK DONE.

## 5. Проверка верификатора (не делает агент)
- Свой эталон на копии репо и мутации по коду агента.
- `aoi_dump` по настоящим сессиям нового вида (12aeb370, 23783704): коды выхода есть у всех результатов `run_command`, кроме ошибок шага.
- Список сессий на настоящей `~/.gemini/antigravity` (только копия сводки): названия и время у сессий, которые есть в сводке.
