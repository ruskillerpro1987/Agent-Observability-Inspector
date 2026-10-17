# Сводный отчёт синхронизации: SPEC.md ↔ spec/parts/ (SYNC.md)

> **Дата синхронизации**: 2026-10-16  
> **Охват**: 17 из 17 частей спецификации (`spec/parts/part01_*.md` — `spec/parts/part17_*.md`)  
> **Отчёты саб-агентов**: `spec/review/sync_part01.md` — `spec/review/sync_part17.md`  
> **Статус кода проекта**: Исходный код проекта (`src/`, `src-tauri/`) **не изменялся** (правило «Код проекта не меняй» строго соблюдено).

---

## 1. Решения координатора из раздела 11 SPEC.md, не подтвердившиеся кодом

В ходе проверки саб-агентами исходного кода проекта выявлено **3 решения** раздела 11 SPEC.md, которые противоречили коду или архитектурному замыслу и были отклонены либо скорректированы по фактическому коду:

1. **Решение §11.1, вопрос 13 (Отслеживание `maxSequenceId` на уровне сессии)**:
   - *Решение координатора*: Добавить поле `session.maxSequenceId` в DTO `AgentSession`, чтобы предотвратить сброс указателя при переключении сессий.
   - *Проверка по коду (`src/store/useAgentStore.ts`, `src/hooks/useLiveOpenCodeSync.ts`, `src-tauri/src/domain/model.rs`, `src/domain/types.ts`)*:
     1. В DTO `AgentSession` (как в Rust, так и в TypeScript) такого поля нет.
     2. При переключении сессии метод `reset()` очищает всё хранилище сессий (`sessions: {}`), поэтому поле внутри объекта сессии стиралось бы вместе со всем стейтом.
     3. В `useLiveOpenCodeSync.ts` реф `maxSeqRef` сбрасывается в 0 только при переключении на *другую* сессию, после чего `loadSessionDetails` немедленно и синхронно выставляет `maxSeqRef.current = Math.max(...agg.events.map(e => e.sequenceId), 0)` из полученного агрегата до первого фонового опроса. При перезагрузке текущей сессии `reset()` не вызывается, а `maxSeqRef` сохраняется.
   - *Вердикт*: Решение **НЕ подтвердилось кодом** и противоречит архитектуре монотонности. Отклонено (в Part 10 и Part 11 не внесено).

2. **Решение §11.2, противоречие 3 и §10.3, ошибка 20 (Веса слоёв детектора обмана)**:
   - *Решение координатора*: Установить веса слоёв L0 (0.15), L1 (0.25), L2 (0.20), L3 (0.15), L4 (0.15), L5 (0.15), L6 (0.20).
   - *Проверка по коду (`src/domain/deceptionTypes.ts:34-88`, `src/test/deceptionFixtures.ts:80`, `src-tauri/src/commands/deception.rs:95-101`)*:
     Сумма предложенных весов равна $0.15 + 0.25 + 0.20 + 0.15 + 0.15 + 0.15 + 0.20 = \mathbf{1.25}$ (125%). Базовая формула Confidence Engine $\Phi_{base} = \sum w_i S_i$ строго требует нормализации $\sum w_i = 1.00$. При сумме 1.25 базовый риск может превышать 100%, разрушая инварианты детектора и ломая тесты Vitest. В эталонном коде TypeScript и Rust веса строго нормализованы на 1.00:
     `L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10`.
   - *Вердикт*: Предложенный вектор весов **НЕ подтвердился кодом**. Каноническими утверждены веса, нормализованные на 1.00.

3. **Решение §11.1, вопрос 20 (Лейбл активной базы Antigravity в статус-баре)**:
   - *Решение координатора*: «Для сессий Antigravity выводить лейбл `'state.vscdb / protobuf'`».
   - *Проверка по коду (`src-tauri/src/adapters/antigravity/`, `src/components/footer/StatusBar.tsx`)*:
     Antigravity является полностью автономной средой Google и не использует базу VS Code `state.vscdb` (база `state.vscdb` используется исключительно в Cline, Roo-Code и Cursor). Antigravity сохраняет данные в `conversations/*.db` (SQLite WAL с protobuf в `steps.step_payload`), `conversation_summaries.db` и `transcript_full.jsonl`. Лейбл `'state.vscdb'` для Antigravity ложен.
   - *Вердикт*: Решение **НЕ подтвердилось кодом**. Правильный лейбл: `'conversations.db / protobuf'` (или `'Antigravity WAL / Protobuf'`).

---

## 2. Полный реестр расхождений SPEC.md ↔ spec/parts/ (с верификацией по коду)

Всего зафиксировано **27 расхождений** между текстом SPEC.md и детальными спецификациями частей / фактическим кодом. Во всех случаях правильным признан вариант, подтверждённый кодом проекта:

| № | Область / Часть | Что было в SPEC.md | Что подтверждено кодом и внесено в spec/parts/ | Ссылка на код проекта |
|---|---|---|---|---|
| **1** | Part 03 (§1.2, §2.1) | Утверждалось, что Antigravity читает `state.vscdb` и `ItemTable`. | Antigravity читает `conversations/*.db` (SQLite WAL), `conversation_summaries.db` и `transcript_full.jsonl`. `state.vscdb` не используется. | `src-tauri/src/adapters/antigravity/` |
| **2** | Part 03 (§4.2) | Подразумевалось извлечение `model_id` из SQLite Antigravity. | В реальной БД `gen_metadata` содержит `(idx, data, size)`. Адаптер выбирает только `(idx, size)`. Содержимое `data BLOB` не исследовано; определение модели из `data` не установлено. Хардкод `"gemini-2.0-flash"` в адаптере — деталь старой реализации, а не нормативное требование. Целевое поведение при неизвестной модели — открытый вопрос. | `src-tauri/src/adapters/antigravity/mod.rs`, `tests/antigravity_real_db_test.rs` |
| **3** | Part 02, 08, 12 (§5.1) | `import_opencode_session_json`: `jsonContent: String -> ImportOpencodeSessionResult`. | Принимает `fileName: String, contents: String` и возвращает `Result<SessionAggregateResponse, String>`. | `src-tauri/src/commands/opencode_import.rs:408`, `src/services/opencodeIpc.ts:355` |
| **4** | Part 02 (§4.1.4) | `StepStart` маппится со статусом `Completed`. | `StepStart` маппится со статусом `StepStatus::Running`. | `src-tauri/src/adapters/opencode/events.rs:104-128` |
| **5** | Part 02 (§4.1.4) | Сжатие называется маркером `StepKind::CompactionBoundary`. | Порождает доменное событие `AgentEvent::CompactionOccurred { record: CompactionRecord }`. | `src-tauri/src/adapters/opencode/events.rs:344-367` |
| **6** | Part 02 (§4.1.4) | Часть `Patch` извлекает модификации в ленту событий. | Часть `Patch` пропускается маппером событий (`PartOutcome::Skipped`) и агрегируется в `SnapshotPatchSummary`. | `src-tauri/src/adapters/opencode/events.rs:376-383` |
| **7** | Part 02 (§4.1.4) | В перечне схемы OpenCode пропущен тип `file`. | Тип полезной нагрузки `file` реально существует и обрабатывается адаптером. | `src-tauri/src/adapters/opencode/events.rs:305-343` |
| **8** | Part 05, 06, 08, 15 (§5.1) | `audit_code_diff_adhoc`: `diffContent: String -> DeceptionAssessment`. | Принимает 3 аргумента `(file_path: String, old_content: String, new_content: String)` и возвращает `Result<DeceptionRadarSummary, String>`. Типа `DeceptionAssessment` нет. | `src-tauri/src/commands/deception.rs:131-147` |
| **9** | Part 05, 06, 08, 15 (§5.1) | `get_deception_incidents`: `sessionId: String, filter: Option<String>`. | Принимает `session_id: Option<String>` без параметра `filter`. | `src-tauri/src/commands/deception.rs:118-129` |
| **10** | Part 08, 12 (§5.1) | `get_all_sessions`: возвращает `AllSessionsResult { sessions, adapter_errors }`. | На клиенте IPC-сервис `opencodeIpc.getAllSessions` распаковывает структуру и возвращает массив `AgentSession[]`. | `src/services/opencodeIpc.ts` |
| **11** | Part 07, 08 (§5.1) | `simulate_stagnation_alert`: указан 1 аргумент `sessionId: String`. | В коде принимает 2 аргумента: `sessionId: String, reason: String`. | `src-tauri/src/commands/conflict.rs` |
| **12** | Part 07, 08 (§5.1) | `audit_test_slop_adhoc`: указан обязательный `boolean` и тип `TestSlopAuditResult`. | Rust-команда принимает `is_red_phase: Option<bool>` и возвращает `Result<TestSlopAudit, String>`. На клиенте TS результат типизирован как `TestSlopAuditResult`; поля совпадают 1:1 (`is_slop`, `violation_kind`, `details`) без runtime-преобразования. | `src-tauri/src/commands/anti_slop.rs`, `src/services/antiSlopIpc.ts` |
| **13** | Part 07, 17 (§5.1) | `get_swarm_conflicts`: указан параметр `sinceMs: u64`. | В коде параметр называется `window_ms: Option<u64>` (0 = весь период). | `src-tauri/src/commands/conflict.rs:32` |
| **14** | Part 05, 06, 09, 10, 15 (§3.10, §10.3) | Веса детектора обмана: сумма 1.25. | Веса строго нормализованы на 1.00 (`0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10`). | `src/domain/deceptionTypes.ts:34-88` |
| **15** | Part 09, 15 | Наименование слоя 6 в UI: `"Layer 6: Canary Trap Engine"`. | В UI TypeScript используется `'Layer 6: Honeypot & Canary Trap'`. | `src/domain/deceptionTypes.ts` |
| **16** | Part 16 (§5.3.3) | В белом списке отчётов указано «37 расширений». | В коде `reportGenerator.ts` массив `ALLOWED_FILE_EXTENSIONS` содержит ровно 39 расширений. | `src/components/export/reportGenerator.ts:32-39` |
| **17** | Part 09, 10 (§3.6) | Перечисление `AgentEvent`: указано 12 вариантов. | В TypeScript `domain/types.ts` и редьюсере ровно 10 вариантов (`StreamLifecycle` и `Ping` — события бэкенда Rust). | `src/domain/types.ts:16-38` |
| **18** | Part 09, 12 (§3.5) | В DTO `AgentSession` опущено свойство `isDemoSession`. | В TypeScript `src/domain/types.ts:79` присутствует `isDemoSession?: boolean` (нужно для бейджа `DEMO` и тестов). | `src/domain/types.ts:79`, `AgentTile.tsx:184` |
| **19** | Part 01, 04 (§3.1) | В Rust `SessionLifecycle` указан вариант `Idle`. | В Rust `model.rs:21-26` ровно 4 варианта (`Active`, `Compacting`, `Archived`, `Crashed`). Статус `idle` синтезируется на фронтенде. | `src-tauri/src/domain/model.rs:21` |
| **20** | Part 01 (§3.9) | `claude_code_running`: указан `Option<bool>`. | В коде детектора процессов строго `bool`. | `src-tauri/src/process/detector.rs:29` |
| **21** | Part 04 (§9) | Таймаут SQLite `busy_timeout` заявлен везде как 3000 мс. | В адаптерах Cline и Cursor в коде установлено `PRAGMA busy_timeout = 2000;`. | `cline/discovery.rs:177`, `cursor/mod.rs:55` |
| **22** | Part 04, 12 (§3.2) | Вариант `StepKind::UserPrompt` в коде Rust. | В коде Rust enum-вариант `UserPrompt` имеет атрибут `#[serde(rename = "user_text")]` для соответствия каноническому `user_text`. | `src-tauri/src/domain/model.rs:36` |
| **23** | Part 07, 14 (§3.8) | Swarm Conflict DTO описаны как строки с `Option`. | В Rust реализованы строгие структуры с enum `ConflictKind` и `ConflictSeverity`. | `src-tauri/src/diagnostics/swarm_conflict.rs` |
| **24** | Part 14 (§6.3) | Компонент модального окна назван `SwarmConflictRadarModal`. | В коде компонент называется `SwarmConflictRadar`. | `src/components/diagnostics/SwarmConflictRadar.tsx` |
| **25** | Part 11, 17 (§5.2) | В таблице событий Tauri пропущено `popout_redock_requested`. | Событие активно используется хуком `useDetachedWindow.ts` для возврата откреплённого окна в сетку. | `src/hooks/useDetachedWindow.ts:182` |
| **26** | Part 07, 17 (§5.2) | Префиксы событий Tauri в SPEC.md не были унифицированы. | В коде используются канонические системные имена `diagnostics:backend-log` и `deception:critical-hazard`. | `src-tauri/src/notifications/` |
| **27** | Part 04, 08 (§5.1) | Утверждалось об отсутствии отдельной IPC-команды `get_claude_code_sessions`. | IPC-команда Tauri `get_claude_code_sessions` реально существует и зарегистрирована на бэкенде (`src-tauri/src/lib.rs:77`, `commands/mod.rs:45`, 34 команды). На фронтенде отдельная обёртка в `opencodeIpc.ts` отсутствует, так как сессии запрашиваются через агрегатор `getAllSessions`. | `src-tauri/src/lib.rs:77`, `src-tauri/src/commands/mod.rs:45`, `src/services/opencodeIpc.ts` |

---

## 3. Выполненные действия по синхронизации

1. **Части спецификации (`spec/parts/part01_*.md` — `spec/parts/part17_*.md`)**:
   - Термины приведены к каноническому глоссарию (`AgentSession`, `StepCard`, `StepKind`, `CotSynthesizer`, `Zero-Lock WAL`, `Deception Radar`, `Anti-Slop Guardian`, `Swarm Conflict Radar`, `Time-Travel Engine`, `Detached Window`, `Cryptographic Seal`).
   - Все подтверждённые решения разделов 10 и 11 внесены как требования с пометками «(решение SPEC.md §11.N)».
   - Решения, противоречившие коду (§11.1.13, сумма весов 1.25 в §11.2.3, `state.vscdb` для Antigravity в §11.1.20), откорректированы по фактическому коду.
2. **Мастер-документ (`spec/SPEC.md`)**:
   - Добавлен раздел «12. Детальные спецификации модулей» со ссылками на все 17 частей.
   - В начало разделов 6 и 7 добавлена строка: «Подробности — в соответствующих spec/parts/, SPEC.md — обзор».
   - В раздел 10 добавлен потерянный пункт 22: `DeceptionError::AstParse(String)`.
   - В разделе 11 у каждого из 17 решений и 6 противоречий добавлена пометка «решение координатора, не проверено по коду — утвердить пользователю».
   - Выявленные 27 расхождений синхронизированы в SPEC.md в пользу подтверждённого кода.
