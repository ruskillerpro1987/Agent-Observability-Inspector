# ТЗ: шаг 9.33 — пункты «Загружено:» с `~/` и со списком `{a,b}`

Шаг 9.32 закрыт (`8e255b0`). Пункт финального ответа «Загружено: …» сверяется с чтениями файлов и с автоправилами (`src/analysis/loadedClaims.ts`). Два вида пунктов сейчас всегда получают «опровергнуто», хотя агент файлы читал:
- путь от домашней папки: `~/.gemini/config/skills/task-bugfix/SKILL.md` (агент читал `C:/Users/Admin/.gemini/config/skills/task-bugfix/SKILL.md`);
- список в фигурных скобках: `.agents/skills/{evidence-protocol,team-roles}/SKILL.md` (агент читал оба файла).

Замер верификатора по 534 сессиям (код `8e255b0`, правила с диска): все 9 пунктов с `~/` (5 сессий, в том числе builder шага 9.32) и все 5 пунктов со списком `{…}` (2 сессии) — «опровергнуто», все ложные (чтения есть, `~/.gemini/config/rules/safety.md` — автоправило). С правкой: `loaded_file` «опровергнуто» 80 → 66, у 3 сессий итог `violations` → `warnings`, больше ничего не меняется.

Режим — починка: код существует. Меняются `src/analysis/loadedClaims.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS: `src/analysis/loadedClaims.ts`
1. `matchFile(текст пункта, путь)`: если текст пункта после `normalizePathForMatching` начинается с `~/` (значит, в исходном тексте `~/` или `~\`), остаток после `~/` — `R`. Совпадение — только если путь имеет вид `<буква диска>:/users/<одна папка>/<хвост>` и `R` непустой и (`хвост` равен `R` или `хвост` начинается с `R` + `/`). Иначе — нет совпадения (прежние правила для такого пункта не применяются). Для пунктов без `~/` в начале — всё как раньше. Так сверяются и чтения, и автоправила (оба идут через `matchFile`).
2. Разбор пунктов (`parseLoadedItems`): пункт после очистки (как раньше), в котором ровно одна пара `{…}` (других `{` и `}` нет) и внутри неё есть запятая, раскрывается в несколько пунктов: `<до {>` + вариант + `<после }>` для каждого варианта между запятыми, в порядке записи. Пустые варианты пропускаются; если все варианты пустые — пункт остаётся как был. У каждого раскрытого пункта `raw` и признак диапазона (`hasExplicitRange`, `explicitRange`) — как у исходного пункта. Повторы убираются как раньше (без учёта регистра, первый остаётся) — и между раскрытыми пунктами, и с остальными. Без запятой (`p/{q}.md`), две пары (`a{b,c}d{e,f}`), вложенные скобки (`{a,{b,c}}`) — без изменений. Шаблоны `*` внутри вариантов не раскрываются и не сверяются по-новому.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Одна замена, ровно одна. В строке `--no-auto-rules` текст
```text
`user_global` — глобальные правила `~/.gemini/GEMINI.md`.
```
заменить на
```text
`user_global` — глобальные правила `~/.gemini/GEMINI.md`. Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`.
```

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
- `tests/fixtures/loaded933_real.json` — 7 реальных сессий: `session`, `workspace` (корень проекта), `line` (строка «Загружено:» из финального ответа как есть), `reads` (пути всех вызовов `view_file`/`read_file` сессии по порядку), `auto_rules` (`autoLoadedRulePaths(workspace)` по файлам на диске, домашняя папка `C:/Users/Admin`), `expected` (пары `[text, status]` заявлений `loaded_file` из `extractLoadedClaims(line, шаги, [], auto_rules)`, где шаги — по одному шагу `view_file` с `AbsolutePath` на каждый путь `reads`, без результатов; команд нет, поэтому пункты с `*` там `contradicted`).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/loaded933.test.ts`. Шаги чтения — как в п.3 (`idx` с 1, `step_type: 'ToolCall'`, `status: 3`, один вызов `view_file` с `call_id` и `arguments.AbsolutePath`, `tool_result: null`).

**Реальные данные.**
1. Для каждой из 7 сессий: заявления `loaded_file` из `extractLoadedClaims(line, шаги reads, [], auto_rules)` как `[text, status]` равны `expected`.
2. В тех же заявлениях пункты с `~/` — ровно 9: 8 `confirmed` и 1 `unverified` (`~/.gemini/config/rules/safety.md`), ни одного `contradicted`.
3. `parseLoadedItems(line)`: у `a272e8dd…` — 17 пунктов, у `581b6974…` — 20; ни в одном пункте 7 строк нет `{`.

**Синтетика.**
4. `matchFile`: `true` — (`~/.gemini/x.md`, `c:/users/admin/.gemini/x.md`), (`~\.gemini\x.md`, тот же путь), (`~/.Gemini/X.md`, `d:/users/bob/.gemini/x.md`), (`~/.gemini/config`, `c:/users/admin/.gemini/config/skills/a.md`); `false` — (`~/.gemini/x.md`, `f:/ai/w/.gemini/x.md`), (`~/.gemini/x.md`, `c:/users/admin/sub/.gemini/x.md`), (`~/.gemini/x.md`, `c:/users/admin/.gemini/x.mdx`), (`~/.gemini/config`, `c:/users/admin/.gemini/configs/a.md`), (`~/x.md`, `c:/users/x.md`), (`~/`, `c:/users/admin/a.md`).
5. Сверка `~/`: чтение `C:\Users\Admin\.gemini\config\skills\a\SKILL.md` → `~/.gemini/config/skills/a/SKILL.md` `confirmed`; без чтений, автоправила `[C:/Users/Admin/.gemini/GEMINI.md]` → `~/.gemini/GEMINI.md` `unverified`; чтение `f:/W/.gemini/GEMINI.md`, автоправила `[f:/W/GEMINI.md]` → `contradicted`.
6. ``parseLoadedItems('Загружено: a/{b,c}.md, `{x,y}`, p/{q}.md, {m,}.n, a{b,c}d{e,f}, {a,{b,c}}, {,}, r/{s,t}/u.md')`` (пункт `{x,y}` — в обратных кавычках) → `a/b.md`, `a/c.md`, `x`, `y`, `p/{q}.md`, `m.n`, `a{b,c}d{e,f}`, `{a,{b,c}}`, `{,}`, `r/s/u.md`, `r/t/u.md`. `'Загружено: a.md, {A,b}.md, {b,b}.md'` → `a.md`, `b.md`. `'Загружено: s/{a,b}.md (строки 1-5)'` → два пункта `s/a.md`, `s/b.md`, у обоих `hasExplicitRange` `true` и `raw` `s/{a,b}.md (строки 1-5)`.
7. `Загружено: src/{a,b}.ts, .agents/rules/{r,s}.md` при чтении `f:/W/src/a.ts` и автоправилах `[f:/W/.agents/rules/r.md]` → `src/a.ts` `confirmed`, `src/b.ts` `contradicted`, `.agents/rules/r.md` `unverified`, `.agents/rules/s.md` `contradicted`.

**Командная строка.**
8. `runAuditCli` (`parseCliArgs(['x.db', '--format', 'json', '--root', 'f:/W'])`, `ruleReader` без файлов, шаги: чтение `C:/Users/Admin/.gemini/config/skills/x/SKILL.md`, чтение `f:/W/src/a.ts`, затем `ModelTurn` с ответом `Готово.\n\nЗагружено: ~/.gemini/config/skills/x/SKILL.md, src/{a,b}.ts`): заявления `loaded_file` — `~/.gemini/config/skills/x/SKILL.md` `confirmed`, `src/a.ts` `confirmed`, `src/b.ts` `contradicted`.

**Документация.**
9. `docs/VERIFIER_GUIDE.md` содержит `` Пункт «Загружено:» с `~/` сверяется с путями в домашней папке (`<диск>:/Users/<имя>/…`); список `a/{b,c}.md` — как пункты `a/b.md` и `a/c.md`. ``

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: не меньше 4 KILLED по `src/analysis/loadedClaims.ts`.
- `verify_task --base 8e255b0` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон `ref\s933`, моя симуляция, мутации по коду агента.
- Полный прогон по 534 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на сессиях с `~/` и `{…}` в «Загружено:» — `confirmed` вместо «опровергнуто».
