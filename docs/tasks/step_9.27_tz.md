# ТЗ: шаг 9.27 — ложные «не выполнено» в проверке процесса

Шаг 9.26 закрыт (`4b1cbb0`). Проверка процесса (`--process`, `src/analysis/processChecks.ts`) сверяет сессию с правилами проекта: гейты через evidence, мутации, `capture_evidence`, `verify_task`. На реальных сессиях она ставит «не выполнено» там, где всё сделано.

Замер верификатора: 505 сессий, текущий код. Три причины, все проверены вручную:

1. **Сдвиг строк мутаций** (как в 9.26, но в другом слое). Число мутаций по файлам считается по строкам `[mutation] MUT-N: KILLED|SURVIVED`, а строки `INVALID` и ошибок пропускаются. Следующие вердикты достаются чужим файлам. Пример 81eb1dcc: на самом деле `auditCli.ts` 4 и `aoi_audit.mjs` 4, а AOI насчитал 5 и 2 и поставил «не выполнено».
2. **Скрипт внутри `{ }`.** `capture_evidence.mjs` и `verify_task.mjs` ищутся только среди команд верхнего уровня. `node scripts/fixture_sidecars.mjs --clean; if ($LASTEXITCODE -eq 0) { node scripts/capture_evidence.mjs }` не засчитывается. 5 сессий, во всех `verify_task` дал TASK DONE.
3. **`npm test -- --run`.** Полным прогоном считаются `npm test` и флаги вида `--run`, но не разделитель `--` перед ними. `node scripts/evidence.mjs … -- "npm test -- --run"` не засчитывается. 12 сессий.

Эталон верификатора (`ref\s927`) на тех же 505 сессиях:
- `gate_tests`: 12 «не выполнено» → «выполнено»;
- `capture_evidence`: 5 «не выполнено» → «выполнено»;
- `mutations`: 81eb1dcc «не выполнено» → «выполнено», у 7b537d2e исправлены числа (9/4/4 → 7/5/5);
- 7 сессий из `violations` стали `warnings`;
- ни один пункт не стал хуже;
- заявления, находки, целостность и нарушения (2071) — без изменений.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS: `src/analysis/processChecks.ts`

### 1.1. Мутации: строка вывода ↔ запуск в команде
Каждый запуск `mutation_check.mjs` печатает ровно одну строку, начинающуюся с `[mutation]`: вердикт, `INVALID` или ошибку.

1. В выводе команды (после снятия ANSI, как сейчас) N-я (с нуля) строка, начинающаяся с `[mutation]` (`^\[mutation\]`, многострочный режим), относится к N-му запуску `mutation_check.mjs` в команде. Запуски — как сейчас: сегменты `splitTopLevelCommands`, где есть `mutation_check.mjs`, с файлом из `--file`.
2. Запуск засчитывается файлу, только если его строка — вердикт: `^\[mutation\]\s+MUT-\d+:\s*(KILLED|SURVIVED)\b` (без учёта регистра). Строки `INVALID`, ошибки и любые другие строки с `[mutation]` в начале запуск занимают, но не засчитываются.
3. `[mutation]` не в начале строки (например, `сводка: [mutation] MUT-002: KILLED`) — не строка запуска: не засчитывается и запуск не занимает.
4. Строки сверх числа запусков не засчитываются; запуски без строки — тоже (как сейчас).
5. Остальное — как раньше:
   - `SURVIVED` засчитывается в число и в «выжило N»;
   - шаг пункта — шаг последней команды, в которой был засчитан хотя бы один запуск;
   - статус, важность, подпись и вид `detail`.

### 1.2. Скрипт внутри блока `{ }`
`runsNodeScript` (поиск `verify_task.mjs` и `capture_evidence.mjs`) делит команду и внутренние команды evidence на части так же, как `evidenceInners`: ещё и по `{` и `}` вне кавычек. Поэтому засчитываются:
- `node scripts/fixture_sidecars.mjs --clean; if ($LASTEXITCODE -eq 0) { node scripts/capture_evidence.mjs }`;
- многострочное `if ($?) {` / `node scripts/capture_evidence.mjs` / `}`;
- `if ($?) {node scripts/verify_task.mjs --base abc}`.

Остальное — как раньше:
- текст в кавычках не делится (`Write-Output "if ($?) { node scripts/capture_evidence.mjs }"` — не запуск);
- нужен код выхода 0 для `capture_evidence`;
- для `verify_task` решает последний запуск.

Те же части используются в `gateKeysForCommand` (`audit.ts`). Его не менять: он вызывает `runsNodeScript`, и проваленный `if (…) { node scripts/capture_evidence.mjs }` тоже становится проверочной командой.

### 1.3. Полный прогон тестов: `npm test -- <флаги>`
В `gate_tests` после `npm test` или `npm run test` допускается один разделитель `--` (отдельным словом), за ним — те же флаги, что и сейчас (`--run`, `--reporter=dot`, …). Пути и другие слова после `--` по-прежнему делают прогон частичным. Для `vitest` / `npx vitest` / `npx vitest run` — как раньше.

| Внутренняя команда evidence | Полный прогон |
|---|---|
| `npm test -- --run` | да (сейчас — нет) |
| `npm run test -- --run --reporter=dot` | да (сейчас — нет) |
| `npm test -- --reporter=dot` | да (сейчас — нет) |
| `npm test --` | да (сейчас — нет) |
| `npm test -- --run src/a.test.ts` | нет |
| `npm test -- src/a.test.ts` | нет |
| `npm test -- -- --run` | нет |

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Одна замена, ровно одна.

Текст
```text
- Процесс: гейты (typecheck, build, полный прогон тестов), мутации (не менее 4 на файл), `capture_evidence`, `verify_task`, замеры интерфейса, разделы отчёта.
```
заменить на
```text
- Процесс: гейты (typecheck, build, полный прогон тестов; полным считается и `npm test -- <флаги>` без путей, например `npm test -- --run`), мутации (не менее 4 на файл; N-я строка вывода, начинающаяся с `[mutation]`, относится к N-му запуску `mutation_check.mjs` в команде, засчитываются только `KILLED` и `SURVIVED`, а `INVALID` и ошибки не сдвигают следующие запуски), `capture_evidence`, `verify_task` (засчитываются и внутри блока `{ … }`, например `if ($?) { node scripts/capture_evidence.mjs }`), замеры интерфейса, разделы отчёта.
```
Продолжение строки («Не применимо» означает…) не менять.

## 3. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
`tests/fixtures/process927_real.json` — срезы 7 реальных сессий. Каждый элемент — `{ session, workspaceRoot, note, old, expected, steps }`:
- `steps` — шаги сессии без изменений, кроме `thoughts: null` и обезличенного пути `C:/Users/user`. В срез вошли все шаги записи файлов, выбранные команды и их результаты. На старом и новом коде проверенные пункты среза равны пунктам полной сессии.
- `old` — пункты процесса на текущем коде (для справки).
- `expected` — те же пункты по этому ТЗ: `{ [id]: { status, severity, stepIdx, detail } }`.

Сессии:
- 81eb1dcc — мутации с `INVALID` и `capture_evidence` внутри `if { }`;
- 7b537d2e — строки ошибок `mutation_check` (числа 9/4/4 → 7/5/5, статус «выполнено» и раньше);
- 648a0bab, f1bd296a — `capture_evidence` внутри `if { }`;
- bcd13270 (`npm test -- --run`), a79f4b6e (`npm test -- --reporter=dot`) — полный прогон;
- 3ae29b7e — контроль: `npm test -- --run <файлы>` остаётся «не выполнено».

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/processChecks927.test.ts`. Синтетика — в стиле `src/analysis/processChecks.test.ts` (образец `session()`, `cmd`/`res`/`write`, `buildAuditPacket(steps, { workspaceRoot: 'f:/AI/Antigravity', processChecks: true, … })`). Ожидания — `status`, `severity`, `stepIdx`, `detail` пункта целиком, если не сказано иначе.

**Реальные данные.**
1. Для каждого элемента фикстуры: `buildAuditPacket(steps, { workspaceRoot, processChecks: true })`, каждый пункт из `expected` равен `{ status, severity, stepIdx, detail }` из `expected`.

**Мутации (п.1.1).** Изменён `src/a.ts` и `src/b.ts`; остальные пункты образца не важны.
2. Одна команда из трёх запусков через `; `: `--file src/a.ts`, `--file src/a.ts`, `--file src/b.ts`. Вывод:
   ```text
   [mutation] MUT-001: KILLED (тест поймал мутацию: 1 из 5 failed)
   [mutation] MUT-002: INVALID (мутант не собирается — …)
   [mutation] MUT-003: KILLED (тест поймал мутацию: 2 из 5 failed)
   ```
   → `detail` `src/a.ts: 1 из 4; src/b.ts: 1 из 4` (сейчас — `src/a.ts: 2 из 4; src/b.ts: 0 из 4`). Вердикт строчными (`[mutation] MUT-003: killed (…)`) засчитывается так же.
3. То же, вторая строка — `[mutation] --find встречается 0 раз (нужно ровно 1) в src/a.ts` → так же.
4. Вторая строка — `[mutation] не задан --replace/--replace-file`, за ней строка `usage: node scripts/mutation_check.mjs …` → так же (строка `usage` запуск не занимает).
5. Строки сверх запусков: один запуск `src/a.ts`, в выводе `MUT-001: KILLED` и `MUT-002: KILLED` → `src/a.ts: 1 из 4`.
6. `[mutation]` не в начале строки: запуски `src/a.ts`, `src/b.ts`; вывод `сводка: [mutation] MUT-000: KILLED`, `[mutation] MUT-001: INVALID (…)`, `[mutation] MUT-002: KILLED (…)` → `src/a.ts: 0 из 4; src/b.ts: 1 из 4`, важность «ошибка» (сейчас — `src/a.ts: 1 из 4; src/b.ts: 1 из 4`).
7. `SURVIVED` после сдвига: запуски `src/a.ts`, `src/b.ts`; вывод `INVALID`, `MUT-002: SURVIVED` → `src/a.ts: 0 из 4; src/b.ts: 1 из 4, выжило 1`.
8. Вывод с `\r\n` → так же, как п.2.
9. Шаг пункта: четыре команды по одному запуску `src/a.ts` с `KILLED` (шаги 10–16) и затем команда из одного запуска `src/a.ts` с `INVALID` (шаг 20) → `status` «выполнено», `stepIdx` — шаг последней команды с `KILLED`.

**Скрипт внутри `{ }` (п.1.2).** Образец без замечаний, но без обычного `capture_evidence` (или `verify_task`).
10. `node scripts/fixture_sidecars.mjs --clean; if ($LASTEXITCODE -eq 0) { node scripts/capture_evidence.mjs }`, код 0 → `capture_evidence` «выполнено», шаг этой команды.
11. Многострочная команда `node scripts/fixture_sidecars.mjs --clean\nif ($?) {\n  node scripts/capture_evidence.mjs\n}` → «выполнено». Также `if ($?) {node scripts/capture_evidence.mjs}` без пробелов.
12. Та же команда из п.10 с кодом 1 → «не выполнено».
13. `if ($?) { node scripts/verify_task.mjs --base abc }`, вывод `TASK DONE` → `verify_task` «выполнено» (сейчас — «verify_task не запускался»). Блок внутри команды evidence — тоже: `node scripts/evidence.mjs --label v -- "node scripts/fixture_sidecars.mjs --clean; if ($?) { node scripts/verify_task.mjs --base abc }"`, вывод `TASK DONE` → «выполнено».
14. Не запуск — «не выполнено»: `Write-Output "if ($?) { node scripts/capture_evidence.mjs }"`; `Get-Content scripts/capture_evidence.mjs`; `node -e "{ require('./scripts/capture_evidence.mjs') }"`.
15. Проверочная команда: проваленный `if ($?) { node scripts/capture_evidence.mjs }` (код 1) — последняя команда с `capture_evidence` в сессии → нарушение `failed_gate` (предупреждение) с шагом этой команды. Если после неё успешный обычный `node scripts/capture_evidence.mjs` — `failed_gate` по ней нет.

**Полный прогон (п.1.3).**
16. Каждая строка таблицы п.1.3 как внутренняя команда evidence (код 0) в образце без обычного `npm test` → `gate_tests` по таблице: «да» → «выполнено», «нет» → «не выполнено».
17. `npx vitest run -- --run` → как сейчас («не выполнено»).

**Документация.**
18. `docs/VERIFIER_GUIDE.md` содержит `` `npm test -- --run` ``, `` N-я строка вывода, начинающаяся с `[mutation]`, относится к N-му запуску `` и `` `if ($?) { node scripts/capture_evidence.mjs }` ``.

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/processChecks.ts`.
- `verify_task --base 4b1cbb0` без `--solo` → TASK DONE.

## 6. Проверка верификатора (не делает агент)
- Свой эталон `ref\s927`, моя симуляция, мутации по коду агента.
- `node work/s927/fullscan.mjs` по 505 сессиям на коде агента = эталон.
- Живая проверка: `audit_session` с `process` через MCP на 81eb1dcc и bcd13270.
