# DEPS-1 — обновление зависимостей по Dependabot (vite, cookie)

Автор: верификатор. Режим: одна сессия builder, `--solo` (тестов в задаче нет — меняются только файлы зависимостей).

## 0. Зачем
На GitHub открыто 8 предупреждений Dependabot. Эта задача закрывает два из них без правки кода:
- #6 vite `server.fs.deny` bypassed with queries (moderate) — vite 6.4.4 → 6.4.6;
- #8 cookie: private cookie nonces can repeat in processes that fork (moderate, Rust, через tauri/wry) — cookie 0.18.2 → 0.18.3.

Остальные шесть в эту задачу не входят (§4).

## 1. Что меняется
Ровно три файла, только командами из §2 (руками не править):
- `package.json` — `"vite": "^6.1.0"` → `"^6.4.6"`, `"vitest": "^3.0.5"` → `"^3.2.7"` (vitest остаётся на 3.x: установлено и так 3.2.7, строка просто фиксирует это);
- `package-lock.json` — vite 6.4.6;
- `src-tauri/Cargo.lock` — cookie 0.18.3 (плюс одна строка: у `cssparser-macros` зависимость `syn 3.0.9` → `syn 2.0.119`; cargo делает это сам, допустимый диапазон `>=2, <4`).

## 2. Команды
```
npm install -D vite@^6.4.6 vitest@^3.2.7
cd src-tauri
cargo update -p cookie --precise 0.18.3
cd ..
```
SHA-256 трёх файлов после команд — в промпте. Проверено верификатором на копии репо (два независимых повтора дали одинаковые хеши).

Ожидаемое после команд:
- `npm ls vite vitest` — `vite@6.4.6`, `vitest@3.2.7`;
- `npm audit` — `3 vulnerabilities (1 moderate, 2 critical)` (остались tinypool ×2 и @vitest/mocker — §4);
- `npm run typecheck` — без ошибок; `npm run build` — успешно.

## 3. Проверка
Проверено верификатором на копии репо f690ed1: `npm test` — тот же набор тестов, новых красных нет; `cargo test` — 469 passed, 0 failed; `tsc --noEmit` — 0 ошибок; `vite build` — успешно.

## 4. Что не делаем в DEPS-1
- vitest 4.x (закрыл бы #1–#5, tinypool и @vitest/mocker): на vitest 4.1.12 `tsc --noEmit` даёт 10 ошибок типов (SessionSidebar*.test.tsx, tests/dev_config.test.ts, vite.config.ts) → `npm run build` падает. Нужен отдельный шаг с правкой тестов (tester) и vite.config.ts (builder).
- glib (#7, Rust, только Linux-сборка GTK): исправление только в glib 0.20+, его держит gtk 0.18 из Tauri — сами не обновим.
- `npm audit fix`, `cargo update` без `-p` — не запускать.
