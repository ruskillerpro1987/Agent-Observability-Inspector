# ТЗ: шаг 9.38 — проверка процесса по правилам проекта (scripts/evidence.config.json)

Шаг 9.37 закрыт (`4fceb9d`). Проверка процесса (`--process`, `src/analysis/processChecks.ts`) решает, какие гейты и мутации нужны, по своим правилам: гейты typecheck / build / полный прогон — при правке любого файла кода (`.ts`, `.tsx`, `.css`, `.rs`, `.mjs`, `.cjs`, `.js` вне `artifacts/`), cargo-гейты — при правке `src-tauri/**/*.rs`, мутации — для каждого изменённого файла кода, кроме тестов. У проекта AOI свои правила в `scripts/evidence.config.json` (их применяет `verify_task`): какие правки требуют каждой команды (`applies_to`), каким файлам нужны мутации (`verify.mutation_paths` минус `verify.mutation_exclude`) и освобождение трейлером `Mutation-Exempt: <путь>` в коммите. Из-за расхождения AOI пишет «не выполнено» там, где проект ничего не требует (правка только Rust → «нет проверки типов и сборки»; `src/App.css`, освобождённый трейлером, → «0 из 4 мутаций»; `scripts/check_roles.mjs`, временный `bench.cjs` и даже файл в `node_modules` → «0 из 4»), и «не применимо» там, где проект требует (правка `src-tauri/Cargo.toml` или `src-tauri/tauri.conf.json` → cargo test «Rust не менялся»; правка `package.json` → проверка типов и сборка «Код не менялся»).

Замер верификатора по 538 сессиям (код `4fceb9d`, все слои; правила — нынешний `scripts/evidence.config.json`): итог `violations` → `warnings` у 5 сессий (55a0438d, 79cb574f, 92b76f63, f1bd296a, f860b947), каждая проверена: всё снятое по правилам проекта не требовалось (в том числе трейлеры `Mutation-Exempt` в коммитах этих сессий). Пункты процесса: gate_typecheck done→na 15, missing→na 3, na→missing 1; gate_build done→na 10, missing→na 8, na→missing 1; gate_tests done→na 15, missing→na 5, na→done 1; gate_cargo_test na→done 1, na→missing 1; mutations missing→done 6, missing→na 3, done→na 1. Новые «не выполнено» — настоящие по правилам проекта: 7363ff4a правил `package.json` без проверки типов и сборки, cbcc7a58 правил `src-tauri/tauri.conf.json` без cargo test. Другие слои (заявления, код, целостность, правки защищённых файлов) не меняются ни в одной сессии. Без файла правил результат прежний байт в байт.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)
Чтобы тесты tester компилировались, orchestrator добавляет в `src/analysis/processChecks.ts` заготовку с маркером `CONTRACT-STUB` (тела пишет builder):
- в `ProcessInput` поле `processRules?: ProcessRules | null;`;
- после `export const MIN_MUTATIONS_PER_FILE = 4;`:
```ts
// CONTRACT-STUB (шаг 9.38): заготовка orchestrator, реализация — builder.
export const PROCESS_RULES_FILE = 'scripts/evidence.config.json';

export type GateId =
  | 'gate_typecheck'
  | 'gate_build'
  | 'gate_tests'
  | 'gate_cargo_fmt'
  | 'gate_cargo_clippy'
  | 'gate_cargo_test';

export interface ProcessRules {
  mutationPaths: string[];
  mutationExclude: string[];
  gates: Partial<Record<GateId, string[] | null>>;
}

export function projectGlobMatch(_rel: string, _glob: string): boolean {
  return false;
}

export function parseProcessRules(_text: string): ProcessRules | null {
  return null;
}
```
Больше ничего в коде orchestrator не меняет.

## 1. TS
### 1.1 `projectGlobMatch(rel, glob)` — маска как в `verify_task` (`globMatch` в `scripts/_evidence_lib.mjs`), но без учёта регистра
- В `rel` обратные слэши заменяются на `/`.
- Маска без `/` ищется в любой папке: к ней спереди добавляется `**/`.
- `**/` — любое число папок, в том числе ни одной; `**` (не перед `/`) — любые знаки; `*` — любые знаки, кроме `/`; `?` — один знак, кроме `/`; прочие знаки — буквально (в том числе `.`, `+`, `(`, `)`, `[`, `]`, `{`, `}`, `^`, `$`, `|`, `\`).
- Совпадение — со всей строкой `rel` (от начала до конца), регистр букв не учитывается.

### 1.2 `parseProcessRules(text)` → `ProcessRules | null`
- `text` не разбирается как JSON, или корень не объект (в том числе массив, `null`), или `verify` не объект (в том числе `null`), или `verify.mutation_paths` не массив строк → `null`.
- `mutationPaths` — `verify.mutation_paths`; `mutationExclude` — `verify.mutation_exclude`, если это массив строк, иначе `[]`.
- `gates`: просматриваются записи `verify.required_commands`, затем `suites` (каждое — если массив; не массив — пропускается). Запись учитывается, если это объект со строковым полем `command`. Запись относится к гейту, если её `command` принимает тот же распознаватель, что и запуск этого гейта через evidence (`matchesTypecheck`, `matchesBuild`, распознаватель полного прогона тестов, `cargo fmt`, `cargo clippy`, `cargo test`); одна запись может относиться к нескольким гейтам. Для каждого гейта берётся первая подходящая запись (дальнейшие для этого гейта не учитываются). Значение — её `applies_to`, если это массив строк, иначе `null`. Гейта без подходящей записи в `gates` нет (ключа нет).

### 1.3 `checkProcess` с `processRules`
Если `processRules` не передан или `null` — всё как раньше (байт в байт). Иначе (пояснение «не применимо по правилам» — ровно `Не требуется по scripts/evidence.config.json`, далее NA_RULES):
1. Гейты (`gate_typecheck`, `gate_build`, `gate_tests`, `gate_cargo_fmt`, `gate_cargo_clippy`, `gate_cargo_test`):
   - ключа гейта нет в `gates` → «не применимо», detail NA_RULES;
   - значение `null` → применимость и пояснение «не применимо» как раньше (`Код не менялся` / `Rust не менялся`);
   - массив масок → гейт нужен, если хотя бы один записанный в сессии файл проекта (тот же список путей от корня в нижнем регистре, что и сейчас для применимости) подходит хотя бы под одну маску (`projectGlobMatch`); иначе «не применимо», detail NA_RULES.
   Если гейт нужен — проверка выполнения как раньше (`done` / `missing`, `stepIdx`, пояснения).
2. Мутации: файлы, которые требуют мутаций, — прежние файлы с логикой (код, кроме тестов), которые подходят под какую-нибудь маску `mutationPaths`, не подходят ни под одну маску `mutationExclude` и не освобождены трейлером.
   - Освобождение: команда сессии с кодом выхода ровно `0`, в строке которой есть `git commit` (`/\bgit\s+commit\b/i`), и в ней `Mutation-Exempt:` (именно так, регистр не важен), пробелы, затем путь — знаки до пробела, кавычки (`"`, `'`, `` ` ``) или конца строки. У пути `\` заменяются на `/`, убирается начальное `./` и конечные знаки `,` `;` `:` `.`; сравнение — без учёта регистра с путём файла от корня.
   - Подсчёт запусков и статус — как раньше, но только по оставшимся файлам. Если файлов с логикой не было — как раньше (`na`, `Файлы с логикой не менялись`). Если файлы с логикой были, но после правил не осталось ни одного — `na`, detail NA_RULES.
   - Если освобождённые трейлером файлы есть среди записанных файлов с логикой, подходящих под `mutationPaths` и не подходящих под `mutationExclude`, к пояснению (любому из трёх статусов) добавляется `; Mutation-Exempt: ` и их пути от корня в нижнем регистре через `, ` в порядке первой записи. Пример: `src/a.ts: 4 из 4; Mutation-Exempt: src/app.css`; с выжившими — `src/a.ts: 5 из 4, выжило 1; Mutation-Exempt: src/app.css`; все освобождены — `Не требуется по scripts/evidence.config.json; Mutation-Exempt: src/app.css`.
3. Прочие пункты (`hash_check`, `capture_evidence`, `verify_task`, `ui_measure`, `report_sections`) не меняются. Правила «нет scripts/evidence.mjs → всё na» и «роль tester» действуют как раньше, поверх.

### 1.4 `audit.ts`
В `AuditConfig` поле `processRules?: ProcessRules | null`; `buildAuditPacket` передаёт его в `checkProcess`.

### 1.5 `auditCli.ts`
При проверке процесса с `ruleReader`: после чтения `scripts/evidence.mjs`, только если он есть (`processAvailable` = true), читается `<корень без завершающих / и \>/scripts/evidence.config.json` (тот же корень, что для `evidence.mjs`); текст есть → `config.processRules = parseProcessRules(текст)`, нет → `null`. Без `ruleReader`, без `--process` (`--no-process`) или без `evidence.mjs` файл правил не читается.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
В абзаце «Процесс: …» сразу после предложения, которое кончается словами `это правила проекта AOI, в других проектах их нет.`, через пробел вставить дословно:

Если `scripts/evidence.mjs` есть и есть `scripts/evidence.config.json` (CLI и MCP читают его с диска), гейты и мутации проверяются по его правилам. Гейт нужен, если в сессии записан файл, подходящий под `applies_to` соответствующей команды из `verify.required_commands` или `suites` (команда относится к гейту по тем же правилам, что и запуск через evidence; у команды нет `applies_to` — как без файла правил); если команды для гейта в файле нет или записанные файлы под `applies_to` не подходят, гейт «не применимо» с пояснением «Не требуется по scripts/evidence.config.json». Мутации нужны только тем файлам с логикой, которые подходят под `verify.mutation_paths` и не подходят под `verify.mutation_exclude`, кроме файлов, освобождённых трейлером `Mutation-Exempt: <путь>` в успешной команде `git commit` этой сессии; освобождённые перечисляются в пояснении после `Mutation-Exempt:`. Маски — как в `verify_task` (маска без `/` ищется в любой папке, `**/` — любые папки, в том числе ни одной), регистр букв не учитывается. Если файл правил не читается как JSON или в нём нет `verify.mutation_paths`, действуют правила AOI по умолчанию.

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/process938_real.json` — `{ workspaceRoot: 'f:/AI/Antigravity', rules_text, cases }`. `rules_text` — текст `scripts/evidence.config.json` на `4fceb9d` (концы строк LF). `cases` — 9 реальных сессий (55a0438d, 79cb574f, 92b76f63, f1bd296a, f860b947, 05b3a8d3, 7363ff4a, cbcc7a58 и контрольная 520209cb без изменений), урезанных до нужного: `writes` — `{ step, path }` записи в проект (путь абсолютный, `/`); `commands` — `{ step, command, exit_code, output }` команды через evidence, запуски `mutation_check.mjs` (в `output` только строки `[mutation]`) и `git commit`; `before` / `after` — статусы семи пунктов (`gate_typecheck`, `gate_build`, `gate_tests`, `gate_cargo_fmt`, `gate_cargo_clippy`, `gate_cargo_test`, `mutations`) без правил (`4fceb9d`) и с правилами (по этому ТЗ); `after_mutations_detail` — пояснение пункта `mutations` с правилами. Вход `checkProcess`: `{ workspaceRoot, commands, accesses, finalResponse: null, taskText: null, processAvailable: true }` (+ `processRules: parseProcessRules(rules_text)` для `after`), где запись → `FileAccess { stepIdx: step, callId: 'w<i>', tool: 'write_file', kind: 'write', rawPath: path, path, inside: true }`, команда → `CommandRecord { stepIdx: step, callId: 'c<i>', commandLine: command, cwd: null, exitCode: exit_code, status: null, output }`. Урезанный вход даёт те же статусы и пояснение, что полная сессия.

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/process938.test.ts`. Синтетика: корень `f:/W`, запись — `FileAccess` как в п.3 с `rawPath = path = 'f:/W/<путь>'`; гейт через evidence — `node scripts/evidence.mjs --label "g" -- "<команда>"` с кодом 0; мутация — `node scripts/mutation_check.mjs --file <путь> --find "a" --replace "b" -- "npx vitest run"` с выводом `[mutation] MUT-NNN: KILLED (1 failed)`; RULES — `parseProcessRules(rules_text)` из фикстуры; NA_RULES — `Не требуется по scripts/evidence.config.json`.

**Реальные данные.**
1. В фикстуре 9 случаев; для каждого без правил статусы семи пунктов = `before`, с правилами = `after`, пояснение `mutations` с правилами = `after_mutations_detail`.
2. `before` ≠ `after` ровно у 55a0438d, 79cb574f, 92b76f63, f1bd296a, f860b947, 05b3a8d3, 7363ff4a, cbcc7a58 (в этом порядке); у 520209cb равны.
3. RULES: `mutationPaths` = `['src/**', 'src-tauri/src/**/*.rs', 'scripts/aoi_audit.mjs', 'scripts/repo_reader.mjs', 'scripts/aoi_mcp.mjs']`; в `mutationExclude` 6 масок; `gate_cargo_fmt` = `['src-tauri/**/*.rs']`; `gate_cargo_test` = `['src-tauri/**']`; `gate_tests` равен `gate_typecheck`; в `gate_build` 10 масок.

**`parseProcessRules`.**
4. → `null`: `не json`, `[]`, `null`, `{}`, `{"verify":null}`, `{"verify":"x"}`, `{"verify":{}}`, `{"verify":[]}`, `{"verify":{"mutation_paths":"src/**"}}`, `{"verify":{"mutation_paths":["a",1]}}`.
5. `{"verify":{"mutation_paths":[]}}` → `{ mutationPaths: [], mutationExclude: [], gates: {} }`; `mutation_exclude: "x"` → `[]`.
6. `suites: [{npm test, ['b/**']}, {cargo test --x, 'src'}, {cargo fmt, ['a', 1]}]`, `verify.required_commands: [{npm test -- --run, ['a/**']}, {npm run typecheck (без applies_to)}, {npm run lint, ['x']}, {applies_to ['y'] без command}, {command: 5, applies_to ['z']}, строка 'npm run build']` → `gates` ровно `{ gate_tests: ['a/**'], gate_typecheck: null, gate_cargo_test: null, gate_cargo_fmt: null }`.

**`projectGlobMatch`.**
7. Таблица (rel, маска → итог): `src/a.ts`, `src/**` → да; `src/a/b/c.ts`, `src/**` → да; `srcx/a.ts`, `src/**` → нет; `x/src/a.ts`, `src/**` → нет; `src-tauri/src/lib.rs`, `src-tauri/src/**/*.rs` → да; `src-tauri/src/a/b.rs` → да; `src-tauri/tests/x.rs` → нет; `src/a.test.ts`, `*.test.*` → да; `a.test.ts`, `*.test.*` → да; `src/App.CSS`, `src/**/*.css` → да; `SRC/a.ts`, `src/**` → да; `src\a.ts`, `src/**` → да; `src/a.ts`, `src/*` → да; `src/a/b.ts`, `src/*` → нет; `scripts/aoi_auditxmjs`, `scripts/aoi_audit.mjs` → нет; `src/a1.ts`, `src/a?.ts` → да; `src/a12.ts`, `src/a?.ts` → нет; `src/a/b.ts`, `src/a?b.ts` → нет; `src/a+b.ts`, `src/a+b.ts` → да; `src/aab.ts`, `src/a+b.ts` → нет.

**`checkProcess`.**
8. Без правил (`processRules` нет и `null`) результат одинаков; запись `src-tauri/src/a.rs` → `gate_typecheck` missing.
9. С RULES, запись только `src-tauri/src/a.rs`, команд нет: typecheck / build / tests — `na`, NA_RULES, `stepIdx: null`; fmt / clippy / cargo test — `missing`.
10. С RULES, запись только `src-tauri/Cargo.toml`: cargo test `missing`, fmt `na` NA_RULES; с evidence-запуском `cargo test --manifest-path src-tauri/Cargo.toml` на шаге 5 — cargo test `done`, `stepIdx: 5`.
11. С RULES, запись `package.json`: typecheck / build / tests `missing`; без правил typecheck `na` «Код не менялся».
12. Правила `{ mutationPaths: ['src/**'], mutationExclude: [], gates: {} }`, запись `src/a.ts` → все шесть гейтов `na` NA_RULES.
13. Правила с `gate_typecheck: null`, `gate_cargo_test: null`: запись `src/a.ts` → typecheck `missing`; запись `docs/a.md` → typecheck `na` «Код не менялся»; запись `src/a.ts` → cargo test `na` «Rust не менялся».
14. С RULES: записи `scripts/check_roles.mjs`, `src/a.d.ts`, `src/b.test.ts` → `mutations` `na` NA_RULES; записи `scripts/check_roles.mjs` + `src/a.ts` и 4 мутации на `src/a.ts` → `done`, detail `src/a.ts: 4 из 4`; запись `docs/x.md` → `na` «Файлы с логикой не менялись».
15. С RULES: записи `src/App.css`, `src/a.ts`, 4 мутации на `src/a.ts`, команда `git add -A; git commit -m "s" -m "Mutation-Exempt: src/App.css — только стили"` (код 0) → `done`, detail `src/a.ts: 4 из 4; Mutation-Exempt: src/app.css`; так же `done` при трейлере с путём `SRC/APP.CSS`, `src\App.css`, `./src/App.css`, `src/App.css,`.
16. Трейлер не засчитан (→ `missing`): `git commit` с кодом 1; с кодом `null`; `echo "Mutation-Exempt: src/App.css"` с кодом 0; `git commit -m "Review-Exempt: src/App.css"` с кодом 0. Трейлер на незаписанный `src/b.ts` при записи только `src/a.ts` (4 мутации) → detail ровно `src/a.ts: 4 из 4`.
17. С RULES: запись только `src/App.css` и коммит с трейлером → `na`, detail `Не требуется по scripts/evidence.config.json; Mutation-Exempt: src/app.css`.
18. Порядок пояснения: 4 KILLED и одна `SURVIVED` на `src/a.ts`, трейлер на `src/App.css` → `src/a.ts: 5 из 4, выжило 1; Mutation-Exempt: src/app.css`.
19. С RULES: `processAvailable: false` → все 12 пунктов `na` «В проекте нет scripts/evidence.mjs»; задание `Роль: tester` → `gate_typecheck` `na` «Роль tester: не требуется».

**CLI (`parseCliArgs` + `runAuditCli`, `--root f:/W`, сессия с записью `f:/W/src-tauri/src/a.rs`, `ruleReader` с отслеживанием путей).**
20. Есть `f:/W/scripts/evidence.mjs` и `f:/W/scripts/evidence.config.json` (= `rules_text`) → путь правил прочитан, `gate_typecheck` `na` NA_RULES; с `--root f:/W//` читается `f:/W/scripts/evidence.config.json`.
21. Нет `evidence.mjs` → файл правил не читается; файла правил нет или в нём `не json` → `gate_typecheck` `missing`; с `--no-process` файл правил не читается.

**Документация.**
22. `docs/VERIFIER_GUIDE.md` содержит вставку п.2 дословно.

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Убрать маркер `CONTRACT-STUB` вместе с заготовкой (тела по п.1).
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; в `src/analysis/processChecks.ts` не меньше 4 KILLED в новом коде п.1.1–1.3.
- `verify_task --base 4fceb9d` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на f860b947 / f1bd296a — мутации `done` с `Mutation-Exempt`, итог `warnings`; контроль — cbcc7a58 (новое «не выполнено» cargo test).
