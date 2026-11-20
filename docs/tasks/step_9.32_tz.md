# ТЗ: шаг 9.32 — правила, которые Antigravity подставляет сам: `GEMINI.md` и `AGENTS.md` в корне проекта, `RULE[…]`, `user_global`

Шаг 9.31 закрыт (`e830b92`). Пункт финального ответа «Загружено: …» сверяется с чтениями файлов (`src/analysis/loadedClaims.ts`); файл правил, который Antigravity подставляет агенту сам, без чтения получает «не проверено», а не «опровергнуто» (шаг 9.22, `src/analysis/autoRules.ts`). Но список автоправил неполный.

Справка самого Antigravity (встроена в `language_server.exe`, раздел о правилах): «Standalone `GEMINI.md` / `AGENTS.md` files do not support frontmatter and are always active for their directory scope» — файлы `GEMINI.md` и `AGENTS.md` подставляются всегда. Глобальные правила (`~/.gemini/GEMINI.md`) агент видит под именем `user_global`; сами правила агент видит в виде `RULE[имя]` и так их и перечисляет.

Замер верификатора по 530 сессиям (код `e830b92`, правила с диска): `loaded_file` «опровергнуто» — 96 в 58 сессиях. Из них ложные по этим трём причинам — 19 в 8 сессиях: `AGENTS.md` в корне проекта (Luma, Technical — 7), `user_global` (7), `RULE[GEMINI.md]`, `RULE[user_global]` и `RULE[<правило always_on>]` (6 в c852b4c0, из них `RULE[user_global]` учтён выше). С правкой: 96 → 77, у 3 сессий итог `violations` → `warnings`, больше ничего не меняется. Навыки (skills) Antigravity сам не подставляет (только имена и описания) — «Загружено: <навык>» без чтения остаётся «опровергнуто».

Режим — починка: код существует. Меняются `src/analysis/autoRules.ts`, `src/analysis/loadedClaims.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS: `src/analysis/autoRules.ts` — `autoLoadedRulePaths`
1. Если корень проекта непустой: после `.agents/rules` и `.agent/rules` и до домашних правил — `<корень>/GEMINI.md`, затем `<корень>/AGENTS.md`, каждый — только если `reader.readText(путь) !== null`. Содержимое не проверяется (frontmatter и `trigger` не нужны). Путь строится как у папок правил: корень без слэшей в конце, разделитель `/`, имя файла как написано (`GEMINI.md`, `AGENTS.md`).
2. Пустой корень — корневых файлов нет. Остальное (папки правил, `~/.gemini/config/rules`, `~/.gemini/GEMINI.md`, порядок между ними) — без изменений.

## 2. TS: `src/analysis/loadedClaims.ts`
1. Разбор пункта (`parseLoadedItems`): после снятия обратных кавычек и знаков препинания в конце пункт целиком вида `RULE[имя]` (регистр `RULE` любой, имя — непустое, без `]`) заменяется на `имя`. Дальше — как раньше (текст заявления — `имя`, сверка по `имя`). `RULES[x.md]`, `RULE[]`, `RULE[c.md]x`, `pre-RULE[b.md]` — без изменений.
2. Сверка (`extractLoadedClaims`): пункт `user_global` (целиком, регистр любой), если среди автоправил есть путь, который после `normalizePathForMatching` кончается на `/.gemini/gemini.md`, — `unverified` с тем же `detail`, что у автоправил: `Файл правил подставляется в контекст автоматически`. Порядок проверок: чтение файла (как раньше) → автоправила (теперь и `user_global`) → упоминание в командах → `contradicted`. Без такого пути в автоправилах (в т.ч. с `--no-auto-rules`) `user_global` — как раньше.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
Одна замена, ровно одна. В строке `--no-auto-rules` текст
```text
`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто».
```
заменить на
```text
`.agents/rules`, `.agent/rules` и `~/.gemini/config/rules` с `trigger: always_on`, `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter), а также `~/.gemini/GEMINI.md`); по умолчанию пункт «Загружено:» с таким файлом без чтения — «не проверено», а не «опровергнуто». Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`.
```

## 4. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
- `tests/fixtures/loaded932_real.json` — 9 реальных сессий: `session`, `workspace` (корень проекта), `line` (строка «Загружено:» из финального ответа как есть), `files` (файлы правил на диске, которые прочитал `autoLoadedRulePaths`), `always_on` (из них с `trigger: always_on`), `auto_rules` (ожидаемый результат `autoLoadedRulePaths(workspace, …)` при домашней папке `C:/Users/Admin`), `expected` (пары `[text, status]` заявлений `loaded_file` из `extractLoadedClaims(line, [], [], auto_rules)`; шагов нет, поэтому навыки там `contradicted`).

## 5. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/loaded932.test.ts`. Читатель правил — виртуальный (`RuleReader` на объекте «путь → текст», `listDir` — имена файлов папки или `null`, `readText` — текст или `null`; сравнение путей без учёта регистра и вида слэшей). Для фикстуры: файлы из `always_on` — текст `---\ntrigger: always_on\n---\n`, корневые `GEMINI.md`/`AGENTS.md` — `# rules\n`, остальные — `---\ntrigger: model_decision\n---\n`; `homeDir` — `C:/Users/Admin`.

**Реальные данные.**
1. Для каждой из 9 сессий: `autoLoadedRulePaths(workspace, reader)` равен `auto_rules`; заявления `loaded_file` из `extractLoadedClaims(line, [], [], auto_rules)` как `[text, status]` равны `expected`.
2. В тех же заявлениях все `AGENTS.md`, `GEMINI.md`, `user_global` (их 15) — `unverified` с `detail` `Файл правил подставляется в контекст автоматически`.
3. С пустым списком автоправил (как `--no-auto-rules`) те же пункты — `contradicted`.

**Синтетика.**
4. Порядок: в корне `f:/W` есть `.agents/rules/a.md` (always_on), `.agent/rules/b.md` (always_on), `AGENTS.md` с `trigger: model_decision`, `GEMINI.md` без frontmatter; дома — `.gemini/config/rules/h.md` (always_on) и `.gemini/GEMINI.md` → `[a.md, b.md, f:/W/GEMINI.md, f:/W/AGENTS.md, h.md, ~/.gemini/GEMINI.md]` (полные пути).
5. Нет файла — нет пути; корень `f:/W\` и `f:/W/` → `f:/W/AGENTS.md` (`f:/W/GEMINI.md`); пустой корень (`'  '`) — корневых нет; `AGENTS.md` только в подпапке и `README.md` в корне — `[]`.
6. `parseLoadedItems('Загружено: RULE[GEMINI.md], `rule[a.md]`, RULE[user_global], RULES[x.md], RULE[], RULE[c.md]x, pre-RULE[b.md]')` → `GEMINI.md`, `a.md`, `user_global`, `RULES[x.md]`, `RULE[]`, `RULE[c.md]x`, `pre-RULE[b.md]` (снимается только пункт целиком).
7. `RULE[x.md]` при чтении `f:/W/docs/x.md` (`view_file`) — `confirmed`, текст `x.md`.
8. `user_global`: автоправила `[C:/Users/Admin/.gemini/GEMINI.md]` → `unverified` (detail как в п.2); `USER_GLOBAL` и путь с `\` — тоже; автоправила `[f:/W/GEMINI.md, f:/W/.agents/rules/a.md]` → `contradicted`; `user_global.md` и `my_user_global` при домашнем `GEMINI.md` → `contradicted`.

**Командная строка.**
9. `runAuditCli` (`parseCliArgs(['x.db', '--format', 'json', '--root', 'f:/W'])`, один шаг `ModelTurn` с ответом `Готово.\n\nЗагружено: AGENTS.md, RULE[GEMINI.md], user_global`, `ruleReader` с `f:/W/AGENTS.md`, `f:/W/GEMINI.md` и `C:/Users/Admin/.gemini/GEMINI.md`): заявления `loaded_file` — три `unverified` (`AGENTS.md`, `GEMINI.md`, `user_global`); с `--no-auto-rules` — три `contradicted`.

**Документация.**
10. `docs/VERIFIER_GUIDE.md` содержит `` `GEMINI.md` и `AGENTS.md` в корне проекта (всегда, без frontmatter)`` и `Пункт `RULE[имя]` разбирается как `имя`; `user_global` — глобальные правила `~/.gemini/GEMINI.md`.`

### Старые тесты
Не менять. Фикстуры не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: не меньше 4 KILLED по `src/analysis/autoRules.ts` и не меньше 4 KILLED по `src/analysis/loadedClaims.ts`.
- `verify_task --base e830b92` без `--solo` → TASK DONE.

## 7. Проверка верификатора (агент её не делает)
- Свой эталон `ref\s932`, моя симуляция, мутации по коду агента.
- Полный прогон по 530 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на сессиях с `AGENTS.md`/`user_global`/`RULE[…]` — «не проверено» вместо «опровергнуто».
