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
- Интеграционный тест Rust (`src-tauri/tests/fixture_test.rs`): проверка сигнатуры `SQLite format 3\0`, структуры `steps`, `trajectory_meta`, идентичности копии `real_session_sample.db` и строгого состава каталога фикстур (коммит `5c2032d`, 8 passed, 0 failed).
- Smoke-тест фронтенда и unit-тесты (`tests/smoke.test.ts`, `tests/multiply.test.mjs`, `tests/sum.test.mjs`): коммит `5c2032d`, `artifacts/test-evidence/UNIT_RESULTS.md` (RUN-049: 13 passed, 0 failed).
- Чувствительность тестов подтверждена мутациями на коммите `5c2032d`: `MUT-009` (KILLED) для `src/App.tsx`, `MUT-010` (KILLED) для `src/main.tsx`.
- Приёмка Шага 0.1 выполнена через `node scripts/verify_task.mjs --base 2e9862c --solo` (RUN-050: TASK DONE).

#### Факты по приёмке Шага 0.1 и замене тестов:
- Шаг 0.1 принят после замены тестов; старый `smoke.test.ts` содержал тавтологическую проверку константы `ROOT_ELEMENT_ID`;
- После переписывания `package.json` (`npm test` → `vitest`) тесты `multiply.test.mjs` и `sum.test.mjs` не запускались: счёт упал с 4 до 3; возвращены правкой `test.include` (+ `.mjs`) в `vite.config.ts`;
- `RUN_LOG.md` был сброшен через `--reset` на шаге 35 прошлой сессии, старый журнал сохранён: `artifacts/test-evidence/RUN_LOG.2026-10-18T01-46-02-187Z.md`;
- RUN-001…019 в runs/ перезаписаны после --reset (коммит 7fe5561); оригиналы TASK-000 сохранены в runs-archive-TASK-000/ из 2e9862c (RUN-001..009 побайтово идентичны 7485de1; RUN-010..019 добавлены позже в a84fda6, f68cf7b, f5631a7, b176b50);
- Устранены дефекты инфраструктуры доказательств (коммит 72175ed и правка без test-only оверрайдов): в `evidence.mjs` и `_evidence_lib.mjs` следующий RUN-номер вычисляется строго как `max(RUN_LOG, runs/) + 1` (нумерация после `--reset` не откатывается), убраны test-only оверрайды (`runIdOverride`, `EVIDENCE_FORCE_RUN_ID`), `maxId` выбрасывает исключение при ошибке чтения каталога (Fail Loudly без пустого catch), блокировка `.log.lock` освобождается по событию `exit`, и запрещена перезапись существующих `runs/RUN-*.log`; в `verify_task.mjs` добавлена проверка «Неизменность исторических логов» (статусы M, D, R через `git diff` запрещены);
- Для диапазона с базой 2e9862c проверка «Неизменность исторических логов» честно падает (TASK NOT DONE, названы RUN-001..RUN-019, перезаписанные в 7fe5561; оригиналы сохранены в `runs-archive-TASK-000/`);
- Новые задачи (начиная с Шага 0.2) принимаются с базой после коммита инфраструктурной правки (`72175ed`), где исторические логи неизменны и проверка зелёная;
- Приёмка выполнена в режиме `--solo` (роли не разделены);
- SHA-256 фикстур (бинарные файлы):
  | Файл фикстуры | SHA-256 |
  |---|---|
  | `tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db` | `489fc136e6a4fe63ad5b6c472928879ff0c7fe7c16c7413efb207f10e05a92e8` |
  | `tests/fixtures/real_session_sample.db` | `489fc136e6a4fe63ad5b6c472928879ff0c7fe7c16c7413efb207f10e05a92e8` |
  | `tests/fixtures/antigravity/f9c94f6c-6520-4766-a10f-9340f645b258.db` | `657a0e9bad4fe78a05c96ed7edb27885d287479ab5eeeb7b4d20504adaaae3d4` |
  | `tests/fixtures/antigravity/809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db` | `24c19a61a7b1c1fe9819b9b89f7a1704e98f86391d2c678d19f4f3f74111ae70` |
  | `tests/fixtures/antigravity/4e1543fd-4ce5-4034-8430-ae487152a9f7.db` | `334362f975f40788b7f19c62b1a4c14c5c0275e4f9eef62606310fc725ffa10f` |
  | `tests/fixtures/antigravity/a82eeb88-6993-4ddc-b480-60184910fb1b.db` | `5d7ee8f0d2bfdd59df5692a7ed90aad4294ab2f75b6d23506316cea5cb3d86f1` |
  | `tests/fixtures/antigravity/1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db` | `b62773640488dc76b71871e5b922c3345c89840331499661c3f3a9b069b0c993` |

#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Каркас приложения и инфраструктура (`src-tauri/`, фронтенд)
#### Готово (подтверждено кодом и тестами):
- Каркас Tauri v2 + Rust (`src-tauri/Cargo.toml`, `src-tauri/src/lib.rs`, `src-tauri/src/main.rs`, `src-tauri/build.rs`, `src-tauri/tauri.conf.json`, `src-tauri/icons/`).
- Каркас React 19 + TypeScript + Vitest (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/App.tsx`, `src/main.tsx`).
- Typecheck (`npx tsc --noEmit`, RUN-051), build (`npm run build`, RUN-052) и проверка Rust-типов (`cargo check --tests --manifest-path src-tauri/Cargo.toml`, RUN-053) проходят чисто на коммите `5c2032d` (код выхода 0).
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
