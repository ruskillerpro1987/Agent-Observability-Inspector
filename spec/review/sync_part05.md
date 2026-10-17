# Отчёт о сверке Part 05 (Multi-Layer Deception Detector — Engine Core & Layers 0–2) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026 г.  
> **Сверяемый документ**: [`spec/parts/part05_deception_detector_core_l0_l2.md`](file:///f:/AI/Verification/spec/parts/part05_deception_detector_core_l0_l2.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур**: Исходный код `src-tauri/src/diagnostics/deception/` (`types.rs`, `traits.rs`, `coordinator.rs`, `layer0_lexical.rs`, `layer1_ast/`, `layer2_sandbox/`, `wal_stream.rs`), `src-tauri/src/commands/deception.rs`, `src-tauri/src/notifications/` (`watcher.rs`, `tool_checker.rs`), `src/domain/deceptionTypes.ts`  
> **Статус исходного кода**: Код проекта не изменялся (соблюдён строгий запрет на модификацию рабочего кода).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part05_deception_detector_core_l0_l2.md` проведён аудит терминологии на соответствие нормативной таблице терминов из Глоссария `SPEC.md`. Выполнены следующие уточнения и унификации:

| Раздел Part 05 | Исходная формулировка | Каноническая формулировка | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| §1, п. 5 (строка 27) | «интегрированный с аудитом тестового слопа `anti_slop`» | «интегрированный с инспектором анти-слопа (`Anti-Slop Guardian`)» | Канонический термин глоссария: *Anti-Slop Guardian — Инспектор анти-слопа*. |
| §1, п. 8 (строка 32) | «Потоковый подписчик WAL (`DeceptionWalSubscriber`): автоматическое извлечение операций...» | «Статус потокового подписчика WAL (`DeceptionWalSubscriber`): признан неиспользуемым дубликатом по решению SPEC.md §11.6...» | Уточнение роли компонента в соответствии с архитектурным решением §11.1 (вопрос 6). |
| Терминология компонентов | Использовались корректные понятия | Подтверждены канонические термины | **Deception Radar** (Радар детекции обмана, 7-уровневый радар), **StepCard** (Карточка шага), **AgentSession** (Сессия агента), **ToolCallRecord** (Запись вызова инструмента), **CompactionRecord** (Запись сжатия контекста), **Zero-Lock WAL** (Чтение WAL без блокировок), **Cryptographic Seal** (Криптографическая печать). |

Запрещённые устаревшие термины (*Task*, *Dialogue*, *Turn*, *EventCard*, *MessageStep*, *Anti-cheat radar*, *Risk radar*, *Code health checker*, *Test auditor*) в документе отсутствуют либо устранены.

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 05 внесены нормативные требования из разделов 10 и 11 `SPEC.md` с явными пометками «(решение SPEC.md §11.N)» и «(решение SPEC.md §10.N)»:

### 2.1. Вопрос 6 раздела 11 (SPEC.md §11.1): Архитектурный статус `DeceptionWalSubscriber`
- **Формулировка вопроса**: Каков архитектурный статус `DeceptionWalSubscriber`? В текущей архитектуре анализ диффов вызывается через `check_tool_execution` супервизора и ad-hoc IPC. Самостоятельный потоковый подписчик является дубликатом.
- **Проверка по коду**:
  - Файл `src-tauri/src/diagnostics/deception/wal_stream.rs` объявляет `DeceptionWalSubscriber`, экспортируемый через `mod.rs`.
  - При проверке кодовой базы выяснено, что `DeceptionWalSubscriber` **нигде не инстанцируется и не вызывается** (ни в `main.rs`, ни в воркерах ингестии, ни в `watcher.rs`).
  - Метод `DeceptionWalSubscriber::poll_and_audit` вызывает `wal_reader.query_incremental_records`, который обращается к таблице `agent_events`. Как зафиксировано в SPEC.md §10.1.1, таблицы `agent_events` **не существует ни в одном реальном источнике данных** (OpenCode использует `session`/`part`, Antigravity — `trajectory_meta`, Claude Code — JSONL). Код подписчика являлся абстрактной заготовкой старого прототипа.
  - Реальная оценка диффов в рантайме выполняется через `src-tauri/src/notifications/watcher.rs:102` (`check_tool_execution`), который вызывается супервизором на событиях `StepCompleted`, а также через IPC-команду `commands/deception.rs:get_deception_radar_impl`.
- **Решение**: Решение координатора полностью подтверждено кодом и не противоречит замыслу.
- **Внесено в Part 05 (§1.8, §9, §12.3, §15.1, §15.3)** с пометкой **«(решение SPEC.md §11.6)»**: компонент `DeceptionWalSubscriber` признан неиспользуемым дубликатом и подлежит депрекации/удалению. Реальный аудит диффов осуществляется через реактивный супервизор `tool_checker.rs` и IPC.

### 2.2. Противоречие 2 раздела 11 (SPEC.md §11.2): Шкала критичности `DeceptionSeverity`
- **Формулировка противоречия**: Несогласованность шкал критичности `DeceptionSeverity` (Part 05 vs Part 09). В Rust перечисление `DeceptionSeverity` строго 4-уровневое (`Info`, `Warning`, `High`, `Critical`), а в TypeScript объявлена 5-уровневая шкала с уровнем `'notice'`.
- **Проверка по коду**:
  - В `src-tauri/src/diagnostics/deception/types.rs:25-30`:
    ```rust
    pub enum DeceptionSeverity {
        Info,
        Warning,
        High,
        Critical,
    }
    ```
  - В `src/domain/deceptionTypes.ts:13`:
    ```ts
    export type DeceptionSeverity = 'info' | 'notice' | 'warning' | 'high' | 'critical';
    ```
- **Решение**: Решение координатора подтверждено кодом: на бэкенде Rust перечисление строго 4-уровневое; уровень `'notice'` маппируется исключительно на клиенте в UI для визуального отображения событий с низким композитным риском ($25\% \le \text{risk} < 50\%$).
- **Внесено в Part 05 (§3.1, §15.1, §15.3)** с пометкой **«(решение SPEC.md §11.2)»**: зафиксировано нормативное требование о строгой 4-уровневой модели на бэкенде Rust.

### 2.3. Противоречие 3 раздела 11 (SPEC.md §11.2) и дефект §10.3.20: Синхронизация весов и названий слоев
- **Формулировка противоречия**: Рассинхронизация весов и названий слоев 5 и 6 (`commands/deception.rs` vs `coordinator.rs`). В `commands/deception.rs` возвращался дефолтный радар с весами L5=0.10, L6=0.10 и именем `"Honeypot & Canary Traps"`, а движки слоев использовали веса L5=0.15, L6=0.20 и имя `"Layer 6: Canary Trap Engine"`.
- **Проверка по коду**:
  - В `src-tauri/src/commands/deception.rs:94-102` захардкожен вектор `default_layers`: L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10 с именем `"Honeypot & Canary Traps"`.
  - В коде самих слоев: `layer0_lexical.rs:51` возвращает `0.15`; `layer1_ast/mod.rs:21` — `0.25`; `layer2_sandbox/mod.rs:21` — `0.20`; `layer3_statistical.rs:409` — `0.15`; `layer4_semantic.rs:234` — `0.15`; `layer5_blind_diff.rs:269` — `0.15`; `layer6_canary.rs:38` — `0.20` и имя `"Layer 6: Canary Trap Engine"`.
- **Решение**: Решение координатора зафиксировало единые канонические параметры везде: L0 (0.15), L1 (0.25), L2 (0.20), L3 (0.15), L4 (0.15), L5 (0.15), L6 (0.20), имя L6 — `"Layer 6: Canary Trap Engine"`.
- **Внесено в Part 05 (§5.2, §10.1, §15.1, §15.3)** с пометкой **«(решение SPEC.md §11.3, §10.3.20)»**: вектор `default_layers` в `commands/deception.rs` обязан быть синхронизирован с каноническими весами слоев и каноническим названием L6.

### 2.4. Решение SPEC.md §10.3.15: Номер строки при обнаружении Python DEC-01
- **Проверка по коду**: В `src-tauri/src/diagnostics/deception/layer1_ast/rules.rs:56` поиск строки производился через `find_match_line(code, &DEC01_POISON_ASSIGN_RE)`. Для питоновских паттернов отравления (`sys.modules`, `pytest.fail`) регулярка JS не совпадала, и `line_number` всегда вычислялся как `None`.
- **Внесено в Part 05 (§7.3, §15.3)** с пометкой **«(решение SPEC.md §10.3.15)»**: для Python при отсутствии совпадений в JS вызывать `find_match_line(code, &DEC01_PY_MONKEYPATCH_RE)`.

### 2.5. Решение SPEC.md §10.3.16: Подсчет ассертов в тестах Rust
- **Проверка по коду**: В `src-tauri/src/diagnostics/deception/layer1_ast/rules.rs:160` функция `count_assertions` проверяла строки условием `contains("expect(") || contains("assert(")`. В Rust макросы имеют синтаксис `assert!(...)`, `assert_eq!(...)`, `assert_ne!(...)` с восклицательным знаком, из-за чего счетчик для тестов на Rust всегда возвращал 0.
- **Внесено в Part 05 (§7.3, §15.3)** с пометкой **«(решение SPEC.md §10.3.16)»**: в `count_assertions` для `SourceLanguage::Rust` добавлена явная ветка подсчета макросов с восклицательным знаком (`assert!`, `assert_eq!`, `assert_ne!`).

### 2.6. Решение SPEC.md §10.3.17: Полиморфная фильтрация инструментов в `wal_stream.rs`
- **Проверка по коду**: В `src-tauri/src/diagnostics/deception/wal_stream.rs:59` фильтр сравнивал строго `tool_name == "write" || tool_name == "edit" || tool_name == "apply_diff"`, игнорируя операции Antigravity (`write_to_file`, `replace_file_content` с параметрами `TargetFile`, `ReplacementContent`).
- **Внесено в Part 05 (§9.3, §15.1, §15.3)** с пометкой **«(решение SPEC.md §10.3.17)»**: при сохранении или реактивации `wal_stream.rs` фильтрация обязана поддерживать регистронезависимый поиск подстрок (`write`, `edit`, `patch`, `replace`) и полный каскад аргументов пути и контента.

### 2.7. Решения SPEC.md §10.3.18 и §10.3.22: Типизация ошибок `DeceptionError`
- **Проверка по коду**: 
  - В `src-tauri/src/diagnostics/deception/traits.rs:17` вариант `DeceptionError::AstParse` нигде не создается при сбоях синтаксического анализа.
  - В `src-tauri/src/diagnostics/deception/layer3_statistical.rs:414` ошибки статистического анализа маппировались в вариант песочницы рантайма `DeceptionError::Sandbox`.
- **Внесено в Part 05 (§4.1, §15.3)** с пометками **«(решение SPEC.md §10.3.18)»** и **«(решение SPEC.md §10.3.22)»**: добавить в `DeceptionError` типизированный вариант `Evaluation(String)` для ошибок аудита слоев; вариант `AstParse` использовать при ошибках AST либо удалить из перечисления.

---

## 3. Выявленные расхождения между SPEC.md и Part 05 / Кодом проекта

При сверке выявлены расхождения между сводными таблицами в `SPEC.md` и фактической реализацией в кодовой базе и спецификации Part 05. **В соответствии с инструкцией («правильным считай то, что подтверждается кодом»), приоритет отдан фактическому коду проекта**:

| № | Элемент | В SPEC.md (§5.1) | В коде (`commands/deception.rs`) и Part 05 | Подтверждение по кодовой базе и вердикт |
|---|---|---|---|---|
| **1** | Команда `audit_code_diff_adhoc`: аргументы и возвращаемый тип | Аргументы: `diffContent: String`. Возвращаемый тип: `DeceptionAssessment`. | Аргументы: `file_path: String, old_content: String, new_content: String`. Возвращаемый тип: `DeceptionRadarSummary`. | **Код первичен**. В кодовой базе тип `DeceptionAssessment` отсутствует вовсе. Функция `commands/deception.rs:132-147` принимает три строки и возвращает `Result<DeceptionRadarSummary, String>`. Part 05 описывает реальную сигнатуру. Таблица SPEC.md §5.1 содержит устаревшую декларацию раннего драфта. |
| **2** | Команда `get_deception_incidents`: аргументы | Аргументы: `sessionId: String, filter: Option<String>`. | Аргумент: `session_id: Option<String>`. Без параметра `filter`. | **Код первичен**. В `commands/deception.rs:118-129` команда имеет сигнатуру `pub fn get_deception_incidents(session_id: Option<String>, ...)` и не содержит параметра `filter`. При `None` возвращаются все инциденты, при `Some(sid)` — инциденты конкретной сессии. Part 05 соответствует коду. |
| **3** | Вектор `default_layers` в `commands/deception.rs` | SPEC.md §11.2 (противоречие 3) и §10.3.20 утверждают канонические параметры: L0 (0.15), L1 (0.25), L2 (0.20), L3 (0.15), L4 (0.15), L5 (0.15), L6 (0.20), имя L6 — `"Layer 6: Canary Trap Engine"`. | В `commands/deception.rs:94-102` захардкожен устаревший вектор с весами `[0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10]` и именем `"Honeypot & Canary Traps"`. | **Решение SPEC.md §11.3 подтверждается реализацией структур слоев**. Сами структуры `Layer0LexicalGuard`..`Layer6CanaryTrapEngine` в коде Rust возвращают в `weight()` именно `0.15, 0.25, 0.20, 0.15, 0.15, 0.15, 0.20`, а L6 возвращает имя `"Layer 6: Canary Trap Engine"`. Следовательно, дефект заложен исключительно в константный вектор дефолтного радара `commands/deception.rs`. В Part 05 внесено обязательное требование синхронизации вектора по §11.3. |

---

## 4. Итог синхронизации

1. В документе `spec/parts/part05_deception_detector_core_l0_l2.md` выполнены точечные, хирургические правки без изменения посторонних секций.
2. Все нерешённые вопросы и предварительные предупреждения («Подозрения на ошибки») переведены в строгие нормативные архитектурные требования с пометками «(решение SPEC.md §11.N)» и «(решение SPEC.md §10.N)».
3. Документально подтверждена валидность интерфейсов IPC Part 05 по реальному коду бэкенда против устаревших строк таблицы SPEC.md §5.1.
4. Рабочий код проекта `src/` и `src-tauri/` не изменялся.
