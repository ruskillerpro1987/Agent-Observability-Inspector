# План тестов модуля Time-Travel (`src-tauri/src/analysis/timetravel.rs`)

> Статус: фаза тестов (TDD Red Gate, роль: `tester`, роли не разделены).  
> Спецификация: шаг 4.1 (ТЗ T1–T14 и уточнения к ТЗ).

## 1. Итоговый публичный API (`src-tauri/src/analysis/timetravel.rs`)

Чистые функции без ввода-вывода и без глобального состояния, переиспользующие `crate::domain::DecodedStep`:

- `pub fn build_snapshot(steps: &[DecodedStep], step_idx: i64) -> Result<SessionSnapshot, TimeTravelError>`
- `pub fn final_state(steps: &[DecodedStep]) -> Result<SessionSnapshot, TimeTravelError>`

### Типы данных

- `FileCompleteness`: `Full | Partial | Conflict`
- `ConflictReason`: `TargetNotFound | AmbiguousTarget | EmptyTarget`
- `FilePatch`: `{ step_idx: i64, call_id: String, tool: String, target: String, replacement: String }`
- `FileConflict`: `{ step_idx: i64, call_id: String, tool: String, reason: ConflictReason, target: String, replacement: String }`
- `FileSnapshot`: `{ path: String, completeness: FileCompleteness, content: Option<String>, partial_patches: Vec<FilePatch>, conflicts: Vec<FileConflict>, deleted: bool }`
- `GateRun`: `{ step_idx: i64, exit_code: Option<i32> }`
- `GateSummary`: `{ typecheck: Option<GateRun>, build: Option<GateRun>, tests: Option<GateRun>, cargo_test: Option<GateRun> }`
- `SessionSnapshot`: `{ step_idx: i64, files: BTreeMap<String, FileSnapshot>, gates: GateSummary }`
- `TimeTravelError`:
  - `EmptySession` — пустой срез `&[]`
  - `OutOfRange { step_idx, first_idx, last_idx }` — `step_idx < first.idx` или `step_idx > last.idx`
  - `InvalidSession { prev_idx, step_idx }` — входной срез не отсортирован строго по возрастанию `idx` (нарушен порядок или есть дубль)

## 2. Семантика и ограничения (выведено из ТЗ и эталонов `src/analysis/`)

1. **Индексация шагов:** `step_idx` — реальный `DecodedStep.idx` (включая 0-based сессии). Значение в пропуске между `first.idx` и `last.idx` допустимо и отражает состояние после всех шагов с `idx <= step_idx`.
2. **Момент применения операций:** связывание вызова и результата по `(call_id, tool_name)` как в `callPairing.ts`. Операция применяется строго на шаге `ToolResult` (`result_step_idx`), никогда на `ModelTurn`. Вызовы без результата не применяются. Шаги с `status == 6` или `status == 7` (на `ModelTurn`, `ToolResult`-шаге или `ToolResultInfo`) пропускаются целиком до проверки конфликтов.
3. **Инструменты файлов (эталон — `codeLayers.ts`):**
   - создание/перезапись (`Full`): `write_to_file` (`TargetFile`, `CodeContent`), `write_file` (`Path`, `Content`), нормализация `\r\n` → `\n`;
   - правка: `replace_file_content` (`TargetFile`, `TargetContent`, `ReplacementContent`), `edit_file` (`Path`, `Target`, `Replacement`);
   - полное чтение (`Full`): `view_file` (`AbsolutePath`, строгая проверка заголовка, пояснения, нумерации, концовки `The above content shows the entire, complete file contents of the requested file.\n` и совпадения UTF-8 длины с `Total Bytes`, не более `2_000_000` символов) и `read_file` (`Path`, `Showing lines 1-N of N`, с учётом `\n(no newline at end of file)`);
   - `replace_file_content` с `AllowMultiple: true` (булев JSON-аргумент) при успешном статусе заменяет ВСЕ вхождения `TargetContent`; при `AllowMultiple: false` или без него более одного вхождения даёт `Conflict` (`AmbiguousTarget`). Реальный пример: шаг 76 БД 7363ff4a. `multi_replace_file_content` не поддерживается (в `codeLayers.ts` его нет).
4. **Конфликты и восстановление:** при правке известного (`Full`) файла с отсутствующим/неоднозначным/пустым `target` (и статусом не 6/7) `content` остаётся прежним (`Some`), `completeness` становится `Conflict`, запись добавляется в `conflicts`. Состояние `Conflict` сохраняется при дальнейших правках до нового создания/перезаписи или полного чтения файла.
5. **Нормализация путей:** полностью как `pathKey` в `paths.ts` (слэши `\` → `/`, снятие `file:///` и URL-декодирование, схлопывание `.` / `..`, регистр диска и имён приводится к нижнему). Ключ `BTreeMap` и поле `FileSnapshot.path` хранятся в каноническом виде `pathKey`.
6. **Удаление файлов (ограничения):** только через успешный (`status` не 6/7 и `exit_code == Some(0)`) `run_command` с командами `rm`, `del`, `Remove-Item`, `git rm` и явными путями файлов. Отдельного инструмента удаления нет (в `codeLayers.ts` отсутствует). Подстановки (`*`, `?`) и рекурсивное удаление каталогов (`-r`, `-rf`, `-Recurse`, `/s`) не поддерживаются и игнорируются.
7. **Гейты:** из `run_command` (со статусом не 6/7) извлекаются команды внутри обёртки `scripts/evidence.mjs -- "..."` ровно как в `processChecks.ts::evidenceInners`. Классификация: `typecheck` (`tsc`, `npx tsc`, `npm run typecheck`, `cargo check`), `build` (`npm run build`, `vite build`, `npx vite build`, `cargo build`), `tests` (`npm test`, `npm run test`, `vitest`), `cargo_test` (`cargo test`). Поля `exit_code` берутся из `ToolResultInfo.exit_code` без повторного парсинга текста; при отсутствии запуска гейт равен `None`.

---

## 3. План тестов (`тест → что проверяет → какая ошибка реализации его уронит`)

| Тест (`src-tauri/src/analysis/timetravel_tests.rs`) | Пункт ТЗ | Что проверяет | Какая ошибка реализации его уронит |
|---|---|---|---|
| `timetravel_t1_bounds_and_empty_session` | T1 | Пустая сессия → `EmptySession` (и `build_snapshot`, и `final_state`); `first.idx - 1` и `last.idx + 1` → `OutOfRange`; `first.idx`, `last.idx` и пропуск в середине → `Ok` (для пропуска берутся шаги `<= step_idx`) | Возврат `OutOfRange` вместо `EmptySession` на пустой сессии; паника при пустом срезе или выходе за границы; 1-based пересчёт вместо реального `idx`; запрет пропуска в `idx` или включение шагов `> step_idx` |
| `timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session` | T1b | Неотсортированные по `idx` шаги и дубли `idx` возвращают `Err(TimeTravelError::InvalidSession)` и из `build_snapshot`, и из `final_state` | Тихая сортировка входа вместо ошибки; `<=` вместо `<` (принятие дублей `idx`); проверка порядка только до `step_idx` |
| `timetravel_t2_no_future_leak_and_result_step_timing` | T2 | Операции не применяются на шаге `ModelTurn`; применяются только на шаге `ToolResult`; вызов без результата не применяется даже в `final_state`; снимок на `k` не видит изменений шагов `> k` | Применение правки на `call_step_idx` вместо `result_step_idx`; проход по всем шагам без отсечения `<= step_idx`; применение вызова без парного `ToolResult` |
| `timetravel_t3_create_sets_exact_content_and_full_completeness` | T3 | `write_to_file` и `write_file` задают точный текст (с нормализацией `\r\n` → `\n`), `completeness = Full`, пустые `partial_patches`/`conflicts`, `deleted = false`; повторная запись обновляет содержимое | Игнорирование одного из инструментов (`write_file` или `write_to_file`), ошибочная привязка аргументов (`Path`/`Content` vs `TargetFile`/`CodeContent`), сохранение `\r\n`, неверный `completeness` |
| `timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content` | T4 | `replace_file_content` и `edit_file` без предшествующего create/full read дают `completeness = Partial`, `content = None` и накапливают `FilePatch` в `partial_patches` по порядку | Выдача `content = Some(...)` для непрочитанного файла; ошибочный `Full` или `Conflict` вместо `Partial`; потеря патча или неверный порядок патчей |
| `timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content` | T5 | Полное чтение `view_file` (с точным `Total Bytes` UTF-8 и концовкой `entire, complete file contents`) и `read_file` (`Showing lines 1-N of N`, включая без `\n` в конце) переводят файл в `Full`, последующий `edit`/`replace` восстанавливает точный текст и оставляет `Full` | Ошибки парсинга заголовка/нумерации/`Total Bytes` в `view_file` или `(no newline at end of file)` в `read_file`; потеря состояния после чтения, дающая `Partial` при последующем `edit` |
| `timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery` | T6 | Ненайденный (`TargetNotFound`), неоднозначный (>1 без `AllowMultiple: true`, `AmbiguousTarget`) и пустой (`EmptyTarget`) патч в известном файле переводят его в `Conflict` с сохранением прежнего `content = Some(...)` и записью в `conflicts`; последующий `edit` не снимает `Conflict`; create или полный `view_file` возвращают `Full` и очищают `conflicts` | Сброс `content` в `None` при конфликте; молчаливая замена первого вхождения при >1 совпадении; игнорирование пустого `target`; автоматический выход из `Conflict` после обычного `edit` |
| `timetravel_t7_status_6_or_7_never_changes_state` | T7 | Шаги с `status = 6` или `7` (как на `ToolResult`, так и на `ModelTurn`) не создают/не меняют файлы, не добавляют `Partial`/`Conflict` (проверка статуса идёт до проверки конфликта), не отмечают `deleted` и не обновляют гейты | Проверка статуса только `== 7` (забыли `6`) или только у `ToolResult` (забыли `ModelTurn.status`); проверка `TargetContent` до фильтра статуса 6/7 (ложный `Conflict`) |
| `timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state` | T8 | Цепочка правок (в том числе из одного `ModelTurn` с разными `ToolResult.idx`) применяется по возрастанию `result_step_idx`; на промежуточном шаге виден промежуточный текст | Применение правок в порядке `call_step_idx` или в произвольном порядке `HashMap`; перезапись текста вместо последовательного применения к обновлённому содержимому |
| `timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit` | T9 | `view_file` с диапазоном строк, без концовки `entire, complete` (без `\n`), с несовпадением `Total Bytes`, а также частичный `read_file` (`1-2 of 4`) не дают полного состояния; следующий `edit` даёт `Partial` и `content = None` | Принятие любого `view_file`/`read_file` за полное чтение без проверки `from == 1`, `to == total`, `Total Bytes`, хвоста `\n` и `Showing lines 1-N of N` |
| `timetravel_t10_gates_track_latest_evidence_run_without_future_leak` | T10 | Гейты `typecheck`/`build`/`tests`/`cargo_test` учитывают только `run_command` через `evidence.mjs` (включая блок `{...}`), фиксируют последний запуск с `idx <= k` (`step_idx`, `exit_code` от декодера), не протекают из `k+1`, игнорируют голые команды без `evidence.mjs` и `status = 6/7` | Подхват голого `cargo test` без `evidence.mjs`; утечка запуска с `k+1`; возврат первого запуска вместо последнего; подмена `exit_code` при `None` или учёт статуса 6/7; пропуск `cargo check` / `cargo build` |
| `timetravel_t11_determinism_and_final_state_equality` | T11 | Два вызова `build_snapshot` с одним входом дают побайтово равные снимки; `build_snapshot(steps, last_idx) == final_state(steps)` | Недетерминированный порядок (напр. `HashMap` вместо `BTreeMap`) или расхождение логики `final_state` и `build_snapshot` на последнем шаге |
| `timetravel_t12_file_deletion_commands_and_non_destructive_ignores` | T12 | Команды `rm`, `del`, `Remove-Item`, `git rm` (включая список путей через запятую) с `exit_code == Some(0)` помечают файл `deleted = true` на шаге удаления и позже; неуспешный код (`Some(1)`), wildcard (`*.ts`) и рекурсивное удаление (`-rf`, `-Recurse`) игнорируются | Нераспознавание одной из 4 команд или кавычек/флагов (`-Path`, `-ErrorAction`); отметка `deleted = true` при `exit_code != 0`; срабатывание на `*.ts` или `-rf`/`-Recurse` |
| `timetravel_t13_windows_path_normalization_merges_file_history` | T13 | `F:\x\A.ts`, `f:/x/a.ts`, `file:///F:/X/./sub/../a.ts` и удаление `F:\X\a.ts` сходятся в одну запись `files["f:/x/a.ts"]` | Отсутствие нормализации слэшей, `file:///`, сегментов `./..` или регистрозависимый ключ (создание 2–3 отдельных файлов в `files`) |
| `timetravel_t14_steps_without_tool_calls_keep_state_unchanged` | T14 | Шаги `UserPrompt`, `ModelTurn` с `tool_calls: []` и `final_response`, `IncomingMessage`, `Unknown` допустимы как `step_idx` и не меняют `files` и `gates` относительно предыдущего шага | Отклонение шага без `tool_calls` ошибкой или потеря/сброс состояния на «пустом» шаге |
| `timetravel_real_db_7363ff4a_replay_via_temp_copy` | T1–T3, T5–T8, T10–T12, T14 | Сквозная проверка на реальной БД `tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db` (открытой через копию в `%TEMP%`): границы `0..=102`, цикл жизни `test_sandbox_capability.txt` (`14` create → `19` edit → `26` view → `28` Remove-Item), `package.json` (`36` view → `50` partial → `60` status 7), гейт `npm test` (`40`), `temp_replace_test.txt` (`61` create → `76` `AllowMultiple: true` → все вхождения заменены, `Full` → `77` status 7 skipped → `99` deleted), пустые шаги (`0`, `47`) и `final_state == build_snapshot(102)` | Расхождение с реальными proto/JSON форматами Antigravity (вызовы в пачках `idx 12/18/25/49/62`, реальный `Remove-Item`, `status = 7` до проверки конфликта, 0-based `idx`) |

Дополнительные тесты верификатора (6, всего тестов 22):
- `timetravel_t4b_create_after_partial_resets_patches` — после частичных правок полная запись файла даёт `Full` и пустой `partial_patches`;
- `timetravel_t7b_step_status_and_result_status_are_checked_independently` — статус шага и `ToolResultInfo.status` проверяются отдельно, 6 или 7 в любом из них пропускает операцию;
- `timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read` — неверный `Total Bytes` при остальном корректном чтении не даёт полного чтения;
- `timetravel_t9c_partial_view_after_full_knowledge_keeps_content` — частичный `view_file` не стирает и не заменяет уже известное содержимое;
- `timetravel_t12b_file_written_again_after_deletion_is_not_deleted` — после удаления и повторной записи `deleted = false`, содержимое новое;
- `timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts` — `AllowMultiple: true` заменяет все вхождения, `false` при >1 вхождении даёт `Conflict`.
