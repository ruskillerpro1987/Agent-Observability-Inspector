# ТЗ: шаг 9.64 — журналы прогонов в проверке сабов: «подтверждено», если саб запускал скрипт, который их пишет

Шаг 9.63 закрыт (`22c587e`). Живой проект `roblox-parser`, сделанный из шаблона aoi-starter (сессии 2026-11-28/29, 14 оркестраторов подзадач, сабы tester/builder), показал систематическую ложную тревогу в `check_subagent` / `check_all_subagents`:
- сборщик по регламенту шаблона пишет в блоке `aoi-report` в `files_changed` журналы `artifacts/test-evidence/RUN_LOG.md` и `artifacts/test-evidence/PY_RESULTS.md`;
- эти файлы пишут скрипты проекта (`scripts/evidence.mjs`, `scripts/capture_evidence.mjs`), а не инструменты правки; сборщик их коммитит (`git add` + `git commit`, коммиты «docs: свидетельства …»);
- AOI даёт `unverified` «Файл не записывался инструментами правки, но упоминается в команде саба» (команда — `git add`), вердикт саба — `unverified`. Так у 7 сборщиков из 14, у 6 это единственная причина; оркестратор каждый раз разбирает это вручную в «Расхождениях с AOI».

Проверка всей сессии (`audit_session`) похожие заявления уже не опровергает (9.39); проверка сабов — нет.

Замер (верификатор, `check_all_subagents` с `max_chars` 20000; 72 оркестратора: весь архив до 9.60 и 14 оркестраторов `roblox-parser`; код `22c587e` против эталона по этому ТЗ): 65 ответов — байт в байт (весь старый архив), изменились 7 — все `roblox-parser`: у 6 сабов вердикт `unverified` → `confirmed`, у сборщика 3.3 журналы подтверждены, но вердикт остаётся `unverified` (файл удалён через `git rm`). Ухудшений нет.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. `audit.ts`, `mcpSubagents.ts`, Rust, UI) не менять. Заготовка не нужна: тесты вызывают существующую `checkSubagent`.

## 1. Правило (`src/analysis/subagentCheck.ts`)
Сверка заявления `file_changed` (оно бывает только из блока `aoi-report`) меняется в одном месте: сразу ПОСЛЕ проверок «файл записан инструментом не позже отчёта» (`confirmed`) и «записан только после отчёта» (`contradicted`) и ПЕРЕД проверкой «имя файла есть в команде саба» (`unverified`) добавляется проверка журнала прогонов.

1.1. Путь заявления приводится к виду, как сейчас для сверки (`file:///` в начале убирается, `\` → `/`, ведущие `./` убираются, нижний регистр). Журнал прогонов и скрипты, которые его пишут:
| путь (вид после приведения; перед `artifacts` — начало строки или `/`) | скрипты |
|---|---|
| `artifacts/test-evidence/run_log.md` и `artifacts/test-evidence/runs/run-<цифры>.log` (в конце строки) | `evidence`, `capture_evidence`, `mutation_check` |
| `artifacts/test-evidence/run_log.<непустое без />.md` | `evidence` |
| `artifacts/test-evidence/<непустое без />_results.md` | `capture_evidence` |
Строки таблицы проверяются сверху вниз, берётся первая подходящая. Другие пути (в т. ч. другие файлы в `artifacts/test-evidence/`, `RUN_LOG.md` вне `artifacts/test-evidence/`) — не журнал, правило не действует.

1.2. Запуск скрипта — команда саба (`facts.commands` саба, текст команды в нижнем регистре с `\` → `/`, как для поиска имени файла сейчас), результат которой не позже отчёта (то же отсечение, что для остальных проверок `file_changed`), в которой есть вызов `node` (или `node.exe`) с первым аргументом — путь к `scripts/<имя>.mjs`: перед `node` — начало строки, пробел или один из знаков `; & | " ' (`; после `node` — пробелы, необязательная кавычка `"` или `'`, необязательный путь, кончающийся на `/`, затем `scripts/<имя>.mjs`; после `.mjs` — конец строки, пробел или один из знаков `" ' ; & | )`. Имя — одно из `evidence`, `capture_evidence`, `mutation_check`. Пример: `node scripts/evidence.mjs --label "1.1 verify" -- "node scripts/verify_task.mjs --base …"` — запуск `evidence` (и `verify_task`, который не пишет журналы). Упоминание без `node` (`cat scripts/evidence.mjs`, `git add scripts/evidence.mjs`) — не запуск. Код выхода не важен (`evidence.mjs` пишет журнал и на красном прогоне).

1.3. Если путь — журнал (п. 1.1) и среди команд саба, результат которых не позже отчёта, есть запуск (п. 1.2) скрипта из строки этого журнала: берётся ПОСЛЕДНЯЯ такая команда (по порядку команд саба; в одной команде несколько запусков — подходит, если хоть один из них из нужного набора, имя — первого такого по тексту). Заявление `confirmed`, `child_step_idx` — шаг результата этой команды, `detail` — дословно `Файл пишет scripts/<имя>.mjs: шаг N` (N = `child_step_idx`).

1.4. Иначе — как сейчас (дальше по цепочке: «упоминается в команде» → `unverified`, поручения сабам, чтение, `contradicted`). Запуски скрипта после отчёта не считаются. Остальные виды заявлений, сигналы, `facts`, правила посредника (9.25), раннего запуска (9.24), обрезанного вывода (9.53) не меняются; поиск по сабам посредника для журналов не добавляется.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
В строке про `check_subagent` текст
`записан только после отчёта — `contradicted`; имя файла есть в команде саба — `unverified`;`
заменить дословно на
`записан только после отчёта — `contradicted`; журнал прогонов — `artifacts/test-evidence/RUN_LOG.md` или `artifacts/test-evidence/runs/RUN-N.log` (пишут `scripts/evidence.mjs`, `scripts/capture_evidence.mjs` и `scripts/mutation_check.mjs`), `artifacts/test-evidence/RUN_LOG.<…>.md` (пишет `scripts/evidence.mjs`) или `artifacts/test-evidence/<…>_RESULTS.md` (пишет `scripts/capture_evidence.mjs`), — и саб до отчёта запускал через `node` скрипт, который его пишет, — `confirmed`, в `detail` — `Файл пишет scripts/<имя>.mjs: шаг N` (последний такой запуск); имя файла есть в команде саба — `unverified`;`
Остальной текст не менять.

## 3. Данные (уже лежат в проекте; коммитятся вместе с тестами tester)
Новая фикстура `tests/fixtures/subagents/journals964_real.json` — `{ _source, cases }`, 4 случая из живых сессий `roblox-parser`, формат как у `claims953_real.json`: `name`, `note`, `parent_session`, `link` (запись `subagents.subagents` оркестратора), `child_steps` (шаги саба; результаты `read_file`/`view_file` заменены заглушкой, на проверку не влияет), `expect` (`checkSubagent(link, child_steps)` по этому ТЗ), `expect_old` (то же на `22c587e`).
- `builder_1_1` (`831bd345`): `PY_RESULTS.md` `unverified` → `confirmed` «Файл пишет scripts/capture_evidence.mjs: шаг 54», `RUN_LOG.md` → `confirmed` «Файл пишет scripts/evidence.mjs: шаг 72»; вердикт `unverified` → `confirmed`.
- `builder_1_4` (`b542e7de`): то же (шаги 52 и 72); вердикт `unverified` → `confirmed`.
- `builder_3_3_partial` (`8377294b`): журналы → `confirmed` (шаги 134 и 145), `src/roblox_parser/bounds.py` остаётся `unverified` «упоминается в команде»; вердикт `unverified` не меняется.
- `tester_3_3_control` (`d02675ae`): `expect` = `expect_old` (`tests/test_bounds.py` — не журнал).
Старые тесты и фикстуры не меняются (весь набор на эталоне верификатора — только известные красные).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/journals964.test.ts`. Синтетика — `checkSubagent` с отчётом-блоком `aoi-report` (`files_changed`) и шагами `run_command`.
1. Фикстура п.3: `checkSubagent(link, child_steps)` = `expect` у всех четырёх; у первых трёх `expect` ≠ `expect_old`, отличия проверить явно (статус, `detail`, `child_step_idx` заявлений-журналов; вердикт); у контроля `expect` = `expect_old`.
2. Каждая строка таблицы п.1.1 × каждый скрипт: подходящий скрипт → `confirmed` с дословным `detail`; неподходящий (например, `RUN_LOG.2026-11-28.md` при одном `capture_evidence`, `PY_RESULTS.md` при одном `evidence`) → как раньше (`unverified` «упоминается в команде», если имя есть в команде, иначе `contradicted`). Порядок строк: `artifacts/test-evidence/RUN_LOG.x_RESULTS.md` — вторая строка (только `evidence`), при одном `capture_evidence` не подтверждается.
3. Приведение пути: абсолютный путь `F:\proj\artifacts\test-evidence\RUN_LOG.md`, `file:///…`, `./artifacts/…`, верхний регистр → журнал. Не журнал: `RUN_LOG.md` без папки, `docs/RUN_LOG.md`, `artifacts/test-evidence/notes.md`, `artifacts/test-evidence/runs/RUN-12.txt`, `artifacts/test-evidence/RUN_LOG.md.bak`.
4. Запуск: `node scripts/evidence.mjs …`, `node .\scripts\evidence.mjs …`, `node.exe "scripts/evidence.mjs"`, `cd x; node scripts/capture_evidence.mjs` → запуск; `cat scripts/evidence.mjs`, `git add scripts/evidence.mjs`, `node scripts/evidence.mjs.bak`, `node scripts/my_evidence.mjs`, `node scripts/verify_task.mjs` → не запуск.
5. Отсечение: запуск только после отчёта → не подтверждает; два запуска до отчёта → шаг последнего; команда с кодом выхода 1 → подтверждает.
6. Приоритеты: файл записан инструментом до отчёта → прежний `confirmed` «Файл записан: шаги …»; записан инструментом только после отчёта → прежний `contradicted`, даже если скрипт запускался.
7. В одной команде запуски двух скриптов (`node scripts/evidence.mjs … ; node scripts/capture_evidence.mjs`): для `PY_RESULTS.md` — имя `capture_evidence`, для `RUN_LOG.md` — `evidence`.
8. Вердикт: саб, у которого единственные неподтверждённые заявления — журналы, становится `confirmed`; с ещё одним `unverified`-заявлением остаётся `unverified`.
9. `docs/VERIFIER_GUIDE.md` содержит текст п.2 дословно.

### Старые тесты
Не менять; фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации — сколько требует `verify_task`; среди них: 1 «проверка журнала после проверки "упоминается в команде"», 1 «скрипт не сверяется со строкой таблицы», 1 «отсечение по отчёту не проверяется», 1 «берётся первый запуск, а не последний».
- `verify_task --base 22c587e` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон `check_all_subagents` по 72 оркестраторам: итог = эталон (= замер).
- Живая проверка: `check_all_subagents` через MCP на оркестраторах `roblox-parser` (копии) и контроле.
