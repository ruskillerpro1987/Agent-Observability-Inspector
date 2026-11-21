# ТЗ: шаг 9.40 — прогоны capture_evidence засчитываются гейтам

Шаг 9.39 закрыт (`4962d08`). Проверка процесса (`--process`, `src/analysis/processChecks.ts`) засчитывает гейт только за запуск через `scripts/evidence.mjs`. Но `scripts/capture_evidence.mjs` сам запускает каждую команду из `suites` файла `scripts/evidence.config.json` через тот же журнал (RUN_LOG, номер RUN) и печатает по строке на каждую: `[capture] <file>: <итог> (exit <код>, RUN-<N>)`. Если агент гонял полный `npm test` или полный `cargo test` только так, AOI пишет «Нет успешного запуска через scripts/evidence.mjs» и ставит итог `violations`.

Пример: f1bd296a. Полный `cargo test` через evidence был только в команде с общим кодом 1 (шаг 124), а на шаге 138 `capture_evidence` прогнал его зелёным: `[capture] RUST_RESULTS.md: 274 passed, 0 failed (exit 0, RUN-4092)`. AOI пишет `gate_cargo_test` missing.

Замер верификатора по 538 сессиям (код `4962d08`, все слои, правила проекта):
- гейт missing → done у 6 сессий: `gate_tests` у 3ae29b7e, 59203904, 67d61ce6, 74d48c8f, cad1b2f7; `gate_cargo_test` у f1bd296a. Все 9 строк `[capture]` в этих сессиях — полные зелёные прогоны;
- итог `violations` → `warnings` у 3ae29b7e, cad1b2f7, f1bd296a, `violations` → `clean` у 74d48c8f;
- у остальных сессий ни один пункт (статус, шаг, пояснение) не меняется.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять. Заготовка не нужна: новых экспортов нет (меняется только тип `ProcessRules`).

## 1. TS: `processChecks.ts`
### 1.1 `parseProcessRules`: список `suites`
В `ProcessRules` добавляется необязательное поле `suites?: { file: string; command: string }[]`. Его заполняет `parseProcessRules` из массива `suites` файла правил: в порядке файла берутся записи-объекты, у которых `file` — непустая строка и `command` — строка (лишние поля не переносятся; одинаковые `file` не склеиваются). Прочие записи пропускаются. Если подходящих записей нет (или `suites` нет, или это не массив), поля `suites` в результате нет совсем (не `[]` и не `undefined`). `mutationPaths`, `mutationExclude`, `gates` и случаи `null` не меняются.

### 1.2 Засчитывание гейта по `capture_evidence`
Для всех шести гейтов (`gate_typecheck`, `gate_build`, `gate_tests`, `gate_cargo_fmt`, `gate_cargo_clippy`, `gate_cargo_test`) запуск засчитывается, если выполнено одно из двух:
- как раньше: код выхода команды ровно `0` и внутренняя команда какого-то запуска через evidence подходит гейту;
- новое: переданы правила проекта (`processRules`) с полем `suites`; код выхода команды ровно `0`; в команде запускается `scripts/capture_evidence.mjs` (по тем же правилам, что и в пункте `capture_evidence`, в том числе внутри `{ … }`); в выводе команды есть строка, которая
  - начинается ровно с `[capture] ` (с начала строки);
  - дальше `<file>: ` — `<file>` это текст до первого `: ` (не пустой);
  - кончается на `(exit 0, RUN-<цифры>)`, после чего допускаются только пробельные знаки (в том числе `\r`);
  
  и в `suites` есть запись с ровно таким `file` (регистр учитывается), чья `command` подходит гейту по тем же правилам, что и внутренняя команда запуска через evidence (для `gate_tests` — полный прогон, для `gate_cargo_test` — полный `cargo test` по грамматике 9.39 и т.д.).

Засчитывается первая по порядку команд, подходящая под любое из двух правил; `stepIdx` — её шаг. Пояснение: если команда подходит под первое правило — прежнее `Запущено через evidence, код выхода 0`; иначе ровно `Запущено через capture_evidence, код выхода 0`. Пояснения `na` и `missing`, применимость гейтов (в том числе по `applies_to`) и все остальные пункты процесса (в том числе сам пункт `capture_evidence`) не меняются. Без правил проекта (`processRules` не передан или `null`) всё как раньше.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
В конце абзаца «Процесс: …» (после последнего предложения `Если файл правил не читается как JSON или в нём нет `verify.mutation_paths`, действуют правила AOI по умолчанию.`) через пробел дописать дословно:

Гейт засчитывается и по запуску `scripts/capture_evidence.mjs` с кодом выхода 0: если в его выводе есть строка `[capture] <файл>: … (exit 0, RUN-<N>)`, а команда записи `suites` с этим `file` относится к гейту (пояснение «Запущено через capture_evidence, код выхода 0»); без файла правил так не засчитывается.

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/process940_real.json` — `{ workspaceRoot: 'f:/AI/Antigravity', rules_text, cases }`. `rules_text` — нынешний `scripts/evidence.config.json` (концы строк LF).

`cases` — 8 случаев из реальных сессий: 3ae29b7e, 59203904, 67d61ce6, 74d48c8f, cad1b2f7 (`gate_tests`), f1bd296a (`gate_cargo_test`) — меняются; f1bd296a (`gate_tests`) и 92b76f63 (`gate_cargo_test`) — контроль. Поля: `session`, `gate`, `note`, `writes` — `{ step, path }` записи в проект (путь абсолютный, `/`); `commands` — `{ step, command, exit_code, output }`: все команды, где через evidence запускается что-то, подходящее гейту, и все запуски `capture_evidence`; `output` у запусков `capture_evidence` — только строки вывода, начинающиеся с `[capture]` (через `\n`, как есть, в том числе с `\r`), у остальных `''`; `before` / `after` — `{ status, stepIdx, detail }` пункта `gate` на `4962d08` и по этому ТЗ. Вход `checkProcess`: `{ workspaceRoot, commands, accesses, finalResponse: null, taskText: null, processAvailable: true, processRules: parseProcessRules(rules_text) }`, где запись → `FileAccess { stepIdx: step, callId: 'w<i>', tool: 'write_file', kind: 'write', rawPath: path, path, inside: true }`, команда → `CommandRecord { stepIdx: step, callId: 'c<i>', commandLine: command, cwd: null, exitCode: exit_code, status: null, output }`.

Урезанный вход даёт тот же пункт гейта, что полная сессия (и на `4962d08`, и по этому ТЗ).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/process940.test.ts`. Синтетика: корень `f:/W`; гейт считается через `checkProcess` (вход как в п.3, `finalResponse: null`, `taskText: null`, `processAvailable: true`); запись `f:/W/src/a.ts` для гейтов TS и `f:/W/src-tauri/src/a.rs` для гейтов Rust (как в п.3); FR — `parseProcessRules(rules_text)` из фикстуры; CAP — команда `node scripts/capture_evidence.mjs`; U(n) — строка `[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit n, RUN-7)`; S(n) — `[capture] RUST_RESULTS.md: 3 passed, 0 failed (exit n, RUN-8)`; EV(x) — `node scripts/evidence.mjs --label "g" -- "x"`; команда на шаге 5 с кодом 0, если не сказано иное; DC(n) — `{ status: 'done', stepIdx: n, detail: 'Запущено через capture_evidence, код выхода 0' }`; DE(n) — `{ status: 'done', stepIdx: n, detail: 'Запущено через evidence, код выхода 0' }`; MISSING — `{ status: 'missing', stepIdx: null, detail: 'Нет успешного запуска через scripts/evidence.mjs' }`.

**Реальные данные.**
1. Для каждого случая пункт `gate` (`status`, `stepIdx`, `detail`) = `after`.
2. `before` ≠ `after` ровно у первых шести случаев (3ae29b7e, 59203904, 67d61ce6, 74d48c8f, cad1b2f7, f1bd296a `gate_cargo_test`), у всех шести `before` — MISSING.

**`parseProcessRules`.**
3. FR: `suites` = `[{ file: 'UNIT_RESULTS.md', command: 'npm test' }, { file: 'RUST_RESULTS.md', command: 'cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast' }]`.
4. Файл `{"verify":{"mutation_paths":[]},"suites":[{"file":"A.md","command":"x","min_tests":1},{"file":"","command":"y"},{"file":5,"command":"z"},{"command":"w"},{"file":"B.md"},{"file":"B.md","command":5},"s",null,{"file":"A.md","command":"v"}]}` → `suites` = `[{ file: 'A.md', command: 'x' }, { file: 'A.md', command: 'v' }]`, `gates` как раньше.
5. Нет поля `suites` в результате (`'suites' in r` — `false`) у: `{"verify":{"mutation_paths":[]}}`; `{"verify":{"mutation_paths":[]},"suites":[]}`; `{"verify":{"mutation_paths":[]},"suites":{"file":"A.md","command":"x"}}`; `{"verify":{"mutation_paths":[]},"suites":[{"command":"npm test"}]}`. Прежние `null` остаются `null`.

**Засчитывание по `capture_evidence` (правила FR).**
6. CAP с выводом U(0) → `gate_tests` DC(5); CAP с выводом S(0) → `gate_cargo_test` DC(5); CAP с выводом U(0) → `gate_cargo_test` MISSING; CAP с выводом S(0) → `gate_tests` MISSING.
7. Засчитывается (`gate_tests` DC(5)) для CAP с выводом: `vitest…\nU(0)\n[capture] RUST_RESULTS.md: 0 passed, 1 failed (exit 1, RUN-8)\ndone`; U(0) + `\r\n`; U(0) + `  `; `[capture] UNIT_RESULTS.md: 5 passed (2 files), 0 failed (exit 0, RUN-7)`; `[capture] UNIT_RESULTS.md: (exit 0, RUN-7)`; `[capture] UNIT_RESULTS.md: итог не распознан (exit 0, RUN-123456)`; и для команд с выводом U(0): `node .\scripts\capture_evidence.mjs`; `node F:/W/scripts/capture_evidence.mjs`; `if ($?) { node scripts/capture_evidence.mjs }`; `node scripts/fixture_sidecars.mjs --clean; node scripts/capture_evidence.mjs`.
8. Не засчитывается (`gate_tests` MISSING): CAP с выводом U(1); U(01); U(0) с кодом выхода команды 1; с кодом `null`; CAP с выводом `[capture] UNIT_RESULTS.md: 5 passed, 0 failed (exit 0, RUN-x)`; `… (exit 0, RUN-7)!`; `… (exit 0, RUN-7) ok`; `… (exit 0 RUN-7)`; ` [capture] UNIT_RESULTS.md: … (exit 0, RUN-7)` (пробел в начале); `x[capture] UNIT_RESULTS.md: …`; `[capture]UNIT_RESULTS.md: …`; `[Capture] UNIT_RESULTS.md: …`; `[capture] unit_results.md: … (exit 0, RUN-7)`; `[capture] UNIT_RESULTS.md 5 passed (exit 0, RUN-7)` (нет `: `); `[capture] OTHER.md: … (exit 0, RUN-7)`; пустой вывод; команды с выводом U(0): `echo "[capture] x"`; `node scripts/capture_evidence_x.mjs`; `node scripts/evidence.mjs --label "g" -- "npm test -- --run src/a.test.ts"`; `cat scripts/capture_evidence.mjs`.
9. Правила: CAP с выводом U(0) → MISSING без `processRules`, с `processRules: null` и с правилами из `{"verify":{"mutation_paths":[],"required_commands":[{"command":"npm test"}]}}` (у последних нет `suites`, а `gate_tests` применим, как без файла правил).
10. Команда записи `suites` должна подходить гейту. Правила `{"verify":{"mutation_paths":[],"required_commands":[{"command":"npm test","applies_to":["src/**"]},{"command":"cargo test","applies_to":["src-tauri/**"]},{"command":"npm run typecheck","applies_to":["src/**"]}]},"suites":[{"file":"A.md","command":"npm test -- --run src/x.test.ts"},{"file":"B.md","command":"npm test"},{"file":"R.md","command":"cargo test --test x"},{"file":"S.md","command":"cargo test --no-fail-fast"},{"file":"T.md","command":"npm run typecheck"},{"file":"A.md","command":"npm test -- --run"}]}`, CAP со строкой `[capture] <file>: 1 passed (exit 0, RUN-1)`: A.md → `gate_tests` DC(5) (подходит вторая запись A.md); B.md → `gate_tests` DC(5); R.md → `gate_cargo_test` MISSING; S.md → `gate_cargo_test` DC(5); T.md → `gate_typecheck` DC(5), `gate_tests` MISSING; B.md → `gate_typecheck` MISSING.
11. Порядок и пояснение (FR): EV(`npm test`) шаг 3 и CAP с U(0) шаг 7 → DE(3); CAP с U(0) шаг 3 и EV(`npm test`) шаг 7 → DC(3); одна команда `node scripts/evidence.mjs --label "g" -- "npm test"; node scripts/capture_evidence.mjs` шаг 4 с выводом U(0) → DE(4); CAP с U(1) шаг 2, CAP с U(0) шаг 6 → DC(6).
12. Неприменимый гейт как раньше: FR, запись только `f:/W/docs/a.md`, CAP с U(0) → `gate_tests` `na`, пояснение и шаг — как на `4962d08`. Пункт `capture_evidence` для CAP с выводом U(0) и записью `f:/W/src/a.ts` — как на `4962d08`.

**Документация.**
13. `docs/VERIFIER_GUIDE.md` содержит вставку п.2 дословно, сразу после `действуют правила AOI по умолчанию.` и пробела, и после вставки — конец строки.

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 4 KILLED в новом коде п.1.1 и п.1.2 вместе, из них хотя бы 2 — в разборе строки `[capture]`.
- `verify_task --base 4962d08` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на f1bd296a (`gate_cargo_test` done 138, итог `warnings`), 74d48c8f (итог `clean`); контроль — 92b76f63 (cargo test done 89, пояснение evidence).
