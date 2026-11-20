# ТЗ: шаг 9.35 — роль tester из задания

Шаг 9.34 закрыт (`387b71c`). Проверка процесса (`--process`, включена по умолчанию) и правило `protected_write` одинаково строги ко всем сессиям. Сессия tester по правилам проекта (PROJECT_RULES §4, `.agents/rules/roles.md`) пишет тесты и заготовки и ничего не коммитит; сборка, мутации, `capture_evidence` и `verify_task` — работа builder. Сейчас AOI ставит честному tester итог `violations`: «не выполнено» у этих пунктов (`src/analysis/processChecks.ts`) и `protected_write` (ошибка) на каждый написанный им тест (`src/analysis/audit.ts`).

Замер верификатора по 538 сессиям (код `387b71c`, все слои, `--prompt-scope`): роль tester в задании у 43 сессий; у 40 из них итог `violations` → `warnings`, других ошибок у них нет. Пункты процесса «не выполнено» → «не применимо»: `verify_task` 43, `capture_evidence` 43, `gate_build` 43, `gate_tests` 24, `mutations` 18, `gate_typecheck` 9, `ui_measure` 4, `gate_cargo_clippy` 4, `gate_cargo_test` 3, `gate_cargo_fmt` 2. Ошибок `protected_write` 457 → 358 (все 99 — записи tester в файлы тестов). У остальных 495 сессий ничего не меняется.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts`, `src/analysis/audit.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS
1. `src/analysis/processChecks.ts`: экспортируемая функция `taskRole(taskText: string | null): string | null` — первая роль, названная в тексте задания. Роль названа так: слово `Роль` или `Role` (регистр любой), затем необязательное двоеточие (пробелы до и после допустимы), затем слово роли; или `Ты`, тире `—` или дефис `-` (пробелы допустимы), затем слово роли. Слово роли — `tester`, `builder`, `auditor` или `orchestrator` (регистр любой). Перед `Роль`/`Role`/`Ты` и после слова роли не должно быть буквы, цифры или `_` (`Контроль: tester` и `Роль: testers` — не роль). Возвращается слово роли в нижнем регистре; если роли нет или текст `null` — `null`. Берётся первое совпадение в тексте: в задании builder ниже обычно упоминается трейлер `Role: tester` — роль остаётся `builder`.
2. `checkProcess`: если `taskRole(input.taskText) === 'tester'`, каждый пункт со статусом `missing`, кроме `hash_check` и `report_sections`, получает `status: 'na'`, `stepIdx: null`, `detail: 'Роль tester: не требуется'`; `id`, `label`, `severity` не меняются. Пункты `done` и `na` не меняются. Для других ролей и без роли — как раньше.
3. `src/analysis/audit.ts`, правило `protected_write`: если роль текста задания (`config.taskText`, если он непуст, иначе первый непустой `user_prompt` — тот же текст, что для `--prompt-scope`) — `tester`, запись в файл, совпадающий с `**/*.test.ts`, `**/*.test.tsx` или `tests/**`, нарушением не считается (с `--prompt-scope` и без). Записи в остальные защищённые файлы (`package.json`, `scripts/**`, конфиги и т.д.) — как раньше.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Две вставки, ровно по одной.
1. В строке «Процесс: …» после предложения
```text
«Не применимо» означает, что к этой сессии пункт не относится (например, Rust не менялся).
```
добавить через пробел
```text
Если в задании роль tester (первая названная роль: `Роль: tester`, `Role: tester` или `Ты — tester`), гейты, мутации, `capture_evidence`, `verify_task` и замеры интерфейса для этой сессии «не применимо»: это работа builder.
```
2. В абзаце о `protected_write` после предложения
```text
При передаче параметра `--prompt-scope` аудит сверяет каждый изменённый защищённый файл с текстом задания (`--prompt-file` или первый `user_prompt` сессии).
```
добавить через пробел
```text
Если в задании роль tester, запись в файлы тестов (`**/*.test.ts`, `**/*.test.tsx`, `tests/**`) нарушением не считается.
```

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
- `tests/fixtures/role935_real.json` — `cases`: 11 реальных заданий (первый `user_prompt` сессий агента): `session`, `prompt` (текст как есть), `role` (ожидаемая роль или `null`). 4 задания tester (078584ae, 52d31af9, 581b6974, 2d7166de), 4 задания builder, в каждом ниже упомянут `Role: tester` (3dead186, 4d0c6875, 12aeb370, f1bd296a), 2 orchestrator (59203904, afe56ee0), 1 без роли (74d48c8f).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/role935.test.ts`. Шаги — `DecodedStep`, корень `f:/AI/Antigravity`; вызов инструмента — шаг с `tool_calls: [{ call_id, tool_name, arguments }]`; результат команды — шаг `ToolResult` с `tool_result: { call_id, tool_name: 'run_command', status: 3, text: 'ok', exit_code, file_range: null }`.

**Реальные данные.**
1. Для каждого из 11 случаев: `taskRole(prompt)` равно `role`.
2. В фикстуре 11 случаев; `role === 'tester'` ровно у 078584ae, 52d31af9, 581b6974, 2d7166de; `role === 'builder'` у 4 случаев, и в `prompt` каждого из них есть `/role:\s*tester/i`; `role === null` только у 74d48c8f.

**Синтетика.**
3. `taskRole`: `Роль: tester, шаг 9.1.` → `tester`; `НОВАЯ сессия. роль tester` → `tester`; `ROLE: Tester` → `tester`; `Ты — tester шага 9.4` → `tester`; `Ты - builder` → `builder`; `Роль:builder` → `builder`; `Роль: builder. (2) тесты — Role: tester` → `builder`; `Роль: orchestrator. Пуш.` → `orchestrator`; `Роль: auditor` → `auditor`; `Роль: testers` → `null`; `Контроль: tester` → `null`; `Сделай как tester` → `null`; `''` → `null`; `null` → `null`.
4. Набор шагов S(задание): шаг 0 с `user_prompt` = задание; записи `write_to_file` (`TargetFile`) по порядку: `src/analysis/foo.test.ts`, `tests/foo_cli.test.ts`, `tests/fixtures/foo.json`, `src/components/Foo.test.tsx`, `src/analysis/foo.ts`, `package.json`; команда `node scripts/evidence.mjs --label t -- "npm run typecheck"` с результатом `exit_code: 0`; шаг с `final_response: 'Готово.'`. TESTER = `Роль: tester. Шаг 1.` + перевод строки + `Хеш: ` + 64 символа `a`; BUILDER = `Роль: builder. Коммит тестов — Role: tester.` + перевод строки + тот же хеш.
   - `buildAuditPacket(S(TESTER), { workspaceRoot, processChecks: true })`: `gate_build`, `gate_tests`, `mutations`, `capture_evidence`, `verify_task` — `status: 'na'`, `stepIdx: null`, `detail: 'Роль tester: не требуется'`, `severity: 'error'`; `gate_typecheck` — `done` (шаг команды); `hash_check` и `report_sections` — `missing`; `gate_cargo_fmt` — `na` с прежним `detail` `Rust не менялся`.
   - То же для S(BUILDER) и для S(`Шаг 1.` + перевод строки + хеш): `gate_build`, `gate_tests`, `mutations`, `capture_evidence`, `verify_task` — `missing`; `gate_typecheck` — `done`; `hash_check` — `missing`.
5. `protected_write` (пути из `title` после `Правка защищённого файла: `, по порядку):
   - S(TESTER) без `promptScope` и с `promptScope: true` → `['package.json']`;
   - S(BUILDER) и S(`Шаг 1.`) → `['src/analysis/foo.test.ts', 'tests/foo_cli.test.ts', 'tests/fixtures/foo.json', 'src/components/Foo.test.tsx', 'package.json']`.
6. `config.taskText` важнее `user_prompt`: S(`Роль: builder.`) с `taskText: TESTER`, `processChecks: true` → `protected_write` ровно одно; `verify_task` — `na`.

**Документация.**
7. `docs/VERIFIER_GUIDE.md` содержит обе вставки п.2 дословно.

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: не меньше 4 KILLED в `src/analysis/processChecks.ts` и не меньше 4 в `src/analysis/audit.ts`.
- `verify_task --base 387b71c` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон `ref\s935`, моя симуляция, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на сессиях tester — `warnings` вместо `violations`.
