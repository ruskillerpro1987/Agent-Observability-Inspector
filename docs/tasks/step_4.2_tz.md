# ТЗ шага 4.2 — Time-Travel в интерфейсе: снимки, диффы, ползунок

> Автор: внешний верификатор (PROJECT_RULES.md §8). Агент этот файл не меняет.
> Основа: шаг 4.1 (`src-tauri/src/analysis/timetravel.rs`, `build_snapshot`, `final_state`), план, шаг 4.2.
> Шаг делится на две части с отдельным циклом «тесты → проверка верификатором → реализация → пуш»:
> **4.2-A: данные** (команда Rust, кэш сессии, TS-клиент, проверка формата, построчный дифф) и **4.2-B: интерфейс** (ползунок, просмотр диффов, вкладка «Файлы»).
> Сейчас в работе только **4.2-A**. Раздел B дан, чтобы было видно, зачем нужны данные A; тесты B пишутся отдельной задачей.

## Почему так устроено

- Восстановление состояния есть только в Rust (шаг 4.1), в интерфейс оно не выведено: в `lib.rs` зарегистрированы 4 команды, и среди них нет time-travel.
- Переписывать логику 4.1 на TS запрещено: это дубль, который разойдётся с Rust.
- Шаги сессии уже загружены в Rust командами `load_session_details` и `open_session_db`. Гонять их обратно из интерфейса при каждом движении ползунка (мегабайты JSON) или перечитывать .db (повторный поиск всех сессий) — дорого. Поэтому Rust запоминает шаги последней загруженной сессии, и снимок строится по ним.

---

## Часть 4.2-A. Данные

### A1. Кэш загруженной сессии (Rust)

Новый модуль `src-tauri/src/interfaces/timetravel_ipc.rs`, подключить в `interfaces/mod.rs`.

```rust
#[derive(Default)]
pub struct LoadedSessionCache { /* Mutex<Option<CachedSession>> */ }
struct CachedSession { cascade_id: String, steps: Arc<Vec<DecodedStep>> }

pub fn remember_session(cache: &LoadedSessionCache, cascade_id: &str, steps: &[DecodedStep]) -> Result<(), IpcError>;
pub fn snapshot_for(cache: &LoadedSessionCache, cascade_id: &str, step_idx: i64) -> Result<TimeTravelSnapshotDto, IpcError>;
```

1. В кэше хранится ровно одна сессия — последняя успешно загруженная. Новая загрузка заменяет старую целиком, даже с тем же `cascade_id`.
2. `load_session_details` и `open_session_db` (команды Tauri) после **успешной** загрузки вызывают `remember_session` с `cascade_id` и шагами из возвращаемого DTO. При ошибке загрузки кэш **не меняется**. Сигнатуры функций `*_from_roots` / `*_from_path` и их DTO не меняются (их проверяют прежние тесты).
3. Отравленный мьютекс — ошибка `IpcError` с кодом `internal`, без `unwrap`/`expect`/паники.
4. В `lib.rs`: `.manage(LoadedSessionCache::default())` и регистрация новой команды `get_timetravel_snapshot`.

### A2. Команда снимка (Rust)

```rust
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct TimeTravelSnapshotDto {
    pub cascade_id: String,
    pub step_count: u64,              // число шагов в кэше
    pub first_idx: i64,               // idx первого шага
    pub last_idx: i64,                // idx последнего шага
    pub snapshot: SessionSnapshot,    // ровно то, что вернул build_snapshot
}

#[tauri::command]
pub async fn get_timetravel_snapshot(
    cache: tauri::State<'_, LoadedSessionCache>,
    cascade_id: String,
    step_idx: i64,
) -> Result<TimeTravelSnapshotDto, IpcError>;
```

1. `snapshot_for` берёт шаги из кэша и вызывает `timetravel::build_snapshot(steps, step_idx)` без своей логики поверх. Тяжёлый расчёт в команде — в `spawn_blocking` (как в `session_ipc.rs`); мьютекс на время расчёта не держать (клонировать `Arc`).
2. Коды ошибок (`IpcError.code`), сообщение — `Display` исходной ошибки:

   | Ситуация | code |
   |---|---|
   | кэш пуст | `session_not_loaded` |
   | в кэше другая сессия (`cascade_id` не совпал) | `session_not_loaded`, в сообщении оба id |
   | `TimeTravelError::EmptySession` | `empty_session` |
   | `TimeTravelError::OutOfRange` | `out_of_range` |
   | `TimeTravelError::InvalidSession` | `invalid_session` |
   | отравленный мьютекс / сбой `spawn_blocking` | `internal` |

3. Для пустой сессии в кэше `snapshot_for` возвращает `empty_session` (а не `out_of_range`, и без паники при вычислении `first_idx`/`last_idx`).
4. Формат JSON — серде по умолчанию, без `rename`: `completeness` = `"Full" | "Partial" | "Conflict"`, `reason` = `"TargetNotFound" | "AmbiguousTarget" | "EmptyTarget"`, `files` — объект «ключ пути → FileSnapshot», `content: null` при отсутствии, `exit_code: null` при отсутствии.

### A3. Эталон формата (контракт Rust ↔ TS)

1. Эталон `tests/fixtures/timetravel_snapshot_golden.json` — JSON-массив DTO, собранных из **реальных** фикстур (начать с `tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db`, последний шаг; копия .db во временной папке, как в прежних тестах). Во всём массиве должны встретиться все три значения `completeness` и хотя бы один `reason`; если в 7363ff4a их нет — добавить DTO другого шага или другой фикстуры из `tests/fixtures/antigravity/` и написать в отчёте, каких. Размер файла не больше 2 МБ; если не укладывается — стоп и вопрос.
   - Генератор: `src-tauri/examples/gen_timetravel_golden.rs`, запуск `cargo run --manifest-path src-tauri/Cargo.toml --example gen_timetravel_golden` (через `evidence.mjs`). Он собирает DTO напрямую: чтение .db и декодер как в `open_session_db_from_path`, затем `timetravel::build_snapshot` (готов с шага 4.1) и литерал `TimeTravelSnapshotDto` — **без** `snapshot_for`, поэтому эталон можно получить уже на этапе заглушек. Файл эталона пишется в LF, с отступом 2, ключи объектов в порядке серде.
   - Rust-тест: для каждого элемента эталона `serde_json::to_value(snapshot_for(...))` после `remember_session` той же фикстуры совпадает с элементом эталона.
2. Тот же эталон читает TS-тест `tests/timetravel_contract.test.ts` по образцу `tests/sessions_contract.test.ts`: присваивание без `as`, полное перечисление ключей через `Record<keyof T, true>`.

### A4. TS-типы, клиент и проверка формата

1. `src/types/timetravel.ts` — типы, зеркальные Rust: `FileCompleteness`, `ConflictReason`, `FilePatch`, `FileConflict`, `FileSnapshot`, `GateRun`, `GateSummary`, `SessionSnapshot`, `TimeTravelSnapshot` (= DTO). Константы-перечни `FILE_COMPLETENESS_VARIANTS`, `CONFLICT_REASON_VARIANTS` (как `SUBAGENT_STATE_VARIANTS`).
2. `src/services/ipcClient.ts`: `getTimeTravelSnapshot(cascadeId: string, stepIdx: number): Promise<TimeTravelSnapshot>` — `invoke('get_timetravel_snapshot', { cascadeId, stepIdx })`, ровно эти два ключа; ошибки через существующий `normalizeIpcError` (код сохраняется).
3. Ответ проходит проверку `parseTimeTravelSnapshot(raw: unknown): TimeTravelSnapshot` (в `src/types/timetravel.ts` или рядом). Fail loudly: при любом несоответствии формата — `IpcCommandError` с кодом `bad_response` и указанием поля (например `snapshot.files["a.ts"].completeness`). Проверяется: все поля и их типы; `completeness`/`reason` только из перечней; `step_idx` снимка — целое; ключ в `files` совпадает с `FileSnapshot.path`; `content === null` при `Partial`. Никаких подстановок по умолчанию.
4. Клиент дополнительно сверяет: `snapshot.cascade_id === cascadeId` и `snapshot.snapshot.step_idx === stepIdx`; иначе — `IpcCommandError` с кодом `bad_response`.

### A5. Построчный дифф (TS, чистая функция)

`src/components/diff/lineDiff.ts`:

```ts
export type DiffLine =
  | { kind: 'same'; text: string; oldNo: number; newNo: number }
  | { kind: 'del'; text: string; oldNo: number }
  | { kind: 'add'; text: string; newNo: number };

export interface LineDiff {
  lines: DiffLine[];
  added: number;
  removed: number;
  oldNoEol: boolean;   // старый текст не оканчивается на \n (и не пустой)
  newNoEol: boolean;
}

export const MAX_DIFF_LINES = 20_000;
export function lineDiff(oldText: string | null, newText: string | null): LineDiff | { tooLarge: true; oldLines: number; newLines: number };
```

1. Разбиение: по `\n`; завершающий `\n` не создаёт пустую строку; `\r` не трогается (`"a\r\n"` → строка `"a\r"`). `null` и `""` — ноль строк.
2. Дифф **минимальный**: число `same` равно длине наибольшей общей подпоследовательности строк (LCS). Порядок: строки идут в порядке нового файла; внутри блока замены сначала все `del`, потом все `add`.
3. Номера строк с 1, без пропусков: `oldNo` по порядку у `same`/`del`, `newNo` по порядку у `same`/`add`.
4. Восстановимость: склейка `same`+`del` даёт старые строки, `same`+`add` — новые, точно.
5. Разница только в конечном `\n` (`"a"` против `"a\n"`) — строки все `same`, `added = removed = 0`, различие видно по `oldNoEol`/`newNoEol`.
6. Если `строк_старого + строк_нового > MAX_DIFF_LINES` — `{ tooLarge: true, oldLines, newLines }`, без расчёта и без обрезки. Ровно на границе (`= MAX_DIFF_LINES`) — считается.
7. Детерминированность: одинаковый вход — одинаковый выход.
8. Скорость: полная матрица N·M в памяти недопустима (рекомендуется Myers, O((N+M)·D)). Тест: 10 000 + 10 000 строк с 10 изменениями — не дольше 5 с.

### A6. Тесты части A (пишет tester)

| Файл | Что покрыть |
|---|---|
| `src-tauri/src/interfaces/timetravel_ipc_tests.rs` | A1 п.1–3 (замена сессии, ошибка загрузки не трогает кэш — через `remember_session` и проверку `snapshot_for`), A2 все коды таблицы, пустая сессия, совпадение `snapshot` с `build_snapshot` на нескольких шагах реальной фикстуры (первый, средний, последний), `first_idx`/`last_idx`/`step_count`, A3 эталон |
| `tests/timetravel_contract.test.ts` | A3 п.2 |
| `src/services/ipcClient.timetravel.test.ts` | A4 п.2–4: ключи вызова, нормализация ошибок с кодом, `bad_response` на каждое нарушение формата (минимум: неизвестный `completeness`, неизвестный `reason`, дробный `step_idx`, ключ ≠ `path`, `content` строка при `Partial`, нет поля `gates`, чужой `cascade_id`, чужой `step_idx`) |
| `src/components/diff/lineDiff.test.ts` | A5 п.1–8, плюс проверка минимальности перебором LCS на случайных маленьких входах с фиксированным сидом |

Регистрация команды в `lib.rs` и вызов `remember_session` из двух команд Tauri тестами Rust напрямую не проверить (нужен рантайм Tauri). Это закрывается так: tester пишет тест-чтение исходника (по образцу `tests/dialog_setup.test.ts`, если подходит), что в `generate_handler!` есть `get_timetravel_snapshot`, есть `.manage(LoadedSessionCache`, и обе команды вызывают `remember_session` только в ветке успеха.

### A7. Критерий завершения 4.2-A

- Красный прогон тестов на заглушках (`todo!()` / `throw new Error('not implemented')`) через `evidence.mjs`, затем зелёный.
- Полные `npm test` и `cargo test` зелёные, `cargo fmt --check`, `cargo clippy -D warnings` чистые.
- Мутации: по PROJECT_RULES.md (≥4 на каждый файл с логикой, дословный find→replace, вердикт KILLED).
- `verify_task --base <база> --solo` → TASK DONE.

---

## Часть 4.2-B. Интерфейс (тесты — отдельной задачей после приёма A)

Файлы: `src/components/diff/TimeTravelBar.tsx`, `src/components/diff/DiffViewer.tsx`, вкладка «Файлы» в `SessionPane.tsx` рядом с «Лента» и «Аудит».

1. **Ползунок.** Позиции — `idx` шагов сессии по порядку (пропуски в `idx` не создают пустых позиций). Подпись «Шаг {idx} ({позиция} из {N})». Кнопки «в начало», «назад», «вперёд», «в конец», выключены на краях. Позиция связана с `selectedStepIdx` в хранилище: при открытии вкладки берётся выбранный шаг, без выбора — последний; движение ползунка вызывает `selectStep`.
2. **Сравнение.** Режимы: «с предыдущим шагом» (на первой позиции — с пустым состоянием) и «с шага…» (базовый шаг меньше текущего; иначе подсказка и без запроса).
3. **Запросы.** На каждую позицию — снимки текущего и базового шага через `getTimeTravelSnapshot`. Устаревшие ответы (пришли после нового движения) отбрасываются. Пока ждём — «Загрузка снимка…». Ошибка — `role="alert"` с кодом и текстом, старый дифф при этом **не показывается**.
4. **Список файлов** на текущем шаге: путь, значок полноты (Полный / Частичный / Конфликт), «удалён», счётчики +/−. Файлы без изменений относительно базы скрыты, переключатель «показать без изменений».
5. **Просмотр файла.**
   - Оба состояния полные — построчный дифф `lineDiff`; `tooLarge` — сообщение с числами строк, без диффа.
   - Файла нет в базовом снимке — подпись «нет в снимке шага X» (не «создан»: снимок не различает создание и первое чтение), все строки как добавленные.
   - Частичный — дифф не строится; список `partial_patches` (шаг, инструмент, target → replacement), новые относительно базы выделены.
   - Конфликт — дифф по последнему известному тексту и список конфликтов с причиной по-русски.
   - `deleted` — пометка «помечен удалённым на этом шаге или раньше».
6. **Проверки (гейты)** на текущем шаге: typecheck / build / tests / cargo test — шаг и код выхода; `null` — «не запускался».
7. Критерий плана: пользователь перематывает сессию по шагам и видит накопленные изменения файлов.
