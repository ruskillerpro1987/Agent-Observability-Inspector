# PROJECT_STATE.md — Срез текущего состояния проекта

> **Единый источник истины (Single Source of Truth) о статусе реализации, активных работах и принятом тех.долге.**
> Обновляется при завершении каждого этапа или изменении архитектурных решений.
> **Формат доказательств:** ссылка на `artifacts/test-evidence/<SUITE>_RESULTS.md` + коммит H. Сырой вывод тестов сюда НЕ вставлять.

## 1. Архитектурные инварианты (Non-Negotiable)
- **Fail Loudly & No Silent Fallbacks**: Ошибки при парсинге SQLite, Protobuf или JSON обязаны выбрасывать исключения без тихих дефолтов (`|| 'default'`).
- **Honest Empty State**: Честное пустое состояние при отсутствии сессий без синтетических моков и демо-данных.
- **Zero-Fake-Stub**: Запрещены `todo!()`, `unimplemented!()`, возврат пустых заглушек и фиктивные тесты в готовом коде.
- **Pure Antigravity Domain Model**: Прямое отображение структур хранения Antigravity без разрозненных адаптеров под сторонние IDE.
- **Rust -> TypeScript Single Source of Truth**: Единые типы данных экспортируются из Rust в TypeScript.
- **Zero-Lock SQLite Reader**: Чтение баз данных сессий строго в режиме `mode=ro` (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`) без мутации WAL.
- **Claim vs Reality Matcher**: Верификация отчётов агента (включая строку `Загружено: ...`) сопоставлением с реальными вызовами инструментов в базе данных.
- **Real Session Fixture**: Тестирование декодеров и анализаторов на реальном слепке базы Antigravity (`tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db`).

## 2. Декомпозиция по подсистемам

### Подсистема: Тестовые фикстуры и спецификация сессий (`tests/fixtures/antigravity/`, `docs/`)
#### Готово (подтверждено кодом и тестами):
- Добавлена спецификация парсинга сессий Antigravity: `docs/ANTIGRAVITY_DB_PARSING_SPEC.md`
- Закреплены эталонные реальные SQLite базы данных Antigravity в `tests/fixtures/antigravity/` и `tests/fixtures/real_session_sample.db`.
- Интеграционный тест Rust (`src-tauri/tests/fixture_test.rs`): проверка сигнатуры `SQLite format 3\0` и наличия записей в таблице `steps` (коммит `03661e6`, прогон RUN-034: 2 passed, 0 failed).
- Smoke-тест фронтенда (`tests/smoke.test.ts`): проверка монтирования и структуры компонента App (коммит `03661e6`, `artifacts/test-evidence/UNIT_RESULTS.md`, RUN-033: 3 passed, 0 failed).
- Чувствительность тестов подтверждена мутациями: `MUT-005` (KILLED) для `src/App.tsx`, `MUT-006` (KILLED) для `src/main.tsx`.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Каркас приложения и инфраструктура (`src-tauri/`, фронтенд)
#### Готово (подтверждено кодом и тестами):
- Каркас Tauri v2 + Rust (`src-tauri/Cargo.toml`, `src-tauri/src/lib.rs`, `src-tauri/src/main.rs`, `src-tauri/build.rs`, `src-tauri/tauri.conf.json`, `src-tauri/icons/`).
- Каркас React 19 + TypeScript + Vitest (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/App.tsx`, `src/main.tsx`).
- Typecheck (`npx tsc --noEmit`), build (`npm run build`) и проверка Rust-типов (`cargo check --tests`) проходят чисто на коммите `03661e6`.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Domain & Types (`domain`)
#### Готово (подтверждено кодом и тестами):
- *Пока пусто. Ожидает реализации Шага 0.2.*
#### В процессе:
- [ ] Определение структур `TrajectoryMeta`, `DecodedStep`, `ToolCallInfo`, `FileReadRange`, статусов честности (`honesty.rs`, `errors.rs`, `types.rs`).
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Engine (`engine`)
#### Готово (подтверждено кодом и тестами):
- *Пока пусто. Ожидает Блока 1 (Шаги 1.1–1.6).*
#### В процессе:
- *Не начата.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Analysis & Verification (`analysis`)
#### Готово (подтверждено кодом и тестами):
- *Пока пусто. Ожидает Блока 2 (Шаги 2.1–2.6).*
#### В процессе:
- *Не начата.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Streaming & IPC (`streaming`, `interfaces`)
#### Готово (подтверждено кодом и тестами):
- *Пока пусто. Ожидает Шагов 0.3, 3.1–3.4.*
#### В процессе:
- *Не начата.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Desktop UI & Frontend (`desktop`, `src/`)
#### Готово (подтверждено кодом и тестами):
- Базовая точка входа React 19 (`src/App.tsx`, `src/main.tsx`, `index.html`).
#### В процессе:
- *Не начата (ожидает Блока 4).*
#### Отложено (Технический долг):
- *Нет.*

## 3. Реестр принятого технического долга (Tech Debt Ledger)
| ID | Подсистема / Компонент | Описание долга | Обоснование / Почему отложено | Условие погашения |
|---|---|---|---|---|
| TD-00 | infra | Использование временного npm test-скрипта до инициализации Tauri v2 | Ожидал каркаса Шага 0.1 | Погашен в Шаге 0.1 (Tauri v2 + Vitest настроены) |

## 4. Ближайшие вехи (Next Milestones)
1. **Шаг 0.2**: Доменные модели и статусы достоверности (`domain/types.rs`, `domain/honesty.rs`, `domain/errors.rs`, `src/types/domain.ts`).
2. **Шаг 0.3**: Минимальный IPC-мост и честная оболочка состояний UI.
