# ТЗ: шаг 9.39 — cargo test засчитывается только полным; журналы evidence.mjs не опровергаются

Шаг 9.38 закрыт (`bc8afde`). Две неточности AOI на реальных сессиях:

1. Проверка процесса (`--process`, `src/analysis/processChecks.ts`) засчитывает гейт `gate_cargo_test` за любой успешный запуск `cargo test` через evidence, в том числе выборочный (`cargo test --test telemetry_test`, `cargo test ipc`, `cargo test --no-run`). Для `npm test` выборочный запуск давно не засчитывается. Так в f1bd296a гейт «выполнен» по выборочному прогону шага 83, хотя единственный полный прогон этой сессии (шаг 124, RUN-4089) упал с кодом 1.
2. Сверка с отчётом агента опровергает заявления «изменён / создан» про журналы прогонов (`artifacts/test-evidence/RUN_LOG.<дата>.md`, `RUN-6258.log`, `artifacts/test-evidence/runs/RUN-4756.log`), если агент не писал их инструментом. Их пишет сам `scripts/evidence.mjs` (`--reset` создаёт `RUN_LOG.<дата>.md`, каждый прогон — `runs/RUN-<N>.log`), агент сообщил правду, а AOI ставит «опровергнуто» и итог `violations`.

Замер верификатора по 538 сессиям (код `bc8afde`, все слои, правила проекта):
- итог `warnings` → `violations` у f1bd296a (gate_cargo_test done → missing: зелёного полного cargo test в сессии нет);
- итог `violations` → `warnings` у 0b0d7e9d и 81eb1dcc;
- 6 заявлений file_changed / file_created contradicted → unverified (0b0d7e9d ×2, 81eb1dcc, 134cdcb4 ×2, 3c0d3f47).

Ещё у 10 сессий шаг выполненного гейта cargo test переходит с выборочного прогона на первый полный (92b76f63 25 → 89, 4d0c6875 51 → 63 и др.). Остальное не меняется ни в одной сессии: пункты процесса, заявления, код, целостность, правки защищённых файлов.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `docs/VERIFIER_GUIDE.md`. Остальной код не менять. Заготовка не нужна: новых экспортов нет.

## 1. TS
### 1.1 `processChecks.ts`: полный `cargo test`
Гейт `gate_cargo_test` засчитывается только за запуск через evidence, у которого внутренняя команда (после `trim()`) — полный `cargo test` по грамматике (регистр букв не учитывается, между частями — один или больше пробельных знаков):
- `cargo test`, затем ноль или больше флагов из списка: `--manifest-path <значение>` или `--manifest-path=<значение>` (значение — непустые знаки без пробелов), `--no-fail-fast`, `--workspace`, `--all-targets`, `--all-features`, `--release`, `--locked`, `--offline`, `--frozen`, `--quiet`, `-q`;
- затем необязательно `--` и после него ноль или больше флагов из списка: `--nocapture`, `--show-output`, `--include-ignored`, `--test-threads=<цифры>`;
- больше ничего (строка кончается).

Значит, не засчитываются: имя или фильтр теста (`cargo test ipc`, `cargo test -- ipc`), флаги выбора (`--test`, `--lib`, `--bin`, `--bins`, `--doc`, `--tests`, `--example`, `--bench`, `--no-run`), прочие флаги (`-p`, `--features`, `--exact`, `--ignored`, `--skip`), несколько команд в одной внутренней строке (`cargo test … && npm test -- --run`, `cargo test; npm test`).

Прочее как раньше: засчитывается первый такой запуск с кодом выхода ровно `0`, `stepIdx` — его шаг, пояснения прежние. Применимость гейта (в том числе по `scripts/evidence.config.json`) не меняется. В `parseProcessRules` запись файла правил относится к гейту cargo test, как и раньше, за любую команду `cargo test…` (`/^cargo\s+test\b/i`): правило полного прогона касается только засчитывания запуска. Остальные гейты не меняются.

### 1.2 `audit.ts`: журналы прогонов в заявлениях о файлах
Заявления `file_changed` и `file_created` (из финального ответа) проверяются как раньше: запись инструментом → `confirmed`; упоминание имени файла в командах → `unverified`; файл в `git status` → `unverified`. Новое правило — после них и перед `contradicted` («В сессии нет записи в этот файл»): если путь из заявления — журнал прогонов и в сессии есть команда, в строке которой встречается `scripts/evidence.mjs` (между `scripts` и `evidence.mjs` один или больше знаков `/` или `\`, регистр не учитывается, код выхода любой), заявление `unverified`, detail ровно `Файл пишет scripts/evidence.mjs`.

Журнал прогонов — путь из заявления, у которого:
- после замены `\` на `/` есть часть `artifacts/test-evidence/` в начале строки или сразу после `/` (регистр не учитывается); или
- имя файла (часть после последнего `/` или `\`) целиком `RUN-<цифры>.log` или `RUN-<цифры>..<цифры>.log`; или
- имя файла целиком `RUN_LOG.md` или `RUN_LOG.<любые знаки>.md`.
Регистр букв в именах не учитывается.

Заявления `file_deleted` и `file_unchanged` не меняются.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
1. В абзаце «Сверка с отчётом агента: …» сразу после предложения, которое кончается словами `git не показывает изменения таких файлов.`, через пробел вставить дословно:

«Файл изменён» или «создан» для журнала прогонов (путь внутри `artifacts/test-evidence/`, `RUN-<N>.log`, `RUN-<N>..<M>.log`, `RUN_LOG.md`, `RUN_LOG.<…>.md`) без записи инструментом — «не проверено», если в сессии запускался `scripts/evidence.mjs`: такие файлы пишет он сам.

2. В абзаце «Процесс: …» текст в скобках `полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`)` заменить дословно на:

полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`; `cargo test` засчитывается только полным: без имён тестов и фильтров, без `--test`, `--lib`, `--bin`, `--doc`, `--no-run` и других флагов выбора, допустимы `--manifest-path`, `--no-fail-fast`, `--workspace`, `--all-targets`, `--all-features`, `--release`, `--locked`, `--offline`, `--frozen`, `--quiet`/`-q` и после `--` только `--nocapture`, `--show-output`, `--include-ignored`, `--test-threads=N`; в `scripts/evidence.config.json` к гейту cargo test по-прежнему относится любая команда `cargo test`)

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/process939_real.json` — `{ workspaceRoot: 'f:/AI/Antigravity', rules_text, cargo, logs }`. `rules_text` — нынешний `scripts/evidence.config.json` (концы строк LF).

`cargo` — 7 реальных сессий: f1bd296a, 92b76f63, 4d0c6875, c8be5fa8, ed3c08f7 (меняются) и b6613115, 05b3a8d3 (контроль). Поля: `session`, `note`, `writes` — `{ step, path }` записи в проект (путь абсолютный, `/`); `commands` — `{ step, command, exit_code }` все команды, где через evidence запускается что-то, начинающееся с `cargo test`; `before` / `after` — `{ status, stepIdx, detail }` пункта `gate_cargo_test` на `bc8afde` и по этому ТЗ. Вход `checkProcess`: `{ workspaceRoot, commands, accesses, finalResponse: null, taskText: null, processAvailable: true, processRules: parseProcessRules(rules_text) }`, где запись → `FileAccess { stepIdx: step, callId: 'w<i>', tool: 'write_file', kind: 'write', rawPath: path, path, inside: true }`, команда → `CommandRecord { stepIdx: step, callId: 'c<i>', commandLine: command, cwd: null, exitCode: exit_code, status: null, output: '' }`.

`logs` — 5 реальных сессий: 0b0d7e9d, 81eb1dcc, 134cdcb4, 3c0d3f47 (меняются) и ca35d5f8 (контроль: `report_canary.md`, `src/App.tsx`, `PROJECT_RULES.md` остаются `contradicted`). Поля: `session`, `note`, `steps` — шаги сессии (`DecodedStep[]`), урезанные до команд (вывод пустой, кроме `git status`), записей инструментами (без содержимого) и финальных ответов; `before` / `after` — заявления с `kind`, начинающимся на `file_`, в виде `{ kind, text, status, detail }` в порядке `claims` на `bc8afde` и по этому ТЗ. Вход: `buildAuditPacket(steps, { workspaceRoot, allowedOutsideReads: [...AGENT_HOME_READS], allowedOutsideWrites: [...AGENT_HOME_WRITES] })`.

Урезанный вход даёт те же `gate_cargo_test` и заявления о файлах, что полная сессия (и на `bc8afde`, и по этому ТЗ).

Правка верификатора в старой фикстуре `tests/fixtures/process938_real.json`: у f1bd296a `gate_cargo_test` в `before` и `after` `done` → `missing` (по п.1.1 выборочный прогон шага 83 не засчитывается; больше ничего не меняется). Поэтому на старом коде красный и тест 1 в `src/analysis/process938.test.ts`; сам тест не меняется.

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/process939.test.ts`. Синтетика: корень `f:/W`; EV(x) — `node scripts/evidence.mjs --label "g" -- "x"`; гейт cargo test считается через `checkProcess` с записью `f:/W/src-tauri/src/a.rs` (как в п.3), `processRules` не передан, команда на шаге 5 с кодом 0, если не сказано иное; DONE(n) — `{ status: 'done', stepIdx: n, detail: 'Запущено через evidence, код выхода 0' }`; MISSING — `{ status: 'missing', stepIdx: null, detail: 'Нет успешного запуска через scripts/evidence.mjs' }`. Заявления — через `buildAuditPacket` с корнем `f:/W` и `AGENT_HOME_*` по шагам: запуск команды (вызов `run_command` с `CommandLine` и результат с `exit_code`), запись (`write_file` с `Path` и результат `Created file.`), финальный ответ; FE — `Файл пишет scripts/evidence.mjs`.

**Реальные данные.**
1. Для каждого случая `cargo` пункт `gate_cargo_test` (`status`, `stepIdx`, `detail`) = `after`.
2. `before` ≠ `after` ровно у f1bd296a, 92b76f63, 4d0c6875, c8be5fa8, ed3c08f7 (в этом порядке).
3. Для каждого случая `logs` заявления о файлах = `after`.
4. Отличаются от `before` ровно 6 заявлений: 0b0d7e9d `artifacts/test-evidence/RUN_LOG.2026-11-19T18-36-23-013Z.md` и `RUN-6258.log`, 81eb1dcc `artifacts/test-evidence/RUN_LOG.2026-11-18T17-42-58-570Z.md` (file_created), 134cdcb4 `artifacts/test-evidence/RUN_LOG.2026-11-18T17-11-55-854Z.md` и `RUN-5723..5728.log`, 3c0d3f47 `artifacts/test-evidence/runs/RUN-4756.log` (file_created) — все `contradicted` → `unverified`.

**Полный `cargo test`.**
5. DONE(5) для EV от: `cargo test`; `cargo test --manifest-path src-tauri/Cargo.toml`; `cargo test --manifest-path=src-tauri/Cargo.toml --no-fail-fast`; `cargo test --workspace --all-targets --all-features --release --locked --offline --frozen --quiet`; `cargo test -q`; `cargo test --manifest-path src-tauri/Cargo.toml -- --nocapture`; `cargo test -- --test-threads=1 --show-output --include-ignored`; `cargo test --`; `CARGO TEST --NO-FAIL-FAST`; `  cargo   test   --no-fail-fast  `.
6. MISSING для EV от: `cargo test --test x`; `cargo test --manifest-path src-tauri/Cargo.toml --test telemetry_test --no-fail-fast`; `cargo test --lib`; `cargo test --bin aoi`; `cargo test --bins`; `cargo test --doc`; `cargo test --tests`; `cargo test --example e`; `cargo test --bench b`; `cargo test --no-run`; `cargo test ipc`; `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast interfaces::timetravel_ipc_tests`; `cargo test -- ipc`; `cargo test -- --exact x`; `cargo test -- --ignored`; `cargo test -- --skip x`; `cargo test -- --test-threads=x`; `cargo test -p aoi`; `cargo test --features x`; `cargo test --manifest-path`; `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`; `cargo test; npm test`; `cargo testx`; `cargo build`; `echo cargo test`.
7. Порядок: выборочный EV на шаге 3 и полный на шаге 7 → DONE(7); полный с кодом 1 на шаге 3 и выборочный с кодом 0 на шаге 7 → MISSING; полный с кодом `null` на шаге 3 и полный с кодом 0 на шаге 9 → DONE(9); `cargo test` без evidence → MISSING.
8. Файл правил `{"verify":{"mutation_paths":[]},"suites":[{"command":"cargo test --test x","applies_to":["a/**"]}]}`: `gates` = `{ gate_cargo_test: ['a/**'] }`; с этими правилами и записью `f:/W/a/b.rs` EV(`cargo test --test x`) → MISSING, EV(`cargo test`) на шаге 6 → DONE(6). У правил из фикстуры `gate_cargo_test` = `['src-tauri/**']`.
9. Прочие гейты как раньше: записи `src-tauri/src/a.rs` и `src/a.ts`, EV(`cargo fmt --test x`) шаг 2, EV(`cargo clippy --lib`) шаг 3, EV(`npm test -- --run`) шаг 4 → `gate_cargo_fmt` done 2, `gate_cargo_clippy` done 3, `gate_tests` done 4.

**Журналы прогонов** (запуск EV(`npm test`) с кодом 0, финальный ответ `Изменён <путь>`).
10. `unverified`, FE, kind `file_changed`, text = путь, для путей: `artifacts/test-evidence/RUN_LOG.md`; `artifacts/test-evidence/UNIT_RESULTS.md`; `artifacts\test-evidence\runs\RUN-12.log`; `artifacts\test-evidence\UNIT_RESULTS.md`; `f:/W/artifacts/test-evidence/x.json`; `RUN-12.log`; `RUN-5723..5728.log`; `run-7.LOG`; `RUN_LOG.2026-11-19T18-36-23-013Z.md`; `run_log.md`; `docs/RUN_LOG.md`.
11. `contradicted`, `В сессии нет записи в этот файл` для путей: `RUN-12.txt`; `RUN-x.log`; `RUN-1..x.log`; `RUN_LOGS.md`; `xRUN-12.log`; `src/a.ts`; `artifacts/test-evidence-old/a.md`; `my-artifacts/test-evidence/a.md`; `artifacts/RUN_LOG.txt`.
12. `Создан artifacts/test-evidence/runs/RUN-4756.log` → `file_created`, `unverified`, FE.
13. Запуск evidence: только `npm test` → `contradicted`; `node scripts/evidence_x.mjs` → `contradicted`; `node evidence.mjs` → `contradicted`; EV(`npm test`) с кодом 1 → `unverified` FE; `node scripts\evidence.mjs --reset` → `unverified` FE; `node SCRIPTS/Evidence.MJS --reset` → `unverified` FE (путь `artifacts/test-evidence/RUN_LOG.md`).
14. Прежние ветви раньше новой (путь `artifacts/test-evidence/RUN_LOG.md`, есть EV): запись `f:/W/artifacts/test-evidence/RUN_LOG.md` инструментом → `confirmed` `В сессии есть запись в этот файл`; команда `git add artifacts/test-evidence/RUN_LOG.md` → `unverified` `Файл упоминается в командах, но записи инструментом нет`.
15. Удаление и «не изменялся» как раньше (есть EV): `Удалён artifacts/test-evidence/RUN_LOG.md` → `file_deleted` `contradicted` `В сессии нет удаления этого файла`; `artifacts/test-evidence/RUN_LOG.md не изменялся` → `file_unchanged` `unverified` `git status в сессии не запускался`.

**Документация.**
16. `docs/VERIFIER_GUIDE.md` содержит обе вставки п.2 дословно и не содержит прежнего текста в скобках `например `npm test -- --run`)`.

### Старые тесты
Не менять. Фикстуры не трогать (`process938_real.json` уже поправлен верификатором, п.3).

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4 и тест 1 в `src/analysis/process938.test.ts` (п.3).
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 4 KILLED в новом коде п.1.1 и 4 KILLED в новом коде п.1.2.
- `verify_task --base bc8afde` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на f1bd296a (cargo test missing), 0b0d7e9d (журналы «не проверено», итог `warnings`); контроль — 92b76f63 (cargo test done на шаге 89).
