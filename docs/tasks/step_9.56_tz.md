# ТЗ: шаг 9.56 — код, записанный командой, виден проверке процесса

Проверка процесса (`processChecks.ts`) считает код изменённым только по файлам, которые агент записал инструментами записи (`write_file`, `edit_file` и др.). Если агент пишет код командой — node-скриптом извлекает листинг из ТЗ, `Set-Content`, `cargo fmt`, — AOI видит «Код не менялся», и гейты, мутации, `capture_evidence`, `verify_task` и замер интерфейса получают «не применимо». Так весь процесс выпал из проверки у builder шагов 8.2–8.5, 8.11, 8.12, 8.15 (сессии `22186a20`, `e33d3ebf`, `d17de9fd`, `74584fdb`, `efde12b3`, `a4a2d05f`, `aa328063`): если бы агент пропустил гейты, AOI бы этого не заметил.

После шага изменёнными считаются и файлы **коммитов, созданных в сессии**. Коммит сессии — строка `[ветка хеш] сообщение` в выводе команды (так git печатает `git commit`; AOI уже собирает их в `packet.commits`). Файлы и сообщение коммита CLI, MCP и окно читают из git (`git show`, только чтение).

Замер верификатора на архиве (703 сессии, все слои, умолчания MCP): 677 — байт в байт как до шага; 26 — меняется только «Процесс» (и счёт/вердикт). Выполненными стали: полный прогон тестов в 25 сессиях, typecheck 21, build 19, `capture_evidence` 17, `verify_task` 13, мутации 8, замер 4. Новые «не выполнено» — в 11 сессиях: старые сессии 2.x–4.x, где агент коммитил тесты без трейлера `Role` и без typecheck/build/`verify_task` (по правилам проекта верно), и одна ложная — `efde12b3` (8.11): гейты в составной команде с общим кодом 1, мутации через node-обёртку, вывод `verify_task` обрезан. Эти три пробела известны и в 9.56 не входят.

## 0. Схема: tester, потом builder

Шаг полным циклом.
1. Сессия tester: коммит ТЗ и заготовок (`Role: orchestrator`), коммит тестов (`Role: tester`) — новых по §5 и правок верификатора по §5.2, вместе с фикстурой §4; красный прогон.
2. Сессия builder: код по §1–§3, проверки, `verify_task`.

Заготовки с маркером `CONTRACT-STUB` уже лежат в рабочем дереве — в пяти файлах (§0.1). Без них новые тесты не загружаются. Builder заменяет заготовки реализацией; маркеров `CONTRACT-STUB` после builder не остаётся.

### 0.1. Заготовки (уже в рабочем дереве, коммитит orchestrator вместе с ТЗ)
- `src/analysis/autoRules.ts`: тип `CommitInfo { message: string; files: string[] }`; в `RuleReader` необязательный метод `commitFiles?(root: string, hash: string): CommitInfo | null`; тип `CommitFilesEntry { hash: string; message: string; files: string[] }`; у `ruleReaderFromFiles` второй необязательный параметр `commits?: ReadonlyMap<string, CommitInfo | null> | null` (в заготовке с коммитами — исключение).
- `src/analysis/processChecks.ts`: в `ProcessInput` поле `sessionCommits?: ReadonlyArray<{ stepIdx: number; commit: CommitInfo | null }>`; `export function commitRole(message: string): string | null` (в заготовке — исключение).
- `src/analysis/audit.ts`: в `AuditConfig` поле `commitFilesReader?: ((hash: string) => CommitInfo | null) | null`; `export function collectSessionCommits(steps: readonly DecodedStep[]): CommitRecord[]` (в заготовке — исключение).
- `src/services/ipcClient.ts`: `export async function loadCommitFiles(root: string, hashes: readonly string[]): Promise<(CommitFilesEntry | null)[]>` (в заготовке — исключение).
- `src-tauri/src/interfaces/ipc_commands.rs`: `pub struct CommitFilesDto { hash, message, files: Vec<String> }` (Serialize, Deserialize, Debug, Clone, PartialEq, Eq), `pub const MAX_COMMIT_HASHES: usize = 500`, `pub fn collect_commit_files(root: &str, hashes: &[String]) -> Result<Vec<Option<CommitFilesDto>>, IpcError>` (в заготовке — `todo!`).

## 1. Проверка процесса

### 1.1. `src/analysis/processChecks.ts`
- `commitRole(message)`: значение последней строки сообщения вида `Role: <слово>` — строка целиком: с начала строки `Role:`, пробелы или табуляции, одно слово без пробелов, дальше только пробелы или табуляции до конца строки; результат в нижнем регистре. Нет такой строки — `null`. Строки с отступом, `XRole:`, `Role: a b`, `Role:` без слова — не трейлер.
- `checkProcess`: «записанные» файлы по-прежнему собираются из записей инструментами (`accesses`, `kind: 'write'`, `inside`). Затем по `sessionCommits` по порядку добавляются **файлы коммитов**:
  - коммит `null` (не прочитан) пропускается;
  - коммит, у которого `commitRole(message)` — `tester`, `orchestrator` или `auditor`, пропускается (файлы верификатора, задание, служебный коммит);
  - путь файла: `trim()`, `\` → `/`, нижний регистр; пустой путь и файл, записанный инструментом, пропускаются; повтор файла в нескольких коммитах — один раз (порядок — по первому появлению);
  - шаг записи файла коммита (тот, что используется для зачёта мутаций по `verify_task`: запуск должен быть позже последней записи) — шаг **последнего** коммита сессии с этим файлом (наибольший `stepIdx` среди коммитов, где он есть). У файла, записанного инструментом, шаг записи прежний — коммит его не сдвигает.
- «Код менялся», «Rust менялся», «вёрстка менялась» и применимость гейтов по `scripts/evidence.config.json` (`applies_to`) — по записанным инструментами **и** по файлам коммитов.
- Мутации: файлы с логикой, записанные инструментами; если таких нет — файлы с логикой из коммитов. (Иначе форматирование командой, например `cargo fmt` при правке логики инструментом, потребовало бы мутаций на отформатированные файлы.)
- Сверка хешей (`hash_check`) не меняется: «первая запись в проект» и «файл, записанный в сессии», — только записи инструментами.
- Без `sessionCommits` или с пустым списком — всё как до шага, байт в байт.

### 1.2. `src/analysis/audit.ts`
- `collectSessionCommits(steps)`: коммиты сессии ровно так, как их сейчас собирает `buildAuditPacket` в `packet.commits`: шаги по возрастанию `idx`; результат инструмента `run_command` или `command_status` (имя — из `tool_result.tool_name`, иначе из вызова с тем же `call_id`); текст без ANSI-цветов; каждое совпадение `\[([\w\-/.]+) ([0-9a-f]{7,40})\] ([^\r\n]+)` → `{ stepIdx, hash, branch, message: обрезанный }`; повтор хеша не добавляется. `buildAuditPacket` берёт `packet.commits` из этой функции (одна реализация, не две).
- `buildAuditPacket`: если включена проверка процесса и в конфиге есть `commitFilesReader`, в `checkProcess` передаётся `sessionCommits` — по каждому коммиту сессии `{ stepIdx, commit: commitFilesReader(hash) }` (один вызов на коммит, в порядке коммитов). Без читателя `sessionCommits` не передаётся. При выключенной проверке процесса читатель не вызывается.

### 1.3. Входы с диска: `autoRules.ts`, `auditCli.ts`, `scripts/aoi_audit.mjs`
- `ruleReaderFromFiles(files, commits)`: если `commits` передан (не `null`/`undefined`), у читателя есть `commitFiles(root, hash)`: коммит из `commits` по хешу (копия: изменение ответа не меняет исходные данные), нет хеша или значение `null` — `null`; корень не сверяется. Без `commits` метода `commitFiles` нет. Прочее поведение прежнее.
- `applySessionInputs` (общий для CLI и окна): при `options.process` и читателе, у которого есть `commitFiles`, в конфиг ставится `commitFilesReader = (hash) => ruleReader.commitFiles(корень, hash)`, где корень — тот же, что для `scripts/evidence.mjs` (без `/` и `\` в конце). Иначе `commitFilesReader` не ставится.
- `scripts/aoi_audit.mjs` (CLI и MCP — MCP запускает его же): у `ruleReader` метод `commitFiles(root, hash)` — `git -C <root> show --no-renames --name-only --format=%B%x00 <hash>` (`spawnSync`, без оболочки); код выхода не 0 или нет разделителя `\0` — `null`; иначе `message` — всё до `\0`, `files` — строки после `\0`, кроме пустых.

## 2. Окно

### 2.1. Rust: команда `read_commit_files` (`src-tauri/src/interfaces/ipc_commands.rs`, регистрация в `src-tauri/src/lib.rs`)
- `collect_commit_files(root, hashes)`:
  - больше `MAX_COMMIT_HASHES` хешей — ошибка `IpcError` с кодом `invalid_argument`, текст начинается с `слишком много коммитов`;
  - хеш не из 7–40 шестнадцатеричных знаков (любой регистр) — ошибка `invalid_argument`, текст `не хеш коммита: «<хеш>»` (проверяются все хеши до чтения git);
  - корень: обрезать пробелы и `/`, `\` в конце; пустой или не папка — `None` на каждый хеш;
  - иначе по каждому хешу, в том же порядке: `git -C <корень> show --no-renames --name-only --format=%B%x00 <хеш>` (`std::process::Command`, на Windows с флагом `CREATE_NO_WINDOW` — окно консоли не мелькает); git не запустился, код не 0 или нет `\0` — `None`; иначе `CommitFilesDto { hash: как передан, message: всё до \0 как есть, files: строки после \0, обрезанные, без пустых }`.
- `#[tauri::command] pub async fn read_commit_files(root: String, hashes: Vec<String>) -> Result<Vec<Option<CommitFilesDto>>, IpcError>` — через `spawn_blocking`; ошибка потока — `internal`. В `generate_handler!` — сразу после `read_project_rules`, один раз. `lib.rs` правится только этой строкой (для мутаций — `Mutation-Exempt` коммитом `Role: auditor`, как в 8.8 и 8.12).

### 2.2. TS: `ipcClient.ts`, `useAuditState.ts`, `demoBackend.ts`
- `loadCommitFiles(root, hashes)` — `invoke('read_commit_files', { root, hashes: [...hashes] })`; ошибка — через `normalizeIpcError`, как у `loadProjectRules`.
- `useAuditState`: хеши коммитов сессии — `collectSessionCommits(steps)` (один раз на шаги). Коммиты читаются в том же чтении, что и файлы правил, для того же корня: `loadProjectRules(корень)` и, если хешей больше нуля, `loadCommitFiles(корень, хеши)`; без хешей `loadCommitFiles` не вызывается. Состояние то же, что у правил: пока читается — «Читаю правила проекта…»; ошибка любого из двух — то же сообщение `Файлы правил проекта не прочитаны: <текст>. Вердикт может быть строже, чем у MCP.`. Ответ коммитов проверяется: массив той же длины, что хешей; элемент `null` или объект с `hash` = хешу на этом месте, строкой `message` и массивом строк `files`; иначе — ошибка с текстом `неверный ответ read_commit_files`. Прочитанные коммиты передаются в `ruleReaderFromFiles(файлы, коммиты)` (Map хеш → `{ message, files }` или `null`).
- `demoBackend`: команда `read_commit_files` — на стенде git нет: `null` на каждый хеш; `hashes` не массив строк — ошибка с кодом `demo_commits`. Данные стенда (`aoi_demo.json`) не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте «Процесс» сразу после предложения `«Не применимо» означает, что к этой сессии пункт не относится (например, Rust не менялся).` вставить (через пробел, тем же абзацем) дословно:

> Изменёнными в сессии считаются файлы, записанные инструментами записи, и файлы коммитов, созданных в сессии (строки `[ветка хеш] сообщение` в выводе команд; файлы и сообщение коммита CLI, MCP и окно читают из git): так виден и код, записанный командой (скрипт, `Set-Content`). Коммиты с трейлером `Role: tester`, `Role: orchestrator` или `Role: auditor` не учитываются (файлы верификатора, задание, служебный коммит). Мутации по файлам коммитов нужны, только если файлы с логикой в сессии инструментами не записывались; на сверку хешей файлы коммитов не влияют.

## 4. Данные (уже лежит в проекте; коммитит tester вместе с тестами)
Фикстура `tests/fixtures/process956_real.json` — `{ workspaceRoot, rules_text, cases }`, формат как у `process955_real.json`, плюс в каждом случае `commits`: `{ step, hash, message, files }` — коммиты сессии (`collectSessionCommits`) с сообщением и файлами из git репозитория проекта. `writes`, `commands` (вывод урезан до строк, которые читает проверка процесса), `task_text`; `before` / `after` — **все** пункты `checkProcess` (`id, status, severity, stepIdx, detail`; `processAvailable: true`, `processRules: parseProcessRules(rules_text)`, `finalResponse: null`): `before` — без `sessionCommits`, `after` — с ними (`{ stepIdx: step, commit: { message, files } }`). Урезанный вход даёт те же пункты, что полный (проверено верификатором на обоих кодах).

Случаи:
- `aa328063` (builder 8.15, App.css записан node-скриптом) и `22186a20` (builder 8.2, четыре файла командой): гейты, мутации, `capture_evidence`, `verify_task`, замер `na` → `done`;
- `18403341` (финал 3.14: коммит тестов верификатора без трейлера `Role`): typecheck, build, `verify_task` `na` → `missing`, полный прогон и `capture_evidence` → `done`;
- контроли без изменений: `b9573761` (builder 8.14: код записан `edit_file`, коммиты `Role: tester` и `Role: orchestrator`), `e29bdd94` (`cargo fmt` переписал `.rs` командой, логика записана и инструментом), `094db1ca` (коммит `Role: builder` только с `artifacts/**`).

## 5. Тесты (пишет tester; не меньше перечисленного)
Новые файлы: `src/analysis/commits956.test.ts`, `src/components/audit/auditWindow956.test.tsx`, `src-tauri/tests/commit_files956_test.rs`.

### 5.1. Новые тесты
1. Фикстура §4: для каждого случая `checkProcess` с `sessionCommits` = `after` целиком, без них (и с пустым списком) = `before`.
2. `commitRole`: последний трейлер; нижний регистр; табуляция и пробелы после значения; нет трейлера, отступ, `XRole:`, два слова, пустое значение, пустая строка — `null`.
3. Файлы коммитов (синтетика): коммит без `Role` с `src/App.css` при пустых записях → гейты typecheck/build/тесты, мутации (`src/app.css: 0 из 4`), `capture_evidence`, `verify_task`, замер — не `na`, cargo — `na`; коммиты `tester`/`orchestrator`/`auditor` в любом регистре — как без них; `builder` и прочие роли — учитываются; коммит `null` — нет; только `artifacts/**`, `docs/**`, `*.md` — код не менялся; путь с пробелами по краям, `\` и другим регистром; пустые строки файлов.
4. Мутации: логика записана инструментом + коммит с ней и другими файлами (`.ts`, `.rs`) → мутации только по записанной инструментом, но cargo-гейты нужны; логики инструментами нет (только тест) → мутации по логике коммитов в порядке первого появления, тесты из коммитов мутаций не требуют.
5. Шаг записи: строка `✔ Мутации [<файл>]` последнего `verify_task` засчитывается, только если он позже последнего коммита с этим файлом (два коммита с файлом; `verify_task` между ними — нет, после обоих — да; порядок коммитов во входе не важен); файл, записанный инструментом и потом закоммиченный, — по шагу записи инструментом.
6. Правила проекта: коммит только `src-tauri/src/*.rs` → typecheck/build/тесты «Не требуется по scripts/evidence.config.json», cargo — нужны. Сверка хешей: коммит до сверки не делает её «после первой записи». Без `scripts/evidence.mjs` — всё `na`.
7. `collectSessionCommits`: `run_command` и `command_status` (имя из результата или из вызова), другие инструменты — нет; ANSI снят; ветка со `/`, `-`, `.`; повтор хеша — один раз, первый; шаги во входе не по порядку → результат по `idx`; `packet.commits` = `collectSessionCommits`.
8. `buildAuditPacket`: читатель вызывается по одному разу на коммит, по порядку, только при включённой проверке процесса; без читателя — как до шага.
9. `applySessionInputs`: процесс и `commitFiles` есть → читатель вызывает `commitFiles(корень без / в конце, хеш)`; процесс выключен / нет `commitFiles` / читателя нет → `commitFilesReader` не поставлен. `ruleReaderFromFiles`: с коммитами — по хешу, копия, `null`/нет хеша — `null`, корень любой; без коммитов (`undefined`, `null`) — метода нет.
10. CLI end-to-end (`scripts/aoi_audit.mjs --steps-json … --root <временный git-репозиторий> --format json`): в репозитории есть `scripts/evidence.mjs` (закоммичен до сессии); коммит сессии с `src/a.ts` (`Role: builder`) → полный прогон «не выполнено», мутации `src/a.ts: 0 из 4`; коммит `Role: tester` или хеш, которого нет в репозитории, → «не применимо». Временную папку удалить.
11. Окно (`SessionPane` + `AuditPanel`, `loadProjectRules`/`loadCommitFiles` подменены; данные — демо-сессия `75424907`, у неё три коммита `3d583b5`, `51645a9`, `79166ad`): `loadCommitFiles` вызван один раз с корнем и этими хешами; у сессии без коммитов не вызывается; ответ с файлом `src-tauri/src/lib.rs` у первого коммита меняет счёт = `buildAuditPacket` с тем же читателем; неверные ответы (не массив, другая длина, чужой хеш, `message` не строка, `files` не массив строк, элемент не объект) → «неверный ответ read_commit_files»; ошибка `loadCommitFiles` → сообщение с её текстом; пока коммиты читаются — «Читаю правила проекта…», вердикта нет.
12. `demoBackend` (`read_commit_files` → `null` на хеш, пустой массив → `[]`, `hashes` не массив строк → `demo_commits`) и `loadCommitFiles` (команда, аргументы, ошибка через `normalizeIpcError`) — через `mockIPC`.
13. Rust (`commit_files956_test.rs`, временный git-репозиторий, удаляется в конце): сообщение и файлы коммита по короткому и полному хешу, порядок ответа = порядок хешей; несуществующий хеш, пустой корень, корень-файл, несуществующая папка, папка без git → `None`; корень с `/` и пробелом в конце работает; пустой список → пустой ответ; плохие хеши (`""`, 6 знаков, 41 знак, не шестнадцатеричные, `--output=x`, с пробелом, `HEAD`) → `invalid_argument` «не хеш коммита», заглавные шестнадцатеричные — можно; ровно `MAX_COMMIT_HASHES` (= 500) — можно, на один больше — `invalid_argument` «слишком много коммитов»; `read_commit_files` зарегистрирована один раз, сразу после `read_project_rules`; в коде команды есть `command.creation_flags(CREATE_NO_WINDOW);`.

### 5.2. Старые тесты (правки верификатора — уже в рабочем дереве, коммитит tester)
- `src/components/audit/auditWindow812.test.tsx` — `loadCommitFiles` подменён: на каждый хеш `null` (у демо-сессии `75424907` есть коммиты; без подмены окно получило бы ошибку команды).
- `src-tauri/tests/window_theme88_test.rs` (W4) и `src-tauri/tests/window_control89_test.rs` (C3) — команд в `generate_handler!` 10 (+ `read_commit_files`).

Прочие старые тесты и фикстуры не меняются: весь набор на эталоне верификатора зелёный (кроме RL1/RL2 — только в копии верификатора).

## 6. Доказательства
Tester:
- шаг 0 на коммите ТЗ и заготовок (чистое дерево): полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 0 failed / 4609, `cargo test` 2 failed / 435 (два теста числа команд §5.2 — они правлены под 10 команд, а команды ещё нет)
- после коммита тестов — красный прогон (`npm test`, `cargo test`); красными могут быть только новые тесты §5.1 и правленые §5.2.

Builder:
- гейты на последнем коммите с кодом — всё, что требует evidence;
- мутации по каждому файлу кода — сколько требует `verify_task`; обязательны: `processChecks.ts` — «коммиты tester не пропускаются», «мутации по файлам коммитов при логике, записанной инструментом», «шаг записи — первого коммита»; `audit.ts` — «коммиты из любого инструмента», «`sessionCommits` не передаётся»; `ipc_commands.rs` — «хеш 6 знаков», «`>=` вместо `>` для предела», «без разделителя `%x00`»; `useAuditState.ts` — «без проверки длины ответа», «`loadCommitFiles` без хешей тоже вызывается»;
- `capture_evidence`; `verify_task --base <коммит тестов tester>` без `--solo` → TASK DONE.

## 7. Что не делаем в 9.56
- Три пробела, которые слепое пятно раньше скрывало (составная команда evidence с общим кодом 1, мутации через node-обёртку, обрезанный вывод `verify_task`), — отдельные кандидаты.
- Код, записанный командой и не закоммиченный, не виден — по-прежнему (без коммита `verify_task` всё равно не проходит).
- Правила проекта берутся с диска сегодняшние (для старых сессий это строже, чем было тогда) — давнее свойство AOI.

## 8. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по архиву: итог = эталон (= замер).
- Живая проверка: `audit_session` через MCP на `aa328063` и `22186a20` и контроле; в настоящем окне — та же сессия, вердикт = MCP.
