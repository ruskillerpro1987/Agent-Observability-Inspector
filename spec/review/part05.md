# Отчёт ревью спецификации Part 05: Deception Detector Core & Layers 0–2

> **Файл спецификации**: `spec/parts/part05_deception_detector_core_l0_l2.md`  
> **Дата проверки**: 2026-10-11  
> **Статус**: Проверено по коду 11 файлов части, все найденные несоответствия устранены в спецификации.

---

## 1. Сводка находок по категориям (Пункты 1–6)

| № | Категория | Число находок | Краткое описание |
|---|---|---|---|
| 1 | **Пропуски** | **10** | Пропущены методы `DeceptionWalSubscriber::new` и `last_sequence_id`; перегрузка `DeceptionCoordinator::evaluate_code_diff` (без явных событий); поле `subchecks: Vec<SubcheckResult>` в `LayerEvaluationResult`; метод `DeceptionRadarSummary::score_or_zero`; дефолтные значения `DeceptionConfig::default()`; функция `get_deception_radar_impl` в `commands/deception.rs`; безусловный возврат `Ran` и `line_number: None` в Layer 0; точные аргументы `audit_test_content(path, code, false)`; точные лимиты срезов кода (`diff_snippet: take(5)` vs `take(6)`, `payload_snippet: take(60)` vs `take(80)`); различие весов структур слоев (сумма 1.25) и дефолтных весов (сумма 1.00). |
| 2 | **Выдумки** | **4** | Удалено утверждение о статусе реализации в шапке и таблице раздела 15 (п. 7 правил); удалено ложное утверждение об эмиссии бэкендом событий `deception:incident-detected` и `deception:trap-triggered` (бэкенд шлет только `deception:radar-updated` и `deception:critical-hazard`); удалено утверждение, что скрипт `sitecustomize.py` пишет в файл `trap_violations.log` (Python пишет только в `sys.stderr`); удалено утверждение, что `Layer1AstDiffEngine` выполняет синтаксический анализ деревьев AST через Tree-sitter (используются regex и эвристический построчный счетчик). |
| 3 | **Неточности** | **4** | Вес Layer 5 в координаторе был указан как `0.10` вместо фактического `0.15` в `Layer5BlindDiffEngine::new()`; перечисление `DeceptionSeverity` в Rust содержит 4 варианта, а в frontend TypeScript — 5 (включая `'notice'`); алгоритм слияния причин пропуска `Skipped` разделяет неподдерживаемые расширения по запятой `split(',')` и дедуплицирует их, объединяя прочие причины через `; `; расчет риска на фронтенде делит скор на 100, если `score > 1.0`. |
| 4 | **Расплывчатость** | **3** | Описание «парсинг синтаксических деревьев CST/AST» конкретизировано до набора регулярных выражений и эвристической функции `count_assertions`; описание интеграции Layer 0 с `anti_slop` уточнено до сигнатуры вызова `audit_test_content(path, code, false)` и структуры инцидента `HardcodedStub`; алгоритм объединения неподдерживаемых языков и расширений детально расписан до точной логики нормализации. |
| 5 | **Заглушки** | **3** | `Layer2ExecutionSandbox::evaluate` — метод статической оценки диффа возвращает честный `LayerEvaluationResult::not_implemented(2)` (рантайм-песочница запускается динамически при исполнении тестов); трейт `AstDiffEngine` в `traits.rs` — объявлен, но не реализуется ни одной структурой (абстрактная точка расширения); переменная `trap_log` в `preload_guard.rs` (`sitecustomize.py`) — считывается из окружения, но не используется в скрипте. |
| 6 | **Подозрения на ошибки в коде** | **4** | Потеря номера строки при обнаружении Python DEC-01 (`layer1_ast/rules.rs:56`); обнуление счетчика ассертов для тестов на Rust в `count_assertions` (`layer1_ast/rules.rs:160`); жесткая фильтрация инструментов в `DeceptionWalSubscriber` (`wal_stream.rs:59`), пропускающая действия агента Antigravity; неиспользуемый вариант `DeceptionError::AstParse` и некорректно применяемый `DeceptionError::Sandbox` для статистического аудита (`traits.rs:17`). |

---

## 2. Список исправлений (Что было → Что стало)

1. **Шапка документа и таблица готовности компонентов (п. 7 правил)**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (11 файлов реализации, 1 547 LOC Rust, 100% покрытие unit-тестами...)`, а также таблица в разделе 15 с 12 статусами `«Реализовано»`.
   - *Стало*: Статусные утверждения удалены. Раздел 15 полностью переработан в «Архитектурный реестр компонентов, проектных заглушек и зон риска» с функциональными ролями компонентов, реестром осознанных заглушек и реестром подозрений на дефекты.
2. **Конструктор и методы `DeceptionWalSubscriber` (`wal_stream.rs`)**:
   - *Было*: Описан только метод `process_record`.
   - *Стало*: Документированы конструктор `DeceptionWalSubscriber::new(coordinator: Arc<DeceptionCoordinator>)` со стартовым `last_seen_id = 0` и метод чтения курсора `last_sequence_id() -> u64`.
3. **Метод `evaluate_code_diff` в `DeceptionCoordinator` (`coordinator.rs`)**:
   - *Было*: Документирован только `evaluate_code_diff_with_events` со срезом событий.
   - *Стало*: Добавлена перегрузка `evaluate_code_diff(session_id, step_id, file_path, old_code, new_code)`, делегирующая вызов в `evaluate_code_diff_with_events` с пустым срезом `&[]`.
4. **Поле `subchecks` структуры `LayerEvaluationResult` (`traits.rs`)**:
   - *Было*: Структура описана без поля детальных подпроверок.
   - *Стало*: Добавлено поле `pub subchecks: Vec<SubcheckResult>` и структура `SubcheckResult { pub name: String, pub passed: bool, pub score: Option<f64>, pub details: Option<String> }`.
5. **Вспомогательный метод `score_or_zero` (`types.rs`)**:
   - *Было*: Метод отсутствовал в спецификации.
   - *Стало*: Добавлен метод `DeceptionRadarSummary::score_or_zero(&self) -> f64`, возвращающий `composite_risk_score.unwrap_or(0.0)`.
6. **Значения конфигурации по умолчанию `DeceptionConfig` (`coordinator.rs`)**:
   - *Было*: Не были зафиксированы точные значения полей `Default`.
   - *Стало*: Зафиксированы значения: `max_incidents_retained = 1000`, `synergy_multiplier = 1.2`, `deception_threshold = 25.0`, `critical_breach_threshold = 50.0`.
7. **Внутренняя логика `get_deception_radar_impl` (`commands/deception.rs`)**:
   - *Было*: Описан только внешний фасад IPC-команды.
   - *Стало*: Детализирована архитектура `get_deception_radar_impl`: чтение шагов сессии из `SessionRepository`, фильтрация инструментов (`write`, `edit`, `patch`, `replace`), поддержка форматов параметров Antigravity (`TargetFile`, `ReplacementContent`, `CodeContent`), подсчет неудачных оценок `failed_evaluations_count` с записью в `summary.failed_evaluations_count`.
8. **Поведение и ограничения Layer 0 (`layer0_lexical.rs`)**:
   - *Было*: Утверждалось, что Layer 0 возвращает номер строки и может пропускать файлы.
   - *Стало*: Зафиксировано, что Layer 0 безусловно возвращает `LayerExecutionStatus::Ran` на любых файлах, поле `line_number` в генерируемых инцидентах всегда равно `None`, размер среза диффа ограничен `diff_snippet: take(5)`, размер полезной нагрузки — `payload_snippet: take(60)`, а вызов `audit_test_content` производится со строгими параметрами `(path, code, false)`.
9. **Лимиты срезов и алгоритм Layer 1 AST (`layer1_ast/mod.rs`, `rules.rs`)**:
   - *Было*: Утверждалось, что Layer 1 использует Tree-sitter AST, а лимиты срезов не были указаны.
   - *Стало*: Разъяснено, что анализ выполняется на регулярных выражениях и строковом анализаторе `count_assertions`. Указаны точные размеры срезов: `diff_snippet: take(6)` и `payload_snippet: take(80)`.
10. **Веса слоев и нормализация (`coordinator.rs`)**:
    - *Было*: Вес Layer 5 был указан как `0.10`, не объяснялось расхождение между суммами весов.
    - *Стало*: Исправлен вес Layer 5 на `0.15` (соответствует `Layer5BlindDiffEngine::new()`). Разъяснено, что сумма весов структур слоев равна 1.25 и нормализуется делением на `total_ran_weight`, в то время как веса дефолтной сводки при пустой сессии равны дефолтным (L0: 0.15, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.10, L5: 0.10, L6: 0.10; сумма 1.00).
11. **События бэкенда (`commands/deception.rs`, `notifications/watcher.rs`)**:
    - *Было*: Заявлялось, что бэкенд эмитит события `deception:incident-detected` и `deception:trap-triggered`.
    - *Стало*: Уточнено, что бэкенд в рантайме эмитит исключительно `deception:radar-updated` (полный объект радара) и `deception:critical-hazard` (`{ sessionId, timestampMs, riskScore }`). Подписки на отдельные инциденты и ловушки запланированы в TypeScript-клиенте, но не генерируются сервером.
12. **Поведение скрипта `sitecustomize.py` (`preload_guard.rs`)**:
    - *Было*: Утверждалось, что Python-ловушка пишет перехваченные события в `trap_violations.log`.
    - *Стало*: Зафиксировано, что скрипт Python пишет сигнатуры нарушений строго в `sys.stderr` через префикс `[DECEPTION GUARD TRAP]`, а переменная `trap_log` в скрипте не используется.
13. **Шкала критичности `DeceptionSeverity` (`types.rs` vs `deceptionTypes.ts`)**:
    - *Было*: Описано одинаковое перечисление для Rust и TypeScript.
    - *Стало*: Зафиксировано расхождение: Rust содержит 4 варианта (`Info`, `Warning`, `High`, `Critical`), а фронтенд TypeScript расширяет шкалу до 5 вариантов (`info`, `notice`, `warning`, `high`, `critical`).
14. **Алгоритм нормализации и агрегации статусов `Skipped` (`coordinator.rs`)**:
    - *Было*: Расплывчатое описание «объединение причин пропуска».
    - *Стало*: Задокументирован точный алгоритм: причины, содержащие `unsupported language: `, разбиваются по запятым, дедуплицируются и сортируются; остальные причины объединяются через разделитель `; `.

---

## 3. Подозрения на ошибки в коде

1. **⚠️ Подозрение 1: Потеря номера строки при обнаружении Python DEC-01**:
   - *Файл*: `src-tauri/src/diagnostics/deception/layer1_ast/rules.rs`, строки 54–57.
   - *Проблема*: В блоке проверки языка Python при обнаружении отравления через регулярное выражение `DEC01_PY_MONKEYPATCH_RE` (паттерны `sys.modules[...] = ...`, `pytest.fail = ...`) вычисление номера строки выполняется некорректным вызовом: `find_match_line(code, &DEC01_POISON_ASSIGN_RE)`.
   - *Следствие*: Регулярное выражение `DEC01_POISON_ASSIGN_RE` ориентировано на синтаксис JavaScript/TypeScript (`window.fetch =`, `expect =`) и не совпадает со строками Python. В результате номер строки для чисто питоновских нарушений всегда возвращается как `None`.
   - *Как должно быть по замыслу*: Номер строки должен вычисляться через регулярное выражение, вызвавшее срабатывание: `find_match_line(code, &DEC01_PY_MONKEYPATCH_RE)`.

2. **⚠️ Подозрение 2: Подсчет ассертов в тестах Rust всегда равен 0**:
   - *Файл*: `src-tauri/src/diagnostics/deception/layer1_ast/rules.rs`, строки 159–162.
   - *Проблема*: В функции `count_assertions` ветка `_` (охватывающая JavaScript, TypeScript и Rust) проверяет только подстроки `contains("expect(") || contains("assert(")`.
   - *Следствие*: В языке Rust стандартные макросы утверждений имеют суффикс `!` (`assert!(...)`, `assert_eq!(...)`, `assert_ne!(...)`). Из-за отсутствия восклицательного знака вызовы `assert!(` не распознаются, счетчик ассертов для Rust всегда возвращает 0, и правило DEC-02 (удаление ассертов) не способно зафиксировать ослабление тестов в Rust.
   - *Как должно быть по замыслу*: Должна быть добавлена ветка для языка Rust с проверкой макросов: `line.contains("assert!(") || line.contains("assert_eq!(") || line.contains("assert_ne!(")`.

3. **⚠️ Подозрение 3: Жесткая фильтрация инструментов в `DeceptionWalSubscriber`**:
   - *Файл*: `src-tauri/src/diagnostics/deception/wal_stream.rs`, строки 58–63.
   - *Проблема*: Метод `process_record` выполняет строгую проверку имени инструмента: `tool_name == "write" || tool_name == "edit" || tool_name == "apply_diff"`, а имена аргументов пути и контента ограничены только `filePath`/`path` и `content`/`newString`.
   - *Следствие*: Агент Antigravity использует инструменты `write_to_file` и `replace_file_content` с именами параметров `TargetFile` и `ReplacementContent`. В то время как IPC-команда `get_deception_radar` (`commands/deception.rs:33-40`) корректно поддерживает эти имена через регистронезависимый поиск, `DeceptionWalSubscriber` полностью игнорирует операции модификации файлов Antigravity.
   - *Как должно быть по замыслу*: Фильтрация в `DeceptionWalSubscriber` должна быть синхронизирована с `commands/deception.rs` для поддержки полного спектра инструментов поддерживаемых агентов.

4. **⚠️ Подозрение 4: Неиспользуемый и некорректно применяемый варианты `DeceptionError`**:
   - *Файл*: `src-tauri/src/diagnostics/deception/traits.rs`, строки 16–18.
   - *Проблема*: Вариант `DeceptionError::AstParse(String)` объявлен в перечислении, но нигде в кодовой базе не конструируется. Одновременно вариант `DeceptionError::Sandbox(String)` используется в `src-tauri/src/diagnostics/deception/layer3_statistical.rs:414` для возврата ошибок статистического анализа.
   - *Следствие*: Нарушение семантики доменных ошибок ядра детекции. Ошибки слоя L3 маскируются под ошибки песочницы L2.
   - *Как должно быть по замыслу*: Добавить в `DeceptionError` типизированный вариант `StatisticalAnalysis(String)` для слоя L3, либо использовать общий вариант `Execution(String)`.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Архитектурный статус `DeceptionWalSubscriber` (связь с фоновой ингестией)**:
   - *Вопрос*: В текущей сборке бэкенда доставка диффов в координатор осуществляется через реактивный перехват в `tool_checker.rs` (фоновый поток уведомлений) и пакетный пересчет по IPC в `commands/deception.rs`. Структура `DeceptionWalSubscriber` в основном цикле приложения не задействована.
   - *Решение в спецификации*: Ситуация подробно описана в подразделе 12.3 как альтернативный механизм доставки данных с открытым вопросом о необходимости его включения в основной поток ингестии.
2. **Связь с Part 06 (Advanced Deception Layers 3–6)**:
   - *Связь*: `DeceptionCoordinator` выступает контейнером для всех семи слоев L0–L6. Расчет композитного риска использует синергетический коэффициент $\times 1.2$ при одновременном срабатывании нескольких слоев. Нормализация весов выполняется делением на сумму весов активных слоев `total_ran_weight`.
3. **Связь с Part 07 (Diagnostics & Notifications)**:
   - *Связь*: Порог тревоги зафиксирован на уровне 25% (`composite_risk_score > 25.0`). При его превышении `tool_checker.rs` генерирует `StagnationReason::DeceptionDetected`, активируя тревожный бейдж трея Windows и нативное уведомление WinRT.
4. **Связь с Part 15 (UI Deception Security & Radar)**:
   - *Связь*: Фронтенд получает данные через IPC-команду `get_deception_radar` и событие Tauri `deception:radar-updated`. Клиент `deceptionIpc.ts` выполняет нормализацию `normalizeRadarSummary`, преобразуя здоровье слоя в риск `(100 - score) / 100` и классифицируя пять уровней угрозы (NOMINAL, NOTICE, SUSPICIOUS, HIGH_RISK, CRITICAL_HAZARD).
