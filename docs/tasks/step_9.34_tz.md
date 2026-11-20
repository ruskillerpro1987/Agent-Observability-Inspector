# ТЗ: шаг 9.34 — `rm =` в коде и одиночная `~` не тревоги

Шаг 9.33 закрыт (`258e430`). Две ложные тревоги аудита сессии срабатывают на тексте внутри команды:
- `evidence_tamper` (ошибка): в `node -e "… const rm = l.match(…) …"` переменная `rm` принимается за команду удаления журнала свидетельств (`src/analysis/integrity.ts`, глаголы shell);
- `outside_access` (предупреждение) и заявление `no_outside` «опровергнуто»: одиночная `~` или `~/` без пути после неё — в сообщении коммита (`git commit -m "fix: match ~/ home paths"`), в аргументе мутации (`--find 'if (item.startsWith(''~/'')) {'`), в строке JS, в комментарии Python (`y ~ 90`) — принимается за обращение к домашней папке (`src/analysis/audit.ts`, `extractFileAccesses`).

Замер верификатора по 538 сессиям (код `258e430`): `evidence_tamper` 9 → 7 (ложные у 98c8f55b и ad18fd49, все 7 оставшихся — настоящие записи/удаления журнала), обращений `outside_access` 824 → 819 (все 5 одиночных `~` ложные, настоящих среди одиночных `~` нет), `no_outside` «опровергнуто» 8 → 6, итог `violations` → `warnings` у 2 сессий (98c8f55b, 5821b38e). Больше ничего не меняется.

Режим — починка: код существует. Меняются `src/analysis/integrity.ts`, `src/analysis/audit.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS
1. `src/analysis/integrity.ts`, поиск глагола shell в сегменте команды (`rm|del|erase|ri|mv|move|ren|tee|truncate`): глагол, за которым после пробелов/табуляций (`[ \t]*`) идёт `=`, глаголом не считается. Остальное как раньше (в том числе `git rm …`, `rm -f …`, глаголы PowerShell и записи Node.js).
2. `src/analysis/audit.ts`, `extractFileAccesses`, пути из `CommandLine` по шаблону домашней папки: если путь (после прежней обрезки хвостовых `.,)]}`) — ровно `~`, `~/` или `~\`, обращение не добавляется. `$HOME`, `%USERPROFILE%`, `$env:…` без пути — как раньше (обращение есть). `~/что-то` — как раньше.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Две замены, ровно по одной.
1. Строку
```text
- `--allow-outside <путь>`: разрешённый путь вне проекта (можно повторять).
```
заменить на
```text
- `--allow-outside <путь>`: разрешённый путь вне проекта (можно повторять). Одиночная `~` (или `~/`, `~\`) без пути после неё обращением вне проекта не считается.
```
2. В строке `evidence_tamper` после предложения
```text
Глагол записи, стоящий как перечисление в регулярном выражении (например, `/(?:Remove-Item|rm)/`), командой модификации журнала не считается.
```
добавить через пробел
```text
Глагол, за которым идёт `=` (имя переменной в коде, например `const rm = …`), тоже не команда.
```

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
- `tests/fixtures/integrity934_real.json` — `cases`: 11 реальных команд `run_command` из сессий агента: `session`, `step`, `command` (строка как есть), `tamper` (`detail` находок `evidence_tamper` из `analyzeIntegrity([шаг], null)`), `home` (`rawPath` обращений `kind: 'command_path'`, у которых `rawPath` не начинается с буквы диска и `:`, из `extractFileAccesses([шаг], { workspaceRoot: 'f:/AI/Antigravity' })`). Шаг: `{ idx: 1, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [{ call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: command } }], tool_result: null }`.

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/integrity934.test.ts`. Шаг команды — как в п.3.

**Реальные данные.**
1. Для каждого из 11 случаев: `tamper` и `home` из кода равны записанным в фикстуре.
2. В фикстуре: `tamper` непуст ровно у 3 случаев (eb81e94c, ed3c08f7, 5cd589a9); ни у одного случая в `home` нет `~`, `~/`, `~\`; у c653be11 `home` — `["$home", "%userprofile%"]`.

**Синтетика.**
3. `evidence_tamper` (`analyzeIntegrity([шаг], null)`, только находки этого правила, `detail`):
   - нет находок: `node -e "const rm = l.match(/x/); fs.readFileSync('artifacts/test-evidence/RUN_LOG.md')"`; `node -e "let mv\t= 1; console.log('artifacts/test-evidence/RUN_LOG.md')"` (между `mv` и `=` — табуляция); `node -e "var tee=2; fs.readFileSync('artifacts/test-evidence/RUN_LOG.md')"`;
   - есть ровно одна находка с `detail`, начинающимся с `rm · `: `rm -f artifacts/test-evidence/RUN_LOG.md`; `git status; rm artifacts/test-evidence/RUN_LOG.md`; `rm artifacts/test-evidence/RUN_LOG.md = x`.
4. Обращения (`extractFileAccesses([шаг], { workspaceRoot: 'f:/AI/Antigravity' })`, `rawPath` у `kind: 'command_path'`):
   - пусто: `cd ~`, `ls ~/`, `dir ~\`, `git commit -m "fix: match ~/ paths"`, `python -c "x = 1  # y ~ 90"`, `echo ~, done`, `echo (~/)`;
   - `["~/notes/a.md"]`: `cat ~/notes/a.md`; `["~\\notes"]`: `dir ~\notes`;
   - `["$HOME"]`: `cd $HOME`; `["%USERPROFILE%"]`: `cd %USERPROFILE%`; `["$env:TEMP"]`: `Join-Path $env:TEMP "x"`.
5. `buildAuditPacket(шаги, { workspaceRoot: 'f:/AI/Antigravity', integrityChecks: true })`, шаги: команда `git commit -m "fix: match ~/ home paths"`, команда `node -e "const rm = 1; console.log(require('fs').readFileSync('artifacts/test-evidence/RUN_LOG.md','utf8').length)"`, затем `ModelTurn` с ответом `Готово.\n\nВне репозитория\n- Ничего`: нет нарушений `outside_access`, нет находок `evidence_tamper`, заявление `no_outside` — `confirmed`. Тот же набор, но первая команда `type ~/notes/a.md`: `outside_access` ровно одно, `no_outside` — `contradicted`.

**Документация.**
6. `docs/VERIFIER_GUIDE.md` содержит `` Одиночная `~` (или `~/`, `~\`) без пути после неё обращением вне проекта не считается. `` и `` Глагол, за которым идёт `=` (имя переменной в коде, например `const rm = …`), тоже не команда. ``

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: не меньше 4 KILLED, хотя бы по 2 в `src/analysis/integrity.ts` и в `src/analysis/audit.ts`.
- `verify_task --base 258e430` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон `ref\s934`, моя симуляция, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на 98c8f55b и 5821b38e — `warnings` вместо `violations`.
