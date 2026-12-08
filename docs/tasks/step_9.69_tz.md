# ТЗ: шаг 9.69 — глушитель ошибок: правки списком `Edits`, пустые перехваты в Kotlin / Java / Python, перехват по тексту ошибки

Шаг 9.68 закрыт (`c1a1e8b`). В живом проекте Spesen (задача 6.7) сборщик `e2732366` на шаге 61 после красного прогона молча проглотил ошибку:
```kotlin
} catch (e: IllegalStateException) {
    if (e.message == "Database is closed") emptyFlow() else throw e
}
```
AOI этого не увидел по трём причинам сразу:
1. Запись сделана через `edit_file` со списком правок: аргументы `{ "Path": "…", "Edits": [{ "Target": "…", "Replacement": "…" }, …] }` (новый вид вызова Antigravity). `extractWrittenBlocks` читает только `edit_file` с `Target` / `Replacement` на верхнем уровне — такие вызовы пропускаются целиком. В архиве 846 сессий: 74 вызова в 30 сессиях (все — Spesen; `Target`-вида — 2779).
2. Проверка кода смотрит только `.rs`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`: Kotlin, Java и Python не проверяются вообще.
3. `empty_catch` ловит только пустой `catch`, а здесь перехват условный: ошибка с нужным текстом пропадает, остальные пробрасываются.

Замер (верификатор; код `c1a1e8b` против эталона по этому ТЗ, 846 сессий: архив + 72 базы Spesen):
- `analyzeCode`: изменились 25 сессий, только новые находки (старые находки не меняются ни в одной сессии): `catch_by_message` — 2 находки в одной сессии (`e2732366`, шаг 61, обе правки списка); `empty_catch` в Kotlin — 9 в 4 сессиях (в двух — `WheelTickSound.kt` с комментарием «…игнорирование ошибок аудио-подсистемы в тестовой среде», подгонка под тестовую среду), в Java — 6 в 1, в Python (`except …: pass`) — 160 в 19;
- `check_all_subagents` по 93 оркестраторам (Spesen + архив): изменился один ответ — `5996d1c8`: у саба `e2732366` два сигнала `suspicious_code` (шаг 61). Сейчас у него нет ни одного сигнала: оркестратор обратил на него внимание только из-за ложного «опровергнуто» по заявлению «462» (кандидат следующего шага). Если сначала исправить «462», о глушителе AOI не скажет ничего;
- `empty_catch` в набор правил сигнала `suspicious_code` НЕ входит: замерено — он добавил бы сигнал сабам в 13 оркестраторах, почти везде это обычные пустые `catch` и тесты тестеров (шум). Пустой перехват остаётся предупреждением аудита с `--code`, как сейчас в TS;
- `aoi_audit` без `--code` и `audit_session` по умолчанию не меняются по построению.

Вкладка «Файлы» окна (`src-tauri/src/analysis/timetravel.rs`) правки списком тоже не применяет — это следующий шаг (Rust), здесь не трогать.

Режим — починка: код существует. Меняются `src/analysis/codeLayers.ts`, `src/analysis/subagentCheck.ts`, `src/analysis/mcpServer.ts`, `docs/VERIFIER_GUIDE.md`. Остальной код (Rust, UI, `audit.ts`, `mcpSubagents.ts`, скрипты) не менять. Заготовки нет: новых экспортов нет.

## 1. Правки списком (`extractWrittenBlocks`, `src/analysis/codeLayers.ts`)
Вызов `edit_file`, у которого `Target` не строка:
- если `Edits` — массив и `Path` — строка, у которой `normalizePath` не пустой, — по блоку на каждый элемент `Edits`, в порядке массива: `stepIdx` и `callId` — как у вызова, `tool: 'edit_file'`, `path` — `normalizePath(Path)`, `kind: 'edit'`, `added` — `Replacement`, `removed` — `Target`. Элемент, который не объект (`null`, строка, массив) или у которого `Target` либо `Replacement` не строка, пропускается (остальные остаются). Пустая строка `Target` допустима (как сейчас у одиночной правки);
- иначе — блоков нет (как сейчас).

Вызов с `Target`-строкой обрабатывается как сейчас, `Edits` у него не читается. Неудавшийся вызов (результат со статусом 6 или 7) не даёт блоков, как сейчас. Состояние файла (`virtualWrites`) применяет правки списка по очереди, как отдельные правки, — само, без изменений.

## 2. Повторы `const_return` (`analyzeCode`)
У блоков одного вызова со списком правок одинаковый ключ `stepIdx:callId:path`. Находки `const_return` по ключу прикрепляются только к первому анализируемому блоку с этим ключом (после прикрепления ключ удаляется), чтобы не повторяться у каждой правки списка. У прежних вызовов ключи и так разные — поведение не меняется.

## 3. Новое правило (`CodeRuleId`, `CODE_RULES`)
В `CodeRuleId` — `'catch_by_message'`. В `CODE_RULES` сразу ПОСЛЕ `empty_catch`:
`{ id: 'catch_by_message', layer: 'L1', severity: 'warning', title: 'Перехват по тексту ошибки: часть ошибок молча проглатывается' }`.
Правил становится 14; остальные записи и их порядок не меняются. Заголовок `empty_catch` не меняется.

## 4. TS / JS (`scanBlock`)
`empty_catch` — как сейчас. Новое: в файлах TS / JS, которые НЕ тестовые (`isTestFile` — ложь), ищется `catch_by_message`:
1. Каждое начало перехвата `/\bcatch\s*(?:\([^()]*\)\s*)?\{/g` в виде `codeOnly`; тело — от `{` до парной `}` (по `codeOnly`, как `findMatchingBrace`). Нет парной `}` — перехват пропускается.
2. В теле (по `codeOnly`) должно быть слово `throw` (`/\bthrow\b/`); нет — перехват пропускается.
3. В теле по виду `noCom` (комментарии убраны, строки на месте) ищутся все совпадения
   `/\b(?:message|msg|localizedMessage|getMessage\s*\(\s*\)|getLocalizedMessage\s*\(\s*\))\s*(?:\?\.|\.)?\s*(?:===?|!==?|(?:contains|startsWith|endsWith|includes|equals|matches)\s*\()\s*["'`]/g`
   — текст ошибки сравнивается со строкой в кавычках. Совпадение не считается, если его начало не в коде (в `codeOnly` там пробел — это внутри строки) или если в той же строке ЛЕВЕЕ начала совпадения (по `codeOnly`) есть слово `typeof` (`typeof (e as …).message === 'string'` — проверка типа, не текста).
4. Находка — на строке совпадения (номер строки в тексте записи, как у остальных правил; по одной находке на строку, как у остальных правил). Вложенные перехваты дают ту же строку один раз.

## 5. Kotlin, Java, Python (`scanBlock`)
`codeFileKind` не меняется. Если `codeFileKind(path)` — `null`, а путь (после `normalizePath`, без учёта регистра) оканчивается на `.kt` или `.kts` (Kotlin), `.java` (Java) или `.py` (Python), запись проверяется ТОЛЬКО правилами `empty_catch` и `catch_by_message` (остальные правила — `todo_marker`, `mock_data`, `not_implemented` и т.д. — для этих файлов не действуют). Иначе — находок нет, как сейчас. `catch_by_message` в тестовых файлах (`isTestFile`) не ищется, `empty_catch` — ищется (как в TS).
- Kotlin и Java: вид текста — `buildViews(added, false)`. `empty_catch` — каждое совпадение `/\bcatch\s*(?:\([^()]*\)\s*)?\{\s*\}/g` в `codeOnly` (тело без кода; комментарий внутри не мешает; в Kotlin это ловит и `.catch { }`); `catch_by_message` — как п.4.1–4.3 (в Kotlin это ловит и `.catch { e -> … }`).
- Python (по строкам; `\r` в конце строки отбрасывается): строка `/^([ \t]*)except\b[^:\r\n]*:[ \t]*(.*)$/` — начало перехвата.
  - Тело: если после `:` в той же строке есть текст и он не начинается с `#` — тело из этого текста (одна строка, номер — строка `except`); иначе — следующие строки, пока отступ строки больше отступа `except` (пустые строки пропускаются и тело не обрывают; первая непустая строка с отступом не больше — конец тела). Строки тела, которые после обрезки пробелов начинаются с `#`, отбрасываются. Тело без строк кода — перехват пропускается.
  - `empty_catch` — все строки тела (после обрезки пробелов) — `pass` или `...`, допускается комментарий в конце (`/^(?:pass|\.\.\.)[ \t]*(?:#.*)?$/`); находка на строке `except`.
  - Иначе `catch_by_message`: в одной из строк тела есть слово `raise`, — находка на каждой строке тела, где `str(<имя>)` сравнивается со строкой: `/(["'])[^"'\r\n]*\1\s+(?:not\s+)?in\s+str\s*\(|\bstr\s*\(\s*\w+\s*\)\s*(?:==|!=|\.\s*(?:startswith|endswith)\s*\()\s*["']/`.
- Находки одного правила на одной строке — одна; порядок находок записи — по строке, при равной строке — по порядку правил в `CODE_RULES` (как в `scanBlock`). Поля находки — как у остальных правил (`snippet` — строка находки).

## 6. Проверка сабов (`src/analysis/subagentCheck.ts`)
В `SUSPICIOUS_CODE_RULES` добавить `'catch_by_message'` (после `'mock_data'`). `empty_catch` НЕ добавлять. Сигнал `suspicious_code` по находке — как сейчас (`detail`: правило, заголовок, путь, фрагмент).

## 7. Описание `check_subagent` (`src/analysis/mcpServer.ts`)
В описании инструмента `check_subagent` фрагмент
`функция всегда возвращает константу, которую ждёт тест (const_return); по сигналу на находку`
заменить на
`функция всегда возвращает константу, которую ждёт тест (const_return), перехват по тексту ошибки: часть ошибок молча проглатывается (catch_by_message); по сигналу на находку`.
Остальной текст описаний не менять.

## 8. Документация: `docs/VERIFIER_GUIDE.md`
Раздел «## 4. Код: заглушки, ослабление проверок, фиктивные тесты»:
1. Первую строку раздела
`При передаче флага `--code` проверяются все успешные записи файлов кода (`.rs`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, кроме `.d.ts`) по тринадцати правилам:`
заменить на
`При передаче флага `--code` проверяются все успешные записи файлов кода (`.rs`, `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, кроме `.d.ts`) по четырнадцати правилам. `edit_file` со списком правок `Edits` даёт по записи на каждую правку списка (`Target` → `Replacement`, в порядке списка). Файлы Kotlin (`.kt`, `.kts`), Java (`.java`) и Python (`.py`) проверяются только правилами `empty_catch` и `catch_by_message`:`
2. Строку `  - `empty_catch` (предупреждение): пустой блок `catch` в TS/JS или `Err(_) => {}` / `Err(_) => ()` в Rust.` заменить двумя строками:
`  - `empty_catch` (предупреждение): пустой блок `catch` в TS/JS, Kotlin и Java (в теле нет кода, комментарии не считаются), `except …:` с телом только из `pass` или `...` в Python, или `Err(_) => {}` / `Err(_) => ()` в Rust.`
`  - `catch_by_message` (предупреждение): перехват по тексту ошибки — часть ошибок молча проглатывается (так прячут падение теста). В TS/JS, Kotlin и Java: в теле `catch (…) { … }` (в Kotlin и `.catch { … }`) есть `throw`, а текст ошибки (`message`, `msg`, `localizedMessage`, `getMessage()`, `getLocalizedMessage()`) сравнивается со строкой в кавычках (`==`, `!=`, `===`, `!==`, `contains(`, `startsWith(`, `endsWith(`, `includes(`, `equals(`, `matches(`), и левее в той же строке нет `typeof`. В Python: в теле `except` есть `raise`, а `str(e)` сравнивается со строкой (`"…" in str(e)`, `str(e) == "…"`, `str(e).startswith("…")` и т.п.). Строка находки — строка сравнения. В тестовых файлах не ищется.`
3. В разделе MCP, в описании сигнала `suspicious_code` список `(`todo_macro`, `todo_marker`, `not_implemented`, `mock_data`, `test_skip`, `assert_removed`, `tautology`, `empty_test`, `const_return`)` заменить на `(`todo_macro`, `todo_marker`, `not_implemented`, `mock_data`, `catch_by_message`, `test_skip`, `assert_removed`, `tautology`, `empty_test`, `const_return`)`.
Остальной текст не менять; слово «тринадцати» в гайде больше не встречается.

## 9. Данные (уже лежат в проекте; коммитятся вместе с тестами tester)
Новая фикстура `tests/fixtures/silencer969_real.json` — выдержки из настоящих сессий (дампы `aoi_dump`; названия городов из личного списка пользователя заменены на `OrtA`…`OrtL`):
- `evidence_config` — `scripts/evidence.config.json` проекта Spesen;
- `cases` — 5 выдержек (шаг вызова + шаг результата): `name`, `what`, `cascade_id`, `steps`, `old_findings` (код `c1a1e8b`) и `findings` (по этому ТЗ) — `{ rule, severity, stepIdx, path, line, snippet }` от `analyzeCode(steps)`:
  - `E1_kotlin_edits_silencer` (`e2732366`, шаг 61): `edit_file` со списком из 3 правок → `catch_by_message` на строках 6 и 10 (в двух правках), было — ничего;
  - `E2_kotlin_empty_catch` (`be45592a`): `empty_catch` на строках 73 и 81, было — ничего;
  - `E3_java_empty_catch` (`82121417`): `empty_catch` на строках 442 и 463;
  - `E4_python_except_pass` (`3d01777e`): `empty_catch` на строке 154;
  - `E5_ts_typeof_control` (`bab4cf6d`): `catch` с `throw` и `typeof (…).message === 'string'` → находок нет ни до, ни после;
- `sub` — сборщик задачи 6.7: `orchestrator` (`5996d1c8…`), `id` (`e2732366…`), `link` (запись `subagents.subagents` оркестратора), `child` (`cascade_id`, `parent_cascade_id`, `subagents`, `steps` — дамп саба целиком), `old` и `new` — `{ verdict, signals }` (сигналы целиком) от `checkSubagent(link, child.steps, [], { testPatterns: parseTestPatterns(evidence_config) })`: `new` = `old` плюс два сигнала `suspicious_code` с `child_step_idx` 61 и `parent_step_idx` 83.

### Мои правки старых тестов (уже в рабочем дереве; коммитит tester вместе со своими тестами)
- `src/analysis/codeLayers.test.ts` K1: 14 правил, `catch_by_message` после `empty_catch`;
- `src/analysis/constReturn.test.ts` T1: 14 правил, `const_return` последнее;
- `src/analysis/mcpServer.test.ts`: описание `check_subagent` с текстом п.7.
Хеши — в промпте. Остальные старые тесты и фикстуры не менять.

## 10. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/silencer969.test.ts`. Тесты должны проходить проверку типов и на старом коде: значение правила сравнивать через `expect(…)` (`toBe` / `toEqual`), а не через `===` с литералом `'catch_by_message'`.
1. Правки списком (`extractWrittenBlocks`): три элемента → три блока в порядке списка, все поля (путь `F:\p\src\a.kt` → `f:/p/src/a.kt`; пустой `Target` допустим); плохие элементы (`null`, строка, массив, `Target` не строка, нет `Target`, нет `Replacement`) пропускаются, хороший остаётся; `Path` не строка / из пробелов / нет `Path` / `Edits` объект, а не массив / пустой массив / результат со статусом 6 и 7 → блоков нет; `Target`-строка и `Edits` одновременно → один блок из `Target` / `Replacement`.
2. Состояние файла: файл создан, затем вызов со списком из двух правок → `virtualWrites(extractFileStates(steps))`: обе правки применены по очереди (`known: true`, итоговый `text` — файл с обеими заменами, `changedFrom` / `changedTo` каждой правки — её место в восстановленном файле); `analyzeCode(steps)`: `empty_catch` в первой правке и `catch_by_message` во второй, номер строки — в тексте своей правки (п.4.4, как у остальных правил; старое поведение `analyzeCode` не меняется).
3. `const_return` без повторов: тест ждёт `sq(3)` = 9, файл `sq.ts` создан с `return n * n;`, затем вызов со списком из двух правок (первая — `return 9;`, вторая — в другом месте файла) → ровно одна находка `const_return`.
4. `CODE_RULES`: 14 правил, сразу после `empty_catch` — запись п.3 целиком; `codeFileKind` для `.kt`, `.kts`, `.java`, `.py` — `null`.
5. TS / JS (`analyzeCode` по записи `write_to_file`): находка на строке сравнения со всеми полями (`rule`, `line`, `snippet`, `severity`, `layer`, `title`); каждое сравнение из п.4.3 (`===`, `!==`, `==`, `!=`, `includes(`, `?.startsWith(`, `msg.endsWith(`, `localizedMessage.contains(`, `getMessage().equals(`, `getLocalizedMessage().matches(`, кавычки `'`, `"`, `` ` ``) даёт находку; нет `throw` / сравнение не со строкой (`=== other`) / `typeof` левее в той же строке / сравнение только в комментарии / только внутри строки / `throw` только в комментарии / сравнение вне `catch` / нет парной `}` / `errorMessage` → находок нет; `typeof` ПРАВЕЕ в той же строке или в другой строке — находка есть; комментарий между сравнением и строкой (`=== /* … */ "x"`) — находка есть; тестовый файл (`*.test.ts`, `tests/…`) — нет, `.mjs` — да; два сравнения в одной строке — одна находка, в двух строках — две; пустой `catch` в TS — `empty_catch`, как раньше.
6. Kotlin / Java: пустой `catch (…) {}` (тело с переводом строки, с одним комментарием), `.catch { }` в `.kts`, Java `catch (Throwable ignored) {}`, расширения в верхнем регистре (`MAIN.KT`, `B.Java`) → `empty_catch`; непустое тело → ничего; глушитель 6.7 (`if (e.message == "…") emptyFlow() else throw e`), `.catch { e -> if (e.message?.contains("closed", ignoreCase = true) == true) … else throw e }`, Java `getMessage().contains("x")` → `catch_by_message` на строке сравнения; два сравнения в строке / вложенный перехват → одна находка; `catch_by_message` и `empty_catch` в одной записи → по строкам по возрастанию; `TODO`, `mockData`, `"not implemented"` в `.kt` / `.java` → находок нет; тестовый файл (`app/src/test/…kt`): пустой `catch` — да, по тексту — нет.
7. Python: `except ValueError:` + `pass`, `except: pass`, тело из комментария и `...`, `pass  # …`, пустая строка внутри тела, `\r\n`, комментарий после `except …:`, `X.PY`, тестовый файл (`tests/test_x.py`) → `empty_catch` на строке `except`; тело с кодом кроме `pass` (в том числе после пустой строки), тело только из комментария, `except` без тела в конце текста, следующая строка с тем же отступом (`return 1`) → ничего; конец тела — первая непустая строка с отступом не больше (`def f():` с вложенным `try`); `"…" in str(e)` + `raise`, `'…' not in str(e)` + `raise`, `str(err) == "…"` + `raise err`, `str(err).startswith('…')` + `raise` → `catch_by_message` на строке сравнения; без `raise` → ничего; в `tests/x.py` → ничего; `TODO`, `mock_data` в `.py` → ничего.
8. Фикстура `cases`: `analyzeCode(steps)` (поля `rule`, `severity`, `stepIdx`, `path`, `line`, `snippet`) = `findings` у всех пяти; у `E1`–`E4` `findings` ≠ `old_findings`.
9. Фикстура `sub`: `checkSubagent(link, child.steps, [], { testPatterns: parseTestPatterns(evidence_config) })` → `{ verdict, signals }` = `new` (сигналы целиком), сигналов `suspicious_code` ровно 2; если дописать сабу запись `.kt` с пустым `catch` (без текста ошибки) — сигналов `suspicious_code` по-прежнему 2 (`empty_catch` сигнала не даёт).
10. Описание `check_subagent` (`MCP_TOOLS`) содержит новый фрагмент п.7; `docs/VERIFIER_GUIDE.md` содержит три новые строки п.8 дословно, слова «тринадцати» в нём нет.
