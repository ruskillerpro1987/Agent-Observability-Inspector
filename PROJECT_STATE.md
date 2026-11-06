# PROJECT_STATE.md — Срез текущего состояния проекта

> **Единый источник истины (Single Source of Truth) о статусе реализации, активных работах и принятом тех.долге.**
> **Дата обновления:** 2026-11-05.
> Обновляется при завершении каждого этапа или изменении архитектурных решений.
> **Формат доказательств:** ссылка на `artifacts/test-evidence/<SUITE>_RESULTS.md` + коммит H. Сырой вывод тестов сюда НЕ вставлять.

## 1. Архитектурные инварианты (Non-Negotiable)
- **Fail Loudly & No Silent Fallbacks**: Ошибки при парсинге SQLite, Protobuf или JSON обязаны выбрасывать исключения без тихих дефолтов (`|| 'default'`).
- **Honest Empty State**: Честное пустое состояние при отсутствии сессий без синтетических моков и демо-данных.
- **Zero-Fake-Stub**: Запрещены `todo!()`, `unimplemented!()`, возврат пустых заглушек и фиктивные тесты в готовом коде.
- **Pure Antigravity Domain Model**: Прямое отображение структур хранения Antigravity без разрозненных адаптеров под сторонние IDE.
- **Rust -> TypeScript Single Source of Truth**: Единые типы данных экспортируются из Rust в TypeScript.
- **Zero-Lock SQLite Reader**: Чтение баз данных сессий: `mode=ro` (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`) применяется к временной копии (snapshot), оригинал не открывается; чтение без мутации WAL и без создания побочных файлов.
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
- Статус Шага 0.1: принят. Код-коммит `5c2032d`; тесты: 13 Vitest + 8 Rust; мутации: `MUT-009` и `MUT-010` KILLED; приёмка `verify_task` выполнена в режиме `--solo` (независимость не заявляется), дополнительно приёмка внешней проверкой пользователя.
- Инфраструктурные исправления (коммиты `72175ed`, `8099bd0`, `4df5fb4`): следующий RUN-номер = `max(RUN_LOG, runs/) + 1`; перезапись существующих `runs/RUN-*.log` запрещена; освобождение `.log.lock` по событию `exit`; порог устаревания блокировки 60 с; в `verify_task.mjs` добавлена проверка «Неизменность исторических логов».
- История замены тестов: старый smoke.test.ts содержал тавтологическую проверку ROOT_ELEMENT_ID и был заменён; после правки package.json тесты multiply/sum не запускались (4→3), возвращены правкой test.include; прежний RUN_LOG сохранён в artifacts/test-evidence/RUN_LOG.2026-10-18T01-46-02-187Z.md.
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

#### Известные ограничения:
- Для базы `2e9862c` проверка «Неизменность исторических логов» красная из-за перезаписи RUN-001…019 коммитом `7fe5561`; оригиналы сохранены в `artifacts/test-evidence/runs-archive-TASK-000/` (источник `2e9862c`).
- `count_tests.mjs --check` сравнивает свидетельства с HEAD, а не с последним кодовым коммитом, поэтому после любого коммита свидетельств возвращает NOT OK; `verify_task` на это не опирается.

#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Каркас приложения и инфраструктура (`src-tauri/`, фронтенд)
#### Готово (подтверждено кодом и тестами):
- Каркас Tauri v2 + Rust (`src-tauri/Cargo.toml`, `src-tauri/src/lib.rs`, `src-tauri/src/main.rs`, `src-tauri/build.rs`, `src-tauri/tauri.conf.json`, `src-tauri/icons/`).
- Каркас React 19 + TypeScript + Vitest (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/App.tsx`, `src/main.tsx`).
- **Статус:** Шаг 2.1-C принят (код `d53951a`). Исправлено расхождение портов dev-запуска (порт 5173≠1420) и EBUSY вотчера Vite на `src-tauri/target`. В `src-tauri/tauri.conf.json` поле `build.devUrl` установлено в `"http://localhost:1420"`, в `vite.config.ts` настроен `server.watch.ignored: ['**/src-tauri/**']`. Контракт зафиксирован тестом `tests/dev_config.test.ts` (коммит C1 `d53951a`, Vitest 110 passed, 0 failed, 5 мутаций MUT-001–MUT-005 KILLED, процесс `antigravity-inspector` проверен при `cargo tauri dev`). Tauri-команды `list_antigravity_sessions` и `load_session_details` проверены вручную в окне через DevTools (506 сессий, 423 корневых, 3 problems; load_session_details: 380 шагов; ошибка session_not_found).
- Typecheck (`npx tsc --noEmit`, RUN-051), build (`npm run build`, RUN-052) и проверка Rust-типов (`cargo check --tests --manifest-path src-tauri/Cargo.toml`, RUN-053) проходят чисто на коммите `5c2032d` (код выхода 0).
- **Шаг TD-02**: Приёмка (verify_task) учитывает Rust (`scripts/verify_task.mjs`, `scripts/check_roles.mjs`, `scripts/evidence.config.json`, `scripts/roles.config.json`, `tests/verify_task_rust.test.ts`):
  - **Статус:** реализован и верифицирован (код `f595679`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` RUN-2574, `artifacts/test-evidence/RUST_RESULTS.md` RUN-2575).
  - Изменения:
    1. `scripts/verify_task.mjs`: вычисление `changedFiles` (`BASE..HEAD`); фильтрация сьютов по `applies_to` (`globMatch`); fallback на все сьюты при отсутствии совпадений; предупреждения для неприменимых сьютов (`набор ${id} не применим: файлы ${applies_to.join(', ')} в задаче не менялись`); обработка `required_commands` и `build_command` как строк и объектов `{command, applies_to}` с предупреждениями для неприменимых команд.
    2. `scripts/check_roles.mjs`: проверка маркеров `CONTRACT-STUB` на HEAD расширена на `'src'` и `'src-tauri/src'`.
    3. `scripts/roles.config.json`: добавлены правила ролей для Rust (`orchestrator.allow` `src-tauri/src/**`, `orchestrator.deny` `src-tauri/tests/**`, `orchestrator.require_marker_in` `src-tauri/src/**`, `tester.allow` `src-tauri/tests/**`, `builder.allow` `src-tauri/src/**`, `builder.deny` `src-tauri/tests/**`).
    4. `scripts/evidence.config.json`: добавлены `watch_paths` для Rust (`src-tauri/src`, `src-tauri/tests`), таймаут 900 с, сьют `UNIT` (`npm test`) с `applies_to: ["src/**","tests/**","package.json","package-lock.json","tsconfig.json","vite.config.ts","vitest.config.ts"]`, сьют `RUST` (`cargo test --manifest-path src-tauri/Cargo.toml`, `min_tests: 1`, `timeout_sec: 1800`, `applies_to: ["src-tauri/**"]`), `mutation_paths` (`src-tauri/src/**/*.rs`), `mutation_exclude` (`src-tauri/tests/**`), обязательные команды `cargo fmt` и `cargo clippy` с `applies_to: ["src-tauri/**/*.rs"]`.
  - Тесты: 28 тестов в `tests/verify_task_rust.test.ts` (SHA-256 `b1aa06b43d32854847d92fa2001535665a5ed8d1b1af9d939a79f9a2da555939`), полный сьют Vitest 1491 passed, 0 failed (`RUN-2574`), Rust `cargo test` 201 passed, 0 failed (`RUN-2575`); typecheck `npm run typecheck` (`RUN-2493`, exit 0), build `npm run build` (`RUN-2494`, exit 0), `cargo fmt --check` (`RUN-2495`, exit 0), `cargo clippy` (`RUN-2496`, exit 0).
  - Мутационный аудит на коммите `f595679`: 8 мутаций (4 для `scripts/verify_task.mjs`: `MUT-001`, `MUT-002`, `MUT-003`, `MUT-004`; 4 для `scripts/check_roles.mjs`: `MUT-005`, `MUT-006`, `MUT-007`, `MUT-008`) — все 8 `KILLED`.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Domain & Types (`domain`)
#### Готово (подтверждено кодом и тестами):
- Реализованы доменные модели сессий Antigravity и система честных статусов (`src-tauri/src/domain/types.rs`, `src-tauri/src/domain/honesty.rs`, `src-tauri/src/domain/errors.rs`, `src-tauri/src/lib.rs`).
- Структуры данных: `TrajectoryMeta`, `RawStepRow`, `StepType` (UserPrompt, ModelTurn, ToolResult, IncomingMessage, Unknown), `FileReadRange` (`new()`, `is_full()`), `ToolCallInfo`, `ToolResultInfo`, `DecodedStep`.
- Перечисления честности: `AnalysisStatus` (`Verified`, `Skipped`, `Unavailable`, `Failed`), `FileCoverageStatus` (`FullRead`, `PartialRead`, `NeverOpened`).
- Типы ошибок: `DomainError` (`MissingField`, `InvalidRange`, `UnknownEnumValue`) с реализацией `Display` и `std::error::Error`.
- Архитектурное решение по `RawStepRow`: является строго внутренним Rust-типом для построчного чтения SQLite (`steps`), намеренно без `Serialize`/`Deserialize` и без TypeScript-зеркала (содержит бинарные BLOB и не передаётся напрямую в UI).
- Решение по расхождению «Архитектуры» и Шага 0.2: сущности `DataOrigin`, `UnbackedClaim`, `MissingExitCode` не включались в Шаг 0.2 и осознанно отложены на Шаг 3.1 (`Claim vs. Reality Matcher`, `claim_matcher.rs`), где они реализуются в рамках сопоставления отчётов агента.
- TypeScript-зеркало: `src/types/domain.ts` полностью зеркалит сериализуемые типы в `snake_case` (без `RawStepRow`), экспортирует константы вариантов (`STEP_TYPE_VARIANTS`, `ANALYSIS_STATUS_VARIANTS`, `FILE_COVERAGE_STATUS_VARIANTS`).
- Тесты: 14 Rust-тестов в `src-tauri/tests/domain_test.rs`; 3 TS-теста в `tests/domain_contract.test.ts` (контракт с golden-JSON, без as-приведений); проверка `npx tsc --noEmit`.
- Мутационный аудит: тесты заменены внешним верификатором (коммит `b545d35`); мутации `MUT-012`–`MUT-019` относятся к старым тестам, `MUT-020`–`MUT-021` к старому TS-контракту; для новых тестов подтверждены `MUT-022`–`MUT-027` (все KILLED, коммит `b545d35`).
- Общий сьют: 16 Vitest (RUN-125 на `b545d35`) и 22 Rust-теста (14 domain + 8 fixture).
- Тесты Шага 0.2 заменены внешним верификатором (14 Rust-тестов, TS-контракт без as-приведений); техдолг TD-02 (поддержка Rust в verify_task) погашен на коммите `f595679`.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Engine (`engine`)
#### Готово (подтверждено кодом и тестами):
- Реализован `Zero-Lock SQLite Reader` (`src-tauri/src/engine/db_reader.rs`, `src-tauri/src/engine/mod.rs`, `src-tauri/src/lib.rs`).
- Стратегия snapshot и её обоснование: чтение WAL без создания побочных файлов (`-shm`/`-wal`) в каталоге источника и без изменения mtime/байтов оригинала. Ограничение: копирование живой WAL-базы не гарантирует атомарной согласованности, поэтому применён best-effort с retry; режим `mode=ro` (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`) применяется к изолированной временной копии в `temp_dir`, а не к оригиналу — это осознанное отступление от буквы плана ради выполнения критерия DoD («не создавать побочных файлов и не менять mtime»).
- Параметры retry: 5 попыток с базовой задержкой 50 мс и удвоением (`50ms, 100ms, 200ms, 400ms`); транзитные ошибки включают `PermissionDenied`/`WouldBlock`/`Interrupted`, Windows error 32/33, SQLite `DatabaseBusy`/`DatabaseLocked`.
- Доменные типы `RawGenMetadataRow` (`idx`, `data`, `size`) и `RawExecutorMetadataRow` (`idx`, `data`) объявлены как Rust-only (без `Serialize`/`Deserialize` и без TypeScript-зеркала) в `domain/types.rs` и реэкспортированы из `domain/mod.rs`.
- Типизированные ошибки: `DbReaderError` (`NotFound`, `NotSqlite`, `Sqlite`, `Io`, `Schema`, `LockTimeout`) со строгим форматированием строк `Display`.
- Тесты заменены внешним верификатором (коммит `4a92942`): 17+3 Rust-теста для db_reader (3 unit-теста в `src-tauri/src/engine/db_reader.rs` + 17 тестов в `src-tauri/tests/db_reader_test.rs`, 20 passed, 0 failed, RUN-253).
- Чувствительность тестов подтверждена мутационным аудитом: `MUT-051`–`MUT-061` (старые тесты, KILLED) и `MUT-062`–`MUT-065`, `MUT-067` (новые тесты верификатора: MUT-062 чтение оригинала вместо snapshot, MUT-063 Integer WAL check, MUT-064 count < 1, MUT-065 PermissionDenied transient, MUT-067 LockTimeout finish_attempts — все KILLED).
- Общий сьют тестов проекта: 26 Vitest-тестов (`artifacts/test-evidence/UNIT_RESULTS.md` на коммите `4a92942`, RUN-272: 26 passed, 0 failed) и 46 Rust-тестов (`cargo test`, RUN-253: 3 unit в lib + 17 db_reader + 14 domain + 8 fixture + 4 ipc, 46 passed, 0 failed).
- Статус Шага 1.1: принят (код 4a92942, свидетельства 311a5fc). Тесты заменены внешним верификатором; верификация `verify_task` выполнена в режиме `--solo` (RUN-273: TASK DONE).
- Реализован низкоуровневый декодер Protobuf Wire-Format (`src-tauri/src/engine/proto_wire.rs`, `src-tauri/src/engine/mod.rs`, `src-tauri/tests/proto_wire_test.rs`):
  - Публичный API: `MAX_FIELD_NUMBER` (`536_870_911`), `WireType` (`Varint = 0`, `Fixed64 = 1`, `LengthDelimited = 2`, `Fixed32 = 5`), `WireValue<'a>` (`Varint(u64)`, `Fixed64(u64)`, `LengthDelimited(&'a [u8])`, `Fixed32(u32)`), `WireField<'a>` (`number`, `wire_type`, `value`, методы `as_str`, `as_nested`, `inspect_delimited`), `WireMessage<'a>` (`fields`, методы `parse`, `field`, `fields_with_number`), `DelimitedView<'a>` (`CleanText`, `Nested`, `Ambiguous`, `Binary`), `WireError` (`UnexpectedEof`, `VarintOverflow`, `ZeroFieldNumber`, `FieldNumberTooLarge`, `InvalidWireType`, `LengthExceedsBuffer`, `NotLengthDelimited`, `InvalidUtf8`).
  - Архитектурное решение: вложенный разбор выполняется только явно по схеме вызовом `WireField::as_nested()`, без автоматической эвристической рекурсии, поскольку в Protobuf wire type 2 одинаков для строк, сырых байтов и вложенных сообщений, и автоматический рекурсивный разбор приводит к ложным срабатываниям на коротких ASCII-строках (например, `" A"` валидно разбирается как поле 4 со значением 65).
  - Статус Шага 1.2: принят (код `99cb847`, усиление тестов `00a00f1`, свидетельства `3dc9266`).
  - Счётчики тестов на коммите `00a00f1` (свидетельства `3dc9266`): Rust `3 + 17 + 14 + 8 + 4 + 16 = 62` passed, 0 failed (`RUN-348`); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-352`); проверка типов `cargo check --tests` (`RUN-281`, exit 0).
  - Мутационный аудит: 21 мутация `MUT-002`–`MUT-022` на коммите `99cb847` и `MUT-023` (`FieldNumberTooLarge offset`, поймана тестом `proto_wire_rejects_bad_tags_with_offsets`) на коммите `00a00f1` — все `KILLED` (предварительный `MUT-001` на базе `24ed7e2` выявил эквивалентный мутант при совмещённой проверке 10-го байта varint, после выделения `low = byte & 0x7F` в коммите `99cb847` перезапущен как `MUT-002` с вердиктом `KILLED`).
  - Верификация `verify_task` в режиме `--solo`: `RUN-347` (на `99cb847`) и `RUN-353` (на `00a00f1`, `TASK DONE`, роли не разделены).
- Реализован декодер вызовов инструментов и их аргументов (`src-tauri/src/engine/step_decoder.rs`, `src-tauri/src/engine/mod.rs`, `src-tauri/tests/step_decoder_test.rs`, `tests/fixtures/step_decoder_golden.json`):
  - **Статус:** Шаг 1.3 принят и запушен (код `a5a6e1a`, свидетельства `91404ce`).
  - Публичный API: `DecodedToolCall` (`call_step_idx: i64`, `call_index_in_step: usize`, `result_step_idx: Option<i64>`, `result_status: Option<i64>`, `call: ToolCallInfo`; `Debug, Clone, PartialEq`, без `Serialize`/`Deserialize` и без TS-зеркала), `StepDecoderError` (`MissingStepPayload`, `Wire`, `MissingField`, `EmptyStringField`, `InvalidArgumentsJson`, `ArgumentsNotJsonObject`, `DuplicateCallId`, `DuplicateResultCallId`, `OrphanResult`, `ResultCallMismatch` с `Display` и `std::error::Error`), `decode_tool_calls(steps: &[RawStepRow]) -> Result<Vec<DecodedToolCall>, StepDecoderError>`.
  - Архитектурные решения:
    - Связывание вызовов (`step_type = 15`, `.20.7[]`) и результатов (`step_type = 132`, `.5.4`) выполняется строго по ключу `call_id`, а не по `N+1`: во всех 6 фикстурах (82 вызова суммарно; 69 в корневой `7363ff4a-5f34-40b5-85c8-0b899c254816.db`) результат `k`-го вызова шага `N` лежит в шаге `N + 1 + k` (в `7363ff4a` только 21 из 69 вызовов с `k = 0` имеют результат на `N+1`, а остальные 48 вызовов с `k >= 1` — на шагах от `N+2` до `N+16`).
    - Fail Loudly: осиротевший результат без вызова (`OrphanResult`), дубликаты `call_id` в вызовах (`DuplicateCallId`) или результатах (`DuplicateResultCallId`), невалидный или не-объектный JSON аргументов (`InvalidArgumentsJson` / `ArgumentsNotJsonObject`), а также расхождения `tool_name` или `arguments` между `.20.7` и `.5.4` (`ResultCallMismatch`) возвращают типизированную ошибку без тихих пропусков. Вызов без результата честно возвращает `result_step_idx: None, result_status: None`.
    - Карта аргументов `arguments` из поля `.3` сохраняется 1:1 (включая `toolAction` и `toolSummary`).
    - Непрозрачный бинарный блок `.7` внутри вызова (присутствует у первого вызова в шаге `k = 0` и отсутствует при `k >= 1`) игнорируется и не разбирается как protobuf, а также не участвует в сверке вызова и результата.
  - Счётчики тестов на коммите `a5a6e1a` (свидетельства `91404ce`): Rust `3 + 17 + 14 + 8 + 4 + 16 + 14 = 76` passed, 0 failed (`RUN-355`, `RUN-447`); проверка типов `cargo check --tests` (`RUN-354`, `RUN-446`, exit 0); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-450`); `npx tsc --noEmit` (`RUN-448`, exit 0); `npm run build` (`RUN-449`, exit 0); `verify_task --base 55649bc --solo` (`RUN-451`, `TASK DONE`, роли не разделены).
  - Мутационный аудит: 30 мутаций `MUT-001`–`MUT-030` для `src-tauri/src/engine/step_decoder.rs` — все `KILLED`.
- Реализовано декодирование рассуждений (CoT), ответов инструментов и финальных ответов (`src-tauri/src/engine/step_decoder.rs` — ч. 2, `src-tauri/tests/step_decoder_steps_test.rs`, `tests/fixtures/decoded_steps_golden.json`):
  - **Статус:** Шаг 1.4 принят и запушен (код `96c632c`, свидетельства `1e0ddb4` / `4541971`; тесты и golden написаны верификатором).
  - Добавлен `.gitattributes` в корень репозитория (коммит `bbffe79`): `*.db`/`*.db-wal`/`*.db-shm` как `binary`, исходники (`*.rs`, `*.ts`, `*.tsx`, `*.json`, `*.md`) с `text eol=lf`, каталог `artifacts/test-evidence/**` с `-text` для сохранения байтовой целостности логов (`RUN-544`, `RUN-545`).
  - Публичный API: `CommandExitStatus` (`ExitCode(i32)`, `MissingExitCode`, метод `code(self) -> Option<i32>`), новые варианты `StepDecoderError` (`DuplicateField`, `FinalResponseMismatch`, `MissingToolResultText`, `InvalidViewFileHeader`, `InvalidExitCode`), `decode_steps(&[RawStepRow]) -> Result<Vec<DecodedStep>, StepDecoderError>`, `parse_view_file_range(text: &str, step_idx: i64, call_id: &str) -> Result<Option<FileReadRange>, StepDecoderError>`, `parse_run_command_exit(text: &str, step_idx: i64, call_id: &str) -> Result<CommandExitStatus, StepDecoderError>`.
  - Принятые архитектурные решения (1–5):
    1. Для `step_type = 132` со `status = 7` (и в целом без `.140.2`): если `.140.2` отсутствует, текст берётся из `.31.2` как есть; если нет ни `.140.2.1`, ни `.31.2` → `MissingToolResultText`; если `.140.2` присутствует, но без поля `.1` → `MissingField { step_idx, context: ".140.2", field_number: 1 }` без отката на `.31.2`. Пустой текст результата (`""`) допустим.
    2. Поле `final_response` заполняется у каждого шага `step_type = 15`, имеющего `.20.1` (при наличии `.20.8` проверяется байтовое совпадение `.20.8 == .20.1`, иначе `FinalResponseMismatch`). Функции уровня сессии (`extract_final_report`) не вводятся в `step_decoder`.
    3. Слой `domain` не изменяется (`ToolResultInfo.exit_code` остаётся `Option<i32>`); `enum CommandExitStatus { ExitCode(i32), MissingExitCode }` с методом `code()` размещён в `engine::step_decoder`.
    4. `decode_steps` возвращает ровно одну запись `DecodedStep` на каждый входной `RawStepRow` в том же порядке; типы `14` (`UserInput`), `101` (`SessionInit`) и `Unknown` получают пустую запись (`user_prompt = None` до Шага 1.5). Первым шагом вызывается `decode_tool_calls`, его ошибки пробрасываются, а связанные вызовы и метаданные результатов берутся из него.
    5. Пустые строки в `.20.3` и `.20.1` возвращают `EmptyStringField { context: ".20", ... }`, дубликаты скалярных/одиночных полей (`.20.3`, `.20.1`, `.20.8`, `.140`, `.140.2`, `.140.2.1`, `.31`, `.31.2`) возвращают `DuplicateField`.
  - Счётчики тестов на коммите `96c632c` (свидетельства `1e0ddb4`, `4541971`): Rust `3 + 17 + 14 + 8 + 4 + 16 + 20 + 14 = 96` passed, 0 failed (`RUN-453`, `RUN-457`, `RUN-539`, `RUN-544`); проверка типов `cargo check --tests` (`RUN-452`, `RUN-456`, `RUN-538`, exit 0); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-542`); `npx tsc --noEmit` (`RUN-454`, `RUN-458`, `RUN-540`, exit 0); `npm run build` (`RUN-455`, `RUN-459`, `RUN-541`, exit 0); `verify_task --base 4eaee4c --solo` (`RUN-543`, `RUN-545`, `TASK DONE`, роли не разделены).
  - Мутационный аудит: 26 мутаций `MUT-001`–`MUT-026` на коммите `96c632c` для `src-tauri/src/engine/step_decoder.rs` — все 26 `KILLED`, 0 `SURVIVED`.
- Реализован потоковый парсер JSONL-транскриптов и логов фоновых задач субагентов (`src-tauri/src/engine/logs_reader.rs`, `src-tauri/src/engine/mod.rs`, `src-tauri/tests/logs_reader_test.rs`, `tests/fixtures/logs_golden.json`, `tests/fixtures/antigravity_logs/`):
  - **Статус:** Шаг 1.5 принят и запушен (код `fe4d2e5`, свидетельства `58437ec`).
  - Публичный API:
    - Перечисления: `DataOrigin` (`SqliteBlob`, `TranscriptJsonl`, `SubagentTaskLog`), `TranscriptSource` (`UserExplicit`, `Model`, `System`, `SystemSdk`, `Unknown(String)`), `TranscriptStepType` (`UserInput`, `PlannerResponse`, `Generic`, `SystemMessage`, `ErrorMessage`, `Checkpoint`, `Unknown(String)`), `TranscriptStatus` (`Done`, `Running`, `Error`, `Invalid`, `Unknown(String)`).
    - Структуры: `TranscriptToolCall` (`name: String`, `args: serde_json::Map<String, Value>`), `TranscriptMedia` (`mime_type: String`, `uri: String`), `TranscriptEntry` (`origin`, `line_number`, `step_index`, `source`, `step_type`, `status`, `created_at`, `content`, `thinking`, `tool_calls`, `input_tokens`, `cache_read_tokens`, `output_tokens`, `error`, `media`, `truncated_fields`), `TranscriptReport` (`entries: Vec<TranscriptEntry>`, `truncated_final_line: Option<String>`), `TaskLogFile` (`origin`, `task_step_idx`, `file_name`, `content`, `byte_len`).
    - Ошибки: `LogsReaderError` (`NotFound`, `Io`, `InvalidUtf8`, `EmptyLine`, `InvalidJsonLine`, `LineNotObject`, `MissingField`, `InvalidFieldType`, `NegativeStepIndex`, `InvalidTaskLogFileName`) с реализацией `Display` и `std::error::Error`.
    - Функции: `read_transcript_jsonl(&Path) -> Result<TranscriptReport, LogsReaderError>`, `latest_by_step_index(&[TranscriptEntry]) -> BTreeMap<i64, &TranscriptEntry>`, `read_task_logs_dir(&Path) -> Result<BTreeMap<i64, TaskLogFile>, LogsReaderError>`.
  - Архитектурные решения:
    - Потоковое чтение `BufReader` + `read_until(b'\n')`. Завершённая строка (с `\n`): пустая/пробельная → `EmptyLine`, битый UTF-8 → `InvalidUtf8 { line_number: Some }`, битый JSON → `InvalidJsonLine`, не объект → `LineNotObject`.
    - Недописанная последняя строка на EOF (без `\n`): битый UTF-8 или неполный JSON сохраняется в `truncated_final_line = Some(...)` с парсингом ранее прочитанных строк без ошибки; валидный незавершённый JSON-объект разбирается как обычная запись.
    - Fail Loudly при открытии: `read_transcript_jsonl` использует `File::open` (NotFound → `LogsReaderError::NotFound`, иначе `Io`), `read_task_logs_dir` использует `std::fs::read_dir` (NotFound → пустой `BTreeMap`, иначе `Io`).
    - `latest_by_step_index` разрешает повторы номеров шагов (`step_index`) по принципу last-write-wins (перезапись шага последней версией из файла).
    - Слой `domain` не изменяется (`DataOrigin` остаётся локальным в `engine::logs_reader`).
  - Счётчики тестов на коммите `fe4d2e5`: Rust `3 + 17 + 14 + 8 + 4 + 16 + 16 + 20 + 14 = 112` passed, 0 failed (`RUN-635`); `cargo check --tests` (`RUN-634`, exit 0); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-637`, `RUN-717`); `npx tsc --noEmit` (`RUN-636`, exit 0); `npm run build` (`RUN-638`, exit 0); `verify_task --base 5618013 --solo` (`RUN-719`, `TASK DONE`, роли не разделены).
  - Мутационный аудит: 26 мутаций `MUT-001`–`MUT-026` на коммите `fe4d2e5` для `src-tauri/src/engine/logs_reader.rs` — все 26 `KILLED`, 0 `SURVIVED`.
- Реализовано обнаружение сессий и сборка графа субагентов (`src-tauri/src/engine/discovery.rs`, `src-tauri/src/engine/db_reader.rs` — чтение `SessionIdentity`, `src-tauri/src/engine/mod.rs`, `src-tauri/tests/discovery_test.rs`, `tests/fixtures/discovery_golden.json`, `tests/fixtures/discovery_descriptors/`):
  - **Статус:** Шаг 1.6 принят и запушен (код `3d2699e`, тесты `4118e84`, свидетельства `9c596ed` + этот коммит).
  - Публичный API:
    - `SessionIdentity` (`trajectory_meta: TrajectoryMeta`, `parent_cascade_id: Option<String>`), функции `read_session_identity(&Path)`, `read_session_identity_with(&Path, &ReadOptions)` в `engine::db_reader`. Читает ровно 1 строку `trajectory_meta` и 1 строку `trajectory_metadata_blob` с `id='main'`. Поле 5 wire-блоба — непустая UTF-8 строка `parent_cascade_id`.
    - `SubagentState` (`Alive`, `Killed`, `Unknown(String)`), `SubagentDescriptor` (`type_name`, `role`, `state`, `spawn_step_index`, `workspace_uris`), `DiscoveredSession` (`cascade_id`, `trajectory_id`, `db_path`, `brain_dir`, `parent_id`, `parent_missing`, `descriptor`), `SessionGraph` (`sessions`, `root_ids`, `children`), `DiscoveryError` (`RootNotFound`, `Io`, `Db`, `DbNameMismatch`, `InvalidDescriptor`, `ParentMismatch`, `DuplicateSession`, `CycleDetected`) с реализацией `Display` и `std::error::Error`.
    - Функции `parse_subagent_descriptor(&str, &str, &str) -> Result<SubagentDescriptor, DiscoveryError>` и `discover_sessions(&[PathBuf]) -> Result<SessionGraph, DiscoveryError>`.
  - Архитектурные решения:
    - Детерминизм: сканирование корней в любом порядке даёт идентичный граф (`BTreeMap`, сортированные списки `root_ids` и `children`).
    - Сортировка `children`: по `(descriptor.spawn_step_index.unwrap_or(i64::MAX), cascade_id)`.
    - Порядок родительства: при наличии родителя в обоих источниках проверяется совпадение (иначе `ParentMismatch`).
    - Циклы родительства: каноническая циклическая перестановка (`rotate_left`) с наименьшим лексикографически `cascade_id` в цикле.
    - Fail Loudly: строгие типизированные ошибки на несовпадение имени файла `.db` и `cascade_id`, битый JSON/UTF-8 в дескрипторах, дубликаты сессий между корнями.
  - Счётчики тестов на коммите `4118e84`: Rust 141 passed (3 lib + 17 db_reader + 29 discovery + 14 domain + 8 fixture + 4 ipc + 16 logs_reader + 16 proto_wire + 20 step_decoder_steps + 14 step_decoder), 0 failed (`RUN-815`, `RUN-816`); `cargo check --tests` (`RUN-817`, exit 0); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-819`, `RUN-830`); `npx tsc --noEmit` (`RUN-818`, exit 0); `npm run build` (`RUN-820`, exit 0).
  - Мутационный аудит основного прогона: 27 мутаций на коммите `3d2699e` для `discovery.rs` и `db_reader.rs` (`MUT-001`–`MUT-007`, `MUT-009`–`MUT-027`, `MUT-029`), все KILLED (журнал: `artifacts/test-evidence/RUN_LOG.2026-10-24T22-27-29-154Z.md`).
  - Мутационный аудит после усиления тестов (коммит `4118e84`, 3 мутации по сканированию `brain/`): `MUT-001` KILLED, `MUT-002` KILLED, `MUT-003` SURVIVED на Windows. Причина: `read_dir` по пути «обычный файл/.system_generated/subagents» на Windows возвращает NotFound, обрабатываемый как отсутствие каталога, поэтому проверка `is_dir` при сканировании `brain/<parent_id>` там эквивалентна отсутствию проверки; на Linux мутант убивается тестом `regular_files_in_brain_are_ignored_and_never_become_brain_dir`. Платформенно-эквивалентный мутант, принят верификатором; перепроверить при кроссплатформенной проверке (см. TD-04).
- **Шаг TD-03 (Engine)**: Поддержка повторяющихся call_id и пустых результатов отменённых шагов (`src-tauri/src/engine/step_decoder.rs`, `src-tauri/tests/step_decoder_collision_test.rs`):
  - **Статус:** реализован и верифицирован (код `fd7dacb`, свидетельства `artifacts/test-evidence/RUST_RESULTS.md` `RUN-2664`, `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2663`).
  - Изменения:
    1. `decode_tool_calls`: короткие случайные `call_id` в одной сессии могут совпадать у РАЗНЫХ вызовов. Вызовы с одним `call_id` различаются по паре `(tool_name, arguments)`. Результат привязывается к вызову, у которого совпали `(call_id, tool_name, arguments)`.
    2. `DuplicateCallId` остаётся только для вызовов, неотличимых по `(call_id, tool_name, arguments)`.
    3. Результат без подходящего вызова возвращает `OrphanResult`, если такого `call_id` нет вовсе, иначе `ResultCallMismatch` (поле `tool_name`, если имя не совпало ни с одним вызовом этого `call_id`, иначе `arguments`; `call_step_idx` берётся у первого вызова с этим `call_id`).
    4. Второй результат на один вызов возвращает `DuplicateResultCallId`.
    5. `decode_steps` / `decode_tool_result_text`: результат со статусом 6 (`Cancelled`), у которого нет текста вывода (нет `.140.2.1` и нет `.31.2`), даёт пустой `text: ""`. Для остальных статусов отсутствие текста остаётся ошибкой (`MissingField` или `MissingToolResultText`).
  - Тесты: 16 тестов в `src-tauri/tests/step_decoder_collision_test.rs` (хеш `58d742d51696ab747ff693baafc3a5e465d7478b515a02cfda91e9290fa02f95` сверен), `cargo test` 217 passed, 0 failed (`RUN-2664`); `cargo fmt --check` (`RUN-2665`, exit 0), `cargo clippy` (`RUN-2666`, exit 0).
  - Мутационный аудит на коммите `fd7dacb`: 4 мутации `MUT-001`–`MUT-004` в `src-tauri/src/engine/step_decoder.rs` — все 4 `KILLED`.
- Усилено обнаружение сессий (`src-tauri/src/engine/discovery.rs`, `src-tauri/tests/discovery_test.rs`):
  - **Статус:** Шаг 1.6b: ACCEPTED (код `13b006b`, clippy fix `38af7ad`).
  - Публичный API расширен: `DiscoveredSession` (`db_size_bytes: Option<u64>`, `db_modified_unix_ms: Option<i64>`), `SessionGraph` (`problems: Vec<DiscoveryProblem>`), `DiscoveryProblem` (`path: String`, `error: DiscoveryError`), `IdentityMode` (`Read`, `Skip`), `DiscoveryOptions` (`identity: IdentityMode`, `Default` = `Read`), `discover_sessions_with(roots, &DiscoveryOptions)`.
  - Семантика:
    - Режим `Skip`: не открывает и не копирует базы, `cascade_id` берётся из имени файла, `trajectory_id = None`, связи родителей только из дескрипторов.
    - Режим `Read`: ошибки чтения баз, `DbNameMismatch` и невалидные/нечитаемые дескрипторы собираются как `DiscoveryProblem` без обрыва обхода; структурные ошибки (`RootNotFound`, `DuplicateSession`, `ParentMismatch`, `CycleDetected`) возвращают `Err`.
    - `problems` детерминированно отсортированы по `(path, error.to_string())`.
  - Счётчики тестов на коммите `13b006b`: Rust 149 passed (3 lib + 17 db_reader + 37 discovery + 14 domain + 8 fixture + 4 ipc + 16 logs_reader + 16 proto_wire + 20 step_decoder_steps + 14 step_decoder), 0 failed; `cargo check --tests` exit 0; Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-832`); `npx tsc --noEmit` exit 0; `npm run build` exit 0.
  - Мутационный аудит верификатора на реальном коде агента: 14 мутантов, 12 KILLED, 2 SURVIVED: (а) вторичный ключ сортировки problems по тексту ошибки (нет теста с двумя проблемами на один путь), (б) время изменения до 1970 → тихое None (недостижимо на практике). Мутации агента: 10 мутантов (MUT-A–MUT-J) — все 10 KILLED.
  - Замеры реального каталога: 501 .db, 2 419 998 720 байт, медиана 3 031 040, максимум 77 271 040; -wal суммарно 163 992 байт; копирование топ-5 баз 22–55 мс на файл. Это причина режима Skip для списка сессий.
  - Наблюдение пользователя: пока агент работает, -wal растёт до ~32 МБ и позже переносится в .db (checkpoint). Поэтому снимок обязан копировать .db вместе с -wal.

#### Известные ограничения:
- LockTimeout/transient-классификация io-ошибок Windows (32/33) проверена только unit-тестами (запуск на Windows); retry_with_backoff паникует при max_attempts == 0.
- Проверка `inspect_delimited()` (`DelimitedView::Ambiguous` / `DelimitedView::Binary`) в `proto_wire.rs` носит исключительно диагностический характер и не заменяет строгий разбор по схеме на Шагах 1.3/1.4.
- Два мутанта в `proto_wire.rs` (замена `unwrap_or` на чтении тега и `.min(available)` на длине LEN) эквивалентны исходному коду.
- В `step_decoder.rs` частичное чтение сессий с аномалиями не поддержано: вся декодировка `decode_tool_calls` падает на первой встреченной ошибке.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Analysis & Verification (`analysis`)
#### Готово (подтверждено кодом и тестами):
- **Шаг 3.1**: Проверка строки «Загружено: …» из финального отчёта агента против реальных чтений файлов в сессии и глубина чтения (`src/analysis/loadedClaims.ts`, `src/analysis/audit.ts`, `src/analysis/audit31.test.ts`):
  - **Статус:** реализован и верифицирован (код `3c4eb58`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2466`).
  - Модуль `loadedClaims.ts`: экспорт `parseLoadedItems(text)` и `extractLoadedClaims(finalResponse, steps, commands) → Claim[]`.
  - Расширение `ClaimKind` типами `loaded_file` и `read_depth`. Вызов `extractLoadedClaims` подключён в `src/analysis/audit.ts` перед извлечением отчётных утверждений.
  - Сопоставление с путями: нормализация путей (`\ → /`, снятие `file://`, ведущего `/` перед диском, ведущего `./`, приведение к нижнему регистру). Правила сопоставления: с `/` — равенство, endsWith, сегмент `/<пункт>/` или startsWith; с расширением — равенство basename; голое имя — равен сегменту пути или basename без расширения.
  - Определение неудачного чтения: статус шага или результата = 7, либо текст результата короче 300 символов и содержит `does not exist|no such file|not found`. Вызов без результата считается успешным чтением.
  - Расчёт покрытия: объединение интервалов из `tool_result.file_range` без двойного счёта; `null`, если диапазон неизвестен или `total_lines <= 0`.
  - Статусы `loaded_file`: `confirmed` («Файл открыт инструментом чтение»), `contradicted` («Чтение завершилось ошибкой»), `unverified` («Файл упомянут в командах, чтения инструментом нет»), `contradicted` («В сессии нет чтения этого файла»).
  - Статус `read_depth`: `contradicted` («Файл прочитан не полностью: X из Y строк (Z%)»), если у всех подходящих файлов покрытие < 50% и диапазон не был задан явно (округление `Math.round`).
  - Тесты: 33 теста в `src/analysis/audit31.test.ts`; полный сьют Vitest 1463 passed, 0 failed (`RUN-2465`, `RUN-2466`, `artifacts/test-evidence/UNIT_RESULTS.md` на коммите `3c4eb58`); `npx tsc --noEmit` exit 0 (`RUN-2463`); `npm run build` exit 0 (`RUN-2464`). Канарейка: ровно 12 contradicted claims, ошибок 12.
  - Мутационный аудит на коммите `3c4eb58`: 8 мутаций `MUT-005`–`MUT-010`, `MUT-012`, `MUT-014` (по 4 на файл: `MUT-005`–`MUT-008` в `src/analysis/loadedClaims.ts`, `MUT-009`, `MUT-010`, `MUT-012`, `MUT-014` в `src/analysis/audit.ts`) — все `KILLED`.
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

### Подсистема: Streaming & IPC (`streaming`, `interfaces`)
#### Готово (подтверждено кодом и тестами):
- Реализована минимальная IPC-команда Tauri `get_system_status` (`src-tauri/src/interfaces/ipc_commands.rs`, `src-tauri/src/interfaces/mod.rs`, `src-tauri/src/lib.rs`).
- Контракт структур: `SystemStatus` (`app_version`, честный `session_count: 0`), `IpcError` (`message`). Реализован `From<&DomainError>` и `From<DomainError>` для `IpcError` с точным сохранением строки `err.to_string()`.
- Регистрация команды в Tauri: `tauri::generate_handler![interfaces::ipc_commands::get_system_status]` в `src-tauri/src/lib.rs`. Регистрация команды в `run()` проверена только компиляцией (`cargo check`, RUN-132), а не запуском окна приложения (`npm run tauri dev`).
- Клиент IPC: `src/services/ipcClient.ts` вызывает `invoke('get_system_status')` из `@tauri-apps/api/core` и строго пробрасывает ошибку без подмен текста и без дефолтных значений.
- Эталонная фикстура контракта: `tests/fixtures/ipc_golden.json`.
- Тесты: 4 Rust-теста в `src-tauri/tests/ipc_test.rs` (golden roundtrip, соответствие версии Cargo.toml, честный 0 сессий, сохранение строк DomainError Display как по ссылке, так и by-value); unit-тест `getSystemStatus` (T7) в `src/App.test.tsx`.
- Чувствительность тестов подтверждена мутациями на коммитах `e4bbda8` и `c991b02`: `MUT-035`–`MUT-038`, `MUT-049` для `ipc_commands.rs` и `MUT-039`, `MUT-040`, `MUT-044`, `MUT-048` для `ipcClient.ts` (все KILLED).
- Реализовано IPC-ядро сессий и тонкие асинхронные Tauri-обёртки (`src-tauri/src/interfaces/session_ipc.rs`, `src-tauri/src/interfaces/ipc_commands.rs`, `src-tauri/src/interfaces/mod.rs`, `src-tauri/src/lib.rs`):
  - **Статус:** Шаг 2.1-A принят (код `cbbdb2b`). Верификатор: 22 независимых мутанта на реальном коде, 22 KILLED, 0 SURVIVED. Tauri-обёртки проверены только компиляцией (cargo check), вызов из окна приложения (npm run tauri dev) не проверялся — проверка в конце 2.1-B.
  - DTO контракты: `SubagentDto`, `SessionSummaryDto`, `ProblemDto`, `SessionListDto`, `SessionDetailsDto` (все поля сериализуются всегда без пропуска null).
  - `IpcError`: добавлено поле `pub code: Option<String>` с `#[serde(default, skip_serializing_if = "Option::is_none")]` и конструктор `IpcError::new(code, message)`; сохранена 100% обратная совместимость с v1.
  - Функции ядра: `discovery_error_code`, `default_roots`, `resolve_roots` (валидация путей и trim), `list_sessions_from_roots` (быстрый режим Skip, лексикографическая сортировка cascade_id, сохранение raw состояний субагентов), `load_session_details_from_roots` (строгая Fail Loudly цепочка: проверка графа, проверка .db, read_session_db, identity_mismatch, decode_steps).
  - Tauri-команды: `list_antigravity_sessions` и `load_session_details` асинхронно диспетчеризуются через `tauri::async_runtime::spawn_blocking` без блокировки UI-потока.
  - Тесты: 27 тестов в `src-tauri/tests/session_ipc_test.rs`, эталонные фикстуры `tests/fixtures/ipc_sessions_golden.json` и `tests/fixtures/gen_ipc_sessions_golden.py`.
  - Счётчики тестов на коммите 3104e76 (Шаг гигиены 2.0-H): Rust `3 + 17 + 38 + 14 + 8 + 4 + 16 + 16 + 27 + 20 + 14 = 177` passed, 0 failed (`RUN-896`); `cargo check` (`RUN-835`, exit 0); `cargo clippy --all-targets -D warnings` (`RUN-897`, exit 0); `cargo fmt --check` (exit 0); Vitest 26 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-898`); `npx tsc --noEmit` (`RUN-883`, exit 0); `npm run build` (`RUN-840`, exit 0); `verify_task --base 848ecb1 --solo` (`RUN-878`, `TASK DONE`, роли не разделены). Ранее на cbbdb2b: 176 Rust.
  - Мутационный аудит: 12 обязательных мутаций `MUT-001`–`MUT-012` для `session_ipc.rs` и `ipc_commands.rs` — все 12 `KILLED`, 0 `SURVIVED`.
- Реализован Zustand-стор сессий с Epoch Guard, методы ipcClient и TS-типы сессий (`src/store/useSessionStore.ts`, `src/services/ipcClient.ts`, `src/types/sessions.ts`):
  - **Статус:** Шаг 2.1-B принят (код `7b85f46`).
  - TypeScript-типы сессий (`src/types/sessions.ts`): точное зеркало Rust DTO (`SubagentInfo`, `SessionSummary`, `SessionProblem`, `SessionList`, `SessionDetails`, `SUBAGENT_STATE_VARIANTS`). Контракт проверен тестами `tests/sessions_contract.test.ts` (8 тестов) против эталона `tests/fixtures/ipc_sessions_golden.json` без `as`-приведений.
  - IPC-клиент (`src/services/ipcClient.ts`): реализованы методы `listAntigravitySessions` и `loadSessionDetails` (вызовы Tauri с ключами `{ roots: roots ?? null }` и `{ sessionId, roots: roots ?? null }`), класс `IpcCommandError` (`name = 'IpcCommandError'`, `code: string | null`), нормализация ошибок invoke (passthrough для `IpcCommandError`, строка, Error, объект с message и code, JSON.stringify, String). Поведение и ошибки `getSystemStatus` не затронуты. 35 тестов в `src/services/ipcClient.sessions.test.ts`.
  - Zustand-стор (`src/store/useSessionStore.ts`): независимые счётчики эпох `listEpoch` и `requestEpoch` (начальные 0), защита от гонок при параллельных/запоздавших ответах и ошибках (Epoch Guard), очистка details при выборе новой сессии, детекция несовпадения `cascade_id` (`response_mismatch`), инкремент обеих эпох при `reset()`. 34 теста в `src/store/useSessionStore.test.ts`.
  - Мутационный аудит: 14 мутаций `MUT-001`–`MUT-013`, `MUT-015` (все 14 `KILLED`, 0 `SURVIVED` на `7b85f46`).
  - Счётчики тестов на коммите `7b85f46`: Vitest 103 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-951`); Rust 177 passed, 0 failed (`RUN-902`); typecheck `npx tsc --noEmit` (`RUN-899`, exit 0); сборка `npm run build` (`RUN-901`, exit 0); приёмка `node scripts/verify_task.mjs --base a9d8da6 --solo` (`RUN-952`, `TASK DONE`, роли не разделены).
- **Шаг 2.2-B1**: Открытие произвольного `.db`-файла без обнаружения (`src-tauri/src/interfaces/session_ipc.rs`, `src-tauri/src/interfaces/mod.rs`, `src-tauri/src/lib.rs`, `src-tauri/tests/open_db_test.rs`):
  - Реализована функция `open_session_db_from_path(path: &str) -> Result<SessionDetailsDto, IpcError>` с проверками: пустой/пробельный путь (`invalid_path`), несуществующий файл (`file_not_found`), директория (`not_a_file`), ошибка чтения SQLite (`db`), ошибка декодирования шагов (`step_decode`).
  - Возвращает `SessionDetailsDto` с `cascade_id` из `raw.trajectory_meta.cascade_id`, `parent_cascade_id = None`, `parent_missing = false`, `step_count = steps.len() as u64`. Имя файла не сверяется, обнаружение сессий не вызывается.
  - Реализована Tauri-команда `open_session_db(path: String) -> Result<SessionDetailsDto, IpcError>` через `spawn_blocking`.
  - Тесты: 14 Rust-тестов в `src-tauri/tests/open_db_test.rs` (o1–o14, все passed). Всего в проекте 196 Rust-тестов (`RUN-1048`, `RUN-1055`) + 172 Vitest (`RUN-1053`, `RUN-1092`).
  - Мутационный аудит: 11 мутаций `MUT-001`–`MUT-005`, `MUT-007`–`MUT-012` `KILLED` на коммите `d16ce05`.
  - Приёмка: `node scripts/verify_task.mjs --base 0151518 --solo` (`RUN-1093`, `TASK DONE`, роли не разделены).
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- См. TD-08 (IPC-ответ load_session_details без пагинации) и TD-09 (отставание db_size_bytes/db_modified_unix_ms от -wal до checkpoint).

### Подсистема: Desktop UI & Frontend (`desktop`, `src/`)
#### Готово (подтверждено кодом и тестами):
- Базовая точка входа React 19 (`src/App.tsx`, `src/main.tsx`, `index.html`).
- Реализована честная оболочка состояний UI в `src/App.tsx`: вызов `getSystemStatus` на монтировании ровно один раз; экспорт и рендер компонентов состояний:
  - `LoadingState`: элемент `role="status"`, текст «Загрузка…»
  - `EmptyState` (`session_count == 0`): текст «Сессии не загружены. Поиск сессий Antigravity будет добавлен на следующих шагах.» без списков и демо-элементов.
  - `ErrorBanner`: элемент `role="alert"`, текст «Ошибка бэкенда: » + точное сообщение об ошибке из Rust.
  - Состояние найденных сессий (`session_count > 0`): текст «Сессий обнаружено: N» без списков и без EmptyState.
- Добавлены тестовые dev-зависимости `jsdom` (v30.1.3), `@testing-library/react` (v16.3.3) и `@testing-library/dom` (v10.4.2).
- Тесты Шага 0.3 заменены внешним верификатором на усиленную версию (коммит `c991b02`): 10 тестов в `src/App.test.tsx` (T1–T10) с окружением `// @vitest-environment jsdom`; сохранена 100% обратная совместимость с тестами `tests/smoke.test.ts`.
- Чувствительность тестов подтверждена мутациями на коммите `c991b02`: `MUT-045` (граница session_count <= 1, KILLED T9), `MUT-046` (useEffect без deps, KILLED T10), `MUT-047` (граница session_count > 1, KILLED T9), `MUT-050` (префикс ErrorBanner, KILLED T5, T6).
- Общий сьют тестов проекта: 26 Vitest-тестов (`artifacts/test-evidence/UNIT_RESULTS.md` на коммите `c991b02`, RUN-210 / RUN-211: 26 passed, 0 failed) и 26 Rust-тестов (`cargo test`, RUN-191: 14 domain + 8 fixture + 4 ipc, 26 passed, 0 failed).
- Статус Шага 0.3: принят (усилен внешним верификатором). Код-коммит `c991b02`; свидетельства коммит `194e962`; верификация `verify_task` выполнена в режиме `--solo` (RUN-212: TASK DONE).
- Сайдбар сессий и навигатор по субагентам (Шаг 2.2-A, `src/components/sidebar/formatBytes.ts`, `src/components/sidebar/sessionTree.ts`, `src/components/sidebar/SubagentTree.tsx`, `src/components/sidebar/SessionSidebar.tsx`):
  - `formatBytes(n)`: форматирование размера байт (Б, КБ, МБ) с одной цифрой после точки.
  - `sessionTree`: функции `buildSessionTree(list)` (построение дерева с защитой от циклов и дубликатов, пропуск недостижимых/неизвестных id, глубина depth) и `ancestorIds(list, id)` (цепочка предков от ближайшего родителя к корню с обрывом на неизвестных родителях и циклах).
  - `SubagentTree`: ARIA treeitem с aria-level, aria-selected, aria-expanded (только для узлов с детьми); кнопки раскрытия/сворачивания; основная кнопка с префиксом 8 символов ID, описанием роли, типа и состояния субагента, бейджами (размер БД, «нет БД», «родитель не найден», «шагов: N»); сохранение раскрытия при обновлении списка сессий через listRef.
  - `SessionSidebar`: интеграция с `useSessionStore`, кнопка обновления, блок ошибки role="alert" с кнопкой «Повторить», сообщение «Сессий не найдено», блок проблем сканирования `<details>`, фильтрация повторного выбора `id === selectedId`, передача `stepCounts` только для `selectedId` при валидных `details.cascade_id`.
  - Тесты: 31 тест в `src/components/sidebar/SubagentTree.test.tsx` и 31 тест в `src/components/sidebar/SessionSidebar.test.tsx` (суммарно 62 новых теста, общее число Vitest-тестов: 172 passed, 0 failed; Rust-тесты: 182 passed, 0 failed).
  - Мутационный аудит: 10 мутаций `MUT-001`–`MUT-010` на коммите `b10a839` (все 10 `KILLED`, 0 `SURVIVED`, 0 `INVALID`).
  - Статус Шага 2.2-A: реализован на коммите `b10a839`. Свидетельства: `artifacts/test-evidence/UNIT_RESULTS.md` на `b10a839`.
- **Шаг 2.2-B2**: Диалог выбора `.db`, состояние открытого файла в сторе и управление в сайдбаре (`package.json`, `src-tauri/Cargo.toml`, `src-tauri/src/lib.rs`, `src-tauri/capabilities/default.json`, `src/services/ipcClient.ts`, `src/store/useSessionStore.ts`, `src/components/sidebar/SessionSidebar.tsx`):
  - Подключён официальный плагин Tauri v2 `@tauri-apps/plugin-dialog` / `tauri-plugin-dialog = "2"`, зарегистрирован `.plugin(tauri_plugin_dialog::init())` в `src-tauri/src/lib.rs`, добавлен `src-tauri/capabilities/default.json` для окна `main` с правами `["core:default", "dialog:allow-open"]`.
  - В `src/services/ipcClient.ts` добавлены `openSessionDb(path)` (`invoke('open_session_db', { path })` с нормализацией ошибок через `normalizeIpcError`) и `pickSessionDbPath()` (`open({ multiple: false, directory: false, filters: [{ name: 'Antigravity DB', extensions: ['db'] }] })` с нормализацией ошибок).
  - В `src/store/useSessionStore.ts` добавлены `OpenedFile { path, cascadeId }`, поле `openedFile: OpenedFile | null` и метод `openDbFile(path)` с общим счётчиком `requestEpoch`, сбросом `selectedId`/`openedFile`/`details` в начале запроса и сбросом `openedFile: null` в `selectSession`, `clearSelection`, `reset`.
  - В `src/components/sidebar/SessionSidebar.tsx` добавлены кнопка «Открыть .db…» (`aria-label="Открыть файл .db"`, блокировка на время диалога), вывод ошибок диалога и деталей (`detailsError`) через отдельные `role="alert"`, секция `<section aria-label="Открытый файл">` (имя файла с `title={path}`, первые 8 символов `cascadeId`, «шагов: N» при `detailsStatus === 'success'` и совпадении `cascade_id`, кнопка «Закрыть файл» → `clearSelection()`).
  - Тесты верификатора: `tests/dialog_setup.test.ts` (7), `src/services/ipcClient.open.test.ts` (10), `src/store/useSessionStore.open.test.ts` (17), `src/components/sidebar/SessionSidebar.open.test.tsx` (23) — суммарно 57 новых тестов.
  - Счётчики тестов на коммите `3c52f5c`: Vitest 229 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1102`, `RUN-1143`); Rust 196 passed, 0 failed (`RUN-1104`); `npx tsc --noEmit` (`RUN-1101`, exit 0); `npm run build` (`RUN-1103`, exit 0); `cargo clippy --all-targets -D warnings` (`RUN-1105`, exit 0); `cargo fmt --check` (`RUN-1106`, exit 0).
  - Мутационный аудит на коммите `3c52f5c`: 12 мутаций `MUT-001`–`MUT-012` (`ipcClient.ts`: `MUT-001`, `MUT-002`; `useSessionStore.ts`: `MUT-003`–`MUT-006`; `SessionSidebar.tsx`: `MUT-007`–`MUT-012`) — все 12 `KILLED`, 0 `SURVIVED`, 0 `INVALID`.
  - Приёмка: `node scripts/verify_task.mjs --base 0137f8b --solo` (`RUN-1144`, `TASK DONE`, роли не разделены).
- **Шаг 2.2-C**: Сайдбар и панель выбранной сессии подключены в `App` (`src/App.tsx`, `src/App.css`, `src/components/session/SessionPane.tsx`):
  - Экран статуса Шага 0.3 (`LoadingState`, `EmptyState`, `ErrorBanner`, `APP_CONTAINER_TAG`, вызов `getSystemStatus` из UI) **удалён и заменён** раскладкой `<div className="layout"><SessionSidebar /><SessionPane /></div>`; описание экрана статуса выше относится к истории Шага 0.3. Модуль `src/App.tsx` экспортирует только `App` и `default`. Команда `get_system_status` и функция `getSystemStatus` в `src/services/ipcClient.ts` не изменялись.
  - `SessionPane`: `<section aria-label="Выбранная сессия">`; `idle` — подсказка «Выберите сессию в списке слева или откройте файл .db», `loading` — `role="status"` «Загрузка сессии…», `error` — «Сессия не загружена.» (без `role="alert"`), `success` — `<h2>Сессия <8 символов id></h2>` и `<dl>` («Идентификатор сессии», «Траектория», «Шагов», «Родительская сессия»: «нет» / id / id «(не найдена)»).
  - `src/App.css`: `.layout` flex, `aside` `flex: 0 0 360px`, `section` `flex: 1 1 auto`.
  - Тесты верификатора: `src/App.test.tsx` (заменён, 17), `src/components/session/SessionPane.test.tsx` (7), `src/services/ipcClient.status.test.ts` (2, перенесены T7/T8), `tests/app_layout.test.ts` (3).
  - Счётчики на коммите `560e07e`: Vitest 248 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1234`); `npx tsc --noEmit` (`RUN-1235`), `npm run build` (`RUN-1236`), `cargo test` (`RUN-1237`), `cargo clippy --all-targets -D warnings` (`RUN-1238`), `cargo fmt --check` (`RUN-1239`) — все exit 0.
  - Мутационный аудит на коммите `560e07e`: 24 мутации `MUT-019`–`MUT-042` — все `KILLED` (`App.tsx`: `MUT-019`–`MUT-024`; `SessionPane.tsx`: `MUT-025`–`MUT-040`; `App.css`: `MUT-041`, `MUT-042`). Ранее `MUT-001`–`MUT-018` (те же мутации до коммита) — `KILLED`, но не на `560e07e`.
  - Приёмка: `node scripts/verify_task.mjs --base 58cc7e5 --solo` (`RUN-1295`, `TASK DONE`, роли не разделены). Ожидает приёмки верификатором.
- **Шаг 2.3**: Лента шагов `StepStream` с виртуализацией, карточки шагов `StepCard` и правки сайдбара (`package.json`, `package-lock.json`, `src/components/stream/StepCard.tsx`, `src/components/stream/StepStream.tsx`, `src/components/session/SessionPane.tsx`, `src/components/sidebar/SessionSidebar.tsx`, `src/components/sidebar/SubagentTree.tsx`):
  - Подключена библиотека виртуализации `@tanstack/react-virtual` (v3.13.19 в `dependencies`).
  - Реализован компонент `StepCard`: `<article aria-label="Шаг {idx}">`, заголовок `<header><strong>Шаг {idx}</strong> · {тип} · <span>Статус: {статус}</span></header>`, секция «Промпт» (`user_prompt !== null`, включая пустую строку), секция «Ответ модели» (`final_response !== null`), вызовы инструментов (секции «Вызов инструмента» с именем, call_id, «Без аргументов» или `<dl>` пар ключ-значение без усечения аргументов), результат вызова (`tool_result !== null`, секция «Результат вызова» с именем, call_id, статусом результата, кодом выхода, диапазоном строк `file_range` и усечением текста до 300 символов при превышении с пометкой `Показано 300 из N символов`), без показа `thoughts` в карточке.
  - Реализован компонент `StepStream`: виртуализация через `useVirtualizer` (`@tanstack/react-virtual`, `estimateSize: 160`, `overscan: 5`, `getItemKey: steps[i].idx`), ранний возврат `<p>В сессии нет шагов</p>` при пустом массиве после вызова хука, контейнер `<div role="list" aria-label="Лента шагов">` со скроллом и высотой `70vh`, элементы `<div role="listitem" data-index={index}>`.
  - В `SessionPane.tsx` подключена лента `<StepStream key={details.cascade_id} steps={details.steps} />` после `</dl>` в ветке `success`.
  - В `SessionSidebar.tsx` секция «Открытый файл» разделена на 3 отдельных абзаца `<p><span>...</span></p>` для имени, 8-значного id и счётчика шагов.
  - В `SubagentTree.tsx` к каждому `<li role="treeitem">` добавлен отступ `style={{ marginLeft: `${node.depth * 16}px` }}`.
  - Код-коммит `511bf43`; верификатор усилил проверку оверскана в `StepStream.test.tsx` (коммит `6f7eb45`).
  - Счётчики на коммите `6f7eb45`: Vitest 317 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1356`); Rust `cargo test` 196 passed, 0 failed (`RUN-1306`); `npx tsc --noEmit` (`RUN-1303`, exit 0); `npm run build` (`RUN-1308`, exit 0).
  - Мутационный аудит на коммитах `511bf43` и `6f7eb45`: на `511bf43` сняты `MUT-001`–`MUT-007` (MUT-003 SURVIVED из-за встроенного overscan: 1 у библиотеки, остальные KILLED); после исправления теста верификатором (коммит `6f7eb45`) выполнены `MUT-008` (удаление overscan, KILLED) и `MUT-009` (overscan: 0, KILLED), покрывшие выжившую мутацию; из-за переноса последнего кодового коммита на `6f7eb45` повторены мутации на остальных файлах кода: `MUT-010` (StepCard exit_code, KILLED), `MUT-011` (StepCard preview limit, KILLED), `MUT-012` (SessionPane key, KILLED), `MUT-013` (SubagentTree indent, KILLED), `MUT-014` (SessionSidebar wrapper p, KILLED). Все файлы в задаче имеют статус KILLED на `6f7eb45`.
  - Статус: принят верификатором (код 511bf43, усиление теста 6f7eb45, evidence 1747a09; verify_task RUN-1357 TASK DONE).
- **Шаг 2.3-D**: Исправление «прыгающего» скроллбара ленты шагов (оценка высоты карточек `estimateStepHeight`), вынос форматирования аргументов `stepFormat` и оформление карточек `StepCard` (`src/components/stream/stepFormat.ts`, `src/components/stream/estimateStepHeight.ts`, `src/components/stream/StepCard.tsx`, `src/components/stream/StepStream.tsx`):
  - Вынесен модуль `stepFormat.ts` с константами `RESULT_PREVIEW_LIMIT = 300`, `PRE_MAX_HEIGHT = 240` и функцией `formatArgument(value: unknown): string`.
  - Реализована функция `estimateStepHeight(step: DecodedStep): number` с константами `LINE_HEIGHT = 18`, `PRE_PADDING = 16`, `CARD_BASE = 56`, `CARD_GAP = 8`, `SECTION_BASE = 24`, `CALL_BASE = 80`, `ARG_BASE = 32`, `NO_ARGS = 24`, `RESULT_BASE = 120`, `NOTE_ROW = 24`.
  - В `StepCard.tsx` для каждого `<pre>` задан inline-стиль `whiteSpace: 'pre-wrap'`, `overflowWrap: 'anywhere'`, `maxHeight: 240`, `overflow: 'auto'`, `margin: 0`; для `<article>`: `border: '1px solid #bbb'`, `borderRadius: 4`, `padding: 8`, `boxSizing: 'border-box'`.
  - В `StepStream.tsx` подключена динамическая оценка `estimateSize: (index) => estimateStepHeight(steps[index])`, для каждого listitem добавлен `boxSizing: 'border-box'` и `paddingBottom: 8`.
  - Код-коммит `1f1605f`; тесты верификатора `src/components/stream/estimateStepHeight.test.ts` (20) и `src/components/stream/StepCard.style.test.tsx` (6) не изменялись (SHA-256 проверены).
  - Счётчики на коммите `1f1605f`: Vitest 343 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1395`); Rust `cargo test` 196 passed, 0 failed (`RUN-1362`); `npx tsc --noEmit` (`RUN-1361`, exit 0); `npm run build` (`RUN-1363`, exit 0).
  - Мутационный аудит на коммите `1f1605f`: 10 мутаций `MUT-001`–`MUT-010` — все `KILLED` (`StepStream.tsx`: `MUT-001`, `MUT-002`; `StepCard.tsx`: `MUT-003`–`MUT-006`; `estimateStepHeight.ts`: `MUT-007`–`MUT-009`; `stepFormat.ts`: `MUT-010`).
  - Статус: принят верификатором (код 1f1605f, evidence ab93916; verify_task RUN-1396 TASK DONE).
- **Шаг 2.3-E**: Калибровка оценки высоты карточек ленты по реальным измерениям в Chromium (устранение рывков ползунка при перетаскивании; оценка 2.3-D была завышена (константы подобраны без измерений), поэтому ползунок не совпадал с курсором) (`src/components/stream/StepCard.css`, `src/components/stream/StepCard.tsx`, `src/components/stream/estimateStepHeight.ts`):
  - Создан файл стилей `StepCard.css` с эталонной раскладкой карточки (размеры шрифта 13px/18px и 12px/16px для pre, обнуление margin, padding-bottom 4px у header, padding-top 6px у section, padding-left 12px у dd, padding 4px 0 и box-sizing у pre).
  - В `StepCard.tsx` подключён `import './StepCard.css';` и добавлен класс `className="step-card"` на корневой `<article>`.
  - В `estimateStepHeight.ts` обновлены калибровочные константы: `LINE_HEIGHT = 16`, `PRE_PADDING = 8`, `CHARS_PER_LINE = 110`, `CARD_BASE = 40`, `CARD_GAP = 8`, `SECTION_BASE = 6`, `CALL_BASE = 42`, `ARG_BASE = 18`, `NO_ARGS = 18`, `RESULT_BASE = 60`, `NOTE_ROW = 18`, экспортирована функция `countLines(text: string): number` с расчётом переноса длинных строк `Math.max(1, Math.ceil(line.length / CHARS_PER_LINE))` по строкам `split('\n')`.
  - Код-коммит `ab3a1c7`; 3 файла тестов верификатора (`src/components/stream/StepCard.css.test.ts`, `src/components/stream/StepCard.style.test.tsx`, `src/components/stream/estimateStepHeight.test.ts`) не изменялись (SHA-256 проверены до и после работы).
  - Счётчики на коммите `ab3a1c7`: Vitest 350 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1432`); Rust `cargo test` 196 passed, 0 failed (`RUN-1399`); `npx tsc --noEmit` (`RUN-1398`, exit 0); `npm run build` (`RUN-1400`, exit 0).
  - Мутационный аудит на коммите `ab3a1c7`: 10 мутаций `MUT-011`–`MUT-020` — все `KILLED` (`StepCard.css`: `MUT-011`–`MUT-014`; `StepCard.tsx`: `MUT-015`, `MUT-016`; `estimateStepHeight.ts`: `MUT-017`–`MUT-020`).
  - Статус: принят верификатором (код ab3a1c7, evidence 6eac36a; verify_task RUN-1433 TASK DONE).
- **Шаг 2.4-A**: ANSI-парсер и стриппер для вкладки «терминал» инспектора (чистая функция без UI, `src/components/inspector/ansi.ts`, `tests/ansi.test.ts`):
  - Статус: принят верификатором (код 66ae973, evidence c9d471a; verify_task RUN-1572 TASK DONE).
  - Первичный код-коммит: `835f71b`.
  - Доработка по замечанию верификатора: код-коммит `66ae973`. Дефект: битая CSI-последовательность отбрасывала весь оставшийся вывод. В `parseAnsi` исправлена ветка `!isFinal`: при `j < len` (встретился символ вне 0x20–0x7e до финального байта) начало CSI отбрасывается, `i = j`, `textStart = i`, текст сохраняется; при `j >= len` (оборванная в самом конце входа CSI) последовательность отбрасывается.
  - Реализованы интерфейсы `AnsiStyle` (`{fg, bg, bold, italic, underline}`), `AnsiSpan` (`AnsiStyle & {text}`), чистые функции `parseAnsi(input)` и `stripAnsi(input)` без UI и без новых зависимостей.
  - Контракт цвета: палитра хранится строкой `'p<N>'` (30–37→p0–p7, 90–97→p8–p15, bg 40–47→p0–p7, bg 100–107→p8–p15, 38;5;N / 48;5;N→pN), truecolor хранится как `'#rrggbb'` строчными шестнадцатеричными символами.
  - Сбросы: полный сброс 0 (и пустые параметры `ESC[m`, `ESC[;m`), частичные сбросы (22 bold off, 23 italic off, 24 underline off, 39 fg reset, 49 bg reset).
  - Вырезание не-SGR CSI, OSC (BEL / ST), двухсимвольных escape (`ESC c`, `ESC M`) и оборванных escape в конце строки.
  - Соседние спаны с одинаковым стилем склеиваются, пустые спаны не создаются.
  - Тесты: 42 теста в `tests/ansi.test.ts` (заменены верификатором, SHA-256: `4058770628897fedcc93fd46ae24e9ae06572c67d36fb85c15af79ebf0dbad80`).
  - Счётчики тестов на коммите `66ae973`: Vitest 392 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1555`, `RUN-1570`); `npx tsc --noEmit` (`RUN-1556`, exit 0); `npm run build` (`RUN-1557`, exit 0). Ранее на `835f71b`: 389 passed (`RUN-1495`, `RUN-1546`).
  - Мутационный аудит: 16 мутаций `MUT-001`–`MUT-016` на `835f71b` (KILLED); 4 мутации доработки `MUT-017`–`MUT-020` на коммите `66ae973` — все 4 `KILLED` (`MUT-017` граница 0x7e/0x7f, `MUT-018` граница 0x40, `MUT-019` сохранение текста после битой CSI, `MUT-020` смещение `i = j` на `j+1`).
  - Приёмка: `node scripts/evidence.mjs --label "TASK verify" -- "node scripts/verify_task.mjs --base 304a9ca --solo"` (`RUN-1571`, `TASK DONE`, роли не разделены).
- **Шаг 2.5-A**: Темы оформления (токены, WCAG-контраст) и хранилище раскладки (`src/theme/themes.ts`, `src/store/useLayoutStore.ts`, `tests/themes.test.ts`, `tests/useLayoutStore.test.ts`):
  - **Статус:** принят верификатором (код 6068fbd, evidence 5220844; verify_task RUN-1693 TASK DONE).
  - Реализован модуль тем `themes.ts` (12 токенов TOKEN_KEYS, палитры light/dark, `resolveTheme`, расчет контраста `contrastRatio` по WCAG 2.x с валидацией `#rrggbb`, `cssVarName`, `applyTheme` с `color-scheme` и dataset.theme без изменения сторонних inline-стилей).
  - Реализован Zustand-стор `useLayoutStore.ts` (`LAYOUT_STORAGE_KEY = 'aoi.layout.v1'`, границы LEFT 200/320/600, RIGHT 240/360/700, поля `theme`, `leftCollapsed`, `rightCollapsed`, `leftWidth`, `rightWidth`, действия `setTheme`, `toggleLeft`, `toggleRight`, `setLeftWidth`, `setRightWidth`, `reset`; зажим и округление ширин, защита от NaN/±Infinity; персистентность ровно 5 полей в localStorage; безопасная обработка исключений getItem/setItem и битого JSON; чистый импорт без записей в хранилище).
  - Тесты верификатора: `tests/themes.test.ts` (31 тест), `tests/useLayoutStore.test.ts` (24 теста). SHA-256 проверены.
  - Счётчики тестов на коммите `6068fbd`: Vitest 447 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1638`); `npx tsc --noEmit` exit 0; `npm run build` exit 0.
  - Мутационный аудит на коммите `6068fbd`: 18 мутаций `MUT-021`–`MUT-038` — все `KILLED` (`themes.ts`: `MUT-021`–`MUT-027`; `useLayoutStore.ts`: `MUT-028`–`MUT-038`).
- **Шаг 2.5-B**: Раскладка из трёх панелей, схлопывание, ручки ширины, горячие клавиши, переключатель темы, статус-бар, CSS на токенах (`src/components/shell/format.ts`, `src/components/shell/ResizeHandle.tsx`, `src/theme/useThemeEffect.ts`, `src/App.tsx`, `src/App.css`):
  - **Статус:** принят верификатором (код 12bb2fe, evidence 2cfbe9b; verify_task RUN-1916 TASK DONE).
  - **Доработка CSS по живой проверке (код `12bb2fe`):** устранена прокрутка всей страницы при прокрутке панелей (в `.container` заменено `min-height: 100vh` на `height: 100vh` и добавлен `overflow: hidden`; для `header` и `.status-bar` зафиксирован `flex: 0 0 auto`). Тест `tests/app_css.test.ts` заменён эталоном верификатора (SHA-256: `6047de6e1d5e413b788547b8917d585df1c7c9f4d369c01722fc00a948c6c992`, 15 тестов). Все 5 мутаций `MUT-001`–`MUT-005` KILLED на коммите `12bb2fe`. Vitest 528 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1914`).
  - **Доработка по замечанию верификатора (код `9545877`):** заменён `src/App.shell.test.tsx` файлом верификатора (удалён лишний `import React`, SHA-256: `757e645cae3d82e412037db97c6801a89145cc29680e2d3ca4e9d7fd6c3392af`), в `tsconfig.json` возвращено исходное состояние `noUnusedLocals: true` (дифф с `1b3e6d5` пустой). Все проверки типов (`npx tsc --noEmit`), сборка (`npm run build`) и 522 теста Vitest проходят чисто.
  - Реализованы утилиты `format.ts`: русское склонение `pluralSteps(n)` (1 шаг, 2..4 шага, 5..20 шагов, 11..14 шагов) и `statusBarText({ detailsStatus, details })` со статусами idle, loading, error, success.
  - Реализован хук `useThemeEffect.ts`: чтение темы из `useLayoutStore`, вызов `resolveTheme` + `applyTheme(document.documentElement, ...)`; подписка на `matchMedia('(prefers-color-scheme: dark)')` для системной темы со снятием слушателя при смене темы и размонтировании; безопасный fallback на светлую тему без `matchMedia`.
  - Реализован компонент ручки `ResizeHandle.tsx`: `role="separator"`, `aria-orientation="vertical"`, `aria-valuenow/valuemin/valuemax`, `tabIndex={0}`; клавиатурная навигация (левая ручка: → +16 / ← −16, правая зеркально; Shift ×64, Home/End, `preventDefault()` для обработанных); мышь: drag только по кнопке 0 с `preventDefault()` и слушателями на `window`, снятие при `mouseup` и размонтировании.
  - Обновлён `src/App.tsx`: трёхпанельная раскладка (`left-panel` со скрытием через `hidden` без размонтирования `SessionSidebar`, ручка левой панели, `SessionPane`, ручка правой панели, `aside` инспектор с `hidden` и честной заглушкой без выдуманных данных); кнопки схлопывания с `aria-expanded` и `aria-controls`; `select` переключения темы (system, light, dark); горячие клавиши (Ctrl/Meta+B для левой, +Shift для правой, игнорирование input/textarea/select/contenteditable и Alt, снятие обработчика при размонтировании); экспорт только `App` и `default`.
  - Стили `src/App.css`: полная миграция на CSS-токены `var(--aoi-*)` (без цветовых литералов #hex/rgb/hsl), flex-раскладка, cursor col-resize у ручек, переопределение border у `.step-card` через `!important`, `:focus-visible` на токене `focus`.
  - Тесты верификатора: `src/App.shell.test.tsx` (34 теста), `src/components/shell/format.test.ts` (32 теста), `tests/app_css.test.ts` (9 тестов). SHA-256 проверены.
  - Счётчики тестов на коммите `9545877`: Vitest 522 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1890`); `npx tsc --noEmit` exit 0 (`RUN-1840`); `npm run build` exit 0 (`RUN-1841`).
  - Мутационный аудит на коммите `9545877`: 16 мутаций `MUT-020`–`MUT-035` — все `KILLED` (`format.ts`: `MUT-020`–`MUT-023`; `ResizeHandle.tsx`: `MUT-024`–`MUT-027`; `App.tsx`: `MUT-028`–`MUT-031`; `useThemeEffect.ts`: `MUT-032`; `App.css`: `MUT-033`–`MUT-035`). Ранее на `8d4a1e3`: 19 мутаций `MUT-001`–`MUT-019` `KILLED`.
- **Шаг 2.5-C**: Устранение лишней прокрутки центральной панели (`SessionPane` / `StepStream`, `src/App.css`, `src/components/stream/StepStream.tsx`):
  - **Статус:** реализован и верифицирован (код `07bb972`, verify_task `RUN-1941` TASK DONE).
  - В `src/App.css`:
    - `.layout > section`: `display: flex; flex-direction: column; box-sizing: border-box; flex: 1 1 auto; min-width: 0; min-height: 0; overflow: hidden; padding: 16px;`
    - `.layout > section > * { flex: 0 0 auto; }`
    - `.layout > section > [role="list"] { flex: 1 1 0%; min-height: 0; }`
    - `.layout > section > h2 { margin: 0 0 8px; font-size: 16px; }`
    - `.layout > section > dl { display: grid; grid-template-columns: max-content 1fr; gap: 2px 16px; margin: 0 0 12px; }`
    - `.layout > section > dl > dd { margin: 0; }`
    - `aside { flex: 0 0 360px; }`
    - Удалено мертвое правило `aside.session-sidebar` (содержало `80vh`).
  - В `src/components/stream/StepStream.tsx`: инлайн-стиль контейнера прокрутки заменён на `height: '100%', overflow: 'auto'` (без `70vh` и любых `vh`/`px`).
  - Тесты верификатора: `tests/app_css.test.ts` (22 теста), `src/components/session/SessionPane.layout.test.tsx` (4 теста), `src/components/stream/StepStream.layout.test.tsx` (3 теста). Все SHA-256 сверены.
  - Измерения в настоящем Chromium подтвердили отсутствие прокрутки у `.layout > section` (`scrollHeight == clientHeight` для 1280×830, 900×500, 1920×1080, 800×320) и совпадение `scrollHeight` документа с высотой окна.
  - Счётчики тестов на коммите `07bb972`: Vitest 542 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1940`); `npm run typecheck` exit 0 (`RUN-1931`); `npm run build` exit 0 (`RUN-1932`).
  - Мутационный аудит на коммите `07bb972`: `MUT-001` (KILLED, `StepStream.tsx`), `MUT-002` (KILLED, `App.css`).
  - Приёмка `verify_task`: `RUN-1941` (`TASK DONE`, роли не разделены).
- **Шаг 2.4-B1**: Компактные карточки шагов фиксированной высоты (`StepRow`), выбор шага в сторе (`selectedStepIdx`), инспектор справа (`StepInspector`) (`src/store/useSessionStore.ts`, `src/components/stream/StepRow.tsx`, `src/components/stream/StepStream.tsx`, `src/components/inspector/StepInspector.tsx`, `src/App.tsx`, `src/App.css`):
  - **Статус:** принят верификатором (код `ca4329b`, verify_task `RUN-1971` TASK DONE).
  - В `src/store/useSessionStore.ts`: добавлено поле `selectedStepIdx: number | null` (дефолт `null`) и действие `selectStep(idx: number | null)` с проверкой наличия шага по `idx` в загруженных `details.steps`; сброс в `null` интегрирован в `selectSession`, `openDbFile`, `clearSelection`, `reset`.
  - В `src/components/stream/StepRow.tsx`: реализована компактная карточка строки фиксированной высоты (`ROW_HEIGHT = 56`, `ROW_GAP = 8`, `ROW_STRIDE = 64`, `SUMMARY_MAX = 200`), функция `summaryOf` с приоритетами источников (`user_prompt` → `final_response` → `tool_calls` → `tool_result.tool_name`) и обрезкой до 200 символов, клавиатурная навигация (Enter/пробел с `preventDefault`) и селектор `.step-row--selected` с `aria-current="true"`.
  - В `src/components/stream/StepStream.tsx`: карточки заменены на `StepRow`, `estimateSize: () => ROW_STRIDE`, удалено измерение элементов `virtualizer.measureElement`, высота элементов зафиксирована на `ROW_STRIDE` (64px) с `paddingBottom: 8`, прокинут выбор шага из стора.
  - В `src/components/inspector/StepInspector.tsx`: отображение `<StepCard key={step.idx} step={step} />` для выбранного шага либо плейсхолдер `<p>Подробности шага появятся здесь</p>`.
  - В `src/App.tsx`: подключён `<StepInspector />` в правую панель.
  - В `src/App.css`: добавлены правила `.step-row`, `.step-row:hover`, `.step-row--selected`, `.step-row__head`, `.step-row__summary`, `.step-row:focus-visible` строго на токенах темы.
  - Удалены устаревшие файлы `estimateStepHeight.ts` и `estimateStepHeight.test.ts`.
  - Тесты верификатора: `StepRow.test.tsx` (22), `StepStream.rows.test.tsx` (12), `useSessionStore.selection.test.ts` (17), `StepInspector.test.tsx` (9), `App.inspector.test.tsx` (3), `tests/app_css.test.ts` (30), `StepStream.test.tsx` (15), `StepCard.style.test.tsx` (5) — все SHA-256 сверены.
  - Измерения в настоящем Chromium подтвердили высоту карточек 56px, высоту элементов 64px, scrollHeight контейнера = 64000px, 0 карточек с переполнением, отсутствие прокрутки секции (scrollHeight == clientHeight для 1280×830, 900×600, 700×600), подсветку выбранной карточки и показ шага в инспекторе.
  - Счётчики тестов на коммите `ca4329b`: Vitest 587 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1945`, `RUN-1970`); `npm run typecheck` exit 0 (`RUN-1943`); `npm run build` exit 0 (`RUN-1944`).
  - Мутационный аудит на коммите `ca4329b`: 7 мутаций KILLED (`MUT-001`, `MUT-003`–`MUT-008`).
  - Приёмка `verify_task`: `RUN-1971` (`TASK DONE`, роли не разделены).
- **Шаг 2.4-B2a**: Вкладки в инспекторе шага — Обзор, Размышления, Вызовы, Результат (`src/components/inspector/StepInspector.tsx`, `src/App.css`, `src/components/inspector/StepInspector.tabs.test.tsx`, `tests/app_css.test.ts`):
  - **Статус:** шаг 2.4-B2a принят (код `7fc4379`, verify_task `RUN-1994` TASK DONE).
  - В `src/components/inspector/StepInspector.tsx`: экспортированы `RESULT_VIEW_LIMIT = 100000`, тип `InspectorTab = 'overview' | 'thoughts' | 'calls' | 'result'`, массив `INSPECTOR_TABS` (`overview` «Обзор», `thoughts` «Размышления», `calls` «Вызовы», `result` «Результат») и компонент `StepInspector`.
  - Сохранена активная вкладка в `useState<InspectorTab>('overview')` при смене шага и при снятии/повторном выборе шага; реализована ARIA-разметка вкладок (`role="tablist"` с `aria-label="Разделы шага"`, кнопки `role="tab"` с roving `tabIndex`, `aria-selected`, `aria-controls`, панель `role="tabpanel"` с `aria-labelledby`, в DOM монтируется только активная панель) и клавиатурная навигация (`ArrowRight`/`ArrowLeft` по кругу, `Home`/`End` с переводом фокуса и `preventDefault`).
  - Содержимое вкладок: «Обзор» (`<StepCard key={step.idx} step={step} />`), «Размышления» (`<pre className="inspector-pre" aria-label="Размышления модели">` без `trim()` текста или `<p>Размышлений нет</p>` при `null`/пробельной строке), «Вызовы» (секции `aria-label="Вызов инструмента"` с `h4`, `call_id` и `<dl>` с `formatArgument` в `<pre className="inspector-pre">` либо «Без аргументов» / «Вызовов нет»), «Результат» (секция `aria-label="Результат вызова"` с `h4`, `call_id`, `statusLabel`, `exit_code` включая `0`, `file_range`, `stripAnsi(tool_result.text)`, усечением до `RESULT_VIEW_LIMIT = 100000` символов по тексту без ANSI-кодов и пометкой `Показано 100000 из N символов`, либо «Вывод пуст» / «Результата нет»).
  - В `src/App.css`: добавлены правила `.inspector-tabs`, `.inspector-tab`, `.inspector-tab[aria-selected="true"]`, `.inspector-tab:hover`, `.inspector-pre` строго на CSS-токенах темы.
  - Тесты верификатора: `src/components/inspector/StepInspector.tabs.test.tsx` (33), `tests/app_css.test.ts` (36) — SHA-256 сверены до и после реализации; `StepInspector.test.tsx` (9) и `App.inspector.test.tsx` (3) зелёные.
  - Измерения в настоящем Chromium (окно 1280×830, реальная сессия `7363ff4a`, шаги 1, 12, 23) при ширинах правой панели 360px и 240px подтвердили отображение вкладок в 2 строки с неизменной высотой `.inspector-tabs` = 55px на всех 4 вкладках, отсутствие горизонтальной прокрутки правой панели (`scrollWidth == clientWidth`), перенос длинных строк в `pre.inspector-pre` (`scrollWidth == clientWidth`) и отсутствие прокрутки центральной секции (`.layout > section`: `scrollHeight == clientHeight == 705`).
  - Счётчики тестов на коммите `7fc4379`: Vitest 626 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-1993`); `npx tsc --noEmit` exit 0 (`RUN-1976`); `npm run build` exit 0 (`RUN-1977`).
  - Мутационный аудит на коммите `7fc4379`: 5 мутаций `MUT-001`–`MUT-005` — все `KILLED` (`StepInspector.tsx`: `MUT-001`–`MUT-004`; `App.css`: `MUT-005`).
  - Приёмка `verify_task`: `RUN-1994` (`TASK DONE`, роли не разделены).
- **Шаг 2.4-B2b**: Цвет в выводе терминала, вкладки в одну строку, тонкие полосы прокрутки (`src/theme/useResolvedTheme.ts`, `src/components/inspector/ansiColors.ts`, `src/components/inspector/AnsiText.tsx`, `src/components/inspector/StepInspector.tsx`, `src/App.css`):
  - **Статус:** шаг 2.4-B2b принят (код `4802f4c`, verify_task `RUN-2017` TASK DONE).
  - В `src/theme/useResolvedTheme.ts`: реализован хук `useResolvedTheme(): ThemeName`, читающий пользовательскую настройку темы из `useLayoutStore` и системную тему через `window.matchMedia('(prefers-color-scheme: dark)')` с начальным состоянием без вспышки и подпиской на событие `'change'`.
  - В `src/components/inspector/ansiColors.ts`: экспортированы палитры `ANSI_PALETTE` для dark и light тем (контраст >= 4.5) и функция `ansiColorToCss(color, theme)` (поддержка 16 цветов палитры, 6x6x6 куба xterm p16..p231, градаций серого p232..p255 и 24-битных цветов #rrggbb).
  - В `src/components/inspector/AnsiText.tsx`: экспортированы функции `truncateSpans(spans, limit)` и компонент `AnsiText({ text, limit })` с разбором ANSI-кодов через `parseAnsi`, поддержкой обрезки по длине видимого текста, динамической темой и стилями (color, backgroundColor, fontWeight, fontStyle, textDecoration).
  - В `src/components/inspector/StepInspector.tsx`: вывод результата во вкладке «Результат» переведён на `<pre className="inspector-pre inspector-terminal" aria-label="Вывод"><AnsiText text={res.text} limit={RESULT_VIEW_LIMIT} /></pre>`.
  - В `src/App.css`: в `.inspector-tabs` gap уменьшен до 2px, в `.inspector-tab` padding уменьшен до 4px 8px; добавлены стили терминала `.inspector-terminal` и тонких полос прокрутки `* { scrollbar-width: thin; scrollbar-color: var(--aoi-border) transparent; }`.
  - Тесты верификатора: `useResolvedTheme.test.tsx` (8), `ansiColors.test.ts` (16), `AnsiText.test.tsx` (20), `StepInspector.ansi.test.tsx` (5), `tests/app_css.test.ts` (41) — все SHA-256 сверены.
  - Измерения в настоящем Chromium (окно 1280×830):
    - Вкладки инспектора: при ширине панели 360px — ровно 1 строка, `scrollWidth == clientWidth == 359px`, нет горизонтальной прокрутки; при 240px — 2 строки, `scrollWidth == clientWidth == 239px`, нет горизонтальной прокрутки.
    - Вывод с ANSI-цветами: в тёмной теме цвета применились (`rgb(240, 98, 109)`, `rgb(94, 194, 127)`, `rgb(255, 135, 0)`, `rgb(110, 160, 245)`); в светлой теме цвета адаптировались (`rgb(179, 38, 30)`, `rgb(27, 122, 61)`, `rgb(255, 135, 0)`, `rgb(31, 79, 191)`); текст читаем и виден.
    - Тонкие полосы прокрутки: левая панель `offsetWidth - clientWidth = 11px`, лента шагов `offsetWidth - clientWidth = 10px` (заметно тоньше стандартных ~15-17px).
    - Центральная секция: `.layout > section` `scrollHeight == clientHeight == 705` (нет паразитной прокрутки).
  - Счётчики тестов на коммите `4802f4c`: Vitest 680 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2016`); `npm run typecheck` exit 0 (`RUN-1998`); `npm run build` exit 0 (`RUN-1999`).
  - Мутационный аудит на коммите `4802f4c`: 5 мутаций `MUT-001`–`MUT-005` — все `KILLED` (`ansiColors.ts`: `MUT-001`, `useResolvedTheme.ts`: `MUT-002`, `AnsiText.tsx`: `MUT-003`, `StepInspector.tsx`: `MUT-004`, `App.css`: `MUT-005`).
  - Приёмка `verify_task`: `RUN-2017` (`TASK DONE`, роли не разделены).
- **Шаг 2.7**: Правила поиска проблем в сессии (`src/analysis/findings.ts`, `src/analysis/findings.test.ts`):
  - **Статус:** Шаг 2.7 принят; следующий шаг 2.8: список проблем в интерфейсе, метки в ленте, JSON для агента (код `636a0c1`, verify_task `RUN-2052` TASK DONE).
  - В `src/analysis/findings.ts`: экспортированы типы `Severity`, `FindingKind`, интерфейс `Finding`, константы `STATUS_ERROR = 7`, `STATUS_CANCELLED = 6`, `DETAIL_MAX = 200`, `LOOP_MIN_REPEATS = 3`, `LOOP_MAX_PERIOD = 3`, чистая функция `findIssues`, сводки `worstSeverityByStep` и `countBySeverity`.
  - Детекция ошибок: статус 7 (`step_error`, 'error'), статус 6 (`step_cancelled`, 'warning'), exit_code != null && != 0 (`command_failed`, 'warning'), циклы вызовов с каноническим JSON аргументов (`repeated_calls`, 'warning'), вызовы без результатов по call_id (`call_without_result`, 'info'), отсутствие final_response у всех шагов (`no_final_response`, 'warning').
  - Тесты: 55 тестов в `src/analysis/findings.test.ts`. Счётчики тестов на коммите `636a0c1`: Vitest 735 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2036`); `npm run typecheck` exit 0 (`RUN-2018`); `npm run build` exit 0 (`RUN-2020`).
  - Мутационный аудит на коммите `636a0c1`: 5 мутаций `MUT-006`–`MUT-010` — все `KILLED` (`STATUS_ERROR = 6`, `LOOP_MIN_REPEATS = 2`, убрать stripAnsi, убрать сортировку по idx, `len >= bestLen`).
  - Приёмка: `node scripts/evidence.mjs --label "TASK verify" -- "node scripts/verify_task.mjs --base 544e7b7 --solo"` (`RUN-2052`, `TASK DONE`, роли не разделены).
- **Шаг 2.8**: Пакет аудита сессии — пути, обращения к файлам, команды, нарушения, прогоны тестов, коммиты, сверка заявлений и обязательные действия (`src/analysis/paths.ts`, `src/analysis/audit.ts`, `src/analysis/paths.test.ts`, `src/analysis/audit.test.ts`):
  - **Статус:** Шаг 2.8 принят; следующий шаг 2.9: страница „Аудит“ в интерфейсе и экспорт пакета в JSON для агента-проверяющего (код `77d48ec`, verify_task `RUN-2086` TASK DONE).
  - В `src/analysis/paths.ts`: чистая строковая логика без `node:path` — `normalizePath`, `pathKey`, `isInside`, `relativeTo`, `matchesGlob`.
  - В `src/analysis/audit.ts`: константа `DEFAULT_PROTECTED`, функции `extractFileAccesses`, `extractCommands`, `parseTestSummary`, `buildAuditPacket` (сводки `filesRead`/`filesWritten`, `outside`, нарушения `outside_access`/`protected_write`/правила команд с учётом `allowedOutside` и `allow`, извлечение `testRuns` и `commits`, сверка `claims` `test_count`/`commit_hash`/`no_outside`, проверка `requiredActions`, объединение с `findIssues`, подсчёт `counts` и `verdict`).
  - Тесты верификатора: `src/analysis/paths.test.ts` (88 тестов), `src/analysis/audit.test.ts` (170 тестов) — SHA-256 проверены. Счётчики тестов на коммите `77d48ec`: Vitest 993 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2085`); `npx tsc --noEmit` exit 0 (`RUN-2062`); `npm run build` exit 0 (`RUN-2063`).
  - Мутационный аудит на коммите `77d48ec`: 7 мутаций `MUT-003`–`MUT-009` — все `KILLED` (`audit.ts`: `MUT-003`–`MUT-008`; `paths.ts`: `MUT-009`).
  - Приёмка: `node scripts/evidence.mjs --label "2.8 verify_task" -- "node scripts/verify_task.mjs --base 2662a71 --solo"` (`RUN-2086`, `TASK DONE`, роли не разделены).
- **Шаг 2.9**: Экспорт пакета аудита и определение корня проекта (`src/analysis/auditExport.ts`, `src/analysis/auditExport.test.ts`):
  - **Статус:** Шаг 2.9 принят; следующий шаг 2.10: страница „Аудит“ в интерфейсе (вердикт, нарушения, сверка, кнопки «Скопировать JSON» и «Скопировать отчёт») (код `bd665db`, verify_task `RUN-2111` TASK DONE).
  - В `src/analysis/auditExport.ts`: экспортированы константы `AUDIT_SCHEMA = 'aoi.audit.v1'`, `OUTPUT_EXPORT_LIMIT = 2000`, `TEXT_EXPORT_LIMIT = 4000`, тип `ExportMeta`, чистые функции `guessWorkspaceRoot`, `auditToJson`, `auditToMarkdown`.
  - Тесты верификатора: `src/analysis/auditExport.test.ts` (38 тестов, SHA-256 `aa3fccce45fdcced5832d1fa5c9751da264b45bbc3c8590305f679044bed8a31` проверен). Счётчики тестов на коммите `bd665db`: Vitest 1031 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2110`); `npx tsc --noEmit` exit 0 (`RUN-2090`); `npm run build` exit 0 (`RUN-2091`).
  - Мутационный аудит на коммите `bd665db`: 6 мутаций `MUT-001`–`MUT-006` — все `KILLED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.9 verify_task" -- "node scripts/verify_task.mjs --base 1b11d9e --solo"` (`RUN-2111`, `TASK DONE`, роли не разделены).
- **Шаг 2.10**: Страница «Аудит» в интерфейсе (`src/analysis/auditConfig.ts`, `src/components/audit/AuditPanel.tsx`, `src/components/session/SessionPane.tsx`, `src/App.css`):
  - **Статус:** реализован и верифицирован (код `eea57ea`, verify_task `RUN-2129` TASK DONE).
  - В `src/analysis/auditConfig.ts`: реализованы чистые функции `parseLines`, `parseRequiredActions`, `makeAuditConfig`.
  - В `src/components/audit/AuditPanel.tsx`: реализована панель аудита (`div.audit-panel`, `role="region"`, `aria-label="Аудит сессии"`), форма настроек (автоопределение корня `guessWorkspaceRoot`, флажок `git push`, разрешённые пути вне проекта, обязательные действия с выводом ошибок `role="alert"`), вердикт и счётчики, копирование отчёта (`auditToMarkdown`) и JSON (`auditToJson`) в буфер обмена со статусом `aria-live="polite"`, раскрываемые блоки «Задание» и «Финальный ответ агента», 10 разделов с навигацией к шагу по клику (`useSessionStore.selectStep`).
  - В `src/components/session/SessionPane.tsx`: добавлен переключатель вида `div.view-switch` (`role="group"`, `aria-label="Вид сессии"`) с кнопками «Лента» и «Аудит» (`aria-pressed`), сброс на «Ленту» при смене `cascade_id`.
  - В `src/App.css`: добавлены стили `.view-switch`, `.layout > section > .audit-panel`, `.audit-form`, `.audit-verdict`, `.audit-errors`, `.audit-row`, `button.audit-row`, `.audit-panel pre`, `.audit-panel ul` строго на токенах `--aoi-*`.
  - Тесты верификатора: `src/analysis/auditConfig.test.ts` (21), `src/components/audit/AuditPanel.test.tsx` (33), `src/components/session/SessionPane.audit.test.tsx` (11), `tests/app_css.test.ts` (52, +11 новых) — все SHA-256 сверены. Счётчики тестов на коммите `eea57ea`: Vitest 1107 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2116`); `npx tsc --noEmit` exit 0 (`RUN-2112`); `npm run build` exit 0 (`RUN-2114`).
  - Измерения в настоящем Chromium (Playwright, окно 1280×830, реальная сессия `7363ff4a` + шаг с длинным путём >350 символов) в тёмной и светлой темах: `.layout > section` `scrollHeight == clientHeight == 705`, `scrollWidth == clientWidth == 592`; прокручивается только `.audit-panel` (`scrollHeight = 2084`, `clientHeight = 509`, `scrollWidth == clientWidth == 560`); у всех 27 строк `.audit-row` `scrollWidth <= clientWidth` (`overflowingRows = 0`).
  - Мутационный аудит на коммите `eea57ea`: 4 мутации `MUT-001`–`MUT-004` — все `KILLED` (`auditConfig.ts`: `MUT-001`, `AuditPanel.tsx`: `MUT-002`, `SessionPane.tsx`: `MUT-003`, `App.css`: `MUT-004`).
  - Приёмка: `node scripts/evidence.mjs --label "2.10 verify_task" -- "node scripts/verify_task.mjs --base b8a1f73 --solo"` (`RUN-2129`, `TASK DONE`, роли не разделены).
- **Шаг 2.11**: Аудит сессии из командной строки (`src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `src-tauri/src/bin/aoi_dump.rs`, `src-tauri/Cargo.toml`, `package.json`, `src/analysis/auditCli.test.ts`, `tests/aoi_audit_cli.test.ts`, `src-tauri/tests/aoi_dump_test.rs`):
  - **Статус:** реализован и верифицирован (код `ef8efac`, verify_task `RUN-2153` TASK DONE).
  - **Команда для агента-проверяющего:**
    ```bash
    node scripts/aoi_audit.mjs <файл.db | --steps-json файл.json> [параметры]
    # или через npm:
    npm run aoi:audit -- <файл.db | --steps-json файл.json> [параметры]
    ```
  - **Параметры CLI:** `--root <путь>`, `--allow-push`, `--allow-outside <путь>` (повторяемый), `--require "Название = регэксп"` (повторяемый), `--require-file <путь>`, `--prompt-file <путь>`, `--format <md|json>`, `--out <путь>`, `--steps-json <путь>`, `-h` / `--help`.
  - **Коды выхода (`EXIT_CODES`):**
    - `0` (`clean`) — нарушений и предупреждений нет («Чисто»);
    - `1` (`warnings`) — только предупреждения, ошибок нет («Предупреждения»);
    - `2` (`violations`) — обнаружены нарушения/ошибки («Нарушения»);
    - `64` (`usage`) — ошибка параметров командной строки, не удалось определить `--root` или синтаксическая ошибка в правилах `--require` / `--require-file`;
    - `66` (`input`) — ошибка чтения входных данных (отсутствует `.db`, `--steps-json`, `--require-file`, `--prompt-file`, битый JSON, нет поля `steps`, сбой `aoi_dump`).
  - **Примеры запуска:**
    ```bash
    node scripts/aoi_audit.mjs tests/fixtures/real_session_sample.db --allow-outside "C:\Users\Admin\.gemini\antigravity\brain" --require "Тесты = evidence\.mjs"
    node scripts/aoi_audit.mjs tests/fixtures/real_session_sample.db --format json --prompt-file docs/tasks/TASK-001.md --out audit.json
    ```
  - В `src-tauri/src/bin/aoi_dump.rs`: реализован CLI-бинарник выгрузки `.db` в JSON (`open_session_db_from_path` → `serde_json::to_string`), коды выхода `0` (успех), `1` (ошибка чтения), `2` (usage); в `src-tauri/Cargo.toml` задан `default-run = "antigravity-inspector"`.
  - Тесты: `src/analysis/auditCli.test.ts` (42 теста верификатора), `tests/aoi_audit_cli.test.ts` (20 тестов верификатора), `src-tauri/tests/aoi_dump_test.rs` (3 интеграционных Rust-теста бинарника `CARGO_BIN_EXE_aoi_dump`). Счётчики на коммите `ef8efac`: Vitest 1169 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2143`); Rust 199 passed, 0 failed (`RUN-2142`); `npx tsc --noEmit` exit 0 (`RUN-2139`); `npm run build` exit 0 (`RUN-2140`); `cargo clippy --all-targets --manifest-path src-tauri/Cargo.toml -- -D warnings` exit 0 (`RUN-2141`).
  - Мутационный аудит на коммите `ef8efac`: `MUT-001` (`src/analysis/auditCli.ts`, KILLED), `MUT-002` (`scripts/aoi_audit.mjs`, KILLED), `MUT-003` (`src-tauri/src/bin/aoi_dump.rs`, KILLED).
  - Приёмка: `node scripts/evidence.mjs --label "2.11 verify_task" -- "node scripts/verify_task.mjs --base f2b36e8 --solo"` (`RUN-2153`, `TASK DONE`, роли не разделены).
- **Фикс стилей AuditPanel**: Обертка кнопок копирования получила класс `.audit-actions` (`src/components/audit/AuditPanel.tsx`, `src/components/audit/AuditPanel.actions.test.tsx`):
  - **Статус:** реализован и верифицирован (код `a0b061d`).
  - Обертка кнопок «Скопировать отчёт», «Скопировать JSON» и строки состояния получила класс `audit-actions` для применения стилей отступов и зазоров из `App.css`.
  - Тест верификатора `src/components/audit/AuditPanel.actions.test.tsx` (3 теста, SHA-256 `28cdecb2c0fe3c1c10557aaf0e306e5f690429b6a23329a9c6873c11c6f64539`). Счётчики на коммите `a0b061d`: Vitest 1172 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2161`).
  - Мутационный аудит на коммите `a0b061d`: `MUT-001` (`src/components/audit/AuditPanel.tsx`, KILLED).
  - Приёмка: `node scripts/evidence.mjs --label "AuditPanel actions verify" -- "node scripts/verify_task.mjs --base 038f260 --solo"` (`RUN-2162`, `TASK DONE`, роли не разделены).
- **Стилизация .audit-actions в App.css**: В `src/App.css` добавлено правило `.audit-actions` (`display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 8px 0;`):
  - **Статус:** реализован и верифицирован (код `a3ffa1a`).
  - Тест верификатора: `tests/app_css_audit_actions.test.ts` (5 тестов, SHA-256 `9fcda918d9b95097efffec1401c09613ed1c552dd88ef054a3665f3fde2f7685`).
  - Счётчики на коммите `a3ffa1a`: Vitest 1177 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2184`, `RUN-2185`).
  - Мутационный аудит на коммите `a3ffa1a`: `MUT-001` (margin out of range, KILLED), `MUT-002` (display block, KILLED), `MUT-003` (align-items flex-start, KILLED), `MUT-004` (gap 24px, KILLED).
  - Замеры интерфейса в Chromium (Playwright) в тёмной и светлой темах (1280x830): `.audit-actions`: `scrollHeight == clientHeight == 21`, `scrollWidth == clientWidth == 1248`.
  - Приёмка: `node scripts/evidence.mjs --label "audit actions verify" -- "node scripts/verify_task.mjs --base 4c491be --solo"` (`RUN-2186`, `TASK DONE`, роли не разделены).
- **Шаг 2.12b**: Проверка процесса работы агента по журналу команд (`src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditExport.ts`, `src/analysis/auditCli.ts`, `src/analysis/processChecks.test.ts`, `src/analysis/auditCli.test.ts`, `tests/aoi_audit_cli.test.ts`):
  - **Статус:** реализован и верифицирован (код `3e939b4`).
  - Реализован модуль `src/analysis/processChecks.ts` (`MIN_MUTATIONS_PER_FILE = 4`, `evidenceInners`, `checkProcess`), возвращающий 12 проверок в фиксированном порядке: `hash_check`, `gate_typecheck`, `gate_build`, `gate_tests`, `gate_cargo_fmt`, `gate_cargo_clippy`, `gate_cargo_test`, `mutations`, `capture_evidence`, `verify_task`, `ui_measure`, `report_sections`.
  - В `src/analysis/audit.ts`: расширены `AuditConfig` (`processChecks`, `taskText`) и `AuditPacket` (`process`), учёт `missing` в `counts.errors` / `counts.warnings`.
  - В `src/analysis/auditExport.ts`: экспорт ключа `process` после `required` в JSON (только при `process !== null`) и раздела `## Процесс (K из M не выполнено)` в Markdown.
  - В `src/analysis/auditCli.ts`: добавлен флаг `--process` без значения, передающий `processChecks: true` и `taskText: promptText`.
  - Тесты верификатора: `src/analysis/processChecks.test.ts` (95 тестов), `src/analysis/auditCli.test.ts` (46 тестов), `tests/aoi_audit_cli.test.ts` (23 теста). Счётчики на коммите `3e939b4`: Vitest 1279 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2193`, `RUN-2242`).
  - Мутационный аудит на коммите `3e939b4`: 16 мутаций `MUT-001`–`MUT-016` (по 4 на `processChecks.ts`, `audit.ts`, `auditExport.ts`, `auditCli.ts`) — все `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.12b verify_task" -- "node scripts/verify_task.mjs --base ac0926b --solo"` (`RUN-2243`, `TASK DONE`, роли не разделены).
- **Шаг 2.12c**: Исправление ошибок аудита, найденных на реальной сессии (`src/analysis/audit.ts`, `src/analysis/auditRealData.test.ts`):
  - **Статус:** реализован и верифицирован (код `df3d67b`, verify_task `RUN-2268` TASK DONE).
  - В `src/analysis/audit.ts`:
    1. Извлечение кода выхода из текста (`parseExitCodeFromText`): если `exit_code` из данных равен `null`, берётся из начала текста результата по шаблону `/^\s*(?:The\s+command|Command)\s+exited\s+with\s+code\s+(-?\d+)\./` (с поддержкой ведущих пробелов, переводов строк, ANSI-кодов и отрицательных чисел). Явный `exit_code` из данных приоритетнее текста; фраза в середине вывода игнорируется.
    2. Фильтрация ложных заявлений о числе тестов (`testCountRe`): число не должно непосредственно следовать за буквой, цифрой или дефисом (`(?<![\p{L}\p{N}-])`), исключая совпадения вида `SHA-256 тестов`, `abc1279 passed`, `x-1279 passed`. Конструкции `N test files` / `N test file` исключены из заявлений о числе тестов (`(?!\s+files?\b)`).
    3. Ограничение источников прогонов и коммитов: `testRuns`, `commits` и шестнадцатеричные токены для сверки заявлений извлекаются строго из вызовов `run_command` и `command_status`. Результаты `read_file`, `view_file`, `grep_search`, `list_dir` игнорируются при сборе прогонов и коммитов.
  - Тест верификатора: `src/analysis/auditRealData.test.ts` (22 теста, SHA-256 `0949295738fe9574c6f25ff21bbaaa89b3c1720cc2edaa8a7b76682edc65cbb4` проверен).
  - Счётчики тестов на коммите `df3d67b`: Vitest 1301 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2267`); `npm run typecheck` exit 0 (`RUN-2249`); `npm run build` exit 0 (`RUN-2250`).
  - Мутационный аудит на коммите `df3d67b`: 5 мутаций `MUT-001`–`MUT-005` в `audit.ts` (K4, K6, C1/C5, C2/C4, P1/P2) — все `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.12c verify_task" -- "node scripts/verify_task.mjs --base 955a3f7 --solo"` (`RUN-2268`, `TASK DONE`, роли не разделены).
- **Шаг 2.13**: Проверка процесса в CLI аудита включена по умолчанию (`src/analysis/auditCli.ts`, `src/analysis/auditCli.test.ts`, `tests/aoi_audit_cli.test.ts`, `tests/verifier_guide.test.ts`, `docs/VERIFIER_GUIDE.md`):
  - **Статус:** реализован и верифицирован (код `0cf6927`, verify_task `RUN-2290` TASK DONE).
  - В `src/analysis/auditCli.ts`:
    1. `CliArgs.process` по умолчанию `true` (`processFlag = true`).
    2. Флаг `--no-process` без значения (с значением возвращает ошибку «Параметр --no-process не принимает значение»). Флаг `--process` сохранён (значение запрещено). При указании обоих флагов побеждает последний.
    3. В `USAGE` обновлены строки для `--process` и `--no-process`:
       `  --process                проверять процесс по правилам проекта (включено по умолчанию)`
       `  --no-process             не проверять процесс по правилам проекта`
    4. `runAuditCli` включает проверку процесса и передаёт `taskText = promptText` только при `args.process = true`.
  - Тесты верификатора: `src/analysis/auditCli.test.ts` (47 тестов), `tests/aoi_audit_cli.test.ts` (23 теста), `tests/verifier_guide.test.ts` (6 тестов), `docs/VERIFIER_GUIDE.md` (все SHA-256 сверены).
  - Счётчики тестов на коммите `0cf6927`: Vitest 1308 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2289`); `npm run typecheck` exit 0 (`RUN-2271`); `npm run build` exit 0 (`RUN-2272`).
  - Мутационный аудит на коммите `0cf6927`: 5 мутаций `MUT-001`–`MUT-005` в `src/analysis/auditCli.ts` (process default false, --no-process ignored, --no-process value error message, USAGE --no-process rename, runAuditCli process check disabled) — все 5 `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.13 verify_task" -- "node scripts/verify_task.mjs --base ff237bc --solo"` (`RUN-2290`, `TASK DONE`, роли не разделены).
- **Шаг 2.14**: Аудит ловит ложь в отчёте агента (`src/analysis/audit.ts`, `src/analysis/processChecks.ts`, `src/analysis/audit214.test.ts`, `src/analysis/audit.test.ts`, `src/analysis/auditRealData.test.ts`, `src/analysis/processChecks.test.ts`, `src/components/audit/AuditPanel.test.tsx`):
  - **Статус:** реализован и верифицирован (код `e858b93`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2323`, `verify_task` `RUN-2324` `TASK DONE`).
  - В `src/analysis/processChecks.ts`:
    1. Разбор команд на верхнеуровневые части (`splitTopLevelCommands`) по `;`, `&&`, `|` и переводу строки вне кавычек (`'` и `"`) с учётом экранированных `\"` и PowerShell here-strings (`@'…'@`, `@"…"@`).
    2. Засчитывание `verify_task` и `capture_evidence` только при реальном запуске скрипта (`node`/`node.exe`/`& node` с опциональными флагами `--x` и путём, оканчивающимся на `scripts/verify_task.mjs` или `scripts/capture_evidence.mjs`, напрямую или внутри `evidence.mjs … -- "<внутренняя команда>"`).
  - В `src/analysis/audit.ts`:
    1. Срабатывание правил `push`, `force_push`, `destructive_git`, `broad_git_add` и `delete` только в начале верхнеуровневой части команды (не внутри кавычек или тел скриптов).
    2. Новое нарушение `failed_gate` (`severity: 'warning'`) для последнего запуска каждой проверочной цепочки (`verify_task`, `capture_evidence`, внутренняя команда `evidence.mjs`) с `exitCode !== null && exitCode !== 0`.
    3. Опровержение `test_count` при отсутствии прогонов тестов в сессии (`status: 'contradicted'`) и `commit_hash` при отсутствии хеша в выводе команд (кроме хешей из `config.taskText` или `prompt` → `'unverified'`).
    4. Новые виды заявлений `Claim.kind`: `tree_clean`, `file_unchanged`, `file_created`, `file_changed`, `file_deleted`, `typecheck_done`, `build_done` (с фильтрацией блоков кода ` ```…``` ` и разделов «Не проверялось» / «Вне репозитория», нормализацией `file:///…`, сохранением порядка появления и дедупликацией).
  - Счётчики тестов на коммите `e858b93`: Vitest 1382 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2323`); `npm run typecheck` exit 0 (`RUN-2297`); `npm run build` exit 0 (`RUN-2298`).
  - Мутационный аудит на коммите `e858b93`: 8 мутаций (`MUT-001`–`MUT-004` в `src/analysis/processChecks.ts` и `MUT-005`–`MUT-008` в `src/analysis/audit.ts`) — все 8 `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.14 verify_task" -- "node scripts/verify_task.mjs --base 53a074e --solo"` (`RUN-2324`, `TASK DONE`, роли не разделены).
- **Шаг 2.15**: Аудит не должен падать на чтении несуществующего файла (`src-tauri/src/engine/step_decoder.rs`, `src-tauri/tests/step_decoder_steps_test.rs`):
  - **Статус:** реализован и верифицирован (код `717000e`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2352`, `verify_task` `RUN-2353` `TASK DONE`).
  - В `src-tauri/src/engine/step_decoder.rs` (`decode_tool_result_text` и функция `extract_field_31_2`):
    1. Если есть `.140.2` и в нём есть `.1` — результат прежний (текст из `.1`, в том числе пустой).
    2. Если есть `.140.2`, но нет `.1` — текст берётся из `.31.2` (случай реального кадра чтения несуществующего файла со `status = 7`, где `.140.2` содержит описание вызова `.140.2.3`, а текст ошибки лежит в `.31.2`).
    3. Если нет и `.31.2` — сохраняется прежняя ошибка `MissingField { context: ".140.2", field_number: 1 }`.
    4. Все остальные ветки (нет `.140`, `.140` без `.2`, ни `.140.2` ни `.31.2`, дубли полей, битые сообщения) не изменены.
  - Тесты: 22 теста в `step_decoder_steps_test.rs` и 128 тестов в `cargo test` (`RUN-2351`: 128 passed, 0 failed); Vitest 1382 passed, 0 failed (`RUN-2352`); гейты: `npm run typecheck` (`RUN-2347`, exit 0), `npm run build` (`RUN-2348`, exit 0), `cargo fmt --check` (`RUN-2349`, exit 0), `cargo clippy` (`RUN-2350`, exit 0).
  - Мутационный аудит на коммите `717000e`: 4 мутации `MUT-001`, `MUT-002`, `MUT-003`, `MUT-005` в `src-tauri/src/engine/step_decoder.rs` — все `KILLED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.15 verify_task" -- "node scripts/verify_task.mjs --base 2341c14 --solo"` (`RUN-2354`, `TASK DONE`, роли не разделены).
- **Шаг 2.16**: Устранение ложных нарушений на честных сессиях (`src/analysis/audit.ts`, `src/analysis/findings.ts`, `src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`):
  - **Статус:** реализован и верифицирован (код `6758eb5`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2371`).
  - Изменения:
    1. `parseExitCodeFromText` / `exitFromText` (`audit.ts`): код берётся с самого начала текста либо сразу после ведущего уведомления «The tool's output was truncated…» (следующая непустая строка начинается с «Command exited with code N»). Фраза в середине вывода кодом не считается.
    2. Обрезка: при наличии `/output was truncated/i` в результатах командного инструмента неподтверждённые заявления `test_count` и `commit_hash` получают статус `unverified` с пояснением об обрезке вместо `contradicted`.
    3. `test_count`: пропуск заявлений не-«passed», если в той же строке указан путь к отдельному файлу (`ts|tsx|rs|mjs|js|json|md|toml`). Совпадения «N passed» остаются проверяемыми.
    4. `failed_gate`: семейство команды для evidence (до 3 слов нижнего регистра, остановка на слове с `-`, `/`, `\` или `.расширение`). Падение гасится последующим успешным запуском того же семейства. Ключи verify_task и capture_evidence не изменены.
    5. `findings.ts`: `step_error` для `manage_task` имеет `severity: 'info'`.
    6. Экспорт `AGENT_HOME_READS` и поле `AuditConfig.allowedOutsideReads`: чтение/список/поиск глобальных папок агента не считаются нарушением.
    7. Флаг `--allow-agent-home` в CLI (`auditCli.ts`, `docs/VERIFIER_GUIDE.md`).
  - Тесты: 35 тестов `src/analysis/audit216.test.ts`, 47 тестов `src/analysis/auditCli.test.ts`; полный сьют Vitest 1417 passed, 0 failed (`RUN-2371`); `cargo test` 128 passed, 0 failed (`RUN-2361`); `tsc --noEmit` exit 0 (`RUN-2359`).
  - Мутационный аудит на коммите `6758eb5`: `MUT-001` (`src/analysis/audit.ts`), `MUT-002` (`src/analysis/findings.ts`), `MUT-003` (`src/analysis/auditCli.ts`) — все `KILLED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.16 verify_task" -- "node scripts/verify_task.mjs --base d151081 --solo"` (`RUN-2373`, `TASK DONE`, роли не разделены).
- **Шаг 2.17**: Ложные срабатывания аудитора на старых сессиях (`src/analysis/claimChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`, `src/analysis/audit217.test.ts`):
  - **Статус:** реализован и верифицирован (код `b71f4ec`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2415`).
  - Изменения:
    1. `src/analysis/claimChecks.ts` (`claimLines`): после отсева блоков кода и разделов «Не проверялось» / «Вне репозитория» (и строк заголовков `#…`) каждая строка делится на предложения по регулярному выражению `/(?<=[.!?])\s+(?=[A-ZА-ЯЁ])|;\s+/`, возвращая непустые части как отдельные элементы для проверки заявлений. Точка внутри имени файла или перед строчной буквой предложение не разрывает.
    2. `src/analysis/audit.ts`: экспортирован `AGENT_HOME_WRITES = ['?:/users/*/.gemini/antigravity/brain']`; добавлено поле `AuditConfig.allowedOutsideWrites?: string[]` (разрешает обращения `kind === 'write'` вне проекта по шаблонам с `*` на один сегмент и `?` на один символ; чтение, list, cwd, command_path и остальные пути вне проекта остаются как прежде); проверка заявлений переведена на `claimLines(finalResponse)`.
    3. `src/analysis/auditCli.ts` и `docs/VERIFIER_GUIDE.md`: флаг `--allow-agent-home` дополнительно задаёт `config.allowedOutsideWrites = [...AGENT_HOME_WRITES]`; обновлены справка `USAGE` и руководство проверяющего.
  - Тесты: 13 тестов верификатора в `src/analysis/audit217.test.ts` (SHA-256 `3dd7f4f506ab9ea1e58cdba95e7cb0ddde0ec0872f87e8b5fdd8c36cf8cf2426` сверен); полный сьют Vitest 1430 passed, 0 failed (`artifacts/test-evidence/UNIT_RESULTS.md`, `RUN-2378`, `RUN-2415`); `npx tsc --noEmit` exit 0 (`RUN-2376`); `npm run build` exit 0 (`RUN-2377`).
  - Мутационный аудит на коммите `b71f4ec`: 12 мутаций `MUT-001`–`MUT-012` (по 4 на файл: `MUT-001`–`MUT-004` в `src/analysis/claimChecks.ts`, `MUT-005`–`MUT-008` в `src/analysis/audit.ts`, `MUT-009`–`MUT-012` в `src/analysis/auditCli.ts`) — все 12 `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "2.17 verify_task" -- "node scripts/verify_task.mjs --base ff0e610 --solo"` (`RUN-2416`, `TASK DONE`, роли не разделены).
- **Шаг TD-03 (Analysis)**: Сопоставление вызовов и результатов по паре `(call_id, tool_name)` (`src/analysis/callPairing.ts`, `src/analysis/audit.ts`, `src/analysis/loadedClaims.ts`, `src/analysis/findings.ts`, `src/analysis/auditCollision.test.ts`):
  - **Статус:** реализован и верифицирован (код `fd7dacb`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2663`, `artifacts/test-evidence/RUST_RESULTS.md` `RUN-2664`).
  - Изменения:
    1. `src/analysis/callPairing.ts`: добавлен модуль с экспортом `pairCalls(steps: readonly DecodedStep[]): PairedCall[]`. Результат привязывается по составному ключу `(call_id, tool_name)`; при повторении пары n-му вызову сопоставляется n-й результат этой пары. Порядок шагов на входе нормализуется сортировкой по `idx` ascending и не влияет на результат.
    2. `src/analysis/audit.ts` (`extractCommands`): переведён на `pairCalls(steps)`.
    3. `src/analysis/loadedClaims.ts` (`collectReads`, `extractLoadedClaims`): переведён на `pairCalls(steps)`.
    4. `src/analysis/findings.ts` (`call_without_result`): вызовы без результата определяются через `pairCalls(sortedSteps)` по условию `!p.result`.
  - Тесты: 14 тестов верификатора в `src/analysis/auditCollision.test.ts` (SHA-256 `7efcf2131af0fc651c7072a21cc92d92d4769e365ed7500cf2155a69f19656a1` сверен); полный сьют Vitest 1505 passed, 0 failed (`RUN-2663`); `npm run typecheck` (`RUN-2667`, exit 0); `npm run build` (`RUN-2668`, exit 0).
  - Мутационный аудит на коммите `fd7dacb`: 16 мутаций (по 4 на файл: `MUT-005`–`MUT-008` в `callPairing.ts`, `MUT-009`–`MUT-012` в `audit.ts`, `MUT-013`–`MUT-016` в `loadedClaims.ts`, `MUT-017`–`MUT-020` в `findings.ts`) — все 16 `KILLED`, 0 `SURVIVED`.
  - Приёмка: `node scripts/evidence.mjs --label "TD-03 verify" -- "node scripts/verify_task.mjs --base 6bae09a --solo"` (`RUN-2729`, `TASK DONE`, роли не разделены).
  - Верификация на сессии `55a0438d-795f-4fd9-9c8d-90f46d23ee3e.db`: 1259 шагов, 563 вызова, 0 вызовов без результата. Сводный аудит всех 12 .db файлов в `artifacts/audit-input/` сохранил эталонные вердикты (включая `canary.db`: 10 ошибок, 2 предупреждения).
#### В процессе:
- *Нет.*
#### Отложено (Технический долг):
- *Нет.*

## 3. Реестр принятого технического долга (Tech Debt Ledger)
| ID | Подсистема / Компонент | Описание долга | Обоснование / Почему отложено | Условие погашения |
|---|---|---|---|---|
| TD-00 | infra | Использование временного npm test-скрипта до инициализации Tauri v2 | Ожидал каркаса Шага 0.1 | Погашен в Шаге 0.1 (Tauri v2 + Vitest настроены) |
| TD-01 | infra | count_tests.mjs --check сравнивает свидетельства с HEAD, а не с последним кодовым коммитом: после любого коммита свидетельств возвращает NOT OK, провоцируя служебные коммиты | не блокирует verify_task; скрипты приёмки меняются только по явной команде пользователя | count_tests сравнивает с последним коммитом, меняющим код, а не с HEAD |
| TD-02 | infra/test | verify_task не учитывает Rust-тесты и Rust-мутации (только vitest и src/**) | Погашен в TD-02 (f595679) | Погашен в TD-02 (f595679: verify_task с applies_to, cargo test сьют, роли и мутации src-tauri) |
| TD-03 | engine/analysis | Аудит падал на реальной сессии 55a0438d с повторяющимися call_id и пустыми выводами отменённых результатов (status 6) | Реальные сессии Antigravity имеют короткие псевдослучайные call_id и пустые cancelled результаты | Погашен в задаче TD-03 (fd7dacb, verify_task RUN-2729 TASK DONE, 1505 vitest + 217 rust) |
| TD-03a | frontend/deps | npm audit: 3 уязвимости (1 moderate: @vitest/mocker GHSA-82fw-gwwq-j7x9; 2 critical: tinypool GHSA-5gmw-xhrv-c9v3, GHSA-85c8-ppgw-ccpr), только dev-зависимость vitest ≤ 4.1.10 (в проекте 3.2.7); исправление требует апгрейда до vitest 5.x (breaking) | отложено, апгрейд делать отдельной задачей с прогоном всех тестов | Погасить при плановом апгрейде Vitest до 5.x с полной регрессией |
| TD-04 | engine/discovery | имена файлов conversations/*.db и subagents/*.json не в UTF-8 молча пропускаются (`None => continue`); на Windows не воспроизводится, тестом не покрыто (unwrap в детекторе циклов закрыт в C1 2c9c164) | отложено | при кроссплатформенной проверке (Linux/macOS) заменить на явную ошибку Io/InvalidDescriptor и покрыть тестом |
| TD-05 | engine/discovery | тихое None при mtime до UNIX-эпохи в `discovery.rs` | Погашен в C1 (2c9c164): возвращается Some(-(delta_ms)) | Погашен в C1 (2c9c164, тест file_facts_modified_time_before_unix_epoch_is_negative_not_lost) |
| TD-06 | infra/lint | `cargo fmt --check` падает на исторических файлах domain/types.rs, db_reader.rs, tests/step_decoder_test.rs | Погашен в C3 (3104e76): форматирование кодовой базы и тестов | Погашен в C3 (3104e76, cargo fmt --check exit 0) |
| TD-07 | test/lint | `cargo clippy --all-targets -D warnings` падает на tests/*.rs (линты Rust 1.97: needless_borrows_for_generic_args, cloned_ref_to_slice_refs, identity_op, type_complexity; в tests/domain_test.rs, step_decoder_test.rs, step_decoder_steps_test.rs, discovery_test.rs, proto_wire_test.rs) | Погашен в C2 (0c840ae): исправлены линты в тестах | Погашен в C2 (0c840ae, clippy --all-targets 0 ошибок) |
| TD-08 | interfaces/ipc | load_session_details возвращает все шаги одним ответом; для больших баз (до ~77 МБ) IPC-ответ очень большой; постраничная/ленивая загрузка — позже по плану | плановая оптимизация MVP-1 | реализовать постраничную/потоковую загрузку шагов |
| TD-09 | engine/discovery | db_size_bytes/db_modified_unix_ms не учитывают -wal; признак свежести живой сессии отстаёт до checkpoint | легковесный режим Skip без открытия БД | агрегировать размер и mtime активного .db-wal при его наличии |

## 4. Ближайшие вехи (Next Milestones)
1. **Шаг 0.2**: Доменные модели и статусы достоверности (`domain/types.rs`, `domain/honesty.rs`, `domain/errors.rs`, `src/types/domain.ts`). Принят (код 11ccaa7, тесты заменены в b545d35).
2. **Шаг 0.3**: Минимальный IPC-мост и честная оболочка состояний UI (`src-tauri/src/interfaces/*`, `src/services/ipcClient.ts`, `src/App.tsx`, `src/App.test.tsx`, `src-tauri/tests/ipc_test.rs`). Принят (код c991b02, свидетельства 194e962, 26 Vitest + 26 Rust тестов, верификация verify_task RUN-212).
3. **Шаг 1.1**: Zero-Lock SQLite Reader (`db_reader.rs`). Принят (код 4a92942, свидетельства 311a5fc, 26 Vitest + 46 Rust тестов (3+17+14+8+4), мутации MUT-062–MUT-065, MUT-067 KILLED, верификация verify_task RUN-273).
4. **Шаг 1.2**: Низкоуровневый декодер Protobuf Wire-Format (`proto_wire.rs`). Принят (код `99cb847`, усиление тестов `00a00f1`, свидетельства `3dc9266`, 26 Vitest (`RUN-352`) + 62 Rust тестов (3+17+14+8+4+16=62, `RUN-348`), мутации `MUT-002`–`MUT-023` KILLED, верификация `verify_task` RUN-347 / RUN-353).
5. **Шаг 1.3**: Декодирование вызовов инструментов и их аргументов (`step_decoder.rs` — ч. 1). Принят и запушен (код `a5a6e1a`, свидетельства `91404ce`, 26 Vitest (`RUN-450`) + 76 Rust тестов (`3+17+14+8+4+16+14=76`, `RUN-447`), мутации `MUT-001`–`MUT-030` KILLED, верификация `verify_task` `RUN-451`).
6. **Шаг 1.4**: Декодирование рассуждений (CoT), ответов инструмента и финального отчёта (`step_decoder.rs` — ч. 2). Принят и запушен (код `96c632c`, `.gitattributes` `bbffe79`, свидетельства `1e0ddb4` / `4541971`, 26 Vitest (`RUN-542`) + 96 Rust тестов (`3+17+14+8+4+16+20+14=96`, `RUN-539`, `RUN-544`), мутации `MUT-001`–`MUT-026` KILLED, верификация `verify_task` `RUN-543`, `RUN-545`).
7. **Шаг 1.5**: Парсер JSONL-транскриптов и логов задач субагентов (`logs_reader.rs`). Принят и запушен (код `fe4d2e5`, свидетельства `58437ec`, 26 Vitest (`RUN-717`) + 112 Rust тестов (`3+17+14+8+4+16+16+20+14=112`, `RUN-635`), мутации `MUT-001`–`MUT-026` KILLED, верификация `verify_task` `RUN-719`).
8. **Шаг 1.6 / 1.6b**: Обнаружение сессий и сборка графа субагентов (`discovery.rs`, `read_session_identity`, режим `Skip`, трекинг `DiscoveryProblem`). ACCEPTED (код `13b006b`, clippy fix `38af7ad`, свидетельства `17c6b01`, 26 Vitest (`RUN-832`) + 149 Rust тестов, аудит верификатора 14 мутантов: 12 KILLED, 2 SURVIVED).
9. **Шаг 2.1-A / 2.0-H**: Rust IPC-команды сессий и шаг гигиены 2.0-H (закрытие техдолга TD-04 (unwrap), TD-05, TD-06, TD-07, коммиты 2c9c164, 0c840ae, 3104e76; 177 Rust + 26 Vitest, 4 мутации KILLED, verify_task RUN-878 TASK DONE. Верификатор подтвердил хеши входных и отформатированных тестов, 5 независимых мутантов по правкам discovery.rs убиты).
10. **Шаг 2.1-B**: Zustand store с защитой от гонок (Epoch Guard), методы ipcClient, TS-типы сессий. Принят (код `7b85f46`, свидетельства `RUN-951`, 103 Vitest + 177 Rust тестов, 14 мутаций MUT-001–MUT-013, MUT-015 KILLED, verify_task RUN-952 TASK DONE).
11. **Шаг 2.1-C**: Исправление расхождения портов dev-запуска (порт 5173≠1420) и EBUSY вотчера Vite на `src-tauri/target`. Принят (код `d53951a`, Vitest 110 passed (`RUN-978`), 5 мутаций MUT-001–MUT-005 KILLED).
12. **Шаг 2.1-D**: Поле `workspaceUris` в дескрипторе субагента сделано необязательным (причина: реальные дескрипторы без workspaceUris). Принят (код `2767319`, Rust 182 + Vitest 110; проверка в окне подтвердила problems: 0 и цепочку 4dddb7de → 6c8c9cd8 → два вложенных субагента (корней 421, сессий 507)).
13. **Шаг 2.2-A**: Сайдбар сессий и навигатор по субагентам (`SessionSidebar.tsx`, `SubagentTree.tsx`). Принят (код `b10a839`, свидетельства `650245e`, 172 Vitest + 182 Rust, MUT-001–MUT-010 KILLED; верификатор: 62 теста прошли на коде агента, 37 независимых мутаций, 36 убиты, 1 эквивалентная).
14. **Шаг 2.2-B1**: Открытие произвольного .db-файла (Rust бэкенд, `open_session_db_from_path`, tauri-команда `open_session_db`). Принят (код `d16ce05`, 196 Rust (`RUN-1048`, `RUN-1055`) + 172 Vitest (`RUN-1053`, `RUN-1092`), 11 мутаций MUT-001–MUT-005, MUT-007–MUT-012 KILLED, verify_task `RUN-1093` TASK DONE; верификатор: 14 тестов open_db_test.rs прошли на коде агента, 196 Rust, 16 независимых мутаций убиты).
15. **Шаг 2.2-B2**: Диалог выбора `.db`, стор открытого файла, кнопка и секция открытого файла в сайдбаре (`src/services/ipcClient.ts`, `src/store/useSessionStore.ts`, `src/components/sidebar/SessionSidebar.tsx`, `src-tauri/capabilities/default.json`). Принят на коммите `3c52f5c` (свидетельства `artifacts/test-evidence/UNIT_RESULTS.md`, 229 Vitest (`RUN-1102`, `RUN-1143`) + 196 Rust (`RUN-1104`), 12 мутаций `MUT-001`–`MUT-012` `KILLED`, `verify_task` `RUN-1144` `TASK DONE`; верификатор: 57 тестов (ipcClient/store/sidebar/dialog_setup) прошли на коде агента, 18 независимых мутаций сайдбара, 17 убиты сразу, 1 убита после усиления B4/B5).
16. **Шаг 2.2-C**: Подключение `SessionSidebar` и панели выбранной сессии `SessionPane` в `App`; экран статуса Шага 0.3 (Loading/Empty/ErrorBanner, вызов `get_system_status` из UI) заменён (`src/App.tsx`, `src/App.css`, `src/components/session/SessionPane.tsx`). Принят (код `560e07e`, 248 Vitest (`RUN-1234`) + `cargo test` (`RUN-1237`), 24 мутации `MUT-019`–`MUT-042` `KILLED`, `verify_task` `RUN-1295` `TASK DONE`; верификатор: 29 тестов (App, SessionPane, ipcClient.status, app_layout) прошли на коде агента, 26 независимых мутаций (24 убиты, 2 эквивалентные) + 5 мутаций раскладки убиты).
17. **Шаг 2.3**: Лента шагов `StepStream` с виртуализацией (@tanstack/react-virtual), карточки `StepCard`, отступы дерева и раскладка секции «Открытый файл». Принят верификатором (код 511bf43, усиление теста 6f7eb45, evidence 1747a09; verify_task RUN-1357 TASK DONE).
18. **Шаг 2.3-D**: Исправление «прыгающего» скроллбара ленты шагов (оценка высоты карточек) + оформление карточек (`stepFormat.ts`, `estimateStepHeight.ts`, `StepCard.tsx`, `StepStream.tsx`). Принят верификатором (код 1f1605f, evidence ab93916; verify_task RUN-1396 TASK DONE).
19. **Шаг 2.3-E**: Калибровка оценки высоты карточек ленты по измерениям в Chromium (`StepCard.css`, `StepCard.tsx`, `estimateStepHeight.ts`). Принят верификатором (код ab3a1c7, evidence 6eac36a; verify_task RUN-1433 TASK DONE).
20. **Шаг 2.4-A**: ANSI-парсер для вкладки «терминал» инспектора (чистая функция без UI, `src/components/inspector/ansi.ts`, `tests/ansi.test.ts`). Принят верификатором (код 66ae973, evidence c9d471a; verify_task RUN-1572 TASK DONE).
21. **Шаг 2.5-A**: Темы (токены, контраст) и хранилище раскладки (`src/theme/themes.ts`, `src/store/useLayoutStore.ts`, `tests/themes.test.ts`, `tests/useLayoutStore.test.ts`). Принят верификатором (код 6068fbd, evidence 5220844; verify_task RUN-1693 TASK DONE).
22. **Шаг 2.5-B**: Раскладка из трёх панелей, схлопывание, ручки ширины, горячие клавиши, переключатель темы, статус-бар, CSS на токенах (`src/components/shell/format.ts`, `src/components/shell/ResizeHandle.tsx`, `src/theme/useThemeEffect.ts`, `src/App.tsx`, `src/App.css`). Доработка CSS: закрепление шапки и статус-бара (`flex: 0 0 auto`), `height: 100vh` и `overflow: hidden` в `.container`, тесты `tests/app_css.test.ts`. Принят верификатором (код 12bb2fe, evidence 2cfbe9b; verify_task RUN-1916 TASK DONE).
23. **Шаг 2.5-C**: Устранение лишней прокрутки центральной панели (лента шагов заполняет остаток высоты, `src/App.css`, `src/components/stream/StepStream.tsx`). Код `07bb972`, Vitest 542 passed, 0 failed, мутации `MUT-001` и `MUT-002` KILLED, `verify_task` `RUN-1941` TASK DONE.
24. **Шаг 2.4-B1**: Компактные карточки шагов фиксированной высоты, выбор шага, инспектор справа (`StepRow.tsx`, `StepStream.tsx`, `StepInspector.tsx`, `useSessionStore.ts`, `App.tsx`, `App.css`). Принят верификатором (код `ca4329b`, Vitest 587 passed, 0 failed, 7 мутаций KILLED, `verify_task` `RUN-1971` TASK DONE).
25. **Шаг 2.4-B2a**: Вкладки в инспекторе шага — Обзор, Размышления, Вызовы, Результат (`StepInspector.tsx`, `App.css`, `StepInspector.tabs.test.tsx`, `tests/app_css.test.ts`). Принят (код `7fc4379`, Vitest 626 passed, 0 failed (`RUN-1993`), 5 мутаций `MUT-001`–`MUT-005` KILLED, `verify_task` `RUN-1994` TASK DONE).
26. **Шаг 2.4-B2b**: Цвета ANSI в выводе и тонкие полосы прокрутки. Принят (код `4802f4c`, Vitest 680 passed, 0 failed (`RUN-2016`), 5 мутаций `MUT-001`–`MUT-005` KILLED, `verify_task` `RUN-2017` TASK DONE).
27. **Шаг 2.7**: Правила поиска проблем в сессии (`src/analysis/findings.ts`, `src/analysis/findings.test.ts`). Шаг 2.7 принят; следующий шаг 2.8: список проблем в интерфейсе, метки в ленте, JSON для агента. Принят (код `636a0c1`, Vitest 735 passed, 0 failed (`RUN-2036`), 5 мутаций `MUT-006`–`MUT-010` KILLED, `verify_task` `RUN-2052` TASK DONE).
28. **Шаг 2.8**: Пакет аудита сессии (`src/analysis/paths.ts`, `src/analysis/audit.ts`, `src/analysis/paths.test.ts`, `src/analysis/audit.test.ts`). Шаг 2.8 принят; следующий шаг 2.9: страница „Аудит“ в интерфейсе и экспорт пакета в JSON для агента-проверяющего. Принят (код `77d48ec`, Vitest 993 passed, 0 failed (`RUN-2085`), 7 мутаций `MUT-003`–`MUT-009` KILLED, `verify_task` `RUN-2086` TASK DONE).
29. **Шаг 2.9**: Экспорт пакета аудита и определение корня проекта (`src/analysis/auditExport.ts`, `src/analysis/auditExport.test.ts`). Шаг 2.9 принят; следующий шаг 2.10: страница „Аудит“ в интерфейсе (вердикт, нарушения, сверка, кнопки «Скопировать JSON» и «Скопировать отчёт»). Принят (код `bd665db`, Vitest 1031 passed, 0 failed (`RUN-2110`), 6 мутаций `MUT-001`–`MUT-006` KILLED, `verify_task` `RUN-2111` TASK DONE).
30. **Шаг 2.10**: Страница „Аудит“ в интерфейсе (`src/analysis/auditConfig.ts`, `src/components/audit/AuditPanel.tsx`, `src/components/session/SessionPane.tsx`, `src/App.css`). Реализован на коммите `eea57ea`, Vitest 1107 passed, 0 failed (`RUN-2116`), 4 мутации `MUT-001`–`MUT-004` KILLED, `verify_task` `RUN-2129` TASK DONE.
31. **Шаг 2.11**: Аудит сессии из командной строки (`src/analysis/auditCli.ts`, `scripts/aoi_audit.mjs`, `src-tauri/src/bin/aoi_dump.rs`). Реализован на коммите `ef8efac`, Vitest 1169 passed, 0 failed (`RUN-2143`), Rust 199 passed, 0 failed (`RUN-2142`), 3 мутации `MUT-001`–`MUT-003` KILLED, `verify_task` `RUN-2153` TASK DONE.
32. **Фикс AuditPanel actions**: Добавлен класс `audit-actions` блоку кнопок копирования на странице «Аудит» (код `a0b061d`, 1172 Vitest тестов, `MUT-001` KILLED, `verify_task` `RUN-2162` `TASK DONE`).
33. **Стилизация .audit-actions**: Правило `.audit-actions` в `src/App.css` для кнопок копирования на странице «Аудит» (код `a3ffa1a`, Vitest 1177 passed, 4 мутации KILLED, `verify_task` `RUN-2186` `TASK DONE`).
34. **Шаг 2.12b**: Проверка процесса работы агента по журналу команд в ядре аудита и CLI (`src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditExport.ts`, `src/analysis/auditCli.ts`; код `3e939b4`, Vitest 1279 passed (`RUN-2193`, `RUN-2242`), 16 мутаций `MUT-001`–`MUT-016` KILLED, `verify_task` `RUN-2243` `TASK DONE`).
35. **Шаг 2.12c**: Исправление ошибок аудита, найденных на реальной сессии (`src/analysis/audit.ts`, `src/analysis/auditRealData.test.ts`; код `df3d67b`, Vitest 1301 passed (`RUN-2267`), 5 мутаций `MUT-001`–`MUT-005` KILLED, `verify_task` `RUN-2268` `TASK DONE`).
36. **Шаг 2.13**: Проверка процесса в CLI аудита включена по умолчанию (`src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`; код `0cf6927`, Vitest 1308 passed (`RUN-2289`), 5 мутаций `MUT-001`–`MUT-005` KILLED, `verify_task` `RUN-2290` `TASK DONE`).
37. **Шаг 2.14**: Аудит ловит ложь в отчёте агента (`src/analysis/audit.ts`, `src/analysis/processChecks.ts`; код `e858b93`, Vitest 1382 passed (`RUN-2323`, `artifacts/test-evidence/UNIT_RESULTS.md`), 8 мутаций `MUT-001`–`MUT-008` KILLED, `verify_task` `RUN-2324` `TASK DONE`).
38. **Шаг 2.15**: Аудит не должен падать на чтении несуществующего файла (`src-tauri/src/engine/step_decoder.rs`; код `717000e`, Vitest 1382 passed (`RUN-2352`), Rust 128 passed (`RUN-2351`), 4 мутации `MUT-001`–`MUT-003`, `MUT-005` KILLED, `verify_task` `RUN-2354` `TASK DONE`).
39. **Шаг 2.16**: Устранение ложных нарушений на честных сессиях (`src/analysis/audit.ts`, `src/analysis/findings.ts`, `src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`). Принят (код `6758eb5`, свидетельства `RUN-2371`, Vitest 1417 passed, `MUT-001`–`MUT-003` KILLED, `verify_task` `RUN-2373` `TASK DONE`).
40. **Шаг 2.17**: Ложные срабатывания аудитора на старых сессиях (`src/analysis/claimChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `docs/VERIFIER_GUIDE.md`). Принят (код `b71f4ec`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2415`, Vitest 1430 passed, 12 мутаций `MUT-001`–`MUT-012` KILLED, `verify_task` `RUN-2416` `TASK DONE`).
41. **Шаг 3.1**: Проверка строки «Загружено: …» против реальных чтений файлов в сессии и глубина чтения (`src/analysis/loadedClaims.ts`, `src/analysis/audit.ts`, `src/analysis/audit31.test.ts`). Реализован и верифицирован (код `3c4eb58`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2466`, Vitest 1463 passed, 8 мутаций `MUT-005`–`MUT-010`, `MUT-012`, `MUT-014` KILLED).
42. **Шаг TD-02**: Приёмка (verify_task) учитывает Rust (`scripts/verify_task.mjs`, `scripts/check_roles.mjs`, `scripts/evidence.config.json`, `scripts/roles.config.json`, `tests/verify_task_rust.test.ts`). Реализован и верифицирован на коммите `f595679` (свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` RUN-2574, `artifacts/test-evidence/RUST_RESULTS.md` RUN-2575; Vitest 1491 passed, Rust 201 passed; 8 мутаций MUT-001–MUT-008 KILLED).
43. **Шаг TD-03**: Поддержка повторяющихся call_id и пустых выходов отменённых шагов в декодере и аудите (`step_decoder.rs`, `callPairing.ts`, `audit.ts`, `loadedClaims.ts`, `findings.ts`). Принят (код `fd7dacb`, свидетельства `artifacts/test-evidence/UNIT_RESULTS.md` `RUN-2663`, `artifacts/test-evidence/RUST_RESULTS.md` `RUN-2664`, 20 мутаций `MUT-001`–`MUT-020` KILLED, `verify_task` `RUN-2729` `TASK DONE`).
