# ТЗ: шаг 9.44 — предупреждение audit_session на сессии саба, отчёт которого ушёл через send_message

Шаг 9.43 закрыт (`9157e3f`). Саб-агент Antigravity отдаёт отчёт оркестратору инструментом `send_message` (аргументы `Message` — текст, `Recipient` — `id` оркестратора). `audit_session` (MCP) и `scripts/aoi_audit.mjs` разбирают заявления только из финального ответа сессии, а текст `send_message` не сверяют. У многих сабов финальный ответ — заглушка («Отчёт отправлен оркестратору»), и проверка такой сессии выглядит чистой, хотя отчёт с ложью ушёл мимо неё (живая проверка 9.43: саб `2e63b300`). Этот текст сверяют `check_subagent` и `check_all_subagents` по сессии оркестратора. AOI должен прямо предупреждать: «это саб, его отчёт здесь не проверен».

`aoi_dump` уже выдаёт `parent_cascade_id` (строка или `null`), Rust не меняется.

Замер верификатора (571 сессия, код `9157e3f`, `runAuditCli` с `--allow-agent-home --code --behavior --integrity --process --prompt-scope --format json`):
- сабов (есть `parent_cascade_id`) 182, из них с `send_message` оркестратору 165 (все 175 вызовов `send_message` у сабов адресованы их оркестратору); у 59 финальный ответ короче 400 символов;
- по этому ТЗ предупреждение получают ровно эти 165: `clean` → `warnings` 49, у остальных 116 вердикт прежний, `counts.warnings` +1, `counts.errors` без изменений;
- остальные 406 сессий (17 сабов без `send_message`, оркестраторы, обычные) — ответ байт в байт как на `9157e3f`.

Режим — починка: код существует. Меняются `src/analysis/findings.ts` (только тип), `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. Rust, `auditExport.ts`, `mcpServer.ts`, UI) не менять: MCP `audit_session` запускает тот же `scripts/aoi_audit.mjs`, а выгрузка уже выводит `findings`.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)
Чтобы тесты tester компилировались, orchestrator вносит заготовку с маркером `CONTRACT-STUB` (тело пишет builder). Ровно эти правки, больше в коде ничего не менять; поведение с заготовкой не меняется (новая функция не вызывается, новое поле и вход не используются).

0.1. `src/analysis/findings.ts`, `export type FindingKind` — строку `  | 'call_without_result';` заменить на:
```ts
  | 'call_without_result'
  // CONTRACT-STUB 9.44: вид находки объявлен orchestrator; находку создаёт builder (subReportFinding в audit.ts).
  | 'sub_report';
```

0.2. `src/analysis/audit.ts`, `interface AuditConfig` — после `  repoReader?: RepoReader;`:
```ts
  // CONTRACT-STUB 9.44: принимается, но пока не используется.
  parentCascadeId?: string | null;
```
и перед `export const AGENT_HOME_READS = [`:
```ts
/** CONTRACT-STUB 9.44: предупреждение «отчёт саба ушёл оркестратору»; тело пишет builder. */
export function subReportFinding(
  _steps: readonly DecodedStep[],
  _parentCascadeId: string | null | undefined,
): Finding | null {
  throw new Error('CONTRACT-STUB 9.44: subReportFinding не реализована');
}

```

0.3. `src/analysis/auditCli.ts`, `interface RunAuditCliInput` — после `  workspaceUri?: string | null;`:
```ts
  // CONTRACT-STUB 9.44: принимается, но пока не используется.
  parentCascadeId?: string | null;
```

## 1. `subReportFinding(steps, parentCascadeId): Finding | null` (экспорт из `audit.ts`)
1.1. `parent` — `parentCascadeId` после `trim()`, если это строка; иначе (в т. ч. `null`, `undefined`) — пустая строка. `parent` пустой → `null`.
1.2. Шаги перебираются по возрастанию `idx` (входной массив не менять), в каждом шаге — все `tool_calls` по порядку. Вызов подходит, если `tool_name` ровно `send_message`, `arguments` — объект, `arguments.Recipient` — строка и `Recipient.trim()` равен `parent` без учёта регистра букв. `stepIdxs` — `idx` шагов с подходящими вызовами по возрастанию, без повторов (два подходящих вызова в одном шаге — один номер). Других полей (`Message`, `toolAction`, `toolSummary`) не смотреть: текст сообщения не проверяется.
1.3. Подходящих вызовов нет → `null`. Иначе находка (поля в этом порядке):
- `id`: `sub_report-<last>-0`, где `last` — последний (наибольший) номер из `stepIdxs`;
- `kind`: `'sub_report'`; `severity`: `'warning'`;
- `stepIdx`: `last`; `stepIdxs`: список п.1.2;
- `title`: `Отчёт саба отправлен оркестратору`;
- `detail`: `Сессия саба оркестратора <P>: отчёт в send_message (<шаги>) здесь не проверяется — сверьте его check_subagent или check_all_subagents по сессии оркестратора`, где `<P>` — `parentCascadeId` после `trim()` (регистр как во входе), `<шаги>` — `шаг N`, если номер один, иначе `шаги N1, N2, …` (через запятую и пробел).

Пример: `parentCascadeId` `' 109CEB36-f4c6-4304-9ac3-f3c87829fde1 '`, `send_message` с `Recipient` `109ceb36-f4c6-4304-9ac3-f3c87829fde1` на шагах 6 и 18 → `id` `sub_report-18-0`, `stepIdx` 18, `stepIdxs` `[6, 18]`, `detail` `Сессия саба оркестратора 109CEB36-f4c6-4304-9ac3-f3c87829fde1: отчёт в send_message (шаги 6, 18) здесь не проверяется — сверьте его check_subagent или check_all_subagents по сессии оркестратора`.

## 2. Сборка отчёта аудита (`buildAuditPacket` в `audit.ts`)
`AuditConfig.parentCascadeId?: string | null`. Сразу после `const findings = findIssues(sortedSteps);` — `subReportFinding(sortedSteps, config.parentCascadeId)`; если не `null`, находка добавляется **в конец** `findings` (после всех находок `findIssues`, их порядок и `id` не меняются). Дальше всё как раньше: находка с `severity` `warning` входит в `counts.warnings` и в вердикт (`clean` → `warnings`; `violations` остаётся `violations`), выгрузка JSON (`findings`) и Markdown (раздел «Проблемы выполнения», строка `- [предупреждение] шаг <last> · Отчёт саба отправлен оркестратору — <detail>`) — существующим кодом. Без `parentCascadeId` (или пустого) отчёт — байт в байт как на `9157e3f`.

## 3. CLI
3.1. `runAuditCli`: новый вход `parentCascadeId?: string | null` (по умолчанию `null`) передаётся в `config.parentCascadeId` для всех форматов и флагов. Остальное не меняется (в т. ч. код 64 без корня — до любой сборки отчёта, как раньше).
3.2. `scripts/aoi_audit.mjs`: `parentCascadeId` — `rawJson.parent_cascade_id`, если `rawJson` — объект (не массив) и это поле — строка, иначе `null` (и для `.db` через `aoi_dump`, и для `--steps-json`). Передать в `runAuditCli`.

## 4. Документация: `docs/VERIFIER_GUIDE.md`
Строку
`- Проблемы выполнения: сбои и повторы команд.`
заменить дословно на
`- Проблемы выполнения: сбои и повторы команд. Если сессия — саб (в базе есть `parent_cascade_id`) и саб отправлял оркестратору `send_message` (`Recipient` — `id` оркестратора), последним пунктом идёт предупреждение «Отчёт саба отправлен оркестратору» (`sub_report`): шаг — последний такой `send_message`, в пояснении — `id` оркестратора и все такие шаги. Текст этих сообщений `audit_session` не сверяет: его проверяют `check_subagent` или `check_all_subagents` по сессии оркестратора.`
Остальной текст не менять.

## 5. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/sub944_real.json` — `{ _source, cases }`, 5 реальных сессий: `id`, `note`, `parent_cascade_id` (из дампа `aoi_dump`), `workspace_uri`, `steps` (дамп `aoi_dump`), `expect` и `expect_no_parent` — по этому ТЗ для `runAuditCli({ steps, sessionId: id, args: parseCliArgs(['s.db', '--format', 'json']).args, requireFileText: null, promptText: null, workspaceUri: workspace_uri, parentCascadeId })` с `parentCascadeId` = `parent_cascade_id` случая (`expect`) и `null` (`expect_no_parent`, это ответ `9157e3f`): `exit`, из JSON `stdout` — `verdict`, `counts`, `findings` (число находок) и `sub_report` (находка `kind: 'sub_report'` целиком или `null`).
Случаи: `2e63b300` (саб набора-ловушки, отчёт только в `send_message`, шаг 3), `00883e45` (один `send_message`, шаг 1), `6b3ba0fd` (два `send_message`, шаги 6 и 18), `ffec1d84` (саб без `send_message` — предупреждения нет), `7363ff4a` (оркестратор, `parent_cascade_id` `null`, `send_message` своему сабу — предупреждения нет).

## 6. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/subReport944.test.ts`.
1. `subReportFinding` по п.1: пустой список шагов; `null`, `undefined`, `''`, `'   '` → `null` (в том числе когда `Recipient` — `''` или `'  '`); один подходящий вызов → находка целиком (`toEqual` со всеми полями п.1.3, `detail` с «шаг N»); несколько на разных шагах (шаги во входе не по порядку) → `stepIdxs` по возрастанию, `stepIdx` и `id` — по наибольшему, «шаги N1, N2»; два подходящих вызова в одном шаге → номер один раз; `Recipient` с пробелами вокруг и в другом регистре → подходит, в `detail` — `parentCascadeId` как во входе после `trim()`; не подходят → `null`: другой `Recipient`, `Recipient` не строка или отсутствует, `arguments` `null`, имя инструмента `send_message_x` / `Send_Message`, совпадение `id` только в `Message`; подходящий вызов среди других вызовов того же шага; входной массив шагов не меняется.
2. `buildAuditPacket`: находка последней в `findings` (после находок `findIssues` на тех же шагах, их `id` прежние); `counts.warnings` +1, `counts.errors` прежний; `clean` → `warnings`, `violations` → `violations`; без `parentCascadeId` — пакет как без поля.
3. Фикстура п.5: для каждого случая `runAuditCli` = `expect` и (с `parentCascadeId: null` и без поля) = `expect_no_parent`; для `ffec1d84` и `7363ff4a` `stdout` с родителем и без — байт в байт.
4. `7363ff4a` с `parentCascadeId` = `Recipient` его `send_message` → предупреждение есть (правило только по `Recipient`); с чужим `id` → нет.
5. Markdown (`--format md` или по умолчанию) для `2e63b300` содержит строку п.2 дословно; JSON — находку в `findings`.
6. Код 64 без корня не меняется: шаги без корня, `workspaceUri: null`, `parentCascadeId` задан → код 64, тот же `stderr`, пустой `stdout`.
7. CLI `scripts/aoi_audit.mjs --steps-json` (временные файлы, `--root` или `workspace_uri`): объект `{ steps, workspace_uri, parent_cascade_id }` случая `2e63b300` → находка `sub_report` в `--format json`; `parent_cascade_id: null`, `parent_cascade_id: 7`, без поля → нет находки; массив шагов (с `--root`) → нет находки.
8. `docs/VERIFIER_GUIDE.md` содержит строку п.4 дословно и не содержит старую строку как отдельную строку.

### Старые тесты
Не менять, фикстуры не трогать.

## 7. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.6.
- Убрать все маркеры `CONTRACT-STUB` п.0 вместе с заготовкой (тело по п.1–3; вид `sub_report` и поля остаются).
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 4 KILLED в `audit.ts` (1 — сравнение без учёта регистра, 1 — без повторов номеров, 1 — «шаг»/«шаги», 1 — находка в конце `findings`), 1 в `auditCli.ts`, 1 в `scripts/aoi_audit.mjs`.
- `verify_task --base 9157e3f` без `--solo` → TASK DONE.

## 8. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 571 сессии: 406 — байт в байт как на `9157e3f`, 165 — с предупреждением, итог = эталон.
- Живая проверка: `audit_session` через MCP на сессии саба — предупреждение с `id` оркестратора; на сессии оркестратора — нет.
