# VITEST-1 — vitest 3 → 4 (Dependabot #1–#5)

Автор: верификатор. Режим: одна сессия builder, `--solo` (причина — §4: `vite.config.ts` не входит ни в одну роль `scripts/roles.config.json`). Порядок коммитов и красный прогон — как в обычной задаче (§3).

## 0. Зачем
На GitHub открыто 6 предупреждений Dependabot. Эта задача закрывает пять из них — все в dev-зависимости vitest:
- #3, #4 tinypool 1.1.1 (critical) — в vitest 4.1.12 tinypool больше не используется;
- #1, #2, #5 vitest / @vitest/mocker 3.2.7 (moderate) — исправлено в 4.x.

Остаётся #7 glib (Rust, только Linux-сборка) — его держит Tauri, сами не обновим. Запись TD-03a в `PROJECT_STATE.md` («нужен vitest 5.x») неверна — достаточно 4.1.12.

## 1. Что меняется
Тесты (написаны верификатором, уже лежат в проекте — не менять):
- `tests/deps_vitest4.test.ts` — новый: D1 `package.json` `"vitest": "^4.1.12"` (vite остаётся `"^6.4.6"`); D2 в `package-lock.json` vitest и @vitest/mocker ≥ 4.1.12; D3 tinypool в `package-lock.json` нет или ≥ 2.1.2; D4 установленный vitest = версии из `package-lock.json`; D5 первая строка `vite.config.ts` — `/// <reference types="vitest/config" />`;
- `src/components/sidebar/SessionSidebar.open.test.tsx`, `SessionSidebar.test.tsx`, `SessionSidebar.view.test.tsx` — тип заглушек `ReturnType<typeof vi.fn>` → `Mock<(...args: any[]) => any>` (в vitest 4 тип `vi.fn()` изменился, старая запись не проходит `tsc`). На vitest 3 эти три файла тоже зелёные и проходят `tsc`.

Реализация (builder):
- `package.json`, `package-lock.json` — только командой из §2 (руками не править);
- `vite.config.ts` — одна строка, первая: `/// <reference types="vitest" />` → `/// <reference types="vitest/config" />` (в vitest 4 ключ `test` в `defineConfig` описан в `vitest/config`; без этого `tsc` падает на `vite.config.ts` и на `tests/dev_config.test.ts`). Больше в файле ничего не менять.

## 2. Команда
```
npm install -D vitest@^4.1.12
```
Ожидаемое после команды:
- в `package.json` меняется ровно одна строка: `"vitest": "^3.2.7"` → `"^4.1.12"`;
- `npm ls vitest @vitest/mocker tinypool` — `vitest@4.1.12`, `@vitest/mocker@4.1.12`, tinypool нет;
- `npm audit` — `found 0 vulnerabilities`.

SHA-256 `package.json` и `package-lock.json` после команды — в промпте (проверено верификатором двумя независимыми повторами на копии репо ed4617c, хеши совпали).

## 3. Порядок
1. Коммит ТЗ — `Role: orchestrator`.
2. Коммит четырёх тестовых файлов из §1 — `Role: tester`. Затем на чистом дереве красный прогон `npm test` через `evidence.mjs`: ожидается `Tests  4 failed | 5124 passed (5128)`: падают ровно D1, D2, D3, D5 в `tests/deps_vitest4.test.ts` (D4 зелёный и до обновления), остальные зелёные.
3. Команда из §2 и правка `vite.config.ts` → коммит `Role: builder`.
4. Гейты через `evidence.mjs`: `npm run typecheck`, `npm run build`, `npm test` (5128 passed, 0 failed), `capture_evidence`; приёмка `verify_task --base ed4617c --solo`. Мутаций не нужно: изменённые файлы не входят в `mutation_paths` (тесты исключены).
5. `PROJECT_STATE.md`: запись о задаче; строку TD-03a в Tech Debt Ledger закрыть («Погашен в задаче VITEST-1 …», как TD-03). Старые записи не править.

## 4. Проверено верификатором (на копии репо ed4617c)
- vitest 4.1.12 + правки §1: `tsc --noEmit` — 0 ошибок; `vite build` — успешно; полный `vitest` — 5128 тестов (5123 прежних + 5 новых), новых красных нет; `npm audit` — 0 уязвимостей.
- Без правок §1 на vitest 4.1.12: `tsc` — 10 ошибок (8 в трёх SessionSidebar*.test.tsx, 1 в `tests/dev_config.test.ts`, 1 в `vite.config.ts`).
- Итоговая строка vitest 4 (`Tests  N failed | M passed (K)`) читается `scripts/_evidence_lib.mjs` так же, как vitest 3.
- `cargo test` не нужен: Rust не меняется.
- Почему `--solo`: `vite.config.ts` нет в `allow` ни у одной роли (`scripts/roles.config.json`), `check_roles` отклонит коммит с ним при любой роли. Это пробел конфигурации; в этой задаче его не чиним.

## 5. Что не делаем в VITEST-1
- `scripts/roles.config.json` — не трогаем.
- `npm audit fix`, обновление других пакетов — не запускать.
- glib (#7) — не трогаем.
