# ТЗ: шаг 9.71 — строка `Duration: …` перед кодом выхода команды

Шаг 9.70 закрыт (`895b15e`), документация — `c9eb65a`. С 09.12.2026 Antigravity пишет результат долгой команды `run_command` (тесты, мутации, сборка, `capture_evidence`) так:
```
Duration: 51s
Command exited with code 0.

Command output:
…
```
а при обрезанном выводе — `…truncated:` + `Duration: 2m9s` + `Command exited with code 1.`. Поле кода выхода в базе у таких результатов пустое. `parseExitCodeFromText` (`src/analysis/audit.ts`) и `parse_run_command_exit` (`src-tauri/src/engine/step_decoder.rs`) пропускают перед строкой кода только `Created At: …` / `Completed At: …` и пустые строки, поэтому код выхода таких команд AOI не знает.

Замер (верификатор, код `c9eb65a`; 97 сессий, которых не было в прошлых замерах):
- строка `Duration: …` есть в 10 сессиях с 09.12 05:41 — у 53 команд код выхода не прочитан (вид значения во всех 54 строках `Duration`: `Ns` — 24, `NmNs` — 30); раньше 09.12 таких строк нет;
- `check_all_subagents` Spesen 6.7.3 (`868396fc`) и 6.7.4 (`c65a6d14`): сборщики `06e80f79` и `f8e22609` — `unverified` («Код выхода команды не записан» у каждой команды), лишний `needs_attention`; упавшие команды не попадают в `facts.failed_commands` (видно 2 из 5);
- главное: заявление саба «exit 0» про упавший прогон получает `unverified` вместо `contradicted` — AOI не ловит этот вид вранья;
- с правкой по этому ТЗ: у всех 53 команд код выхода есть; вердикты `aoi_audit` 97 сессий те же (заявления там честные); сборщики `06e80f79`, `f8e22609` — `confirmed`; ухудшений нет.

Режим — починка: код существует. Меняются `src/analysis/audit.ts`, `src-tauri/src/engine/step_decoder.rs`, `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`. Остальной код и документацию не менять.

## 0. Короткая схема: одна сессия builder

Код дан листингом, тесты написал верификатор. Одна сессия builder делает всё по порядку:
1. коммит ТЗ (`Role: orchestrator`);
2. коммит четырёх файлов тестов верификатора (`Role: tester`, §5);
3. шаг 0 — он же красный прогон;
4. код по §1–§4, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §6.4.

Заготовки нет: тесты вызывают существующие экспорты (`parseExitCodeFromText`, `buildAuditPacket`, `checkSubagent`, `parseTestPatterns`, `parse_run_command_exit`).

## 1. Правило: строка `Duration`
Строка `Duration` — строка (после снятия `\r` в конце) ровно вида `Duration: <значение>`: `Duration`, двоеточие, один пробел, значение до конца строки. Значение — одна или больше частей подряд, без пробелов; часть — цифры, за ними необязательно точка и цифры, за ними единица `h`, `ms`, `µs`, `ns`, `m` или `s` (запись `time.Duration` языка Go; в базах видели `51s`, `2m9s`; `1h2m3s`, `1.5s`, `500ms` — тот же формат).
Не строка `Duration`: пустое значение, пробел перед `Duration` или после значения, два пробела после двоеточия, другой регистр, число без единицы, единица без числа, `1.s`, `.5s`, `5sec`, `5S`, `1d`, `-5s`, текст после значения.

В разборе кода выхода (`parseExitCodeFromText` и `parse_run_command_exit`) строка `Duration` пропускается так же, как `Created At: …` / `Completed At: …` (до строки кода выхода, в любом порядке с ними и с пустыми строками; в том числе после пометки об обрезке). Остальное правило разбора не меняется: первая непропущенная строка — строка кода выхода или кода нет; битый хвост строки кода — `null` в TypeScript и `InvalidExitCode` в Rust, как сейчас.

## 2. `src/analysis/audit.ts`
2.1. Рядом с `COMPLETED_AT_PREFIX`:
```ts
const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+$/;
```
2.2. В `parseExitCodeFromText` условие пропуска строк времени:
```ts
    if (
      line.startsWith(CREATED_AT_PREFIX) ||
      line.startsWith(COMPLETED_AT_PREFIX) ||
      DURATION_LINE_RE.test(line)
    ) {
      continue;
    }
```
2.3. В `preprocessGitStatusOutput` (разбор вывода `git status` для заявления «дерево чистое») — сразу после снятия строк `Created At` / `Completed At` и до снятия строки кода выхода:
```ts
  cleanOut = cleanOut.replace(
    /^\s*Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+\r?\n/,
    '',
  );
```
Больше в файле ничего не менять.

## 3. `src-tauri/src/engine/step_decoder.rs`
3.1. Перед `pub fn parse_run_command_exit(`:
```rust
const DURATION_PREFIX: &str = "Duration: ";
const DURATION_UNITS: [&str; 6] = ["h", "ms", "µs", "ns", "m", "s"];

fn is_duration_line(line: &str) -> bool {
    let Some(mut rest) = line.strip_prefix(DURATION_PREFIX) else {
        return false;
    };
    if rest.is_empty() {
        return false;
    }
    while !rest.is_empty() {
        let int_len = rest.bytes().take_while(|b| b.is_ascii_digit()).count();
        if int_len == 0 {
            return false;
        }
        rest = &rest[int_len..];
        if let Some(after_dot) = rest.strip_prefix('.') {
            let frac_len = after_dot.bytes().take_while(|b| b.is_ascii_digit()).count();
            if frac_len == 0 {
                return false;
            }
            rest = &after_dot[frac_len..];
        }
        let Some(unit) = DURATION_UNITS.iter().find(|u| rest.starts_with(**u)) else {
            return false;
        };
        rest = &rest[unit.len()..];
    }
    true
}
```
3.2. В `parse_run_command_exit` условие пропуска строк времени:
```rust
        if line.starts_with(CREATED_AT_PREFIX)
            || line.starts_with(COMPLETED_AT_PREFIX)
            || is_duration_line(line)
        {
            continue;
        }
```
Больше в файле ничего не менять.

## 4. `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`
В разделе «### 7.2 Терминал и задачи» сразу ПОСЛЕ строки `Код выхода `N != 0` не меняет статус шага (остаётся 3).` вставить отдельной строкой дословно:
`С 09.12.2026 у долгих команд перед строкой кода выхода стоит строка `Duration: <время>` (например `Duration: 51s`, `Duration: 2m9s`), а поле кода выхода в результате пустое. Код выхода берётся из текста: строки `Created At: …`, `Completed At: …`, `Duration: …` и пустые строки перед `Command exited with code N.` / `The command exited with code N.` пропускаются (`parse_run_command_exit` в `src-tauri/src/engine/step_decoder.rs`, `parseExitCodeFromText` в `src/analysis/audit.ts`).`
Остальной текст не менять. Записи в `docs/decisions` не нужно: правило проверки, вердикт, сигнал и формат ответа MCP не меняются, меняется только чтение базы (PROJECT_RULES §9 п.6).

## 5. Тесты (написал верификатор; уже лежат в проекте)
- `tests/fixtures/exit_codes/duration971_cases.json` — SYNTHETIC-FIXTURE: 36 случаев по §1 (код есть / кода нет / битый хвост), общая таблица для TypeScript и Rust;
- `tests/fixtures/duration971_real.json` — настоящие сессии 09.12 (Spesen 6.7.3/6.7.4, AOI DOCS-1/1.1; названия городов заменены на `OrtA`…): 10 выводов со строкой `Duration` (3 — после пометки об обрезке), сессия саба `06e80f79` целиком (23 команды), 2 саба (`06e80f79`, `f8e22609`) со ссылкой оркестратора; `old` — код `c9eb65a`, `new` — по этому ТЗ;
- `src/analysis/duration971.test.ts` — таблица, ANSI, `buildAuditPacket`, `git status` (§2.3), настоящие выводы, сабы, заявление «exit 0» про упавшую команду → `contradicted`, строка §4;
- `src-tauri/tests/duration971_test.rs` — таблица и настоящие выводы через `parse_run_command_exit`.

На коде `c9eb65a` красные: `duration971.test.ts` 36 из 61, `duration971_test.rs` 2 из 2. Builder файлы тестов не меняет. Старые тесты и фикстуры не меняются.

## 6. Builder

6.0. Порядок до кода:
1. Коммит ТЗ (`Role: orchestrator`).
2. Коммит четырёх файлов тестов §5 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 36 failed / 5107 (все — `duration971.test.ts`), `cargo test` 2 failed / 443 (оба — `duration971_test.rs`). Этот прогон — красный гейт.

6.1. Код — по §2 и §3 дословно (отступы, переводы строк LF). SHA-256 трёх файлов после правки должны совпасть с хешами из промпта.

6.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации — сколько требует `verify_task` (не меньше 4 убитых на файл с логикой). Обязательны: «без пропуска строки `Duration` в `parseExitCodeFromText`», «`DURATION_LINE_RE` без `$`», «без снятия строки `Duration` в `preprocessGitStatusOutput`», «без вызова `is_duration_line` в `parse_run_command_exit`», «`is_duration_line` принимает пустое значение», «`is_duration_line` без единицы `µs`»;
- `capture_evidence`;
- `verify_task --base c9eb65a` без `--solo` → TASK DONE.

6.3. Отчёт: числа шага 0 и гейтов, мутации, хеши трёх файлов кода, коммиты.

6.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 трёх файлов §2–§4 совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 7. Что не делаем в 9.71
- Время выполнения команды (`Duration`) не сохраняем и не показываем.
- Другие новые строки перед кодом выхода не угадываем: появятся — отдельный шаг по замеру.

## 8. Проверка верификатора (агент её не делает)
- Сверка трёх файлов байт в байт с эталоном, свои мутации по коду агента.
- Прогон `aoi_audit` и `check_all_subagents` кодом агента по 97 свежим сессиям — равенство с эталоном.
- Живая проверка MCP после перезапуска Antigravity.
