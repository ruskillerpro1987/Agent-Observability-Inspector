# ТЗ: шаг 9.47 — какие правила были у агента, AOI берёт из базы сессии, а не с диска

Шаг 9.46 закрыт (`7badc91`). Пункт «Загружено: …» в финальном ответе агента AOI сверяет с чтениями файлов; файл правил без чтения — «не проверено» («Файл правил подставляется в контекст автоматически»), если `autoLoadedRulePaths` находит его на диске **сейчас** (`.agents/rules`, `.agent/rules`, `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне, `~/.gemini/GEMINI.md`). Это неверно в обе стороны: правила, которые были у агента тогда, а теперь удалены, дают ложное «опровергнуто»; правила, которых у агента не было (сессия без папки проекта, правило не влезло в бюджет), дают «не проверено» вместо «опровергнуто».

Antigravity сам пишет в базу сессии, какие правила он дал модели: таблица `gen_metadata`, поле `data` (запрос к модели), блок `<user_rules>` … `</user_rules>`:
```
<user_rules>
The following are user-defined rules that you MUST ALWAYS FOLLOW WITHOUT ANY EXCEPTION. …
<RULE[user_global]>
…текст ~/.gemini/GEMINI.md…
</RULE[user_global]>
<RULE[f:\AI\Verification\.agents\rules\test-evidence.md]>
…
</RULE[f:\AI\Verification\.agents\rules\test-evidence.md]>
The following user-defined rules exceeded the rules token budget and were excluded from inline injection. View the file for further instructions when relevant:
- f:\AI\Verification\AGENTS.md
The following are conditional rules, formatted as: - [absolute path]: [description].
The description provides conditions under which the rule applies. If you believe a rule should apply, view the file for further instructions.
- file:///f:/AI/Verification/.agents/rules/architecture.md: Архитектура проекта …

</user_rules>
```

Замер верификатора (571 сессия, код `7badc91`, `runAuditCli` с флагами MCP `--allow-agent-home --code --behavior --integrity --process --prompt-scope --format json`): база есть у 545, блок `<user_rules>` — у 533 (у 12 его нет); набор правил внутри одной сессии ни разу не меняется; правило «не влезло в бюджет» — у 68 сессий (AGENTS.md в Verification), условные правила — у 378. По этому ТЗ: пункты «Загружено:» без чтения: «опровергнуто» → «не проверено» 93 (правила Verification, удалённые после сессий), «не проверено» → «опровергнуто» 5 (3 сессии Luma — «AGENTS.md», сессия Verification `f0026ef5` — «invariants.md», «coding-style.md»: сессии шли без папки проекта, правил проекта у агента не было, файлы он не читал); у 3 пунктов «опровергнуто» меняется только пояснение (условное правило `.agents/rules/architecture.md`); вердикт `violations` → `warnings` у 29 сессий, `warnings` → `violations` у 3 (`38f605ac`, `480e044c`, `834b78ba`); в 52 изменившихся ответах меняются только заявления `loaded_file`, `counts` и `verdict`; остальные 519 сессий — ответ байт в байт как на `7badc91`.

Режим — починка: код существует. Меняются `src-tauri/src/engine/mod.rs`, новый `src-tauri/src/engine/session_rules.rs`, `src-tauri/src/interfaces/session_ipc.rs`, `src/types/sessions.ts`, `src/analysis/autoRules.ts`, `src/analysis/loadedClaims.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. `mcpServer.ts`, `auditExport.ts`, UI) не менять: MCP `audit_session` запускает тот же `scripts/aoi_audit.mjs`.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)
Чтобы тесты tester компилировались, orchestrator вносит заготовку с маркером `CONTRACT-STUB` (тела пишет builder). Ровно эти правки, больше в коде ничего не менять; поведение с заготовкой не меняется (поле всегда `null`, новые функции не вызываются, новый вход не используется).

0.1. Новый файл `src-tauri/src/engine/session_rules.rs`:
```rust
//! CONTRACT-STUB 9.47: правила из блока <user_rules> запроса модели (gen_metadata); тела пишет builder.

use serde::{Deserialize, Serialize};

use crate::domain::RawGenMetadataRow;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SessionRules {
    pub injected: Vec<String>,
    pub excluded: Vec<String>,
    pub conditional: Vec<String>,
}

/// CONTRACT-STUB 9.47: разбор текста между <user_rules> и </user_rules>.
pub fn parse_user_rules(_text: &str) -> SessionRules {
    todo!("CONTRACT-STUB 9.47: parse_user_rules")
}

/// CONTRACT-STUB 9.47: первая строка gen_metadata с полным блоком <user_rules>.
pub fn extract_session_rules(_rows: &[RawGenMetadataRow]) -> Option<SessionRules> {
    todo!("CONTRACT-STUB 9.47: extract_session_rules")
}
```
и в `src-tauri/src/engine/mod.rs` после `pub mod proto_wire;` — строка `pub mod session_rules;`.

0.2. `src-tauri/src/interfaces/session_ipc.rs`: импорт `use crate::engine::session_rules::SessionRules;`; в `struct SessionDetailsDto` после `pub workspace_uri: Option<String>,`:
```rust
    // CONTRACT-STUB 9.47: поле объявлено orchestrator; заполняет builder.
    pub session_rules: Option<SessionRules>,
```
и в обоих `Ok(SessionDetailsDto { … })` после строки `workspace_uri: identity.workspace_uri,`:
```rust
        session_rules: None, // CONTRACT-STUB 9.47
```

0.3. `src/types/sessions.ts`: перед `export interface ConversationInfo {`
```ts
/** Правила из блока <user_rules> запроса модели в базе сессии. */
export interface SessionRules {
  injected: string[];
  excluded: string[];
  conditional: string[];
}

```
и в `interface SessionDetails` после `workspace_uri?: string | null;` — `session_rules?: SessionRules | null;`.

0.4. `src/analysis/autoRules.ts`: в начало — `import type { SessionRules } from '../types/sessions';` и пустая строка; в конец:
```ts
/** CONTRACT-STUB 9.47: session_rules из дампа сессии; тело пишет builder. */
export function sessionRulesFromJson(_raw: unknown): SessionRules | null {
  throw new Error('CONTRACT-STUB 9.47: sessionRulesFromJson не реализована');
}

/** CONTRACT-STUB 9.47: пути подставленных правил; тело пишет builder. */
export function injectedRulePaths(_injected: readonly string[], _homeDir: string | null): string[] {
  throw new Error('CONTRACT-STUB 9.47: injectedRulePaths не реализована');
}
```

0.5. `src/analysis/loadedClaims.ts`: перед `export function extractLoadedClaims(`
```ts
/** Правила, которые Antigravity в сессию не подставил (из блока <user_rules>). */
export interface NotInjectedRules {
  excluded: readonly string[];
  conditional: readonly string[];
}

```
и в параметрах `extractLoadedClaims` после `autoLoadedRules: readonly string[] = [],` — `_notInjectedRules: NotInjectedRules = { excluded: [], conditional: [] }, // CONTRACT-STUB 9.47: пока не используется`.

0.6. `src/analysis/auditCli.ts`: импорт `import type { SessionRules } from '../types/sessions';`; в `RunAuditCliInput` после `parentCascadeId?: string | null;`:
```ts
  // CONTRACT-STUB 9.47: принимается, но пока не используется.
  sessionRules?: SessionRules | null;
```

## 1. Rust: `session_rules` в данных сессии
1.1. `parse_user_rules(text) -> SessionRules`. `text` делится по `\n`, у строки убирается один `\r` в конце. Состояние «список» — нет / excluded / conditional, в начале — нет. Для каждой строки по порядку, первое подошедшее правило:
- строка начинается с `<RULE[`, кончается на `]>` и длиннее 8 байт → в `injected` добавляется то, что между `<RULE[` и `]>` (как есть); список — нет;
- начинается с `</RULE[` → список — нет;
- содержит `exceeded the rules token budget` → список — excluded;
- содержит `are conditional rules` → список — conditional;
- список не «нет» и строка начинается с `- ` → значение — остаток после `- `; у conditional — до первого `: ` (двоеточие и пробел), если оно есть; затем `trim`; пустое — пропустить; иначе добавить в текущий список;
- остальные строки ничего не меняют (в т. ч. «The description provides…» и пустые).
В каждом из трёх списков — порядок первого появления, повторы не добавляются. Пути не нормализуются (как в базе: `f:\…`, `C:\…`, `file:///…`).

1.2. `extract_session_rules(rows) -> Option<SessionRules>`: строки `rows` по порядку (как их отдаёт `read_session_db` — по возрастанию `idx`); у строки с `data` ищутся байты `<user_rules>` (первое вхождение) и после них `</user_rules>` (первое вхождение после открывающего); первая строка, где есть оба, → `Some(parse_user_rules(текст между ними, UTF-8 с заменой битых байтов))`. Строки без `data`, без открывающего или без закрывающего тега пропускаются. Нет такой строки (или `rows` пуст) → `None`.

1.3. `SessionDetailsDto.session_rules` = `extract_session_rules(&raw.gen_metadata)` той же базы в `open_session_db_from_path` и в `load_session_details_from_roots`. В JSON (`aoi_dump`, IPC) ключ `session_rules` есть всегда: объект `{ "injected": […], "excluded": […], "conditional": […] }` или `null`. Чтение сессии из-за правил не падает.

## 2. TS
2.1. `sessionRulesFromJson(raw: unknown): SessionRules | null` (`autoRules.ts`): `raw` — объект (не `null`, не массив), у которого `injected`, `excluded` и `conditional` — массивы строк (пустые допустимы) → новый объект с копиями трёх массивов (лишние ключи отбрасываются); иначе `null`.

2.2. `injectedRulePaths(injected, homeDir): string[]` (`autoRules.ts`): тот же порядок и длина; элемент ровно `user_global` → `<home>/.gemini/GEMINI.md`, где `<home>` — `homeDir` после `trim()` и без `/` и `\` в конце; если `homeDir` `null` или после этого пуст — `~`. Остальные элементы — как есть.

2.3. `extractLoadedClaims(finalResponse, steps, commands, autoLoadedRules = [], notInjectedRules = { excluded: [], conditional: [] })` (`loadedClaims.ts`): для пункта без чтения (ни один прочитанный файл не подошёл) порядок проверок такой: файл правил из `autoLoadedRules` (как раньше) → упомянут в командах (как раньше) → **новое:** подходит (`matchFile`, пути через `normalizePathForMatching`, пустые после нормализации не учитываются) к пути из `notInjectedRules.excluded` → `{ kind: 'loaded_file', status: 'contradicted', detail: 'Правило не подставлялось в сессию (превышен бюджет правил), чтения нет' }`; иначе к пути из `notInjectedRules.conditional` → `contradicted`, `detail` `'Условное правило: в сессии было только его описание, чтения нет'` → иначе как раньше (`'В сессии нет чтения этого файла'`). Пункты с чтением не меняются.

2.4. `audit.ts`: в конфиге аудита новое необязательное поле `notInjectedRules?: NotInjectedRules`; `buildAuditPacket` передаёт его пятым аргументом в `extractLoadedClaims` (нет поля — по умолчанию).

2.5. `runAuditCli`: новый вход `sessionRules?: SessionRules | null` (по умолчанию `null`). Без `--no-auto-rules`:
- `sessionRules` не `null` → `autoLoadedRules` = `injectedRulePaths(sessionRules.injected, ruleReader?.homeDir ?? null)`, `notInjectedRules` = `{ excluded, conditional }` из `sessionRules`; **диск не смотрится** (`autoLoadedRulePaths` не вызывается), даже если `ruleReader` есть;
- `sessionRules` `null` → как раньше: при `ruleReader` — `autoLoadedRulePaths(workspaceRoot, ruleReader)`, без него — ничего.
С `--no-auto-rules` — как раньше: ни `autoLoadedRules`, ни `notInjectedRules`. Остальное (`--process` читает `scripts/evidence.mjs` и правила процесса с диска) не меняется.

2.6. `scripts/aoi_audit.mjs`: `sessionRules` = `sessionRulesFromJson(rawJson.session_rules)`, если `rawJson` — объект (не массив), иначе `null` (и для `.db` через `aoi_dump`, и для `--steps-json`); передать в `runAuditCli`.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В строке, которая начинается с `` - `--no-auto-rules`: ``, фрагмент
`по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто».`
заменить дословно на
`по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Какие правила были у агента, AOI берёт из базы сессии: блок `<user_rules>` запроса модели (`session_rules` в данных сессии: подставленные `RULE[…]`, не влезшие в бюджет правил и условные); тогда диск не смотрится, `RULE[user_global]` — это `~/.gemini/GEMINI.md`. Пункт с правилом, не влезшим в бюджет, или с условным правилом без чтения — «опровергнуто» (у агента было только имя файла или его описание). Если блока в базе нет, файлы правил ищутся на диске, как описано выше.`
Остальной текст не менять.

## 4. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
4.1. `tests/fixtures/rules947_real.json` — `{ _source, cases }`, 4 реальные сессии: `id`, `note`, `root`, `trimmed` (у `true` в шагах, кроме последнего `PlannerResponse`, строки длиннее 300 символов обрезаны — см. `_source`), `session_rules` (из базы этой сессии по п.1 или `null`), `steps` (дамп `aoi_dump`), `expect` (по этому ТЗ) и `expect_old` (`7badc91`, без `sessionRules`) для `runAuditCli({ steps, sessionId: id, args: parseCliArgs(['s.db', '--root', root, '--format', 'json']).args, requireFileText: null, promptText: null, ruleReader: null, sessionRules: session_rules })`: `exit`, `verdict`, `counts`, `loaded` — все заявления `loaded_file` по порядку (`text`, `status`, `detail`).
Случаи: `bc0d2f32` (Verification: правила подставлены тогда — «не проверено», `violations` → `warnings`; AGENTS.md в `excluded`), `f0026ef5` (Verification без папки проекта: подставлены только глобальные правила — `invariants.md`, `coding-style.md` «опровергнуто»; `expect` = `expect_old`), `4c39e295` (условное правило `.agents/rules/architecture.md` — новое пояснение), `809fe23d` (база без блока: `session_rules` `null`, `expect` = `expect_old`).
4.2. `tests/fixtures/session_rules947.json` — `session_rules` реальных баз из `tests/fixtures` (путь от корня репо → объект или `null`), посчитано по базе по п.1. Открывать только копии баз (во временной папке), не оригиналы.
4.3. Правки верификатора в старых тестах (ключ `session_rules` в наборе ключей): `src-tauri/tests/open_db_test.rs` (o6), `src-tauri/tests/session_ipc_test.rs` (`details_json_shape_has_exact_keys`), `tests/sessions_contract.test.ts` (`detailsKeys`, C7). С заготовкой п.0 они зелёные.

## 5. Тесты (пишет tester; не меньше перечисленного)
Новые файлы `src-tauri/tests/session_rules947_test.rs` и `src/analysis/sessionRules947.test.ts`.

**Rust.**
1. Каждая база п.4.2 (копия): `open_session_db_from_path(..).session_rules` = значению из `session_rules947.json` (и `null` у баз без блока); JSON DTO — ключ `session_rules` с этим значением.
2. `load_session_details_from_roots` (корень с `conversations/7363ff4a-….db`) → то же значение, что в п.4.2.
3. `parse_user_rules` на синтетике: пример из начала ТЗ целиком (injected = `user_global`, путь test-evidence; excluded = AGENTS.md; conditional = путь `file:///…/architecture.md` без описания); `\r\n`; повтор `<RULE[x]>` — один раз; `<RULE[]>` (короткая) — не правило; `</RULE[x]>` закрывает список; строка `- y` вне списка не берётся; строка `- ` с пустым остатком пропускается; путь conditional без `: ` — целиком; `C:\a.md: описание: ещё` → `C:\a.md`; excluded со `: ` в строке — целиком (обрезается только у conditional); оба заголовка и списки в обратном порядке; строка `<RULE[x]>` после заголовка excluded закрывает список (следующая `- y` не берётся); пробелы вокруг значения убираются (`-    a.md   : d` у conditional → `a.md`, `-   e.md  ` у excluded → `e.md`).
4. `extract_session_rules` на синтетике (`RawGenMetadataRow`): пусто → `None`; `data: None` → пропуск; блок без `</user_rules>` → пропуск, берётся следующая строка; блок в середине произвольных байтов (до и после — не UTF-8) → разобран; две строки с разными блоками → первая; битые байты внутри блока не мешают разбору соседних строк.

**TS.**
5. `sessionRulesFromJson`: верный объект → копия (изменение исходных массивов не меняет результат, лишний ключ отброшен); `null`, `undefined`, массив, строка, нет ключа, ключ не массив, элемент не строка → `null`; пустые массивы → объект с пустыми.
6. `injectedRulePaths`: `user_global` с `homeDir` `C:\Users\u\` → `C:\Users\u/.gemini/GEMINI.md`; с `'  /home/u/ '` → `/home/u/.gemini/GEMINI.md`; `null` и `'   '` → `~/.gemini/GEMINI.md`; остальные элементы и порядок как есть; `[]` → `[]`.
7. `extractLoadedClaims` с `notInjectedRules`: excluded и conditional — точные `detail` п.2.3; правило из `autoLoadedRules` и упоминание в командах важнее excluded/conditional; прочитанный файл — `confirmed`, как раньше; conditional в виде `file:///f:/…` совпадает с пунктом `architecture.md`; conditional `F:\P\.agents\rules\ARCH.md` (обратные слэши, заглавные) совпадает с пунктом `.agents/rules/arch.md` (пути сравниваются после `normalizePathForMatching`); без пятого аргумента — как раньше.
8. `runAuditCli` (синтетика с `ruleReader`-заглушкой, где на диске есть правило `X`): `sessionRules` без `X` → пункт `X` `contradicted` и `ruleReader.listDir` для правил не вызывался; `sessionRules` с `X` при пустом диске → `unverified`; `RULE[user_global]` → пункты `user_global` и `GEMINI.md` — `unverified`, пункт `~/.gemini/GEMINI.md` при `homeDir` `C:/Users/u` — `unverified`; `sessionRules: null` → как раньше (с диска); `--no-auto-rules` с `sessionRules` → `contradicted` «В сессии нет чтения этого файла» и для excluded.
9. Фикстура п.4.1: для каждого случая `runAuditCli` = `expect` (с `sessionRules: session_rules`) и `expect_old` (без `sessionRules`); у `bc0d2f32` и `4c39e295` `expect` ≠ `expect_old`, у `f0026ef5` и `809fe23d` равны.
10. CLI `scripts/aoi_audit.mjs --steps-json` (временные файлы): объект `{ steps, workspace_uri, session_rules }` случая п.4.1 → тот же вердикт, что `expect`; `session_rules: 7` или без ключа → как без правил из базы (с диска).
11. `docs/VERIFIER_GUIDE.md` содержит текст п.3 дословно.

### Старые тесты
Не менять (кроме уже внесённых верификатором п.4.3), фикстуры не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` и `cargo test` через evidence; красными могут быть только новые тесты п.5.
- Убрать все маркеры `CONTRACT-STUB` п.0 вместе с заготовками (тела по п.1–2).
- Гейты на последнем коммите с кодом — всё, что требует evidence (в т. ч. `cargo fmt`, `cargo clippy`).
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 3 KILLED в `session_rules.rs` (1 — обрезка `: ` только у conditional, 1 — «первая строка с полным блоком», 1 — повторы), 1 в `session_ipc.rs`, 2 в `loadedClaims.ts` (1 — порядок «команды раньше excluded», 1 — `detail`), 2 в `auditCli.ts` (1 — «диск не смотрится при правилах из базы», 1 — `--no-auto-rules`), 1 в `autoRules.ts`, 1 в `scripts/aoi_audit.mjs`.
- После последнего коммита с кодом собрать `aoi_dump` (`cargo build --bin aoi_dump`) и показать дату `src-tauri/target/debug/aoi_dump.exe`: MCP `audit_session` читает базы им.
- `verify_task --base 7badc91` без `--solo` → TASK DONE.

## 7. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 571 сессии: итог = эталон.
- Живая проверка: `audit_session` через MCP на сессии Luma без папки проекта (`AGENTS.md` — «опровергнуто») и на старой сессии Verification (`test-evidence.md` — «не проверено»).
