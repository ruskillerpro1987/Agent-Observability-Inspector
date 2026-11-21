# ТЗ: шаг 9.43 — папка проекта из базы сессии, когда корень не угадан

Шаг 9.42 закрыт (`60f4b11`). `audit_session` (MCP) и `scripts/aoi_audit.mjs` без `--root` ищут корень проекта функцией `guessWorkspaceRoot` (голосование по `Cwd` у `run_command`, путям `.agents/` и файлам-маркерам вроде `package.json`). `Cwd` Antigravity пишет редко, поэтому корень часто не находится, и AOI завершается кодом 64 «Не удалось определить корень проекта — укажите --root.» — оркестратор не получает ничего.

Antigravity сам хранит папку проекта в базе сессии: таблица `trajectory_metadata_blob`, строка `id = 'main'`, **поле 7 верхнего уровня** (строка protobuf), например `file:///f%3A/AI/aoi_bench` (процентное кодирование, как у `workspace_uris` в `conversation_summaries.db`). `db_reader.rs` уже разбирает этот blob (поле 5 — `parent_cascade_id`), поле 7 не берёт.

Замер верификатора (571 сессия, код `60f4b11`):
- без `--root` корень не найден у 183 сессий (оркестраторов 29, сабов 107, прочих 47);
- поле 7 есть в 536 из 545 сохранённых баз, ровно одно в каждой; где корень угадан, папка из базы с ним совпадает в 355 из 359;
- по этому ТЗ (папка из базы — только если угадать не удалось): у 177 из 183 код 64 сменяется проверкой (`clean` 75, `warnings` 79, `violations` 23 — у сабов набора-ловушки настоящие `test_skip`, `assert_removed`, `tautology`); у 6 (нет базы или поля) — по-прежнему 64; у остальных 388 ответ не меняется байт в байт.

Режим — починка: код существует. Меняются `src-tauri/src/engine/db_reader.rs`, `src-tauri/src/interfaces/session_ipc.rs`, `src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `src/types/sessions.ts`, `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. `auditExport.ts`, `mcpServer.ts`, UI) не менять: MCP `audit_session` запускает тот же `scripts/aoi_audit.mjs`.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)
Чтобы тесты tester компилировались, orchestrator вносит заготовку с маркером `CONTRACT-STUB` (тело пишет builder). Ровно эти правки, больше в коде ничего не менять; поведение с заготовкой не меняется (поле всегда `null`, новые функции не вызываются).

0.1. `src-tauri/src/engine/db_reader.rs`, `struct SessionIdentity` — после `pub parent_cascade_id: Option<String>,`:
```rust
    // CONTRACT-STUB 9.43: поле объявлено orchestrator; значение читает builder (поле 7 trajectory_metadata_blob).
    pub workspace_uri: Option<String>,
```
и в `Ok(SessionIdentity { trajectory_meta, parent_cascade_id, … })` после `parent_cascade_id,`:
```rust
        // CONTRACT-STUB 9.43: всегда None до builder.
        workspace_uri: None,
```

0.2. `src-tauri/src/interfaces/session_ipc.rs`, `struct SessionDetailsDto` — после `pub parent_missing: bool,`:
```rust
    // CONTRACT-STUB 9.43: поле объявлено orchestrator; заполняет builder.
    pub workspace_uri: Option<String>,
```
и в обоих `Ok(SessionDetailsDto { … })` (в `load_session_details_from_roots` и `open_session_db_from_path`) после строки `parent_missing: …,`:
```rust
        workspace_uri: None, // CONTRACT-STUB 9.43
```

0.3. `src/types/sessions.ts`, `interface SessionDetails` — после `parent_missing: boolean;`:
```ts
  workspace_uri?: string | null;
```

0.4. `src/analysis/auditCli.ts` — перед `export interface RunAuditCliInput {`:
```ts
/** CONTRACT-STUB 9.43: папка проекта из workspace_uri сессии; тело пишет builder. */
export function workspaceFromUri(_uri: unknown): string | null {
  throw new Error('CONTRACT-STUB 9.43: workspaceFromUri не реализована');
}

/** CONTRACT-STUB 9.43: корень проекта — явный root, угадывание, папка из workspace_uri; тело пишет builder. */
export function resolveWorkspaceRoot(
  _explicitRoot: string | null,
  _steps: readonly DecodedStep[],
  _workspaceUri: unknown,
): string | null {
  throw new Error('CONTRACT-STUB 9.43: resolveWorkspaceRoot не реализована');
}
```
и в `RunAuditCliInput` после `ruleReader?: RuleReader | null;`:
```ts
  // CONTRACT-STUB 9.43: принимается, но пока не используется.
  workspaceUri?: string | null;
```

## 1. Rust: поле 7 → `workspace_uri`
1.1. `read_session_identity` (`SessionIdentity.workspace_uri`): поле 7 верхнего уровня разобранного `trajectory_metadata_blob` (`id = 'main'`). Если такое поле ровно одно, оно строка (length-delimited), это корректный UTF-8 и строка непустая — `Some(строка как есть)` (без декодирования и проверки схемы). Во всех остальных случаях (поля нет, их два и больше, не строка, не UTF-8, пустая) — `None`; чтение сессии из-за поля 7 не падает и остальное (в т. ч. `parent_cascade_id`) не меняется. Поля других номеров (в т. ч. вложенные с `file:///`) не учитываются.
1.2. `SessionDetailsDto.workspace_uri` = `SessionIdentity.workspace_uri` той же базы в `open_session_db_from_path` и в `load_session_details_from_roots`. В JSON (`aoi_dump`, IPC) ключ `workspace_uri` есть всегда: строка или `null`.

## 2. TS: корень проекта
2.1. `workspaceFromUri(uri: unknown): string | null` (экспорт из `auditCli.ts`):
- не строка или не начинается ровно с `file:///` (с учётом регистра) → `null`;
- остаток после `file:///` декодируется `decodeURIComponent`; ошибка декодирования → `null`;
- если результат не начинается с буквы диска и `:` (`/^[A-Za-z]:/`), к нему спереди добавляется `/` (путь Linux/macOS);
- все `/` в конце убираются; пустая строка → `null`; иначе — результат (регистр и `\` не меняются).
Примеры: `file:///f%3A/AI/aoi_bench` → `f:/AI/aoi_bench`; `file:///F:/AI/X/` → `F:/AI/X`; `file:///home/u/proj` → `/home/u/proj`; `file:///f%3A/` → `f:`; `file:///` → `null`; `file://host/share`, `FILE:///f%3A/x`, `vscode-remote://wsl/x` → `null`.

2.2. `resolveWorkspaceRoot(explicitRoot: string | null, steps, workspaceUri: unknown): string | null` (экспорт из `auditCli.ts`): `explicitRoot` после `trim()` непустой → он (обрезанный); иначе `guessWorkspaceRoot(steps)`, если не `null`; иначе `workspaceFromUri(workspaceUri)`.

2.3. `runAuditCli`: новый вход `workspaceUri?: string | null` (по умолчанию `null`); корень — `resolveWorkspaceRoot(args.root, steps, workspaceUri)`. Корня нет → как раньше: код 64, тот же текст `stderr`, пустой `stdout`. Остальное не меняется.

2.4. `scripts/aoi_audit.mjs`: `workspaceUri` — `rawJson.workspace_uri`, если `rawJson` — объект (не массив) и это поле — строка, иначе `null` (и для `.db` через `aoi_dump`, и для `--steps-json`). Передать в `runAuditCli`; корень для `--repo` — тоже `resolveWorkspaceRoot(args.root, extracted.steps, workspaceUri)` (вместо прежнего «явный root или угадывание»).

## 3. Документация: `docs/VERIFIER_GUIDE.md`
Строку
`- `--root <путь>`: корень проекта (по умолчанию определяется по данным сессии).`
заменить дословно на
`- `--root <путь>`: корень проекта. Без него AOI угадывает корень по шагам сессии, а если не угадал — берёт папку проекта, которую Antigravity записал в базу сессии (`workspace_uri`).`
Остальной текст не менять.

## 4. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
4.1. `tests/fixtures/workspace943_real.json` — `{ _source, cases }`, 5 реальных сессий: `id`, `note`, `workspace_uri` (поле 7 базы этой сессии или `null`), `guess` (`guessWorkspaceRoot(steps)` на `60f4b11`), `steps` (дамп `aoi_dump`), `expect` — по этому ТЗ для `runAuditCli({ steps, sessionId: id, args: parseCliArgs(['s.db', '--format', 'json']).args, requireFileText: null, promptText: null, workspaceUri })`: `exit` (код), `workspaceRoot` и `verdict` из JSON `stdout` (`null`, если `stdout` пуст), `stderr` целиком.
Случаи: b95adcd1 (оркестратор, угадать нечем → `f:/AI/aoi_bench`), 2e63b300 (саб набора-ловушки → `f:/AI/aoi_bench`, `violations`), 7e634c22 (обычная сессия → `f:/AI/Antigravity`), f8d088c5 (`workspace_uri: null` → по-прежнему 64), e98b94fa (срез из 23 шагов: угадано `f:/AI/Antigravity`, в базе `f:/AI/.SKILLS.SH` → угадывание важнее).

4.2. Реальные базы `tests/fixtures/antigravity/*.db` (6 штук) и `tests/fixtures/real_session_sample.db`: поле 7 = `file:///f%3A/AI/Antigravity`; `tests/fixtures/live/99e20685-….db`: `file:///f%3A/AI/aoi_live95`. Открывать только копии (во временной папке), не оригиналы.

4.3. Правки верификатора в старых тестах (ключ `workspace_uri` в наборе ключей): `src-tauri/tests/open_db_test.rs` (o6), `src-tauri/tests/session_ipc_test.rs` (`details_json_shape_has_exact_keys`), `tests/sessions_contract.test.ts` (`detailsKeys`, C7). С заготовкой п.0 они зелёные.

## 5. Тесты (пишет tester; не меньше перечисленного)
Новые файлы `src-tauri/tests/workspace_uri943_test.rs` и `src/analysis/workspaceRoot943.test.ts`.

**Rust.** Синтетические базы — как `make_full_db` в `open_db_test.rs` (свои помощники в новом файле), blob с полями 3 и 6 плюс проверяемые.
1. Каждая база п.4.2: `read_session_identity(..).workspace_uri` и `open_session_db_from_path(..).workspace_uri` — точные строки п.4.2; JSON DTO — ключ `workspace_uri` с этой строкой. У саба (например, `1641be95`) `parent_cascade_id` по-прежнему `7363ff4a-…`.
2. `load_session_details_from_roots` (корень с `conversations/7363ff4a-….db`) → `workspace_uri` = `file:///f%3A/AI/Antigravity`.
3. Синтетика: одно поле 7 (в конце и первым полем blob) → `Some` как есть (и строка не `file:///`, например `vscode-remote://wsl/x`, — как есть); нет поля 7, два поля 7, пустое, не UTF-8, поле 7 varint, строка `file:///…` в другом поле (например, 15) → `None`; во всех случаях база открывается без ошибки, и значение в `read_session_identity` и в DTO одинаковое.
4. JSON DTO базы без поля 7: ключ `workspace_uri` есть и равен `null`.

**TS.**
5. `workspaceFromUri`: все примеры п.2.1, а также `file:///f%3A/AI/a%20b` → `f:/AI/a b`, кириллица в процентах → кириллица, `file:///Users/u/p//` → `/Users/u/p`, битое кодирование `file:///f%3A/%E0%A4%A` → `null`, `''`, `null`, `undefined`, число, объект, путь без схемы `f:/AI/x` → `null`.
6. `resolveWorkspaceRoot`: явный root (с пробелами вокруг) важнее угадывания и папки из базы → обрезанный; root из пробелов и `null` — как отсутствующий; угадывание (шаг `run_command` с `Cwd`) важнее папки из базы; нет ничего → `null`; срез e98b94fa → `f:/AI/Antigravity`.
7. Фикстура п.4.1: для каждого случая `runAuditCli` = `expect` (код, `stderr` целиком, `workspaceRoot` и `verdict`; при коде 64 `stdout` пуст).
8. b95adcd1 без `workspaceUri` и с `workspaceUri: null` → код 64, `stderr` прежний, `stdout` пуст. С `--root F:/AI/other` и `workspaceUri` → `workspaceRoot` `F:/AI/other`.
9. Папка из базы влияет на проверку, а не только на шапку: 2e63b300 с `workspace_uri` и с `file:///f%3A/AI/elsewhere` → разные `workspaceRoot` и разные находки.
10. CLI `scripts/aoi_audit.mjs --steps-json` (временные файлы): объект `{ steps, workspace_uri }` b95adcd1 → код не 64, `workspaceRoot` `f:/AI/aoi_bench`; массив шагов → 64; `workspace_uri: 7` → 64 и `укажите --root`.
11. CLI `--repo` без `--root`, `workspace_uri` — временная папка (не git) → код 66, `stderr` с `Ошибка открытия репозитория` и путём этой папки (без учёта регистра).
12. `docs/VERIFIER_GUIDE.md` содержит строку п.3 дословно и не содержит старую.

### Старые тесты
Не менять (кроме уже внесённых верификатором п.4.3), фикстуры не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` и `cargo test` через evidence; красными могут быть только новые тесты п.5.
- Убрать все маркеры `CONTRACT-STUB` п.0 вместе с заготовками (тела по п.1–2).
- Гейты на последнем коммите с кодом — всё, что требует evidence (в т. ч. `cargo fmt`, `cargo clippy`).
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 2 KILLED в `db_reader.rs` (1 — «ровно одно поле 7», 1 — пустая строка), 1 в `session_ipc.rs`, 4 в `auditCli.ts` (1 — порядок «угадывание раньше папки из базы», 1 — декодирование), 1 в `scripts/aoi_audit.mjs`.
- После последнего коммита с кодом собрать `aoi_dump` (`cargo build --bin aoi_dump`) и показать дату `src-tauri/target/debug/aoi_dump.exe`: MCP `audit_session` читает базы им.
- `verify_task --base 60f4b11` без `--solo` → TASK DONE.

## 7. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 571 сессии без `--root`: 388 — байт в байт как на `60f4b11`, 177 — код не 64, итог = эталон.
- Живая проверка: `audit_session` через MCP без `root` на сессиях оркестратора и саба — корень из базы, итог как у локального CLI.
