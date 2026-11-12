# План тестов Time-Travel IPC, контракта и построчного диффа (шаг 4.2-A)

> Статус: фаза тестов (TDD Red Gate, роль: `tester`).  
> Спецификация: шаг 4.2-A ([docs/tasks/step_4.2_tz.md](file:///f:/AI/Antigravity/docs/tasks/step_4.2_tz.md), разделы A1–A6).

## 1. Итоговый публичный API и типы

### Rust (`src-tauri/src/interfaces/timetravel_ipc.rs`, подключён в `interfaces/mod.rs`)

- `LoadedSessionCache` (`#[derive(Default)]`, внутри `Mutex<Option<CachedSession>>`)
- `TimeTravelSnapshotDto`: `{ cascade_id: String, step_count: u64, first_idx: i64, last_idx: i64, snapshot: SessionSnapshot }`
- `pub fn remember_session(cache: &LoadedSessionCache, cascade_id: &str, steps: &[DecodedStep]) -> Result<(), IpcError>`
- `pub fn snapshot_for(cache: &LoadedSessionCache, cascade_id: &str, step_idx: i64) -> Result<TimeTravelSnapshotDto, IpcError>`
- `#[tauri::command] pub async fn get_timetravel_snapshot(cache: tauri::State<'_, LoadedSessionCache>, cascade_id: String, step_idx: i64) -> Result<TimeTravelSnapshotDto, IpcError>`

Коды ошибок `IpcError.code` (сообщение — `Display` исходной ошибки):
- пустой кэш → `session_not_loaded`
- другая сессия в кэше (`cascade_id` не совпал) → `session_not_loaded` (оба id в сообщении)
- `TimeTravelError::EmptySession` → `empty_session`
- `TimeTravelError::OutOfRange` → `out_of_range`
- `TimeTravelError::InvalidSession` → `invalid_session`
- отравленный мьютекс / сбой `spawn_blocking` → `internal`

### TypeScript (`src/types/timetravel.ts`, `src/services/ipcClient.ts`, `src/components/diff/lineDiff.ts`)

- `FILE_COMPLETENESS_VARIANTS = ['Full', 'Partial', 'Conflict'] as const`, `FileCompleteness`
- `CONFLICT_REASON_VARIANTS = ['TargetNotFound', 'AmbiguousTarget', 'EmptyTarget'] as const`, `ConflictReason`
- `FilePatch`, `FileConflict`, `FileSnapshot`, `GateRun`, `GateSummary`, `SessionSnapshot`, `TimeTravelSnapshot`
- `parseTimeTravelSnapshot(raw: unknown): TimeTravelSnapshot` (при нарушении — `IpcCommandError` с кодом `bad_response` и путём поля)
- `getTimeTravelSnapshot(cascadeId: string, stepIdx: number): Promise<TimeTravelSnapshot>` (`invoke('get_timetravel_snapshot', { cascadeId, stepIdx })`, нормализация ошибок, проверка `cascade_id` и `snapshot.step_idx`)
- `DiffLine`, `LineDiff`, `MAX_DIFF_LINES = 20_000`, `lineDiff(oldText: string | null, newText: string | null)`

## 2. Семантика и ограничения

1. В кэше хранится ровно одна сессия — последняя успешно загруженная; повторная загрузка с тем же `cascade_id` полностью заменяет старую. При ошибке загрузки кэш не меняется; пустая сессия даёт `empty_session` без паники и без подмены на `out_of_range`.
2. `get_timetravel_snapshot` выполняет расчёт в `spawn_blocking` без удержания мьютекса на время `build_snapshot`.
3. `load_session_details` и `open_session_db` в `session_ipc.rs` вызывают `remember_session` строго после успешной загрузки DTO; функции `*_from_roots` / `*_from_path` не меняют сигнатуры и не трогают кэш.
4. Эталон `tests/fixtures/timetravel_snapshot_golden.json` состоит из 2 реальных элементов: `7363ff4a` (шаг `102`, `Full` и `Partial`) и выдержки `timetravel_conflict_excerpt_55a0438d.json` (шаг `470`, `Conflict` / `TargetNotFound`).
5. `lineDiff` режет строки по `\n` без удаления `\r` и без хвостовой пустой строки при завершающем `\n`, считает минимальный LCS-дифф (`del` раньше `add` в блоке замены), нумерацию с 1, `oldNoEol`/`newNoEol` для непустых строк без `\n`, и возвращает `{ tooLarge: true, oldLines, newLines }` при `oldLines + newLines > 20_000`.

## 3. План тестов (`тест → пункт ТЗ → что проверяет → какая ошибка реализации его уронит`)

### 3.1 `src-tauri/src/interfaces/timetravel_ipc_tests.rs`

| Тест | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id` | A1 п.1, A2 | Загрузка второй сессии заменяет первую; повторная загрузка с тем же `cascade_id` полностью заменяет шаги и границы (`step_count`, `first_idx`, `last_idx`, файлы) | Хранение карты сессий вместо одной записи; слияние или дописывание шагов при том же `cascade_id`; сохранение старых шагов/файлов |
| `a1_failed_load_or_snapshot_error_leaves_cached_session_untouched` | A1 п.2 | Ошибка чтения внешней БД (`open_session_db_from_path`) и ошибки `snapshot_for` (`out_of_range`, `session_not_loaded`) не портят и не очищают кэшированную сессию | Сброс кэша перед загрузкой или очистка кэша при неуспешном `snapshot_for` |
| `a1_a2_poisoned_mutex_returns_internal_error_without_panic` | A1 п.3, A2 | Отравленный мьютекс `LoadedSessionCache` возвращает `Err(IpcError { code: Some("internal"), .. })` из `remember_session` и `snapshot_for` без паники | Использование `.unwrap()` / `.expect()` на `Mutex::lock()` или возврат неверного кода ошибки |
| `a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded` | A2 | Пустой кэш даёт `session_not_loaded`; несовпадение `cascade_id` даёт `session_not_loaded` и сообщение с обоими id (запрошенным и кэшированным) | Паника на `None`; неверный код (`not_found` и т.п.); отсутствие одного из двух `cascade_id` в тексте ошибки |
| `a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic` | A2 п.3 | Пустой срез шагов в кэше даёт `empty_session` (а не `out_of_range`) при любых `step_idx` и без паники на `first()`/`last()` | Обращение к `steps[0]` / `unwrap()` для вычисления `first_idx`/`last_idx`; возврат `out_of_range` вместо `empty_session` |
| `a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages` | A2 | `OutOfRange` (ниже `first_idx` и выше `last_idx`) → `out_of_range`, `InvalidSession` (неупорядоченные/дублирующиеся `idx`) → `invalid_session`; `message` равен `Display` исходного `TimeTravelError` | Маппинг всех ошибок `timetravel` в единый код `timetravel`/`internal`; искажение или обрезка `Display`-сообщения |
| `a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds` | A2 | На реальной БД `7363ff4a` (копия в `%TEMP%`) и на разреженных шагах: `step_count`, `first_idx`, `last_idx`, равенство `dto.snapshot == build_snapshot` на первом (`0`), среднем (`40`, `76`) и последнем (`102`) шагах и на пропуске `idx` | Пересчёт `first_idx`/`last_idx` как `0..len-1` вместо `steps.first().idx`/`last().idx`; искажение `SessionSnapshot` поверх `build_snapshot` |
| `a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt` | A3 п.1 | `remember_session` + `snapshot_for` для `7363ff4a` (шаг `102`) и выдержки `55a0438d` (шаг `470`) дают `serde_json::to_value(dto)` побайтно/структурно равный `timetravel_snapshot_golden.json`, плюс JSON-roundtrip | Изменение serde-формата (`rename`, пропуск `null`-полей, `HashMap` вместо `BTreeMap`, потеря `ConflictReason`) |

### 3.2 `tests/timetravel_contract.test.ts`

| Тест | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `C1: эталон состоит из 2 снимков (7363ff4a и выдержка 55a0438d) и непуст` | A3 п.1–2 | Массив эталона непуст, содержит ожидаемые `cascade_id` (`7363ff4a...` и `55a0438d...`) и шаги (`102`, `470`) | Потеря/усечение эталона или изменение полей верхнего уровня |
| `C2: ключи TimeTravelSnapshot, SessionSnapshot и GateSummary совпадают с эталоном` | A3 п.2 | Полное перечисление ключей через `Record<keyof T, true>` (без `as`) и точное совпадение `Object.keys` | Переименование/удаление/добавление поля в Rust или TS-интерфейсе без синхронизации |
| `C3: у каждого FileSnapshot и FileConflict ровно ожидаемые ключи, в массиве есть Full, Partial, Conflict и TargetNotFound` | A3 п.1–2, A4 п.1 | Ключи `FileSnapshot`/`FileConflict` совпадают с `Record<keyof T, true>`; в эталоне встречаются все три `completeness` и `TargetNotFound` | Расхождение ключей `FileSnapshot`/`FileConflict` или сериализация enum с другим именем варианта |
| `C4: FILE_COMPLETENESS_VARIANTS и CONFLICT_REASON_VARIANTS зафиксированы точно и без лишних значений` | A4 п.1 | Точный состав констант-перечней `['Full', 'Partial', 'Conflict']` и `['TargetNotFound', 'AmbiguousTarget', 'EmptyTarget']` | Опечатка, перестановка, пропуск или добавление лишнего варианта |
| `C5: ключи GateRun и FilePatch зафиксированы, числовые поля целые, Partial имеет content === null` | A2 п.4, A3 п.2, A4 п.1 | Ключи `GateRun` и `FilePatch` через `Record<keyof T, true>`, `gates.tests` в `7363ff4a` не `null`, у `Partial` `content === null` | Искажение ключей `GateRun`/`FilePatch` или подстановка `""` вместо `null` для `content` |

### 3.3 `src/services/ipcClient.timetravel.test.ts`

| Тест | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `I1: вызывает get_timetravel_snapshot с ровно двумя ключами cascadeId и stepIdx без изменения id` | A4 п.2 | Точное имя команды `get_timetravel_snapshot` и ровно `{ cascadeId, stepIdx }` без trim/lowercase/лишних ключей | Опечатка в имени команды или имени ключа (`cascade_id` / `step_idx` вместо camelCase); модификация `cascadeId` |
| `I2: принимает оба элемента реального эталона и полный набор вариантов ConflictReason` | A4 п.2–3 | Валидные снимки (включая оба элемента эталона, `Partial` с `partial_patches`, `Conflict` со всеми тремя `reason`) проходят без искажения | Ложное отклонение валидного `null` (`content`, `exit_code`, `GateRun`) или одного из вариантов `completeness`/`reason` |
| `E1..E11: нормализация ошибок бэкенда сохраняет code и нестандартные формы` | A4 п.2 | Коды `session_not_loaded`, `empty_session`, `out_of_range`, `invalid_session`, `internal`, строки, `Error`, объекты без `code`/`message` нормализуются в `IpcCommandError` | Игнорирование `normalizeIpcError`, потеря `err.code`, выброс сырого объекта |
| `P1..P8: parseTimeTravelSnapshot отклоняет любые нарушения формата с кодом bad_response` | A4 п.3, A6 | Не-объект, отсутствующие/неверного типа поля верхнего уровня, неизвестный `completeness`, неизвестный `reason`, дробный/NaN `step_idx`, ключ в `files != path`, строка `content` при `Partial`, отсутствие `gates`/ключей, битые `FilePatch`/`FileConflict`/`GateRun` → `IpcCommandError` с `code === 'bad_response'` и указанием поля | Тихая подстановка значений по умолчанию (`?? null`, `?? []`, `|| 'Full'`), пропуск проверки целого `step_idx`, несовпадения ключа и `path`, строки при `Partial`, выброс обычной `Error` без `code = 'bad_response'` |
| `M1..M2: getTimeTravelSnapshot отклоняет чужой cascade_id и чужой snapshot.step_idx` | A4 п.4, A6 | Несовпадение `res.cascade_id !== cascadeId` или `res.snapshot.step_idx !== stepIdx` даёт `IpcCommandError` с `code === 'bad_response'` | Возврат чужой сессии или соседнего шага без сверки после `parseTimeTravelSnapshot` |

### 3.4 `src/components/diff/lineDiff.test.ts`

| Тест | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `L1: null и "" дают 0 строк и noEol === false; добавление/удаление с нуля восстанавливается точно` | A5 п.1, п.5 | Обработка `null`/`""`, чистая вставка и чистое удаление с корректными счётчиками и нумерацией | Превращение `""` в `[""]` (1 строка вместо 0); `noEol = true` на пустом тексте |
| `L2: разбиение по \n, завершающий \n не даёт пустую строку, а \r сохраняется внутри строки` | A5 п.1 | `'a\n'` → 1 строка, `'a\n\n'` → 2 строки, `'a\r\n'` → `'a\r'` (отличается от `'a\n'`) | Сплит без снятия завершающего `\n`; обрезка `\r` (`split(/\r?\n/)`) |
| `L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков` | A5 п.2–4 | Минимальность замен, порядок `del` затем `add` в блоках, непрерывные `oldNo`/`newNo` с 1, точная склейка старого и нового | Неверный порядок (`add` перед `del`), 0-based номера, пропуск номеров, жадный эвристический дифф вместо минимального |
| `L4: различие только в завершающем \n даёт 0 правок и отражается в oldNoEol / newNoEol` | A5 п.5 | `'a'` vs `'a\n'` → все `same`, `added=0`, `removed=0`, `oldNoEol=true`, `newNoEol=false` | Появление ложной правки или потеря флагов `oldNoEol`/`newNoEol` |
| `L5: ограничение MAX_DIFF_LINES === 20_000 — на границе считается, при 20_001 возвращает tooLarge` | A5 п.6 | `MAX_DIFF_LINES === 20_000`, `10_000 + 10_000` считается, `10_000 + 10_001` и `20_001 + 0` дают `{ tooLarge: true, oldLines, newLines }` | Ошибка на границе (`>=` вместо `>`), обрезка строк вместо `{ tooLarge: true }` |
| `L6: детерминированность — повторные вызовы на неоднозначных входах дают идентичный результат` | A5 п.7 | Одинаковый выход на повторных вызовах для симметричных/неоднозначных текстов | Зависимость от случайности или нестабильной итерации |
| `L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс` | A5 п.8 | Замер `performance.now()` на 10 000 + 10 000 строк с 10 правками | Квадратичная по времени/памяти матрица DP (превышение лимита памяти или времени) |
| `L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add` | A5 п.2–4, A6 | На 60 псевдослучайных парах длиной `0..12`: `same === LCS`, точное восстановление старого/нового текста, валидные `oldNo`/`newNo`, `del` перед `add` в каждом блоке | Субоптимальный алгоритм диффа (`same < LCS`), нарушение порядка в ханках, потеря строки |

### 3.5 `tests/timetravel_ipc_setup.test.ts`

| Тест | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `S1: lib.rs регистрирует .manage(LoadedSessionCache::default())` | A1 п.4, A6 | Наличие `.manage(...LoadedSessionCache::default())` в `src-tauri/src/lib.rs` (вне комментариев) | Забыли зарегистрировать состояние кэша в Tauri Builder |
| `S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды` | A1 п.4, A6 | Наличие `interfaces::timetravel_ipc::get_timetravel_snapshot` и всех 4 прежних команд в `generate_handler![...]` | Забыли добавить команду в `generate_handler!` или удалили прежнюю команду |
| `S3: session_ipc.rs вызывает remember_session в load_session_details и open_session_db только в ветке успеха` | A1 п.2, A6 | В обеих Tauri-командах: наличие параметра `tauri::State<'_, LoadedSessionCache>`, вызов `*_from_*` с обработкой ошибки до `remember_session`, передача полей результата в `remember_session` | Забыли вызвать `remember_session` в одной из команд; вызвали до проверки результата (перезапись кэша при ошибке) |
| `S4: сигнатуры load_session_details_from_roots и open_session_db_from_path не изменены и не вызывают remember_session` | A1 п.2 | Функции `*_from_roots` и `*_from_path` сохранили прежние сигнатуры и не принимают кэш | Попытка протащить `LoadedSessionCache` внутрь `*_from_roots` / `*_from_path` (ломает старые тесты) |

Дополнительные тесты верификатора (tests/timetravel_ipc_extra.test.ts, 5):
- `V0: валидный образец принимается без изменений (база для V1–V3)`
- `V1: content не строка и не null отклоняется (Full и Conflict)`
- `V2: массивы и строки FileSnapshot / FileConflict проверяются по типу`
- `V3: поля верхнего уровня и GateRun: отсутствие и дробные числа отклоняются`
- `V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс`
