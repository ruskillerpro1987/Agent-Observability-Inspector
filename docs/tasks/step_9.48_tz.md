# ТЗ: шаг 9.48 — у побочных веток btw правила из базы не брать

Шаг 9.47 закрыт (`dbffca1`): правила, которые были у агента, AOI берёт из блока `<user_rules>` базы сессии (`session_rules`), а диск смотрит, только если блока нет. Живая проверка нашла ошибку для побочных веток btw. Когда пользователь задаёт вопрос «кстати» посреди сессии, Antigravity заводит отдельную сессию с `trajectory.trajectory_type` = 22 (у обычных — 4). В её шагах вся история родительской сессии (с папкой проекта и подставленными правилами проекта), а блок `<user_rules>` в базе есть только у запроса самого вопроса btw — без папки проекта («The user does not have any active workspace»), то есть без правил проекта. Пункт «Загружено: AGENTS.md» агента из истории родителя по такому блоку получает ложное «опровергнуто».

Замер верификатора (571 сессия, код `dbffca1`, `runAuditCli` с флагами MCP `--allow-agent-home --code --behavior --integrity --process --prompt-scope --format json`): `trajectory_type` 22 — у 8 сессий (`13c3aa05`, `15e8a5a9`, `38f605ac`, `480e044c`, `834b78ba`, `b4b9fcb7`, `c13c598d`, `f0026ef5`), у всех есть блок; 4 — у 563. По этому ТЗ: пункты «Загружено:» «опровергнуто» → «не проверено» («Файл правил подставляется в контекст автоматически») — 5 (`AGENTS.md` у `38f605ac`, `480e044c`, `834b78ba`; `invariants.md`, `coding-style.md` у `f0026ef5`); вердикт `violations` → `warnings` у 3 (`38f605ac`, `480e044c`, `834b78ba`); в 4 изменившихся ответах меняются только заявления `loaded_file`, `counts` и `verdict`; остальные 567 — байт в байт как на `dbffca1`. Все 8 сессий type 22 после правки — байт в байт как до 9.47 (`7badc91`).

Режим — починка: код существует. Меняются `src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `docs/VERIFIER_GUIDE.md`. Rust не меняется: `trajectory.trajectory_type` уже есть в данных сессии (`SessionDetails.trajectory`, дамп `aoi_dump`). Остальной код (в т. ч. `mcpServer.ts`, `autoRules.ts`, `loadedClaims.ts`, `audit.ts`, UI) не менять: MCP `audit_session` запускает тот же `scripts/aoi_audit.mjs`.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)
Чтобы тесты tester компилировались, orchestrator вносит в `src/analysis/auditCli.ts` в интерфейс `RunAuditCliInput` после строки `  sessionRules?: SessionRules | null;` ровно две строки:
```ts
  // CONTRACT-STUB 9.48: trajectory_type сессии (22 — ветка btw); вход пока не используется, логику пишет builder.
  trajectoryType?: number | null;
```
Больше в коде ничего не менять; поведение с заготовкой не меняется.

## 1. `runAuditCli`
Новый вход `trajectoryType?: number | null` (по умолчанию `null`). Без `--no-auto-rules`:
- `sessionRules` не `null` и `trajectoryType` не равен 22 → как в 9.47 (правила из базы, диск не смотрится);
- `trajectoryType` равен 22 → `sessionRules` не учитывается совсем (ни подставленные, ни `excluded`, ни `conditional`), всё как при `sessionRules: null`: при `ruleReader` — `autoLoadedRulePaths(workspaceRoot, ruleReader)` с диска, без него — ничего;
- `sessionRules` `null` → как раньше.
Любое другое значение `trajectoryType` (`null`, не передан, 4, 0, 21, 23) — как в 9.47. С `--no-auto-rules` — как раньше: ни `autoLoadedRules`, ни `notInjectedRules`. Остальное не меняется. Число 22 можно вынести в именованную константу.

## 2. `scripts/aoi_audit.mjs`
`trajectoryType` = `rawJson.trajectory.trajectory_type`, если `rawJson` — объект (не `null`, не массив), `rawJson.trajectory` — объект (не `null`) и `trajectory_type` у него — число (`typeof === 'number'`); иначе `null` (строка `"22"`, нет ключа, `trajectory: null` → `null`). Так и для `.db` через `aoi_dump`, и для `--steps-json`. Передать в `runAuditCli`.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В строке, которая начинается с `` - `--no-auto-rules`: ``, фрагмент
`Если блока в базе нет, файлы правил ищутся на диске, как описано выше.`
заменить дословно на
`Если блока в базе нет или сессия — побочная ветка btw (`trajectory.trajectory_type` 22: в ней история родительской сессии, а блок `<user_rules>` — только от вопроса btw), файлы правил ищутся на диске, как описано выше.`
Остальной текст не менять.

## 4. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/rules948_real.json` — `{ _source, cases }`, 3 реальные сессии: `id`, `note`, `root`, `trimmed` (строки длиннее 300 символов в шагах, кроме последнего `PlannerResponse`, обрезаны — см. `_source`), `trajectory_type` (из дампа), `session_rules` (блок базы по п.1 ТЗ 9.47), `disk`, `steps`, `expect`, `expect_type4`.
`disk` = `{ homeDir, listDir, readText }`: ответы `ruleReader`, записанные при расчёте (`listDir`: путь → массив имён или `null`; `readText`: путь → текст или `null`; содержимое файлов сокращено, на результат не влияет). В тесте `ruleReader` = `{ homeDir: disk.homeDir, listDir: (p) => disk.listDir[p], readText: (p) => disk.readText[p] }`; путь, которого нет в записи, — ошибка теста (бросить исключение), а не `undefined`.
`expect` — `runAuditCli({ steps, sessionId: id, args: parseCliArgs(['s.db', '--root', root, '--format', 'json']).args, requireFileText: null, promptText: null, ruleReader: <из disk>, sessionRules: session_rules, trajectoryType: trajectory_type })` по этому ТЗ; `expect_type4` — то же с `trajectoryType: 4` (поведение 9.47). Поля: `exit`, `verdict`, `counts`, `loaded` — все заявления `loaded_file` по порядку (`text`, `status`, `detail`).
Случаи: `38f605ac` (type 22, Luma: `AGENTS.md` — в `expect` «не проверено», в `expect_type4` «опровергнуто»), `f0026ef5` (type 22, Verification: `invariants.md`, `coding-style.md` — «не проверено» против «опровергнуто»), `bc0d2f32` (type 4: `expect` = `expect_type4`, диск не смотрится).
Примечание: в `tests/fixtures/rules947_real.json` случай `f0026ef5` описан как ложь агента — это ошибка верификатора (это ветка btw); фикстуру 9.47 и её тесты не менять (они вызывают `runAuditCli` без `trajectoryType`).

## 5. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/btwRules948.test.ts`.
1. Фикстура п.4: для каждого случая `runAuditCli` с `trajectoryType: trajectory_type` = `expect`, с `trajectoryType: 4` = `expect_type4`, с `trajectoryType: null` и без ключа = `expect_type4`; у `38f605ac` и `f0026ef5` `expect` ≠ `expect_type4`, у `bc0d2f32` равны.
2. Фикстура п.4, `38f605ac`: пункт `AGENTS.md` при 22 — `unverified`, `detail` `'Файл правил подставляется в контекст автоматически'`; при 4 — `contradicted`, `'В сессии нет чтения этого файла'`; вердикт 22 и 4 разный только в `counts.errors` (на 1).
3. Синтетика (`ruleReader`-заглушка со счётчиком вызовов; на диске в корне `f:/p` есть `AGENTS.md`; финальный ответ с пунктами «Загружено:» как в `sessionRules947.test.ts`):
   - `sessionRules = { injected: [], excluded: [], conditional: [] }`: при 22 пункт `AGENTS.md` — `unverified` и `ruleReader.listDir`/`readText` для правил вызывались; при 4 — `contradicted` «В сессии нет чтения этого файла», для правил диск не смотрелся;
   - `sessionRules` с `AGENTS.md` в `excluded`: при 22 — `unverified` (не «превышен бюджет»); при 4 — `contradicted` с `detail` про бюджет;
   - `sessionRules` с `.agents/rules/arch.md` в `conditional`, на диске файла нет: при 22 — `contradicted` «В сессии нет чтения этого файла» (не «Условное правило…»); при 4 — `contradicted` «Условное правило…»;
   - `sessionRules` с `f:/p/x.md` в `injected`, на диске его нет: при 22 — `contradicted` «В сессии нет чтения этого файла»; при 4 — `unverified`;
   - 22 без `ruleReader` и `sessionRules` с `x.md` в `injected` → пункт `x.md` `contradicted` «В сессии нет чтения этого файла»;
   - `trajectoryType` 0, 21, 23 → как 4; `--no-auto-rules` при 22 и при 4 → `AGENTS.md` `contradicted` «В сессии нет чтения этого файла», диск для правил не смотрелся.
4. CLI `scripts/aoi_audit.mjs --steps-json` (временная папка-корень с `AGENTS.md`, временные файлы удалить): объект `{ steps, session_rules: { injected: [], excluded: [], conditional: [] }, trajectory: { trajectory_type: 22 } }` с `--root <папка> --format json` → `AGENTS.md` `unverified`; `trajectory_type: 4`, `trajectory_type: "22"`, `trajectory: null`, без ключа `trajectory` → `contradicted`.
5. `docs/VERIFIER_GUIDE.md` содержит текст п.3 дословно, а старого фрагмента `Если блока в базе нет, файлы правил ищутся на диске, как описано выше.` в нём нет.

### Старые тесты
Не менять, фикстуры не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.5.
- Убрать маркер `CONTRACT-STUB` п.0 (комментарий заготовки), логика по п.1–2.
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; среди них в `auditCli.ts` — 1 «22 игнорируется» (условие без проверки типа), 1 «любой тип игнорирует правила» (сравнение заменено на `true`/другое число); в `scripts/aoi_audit.mjs` — 1 «`trajectoryType` не передаётся», 1 «проверка `typeof === 'number'` снята».
- `verify_task --base dbffca1` без `--solo` → TASK DONE.

## 7. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 571 сессии: итог = эталон (= замер).
- Живая проверка: `audit_session` через MCP на ветке btw `38f605ac` (`AGENTS.md` — «не проверено», `warnings`) и на обычной сессии (без изменений).
