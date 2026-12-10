# PIPE-1: настройки конвейера — vite.config.* у tester, журналы прогонов не коммитятся

Решения пользователя (2026-12-10):
1. `vite.config.*` до сих пор не входит ни в одну роль `scripts/roles.config.json`, поэтому VITEST-1 шла в обход ролей (`--solo`). В `vite.config.ts` лежит раздел `test` (какие тесты запускать), это настройка тестов, как `vitest.config.*`. Поэтому файл отдаётся роли tester и запрещается роли builder: builder не должен уметь выключить тесты через `test.include`/`exclude`.
2. Сырые журналы прогонов `artifacts/test-evidence/runs/RUN-*.log` больше не коммитятся. Проверка (`verify_task.mjs`, верификатор) читает их с диска сразу после работы; в git они занимают 87 МБ из 90 МБ истории. В коммит по-прежнему идут `RUN_LOG.md` (с SHA-256 каждого журнала) и `*_RESULTS.md`.

Тесты верификатора (менять нельзя): новый `tests/pipe_1.test.ts` (6 тестов P1–P6) и поправленный `tests/verify_task_rules2.test.ts` (Q20: сырые логи `runs/` теперь игнорируются).

## Режим
`--solo`: `.gitignore`, `scripts/roles.config.json`, `.agents/**` и `PROJECT_RULES.md` не входят ни в одну роль. Порядок коммитов всё равно: orchestrator (это ТЗ) → tester (два файла тестов верификатора) → builder (правки §1–§5) → docs (свидетельства).

## §1. scripts/roles.config.json
- `roles.tester.allow`: сразу после `"vitest.config.*"` добавить строку `"vite.config.*"`.
- `roles.builder.deny`: сразу после `"vitest.config.*"` добавить строку `"vite.config.*"`.
Больше ничего в файле не менять.

## §2. .gitignore
Блок
```
# Logs (allow test-evidence runs and fixture logs)
*.log
!artifacts/test-evidence/runs/*.log
!tests/fixtures/**/*.log
```
заменить на
```
# Logs (allow fixture logs; test-evidence runs stay on disk only)
*.log
!tests/fixtures/**/*.log
```

## §3. Убрать журналы из индекса, НЕ с диска
```
git rm -r -q --cached artifacts/test-evidence/runs
```
Только `--cached`: файлы на диске остаются. Сразу после — проверить, что на диске есть `artifacts/test-evidence/runs/RUN-2244.log` и `RUN-3661.log` (их читает тест RL1) и что `git ls-files artifacts/test-evidence/runs` пуст. Папку `artifacts/test-evidence/runs-archive-TASK-000/` не трогать.

## §4. PROJECT_RULES.md, пункт 4 «Индекс»
Предложение
`Сырые логи своей задачи `artifacts/test-evidence/runs/RUN-*.log` добавляются в каждый docs-коммит (только новые файлы, явным списком); чужие и старые логи не трогать.`
заменить дословно на
`Сырые логи `artifacts/test-evidence/runs/RUN-*.log` не коммитятся: они остаются только на диске (`.gitignore`), а в коммит идут `RUN_LOG.md` с хешами и `*_RESULTS.md`.`

## §5. .agents
В `.agents/rules/test-evidence.md` (Фаза 3) и `.agents/skills/evidence-protocol/SKILL.md` (Фаза 3) из команды `git add` убрать ровно фрагмент ` <свои новые artifacts/test-evidence/runs/RUN-*.log>` (с пробелом перед ним). Остальной текст не менять.

## Прогоны
- Красный (на коммите tester, до правок §1–§5): `npm test` через `evidence.mjs` — ожидается `6 failed | 5128 passed (5134)`: падают ровно P1, P2, P3, P4, P6 из `tests/pipe_1.test.ts` и Q20 из `tests/verify_task_rules2.test.ts`.
- Зелёный (на коммите builder): `npm test` — 0 failed; `capture_evidence.mjs` — COUNT OK.
- Мутаций нет: изменённые файлы вне `mutation_paths`.

## verify_task
`node scripts/evidence.mjs -- node scripts/verify_task.mjs --base <BASE> --solo`.
Ожидаемый итог: `TASK NOT DONE (1)`, красная ровно одна проверка — «Неизменность исторических логов» (в ней перечислены журналы, убранные из индекса по §3). Это ожидаемое следствие задачи, верификатор принимает его исключением. `verify_task.mjs` не менять. Любая другая красная проверка — остановиться и сообщить.

## Готово, когда
- Тесты верификатора на месте (SHA-256 совпадают), весь `npm test` зелёный: `5134 passed`.
- Diff от BASE вне `artifacts/` — ровно это ТЗ, `tests/pipe_1.test.ts`, `tests/verify_task_rules2.test.ts`, `scripts/roles.config.json`, `.gitignore`, `PROJECT_RULES.md`, два файла `.agents`, `PROJECT_STATE.md`; плюс удаление из индекса файлов `artifacts/test-evidence/runs/`.
- `git status --short` пуст.
