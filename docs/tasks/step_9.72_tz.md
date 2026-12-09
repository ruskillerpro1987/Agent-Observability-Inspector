# ТЗ: шаг 9.72 — вкладка «Файлы» применяет `edit_file` со списком правок `Edits`

Шаг 9.71 закрыт (`e49de33`). С 04.12.2026 Antigravity пишет часть правок одним вызовом со списком:
```
edit_file { "Path": "…", "Edits": [ { "Target": "…", "Replacement": "…" }, … ] }
```
Ответ — `Applied N edits (M replacements) in <путь> (+a/-b lines).`; при ошибке — `status=7` и `no edits were applied; fix these and send all the edits again:` со строками `- edit K: …`. В шаге 9.69 такие вызовы научилась читать проверка кода (`codeLayers.ts`). Вкладка «Файлы» (`src-tauri/src/analysis/timetravel.rs`, `apply_operation`) читает у `edit_file` только `Target` / `Replacement` на верхнем уровне — вызов со списком пропускается целиком, и «Файлы» показывают устаревшее содержимое файла (или ложный конфликт, когда следующая обычная правка не находит свой текст в устаревшем содержимом).

Замер (верификатор, код `e49de33`, 944 сессии):
- вызовов `edit_file` со списком 117 в 51 сессии (Spesen 43, AOI 8); 08.12 было 74 в 30;
- правила Antigravity — по его ответам в базах: правки списка ищутся в тексте файла ДО вызова (сообщение «edit 1's Target is inside edit 2's Target»), применяются все или ни одной («no edits were applied»), `Target`, который встречается несколько раз, заменяет все вхождения (в 4 вызовах M > N; в c7395a9a правки встречаются 1 + 1 + 2 раза → «3 edits (4 replacements)»);
- с правкой по этому ТЗ: итоговые «Файлы» изменились ровно в 49 сессиях — во всех есть списки (остальные 895 — байт в байт как на `e49de33`): содержимое 71 файла обновлено, 11 файлов появились как `Partial`, 3 ложных `Conflict` стали `Full`, новых конфликтов 0;
- сверка с чтением агентом: среди файлов, которые агент целиком перечитал после правок списком, «Файлы» до чтения не совпадали с прочитанным в 6 случаях из 23, теперь — в 3 из 24, и все 3 — файл переписал саб-агент в другой сессии (не ошибка правила).

Режим — починка: код существует. Меняются `src-tauri/src/analysis/timetravel.rs` и `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`. Остальной код и документацию не менять. TypeScript не меняется.

## 0. Короткая схема: одна сессия builder

Код дан листингом, тесты написал верификатор. Одна сессия builder делает всё по порядку:
1. коммит ТЗ (`Role: orchestrator`);
2. коммит двух файлов тестов верификатора (`Role: tester`, §5);
3. шаг 0 — он же красный прогон;
4. код по §2–§3, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §6.4.

Заготовки нет: тесты вызывают существующие экспорты (`final_state`, `build_snapshot`, типы `FileSnapshot`, `ConflictReason`, `FileCompleteness`).

## 1. Правило
Вызов `edit_file`, у которого `Target` — не строка (нет или другой тип), а `Path` — строка и `Edits` — массив, — правка списком. Вызов с `Target`-строкой обрабатывается как сейчас, `Edits` у него не читается. Неудавшийся вызов (статус результата или шага результата 6 или 7) не применяется, как сейчас.

1.1. Каждый элемент списка — объект со строками `Target` и `Replacement`. Если хоть один элемент не такой (не объект, `Target` или `Replacement` нет или не строка) или список пустой — вызов пропускается целиком: файл не появляется и не меняется. Пустой `path_key(Path)` — тоже пропуск.

1.2. Файл `Full`: все `Target` ищутся в содержимом ДО вызова (после замены `\r\n` на `\n` в `Target` и `Replacement`); каждый `Target` заменяет все свои вхождения (`match_indices`, слева направо, без перекрытия с собой); замены собираются в порядке позиций в файле. Всё или ничего — проверки в таком порядке:
- по списку, первая правка с пустым `Target` → конфликт `EmptyTarget`; первая правка, `Target` которой не найден → конфликт `TargetNotFound` (какая из двух причин — решает первая по списку плохая правка);
- затем все найденные места сортируются по (начало, конец, номер правки); если начало места меньше конца предыдущего (места пересекаются; стык — не пересечение) → конфликт `AmbiguousTarget` у правки с бо́льшим номером в списке из первой такой пары.
Конфликт: файл становится `Conflict`, содержимое не меняется, в `conflicts` одна запись на вызов: `step_idx` — шаг результата, `call_id` вызова, `tool` `edit_file`, `target` / `replacement` — плохой правки как пришли (без замены `\r\n`).

1.3. Файл `Conflict` — вызов ничего не меняет (как сейчас у одиночной правки).

1.4. Файла нет или он `Partial` (или `Full` без содержимого) — файл `Partial`, в `partial_patches` по патчу на каждую правку в порядке списка: `step_idx` — шаг результата, `call_id`, `tool` `edit_file`, `target` / `replacement` как пришли.

## 2. `src-tauri/src/analysis/timetravel.rs`
2.1. В `apply_operation` ветка `"edit_file"` начинается так (дальше — прежний вызов `apply_edit` без изменений, только `if let` стал `else if let`):
```rust
        "edit_file" => {
            if arg_str(op.call, "Target").is_none() {
                if let (Some(raw_path), Some(Value::Array(items))) =
                    (arg_str(op.call, "Path"), op.call.arguments.get("Edits"))
                {
                    apply_edit_list(files, op, raw_path, items);
                }
            } else if let (Some(raw_path), Some(raw_target), Some(raw_replacement)) = (
```
2.2. Новая функция — сразу перед `fn record_conflict(`:
```rust
/// `edit_file` with a list of edits (`Edits: [{Target, Replacement}, ...]`): all edits are matched
/// against the content before the call, each `Target` replaces all of its occurrences, and the
/// call is all-or-nothing (empty, missing or overlapping targets leave the content unchanged).
fn apply_edit_list(
    files: &mut BTreeMap<String, FileSnapshot>,
    op: &PairedOperation<'_>,
    raw_path: &str,
    items: &[Value],
) {
    let mut pairs: Vec<(&str, &str)> = Vec::with_capacity(items.len());
    for item in items {
        let (Some(target), Some(replacement)) = (
            item.get("Target").and_then(Value::as_str),
            item.get("Replacement").and_then(Value::as_str),
        ) else {
            return;
        };
        pairs.push((target, replacement));
    }
    if pairs.is_empty() {
        return;
    }

    let key = path_key(raw_path);
    if key.is_empty() {
        return;
    }

    let edit_at = |i: usize| EditOperation {
        step_idx: op.result_step.idx,
        call_id: &op.call.call_id,
        tool: "edit_file",
        raw_path,
        raw_target: pairs[i].0,
        raw_replacement: pairs[i].1,
        allow_multiple: true,
    };
    let patch_at = |i: usize| FilePatch {
        step_idx: op.result_step.idx,
        call_id: op.call.call_id.clone(),
        tool: "edit_file".to_string(),
        target: pairs[i].0.to_string(),
        replacement: pairs[i].1.to_string(),
    };

    let entry = files.entry(key.clone()).or_insert_with(|| FileSnapshot {
        path: key,
        completeness: FileCompleteness::Partial,
        content: None,
        partial_patches: Vec::new(),
        conflicts: Vec::new(),
        deleted: false,
    });

    match entry.completeness {
        FileCompleteness::Partial => {
            entry.partial_patches.extend((0..pairs.len()).map(patch_at));
        }
        FileCompleteness::Conflict => {}
        FileCompleteness::Full => {
            let Some(current) = entry.content.clone() else {
                entry.completeness = FileCompleteness::Partial;
                entry.partial_patches.extend((0..pairs.len()).map(patch_at));
                return;
            };

            let normalized: Vec<(String, String)> = pairs
                .iter()
                .map(|(t, r)| (t.replace("\r\n", "\n"), r.replace("\r\n", "\n")))
                .collect();

            let mut ranges: Vec<(usize, usize, usize)> = Vec::new();
            for (i, (target, _)) in normalized.iter().enumerate() {
                if target.is_empty() {
                    record_conflict(entry, &edit_at(i), ConflictReason::EmptyTarget);
                    return;
                }
                let before = ranges.len();
                for (start, _) in current.match_indices(target.as_str()) {
                    ranges.push((start, start + target.len(), i));
                }
                if ranges.len() == before {
                    record_conflict(entry, &edit_at(i), ConflictReason::TargetNotFound);
                    return;
                }
            }

            ranges.sort_unstable();
            for pair in ranges.windows(2) {
                if pair[1].0 < pair[0].1 {
                    let i = pair[0].2.max(pair[1].2);
                    record_conflict(entry, &edit_at(i), ConflictReason::AmbiguousTarget);
                    return;
                }
            }

            let mut updated = String::with_capacity(current.len());
            let mut pos = 0;
            for (start, end, i) in ranges {
                updated.push_str(&current[pos..start]);
                updated.push_str(&normalized[i].1);
                pos = end;
            }
            updated.push_str(&current[pos..]);
            entry.content = Some(updated);
        }
    }
}
```
Больше в файле ничего не менять. `cargo fmt` не меняет этот текст.

## 3. `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`
В разделе «### 7.1 Файлы» сразу ПЕРЕД строкой, которая начинается с `**`replace_file_content`**`, вставить отдельной строкой дословно:
`**`edit_file`** — A: `Path` и либо `Target`, `Replacement` (одна правка), либо (с 04.12.2026) `Edits` — список правок `[{Target, Replacement}, …]`. R: `Made 1 replacement in <путь> starting at line N (+a/-b lines).` / `Applied N edits (M replacements) in <путь> (+a/-b lines).`. Правки списка ищутся в тексте файла до вызова, каждый `Target` заменяет все свои вхождения (M ≥ N); при ошибке не применяется ни одна — `status=7`, `no edits were applied; fix these and send all the edits again:` и строки `- edit K: …`. Вкладка «Файлы» (`apply_edit_list` в `src-tauri/src/analysis/timetravel.rs`) применяет список так же.`
Остальной текст не менять. Записи в `docs/decisions` не нужно: правило проверки, вердикт, сигнал и формат ответа MCP не меняются, меняется только чтение базы для вкладки «Файлы» (PROJECT_RULES §9 п.6).

## 4. Что не меняется
- Одиночная правка `edit_file` (`Target` / `Replacement`), `replace_file_content`, `write_file`, чтения — как сейчас (в том числе неоднозначный `Target` одиночной правки — конфликт).
- TypeScript (`codeLayers.ts` и др.) — не трогать.
- Типы `FileSnapshot`, `FilePatch`, `FileConflict`, `ConflictReason` не меняются (новых причин конфликта нет).

## 5. Тесты (написал верификатор; уже лежат в проекте)
- `tests/fixtures/edits972_real.json` — 6 настоящих случаев (Spesen 6.x; названия городов заменены на `OrtA`…; AOI 6552e128): только вызовы одного файла и их результаты; `expected_files` — `final_state` эталона; у R1 и R3 есть `truth_steps` — те же шаги плюс полное чтение файла агентом после правок (содержимое обязано совпасть с прочитанным — истина не зависит от эталона);
- `src-tauri/tests/edits972_test.rs` — 26 тестов: правило §1 по пунктам (к исходному тексту, все вхождения, порядок по позициям, стык, многобайтовые символы, порядок ошибок, пересечения, `Conflict`, цепочка вызовов и `build_snapshot` между ними, `\r\n`, `Partial`, плохие аргументы, `Target`-строка, неудавшийся вызов, одиночная правка) и настоящие случаи.

На коде `e49de33` красные 21 из 26 (5 зелёных — ограничители: плохие аргументы, неудавшийся вызов, `Target`-строка, одиночная правка). Builder файлы тестов не меняет. Старые тесты и фикстуры не меняются.

## 6. Builder

6.0. Порядок до кода:
1. Коммит ТЗ (`Role: orchestrator`).
2. Коммит двух файлов тестов §5 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 0 failed / 5107, `cargo test` 21 failed / 469 (все — `edits972_test.rs`). Этот прогон — красный гейт.

6.1. Код — по §2 и §3 дословно (отступы, переводы строк LF). SHA-256 двух файлов после правки должны совпасть с хешами из промпта.

6.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации — сколько требует `verify_task` (не меньше 4 убитых на файл с логикой). Обязательны: «без вызова `apply_edit_list`», «только первое вхождение (`.take(1)` у `match_indices`)», «без проверки пересечений», «плохой элемент пропускается (`continue` вместо `return`)», «`Partial` — один патч на вызов», «без сортировки мест»;
- `capture_evidence`;
- `verify_task --base e49de33` без `--solo` → TASK DONE.

6.3. Отчёт: числа шага 0 и гейтов, мутации, хеши двух файлов, коммиты.

6.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 двух файлов §2–§3 совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 7. Что не делаем в 9.72
- Не разбираем текст ответа (`+a/-b lines`, число замен) и не сверяем его с «Файлами».
- Изменения файла командами и саб-агентами в других сессиях «Файлы» по-прежнему не видят.

## 8. Проверка верификатора (агент её не делает)
- Сверка двух файлов байт в байт с эталоном, свои мутации по коду агента.
- Итоговые «Файлы» кодом агента по 944 сессиям — равенство с эталоном.
