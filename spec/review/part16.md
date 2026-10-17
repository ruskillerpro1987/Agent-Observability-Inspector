# Отчет аудита и исправления спецификации Part 16: UI Audit & Export

> **Файл спецификации**: `spec/parts/part16_ui_audit_export.md`  
> **Дата проверки**: 2026-10-11  
> **Компоненты части**: `src/components/export/` (`index.ts`, `SealBanner.tsx`, `TelemetryGrid.tsx`, `reportGenerator.ts`, `ExportReportModal.tsx`, `ExportReportModal.test.tsx`), `src/components/cot/` (`cotExporter.ts`, `cotExporter.test.ts`).

---

## 1. Число находок по категориям 1–6

| № | Категория | Количество | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **5** | Отсутствие схемы канонического JSON-ответа Rust (`CanonicalRustSessionExportPayload`); пропуск 4 тестов в матрице верификации; пропуск связей `cotExporter` с `CotStreamView`, `ThoughtCard` и `agentEventReducer`; пропуск логики санитизации префикса слоя `cleanLayerName`; пропуск деталей обработки `_metrics`. |
| 2 | **Выдумки** | **4** | Несуществующее согласование `StructuredAuditReportJson` с Rust бэкендом (в Rust поля лежат на верхнем уровне, без объекта `metrics`); ложное утверждение об использовании `params.metrics` генераторами Markdown и HTML; неверные/выдуманные счетчики тестов (23/10 вместо 32/19); утверждения о статусе реализации в шапке. |
| 3 | **Неточности** | **4** | Несовпадение числа тестов `ExportReportModal.test.tsx` (в шапке 10, в тексте 15, в коде 19); ложное описание использования пропа `metrics` в `ExportReportModal`; отсутствие фиксации хардкодной даты фоллбэка `'2026-09-18T00:00:00.000Z'`; расхождение в нормализации путей между Markdown и JSON генераторами. |
| 4 | **Расплывчатость** | **3** | Недетализированная вставка секций перед блоком печати SHA-256; общее описание обновления блока печати в HTML без фиксации 4-уровневого каскада поиска; общее описание фоллбэка буфера обмена без указания параметров скрытого `textarea`. |
| 5 | **Заглушки** | **3** | Клиентский `synthesizeJsonReport` помечен как `@deprecated DEV-ONLY mock` (в продакшене JSON отдает Rust); проп `metrics: _metrics` в `ExportReportModal` является фиктивным рудиментом интерфейса; отображение `'n/a'` при `null` в `TelemetryGrid`. |
| 6 | **Подозрения на ошибки в коде** | **4** | Затененный неиспользуемый проп `metrics: _metrics`; мертвый параметр `metrics` в сигнатурах `synthesizeMarkdownReport` и `synthesizeHtmlReport`; отсутствие нормализации путей в `synthesizeJsonReport`; зашитая историческая дата фоллбэка `'2026-09-18T00:00:00.000Z'`. |

**Всего находок**: **23**.

---

## 2. Список исправлений (что было → что стало)

1. **Статус спецификации в заголовке**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (8 файлов, 2 911 LOC TypeScript/React, 23 теста Vitest: ExportReportModal.test.tsx — 10 тестов, cotExporter.test.ts — 13 тестов).`
   - *Стало*: Удалены ретроспективные статусы реализации. Сформулировано нормативное назначение документа: руководство для реализации подсистемы с нуля независимо от старого кода.

2. **Схема канонического отчета JSON (Раздел 3.2)**:
   - *Было*: Приводилась только схема `StructuredAuditReportJson` с вложенным объектом `metrics: { ... }`, утверждалось, что она сериализуется бэкендом Rust через `serde(rename_all = "camelCase")`.
   - *Стало*: Спецификация разделена на два контракта:
     - `CanonicalRustSessionExportPayload` — реальный плоский JSON от бэкенда Rust (`turnsBreakdown`, `llmSteps`, `toolCalls`, `toolErrors`, `userTurns`, `tokens`, `costUsd`, `peakContextPct`, `subagents`, `filesModified`, `fileDiffStats`, `verificationChecks`, `snapshotPatches`, `cryptographicSeal`).
     - `StructuredAuditReportJson` — клиентский вспомогательный DTO для мока `synthesizeJsonReport` с явной пометкой `(в коде заглушка/mock для dev-тестов)`.

3. **Проп `metrics` в `ExportReportModalProps` (Разделы 3.4 и 6.1)**:
   - *Было*: Описывалось, что компонент принимает и отображает `metrics`.
   - *Стало*: Указано, что `metrics` в `ExportReportModal.tsx` затеняется переменной `_metrics` и игнорируется в пользу канонических данных из вызова Rust `exportSessionReportJson(sessionId)` во исполнение инварианта INV-12 (No activeMetrics leakage). Добавлена отметка о подозрении на архитектурный рудимент интерфейса.

4. **Параметр `metrics` в `synthesizeMarkdownReport` и `synthesizeHtmlReport` (Раздел 4)**:
   - *Было*: Описывалось, что генераторы форматируют метрики на основе входного параметра `metrics`.
   - *Стало*: Зафиксировано, что базовые шаблоны Markdown и HTML уже генерируются бэкендом со всеми метриками, а параметр `metrics` в функциях на клиенте нигде не читается и является мертвым кодом в сигнатуре.

5. **Алгоритм компоновки Markdown и HTML (Разделы 4.4 и 4.5)**:
   - *Было*: Расплывчатые фразы «встраиваются перед маркером», «заменяется на обновленный HTML-блок».
   - *Стало*: Точно описана логика:
     - Защита от дублирования префиксов слоев через `cleanLayerName` (`Layer 6: Canary Trap Engine` vs `Layer 6: Layer 6:`).
     - Логика бейджей `badge-danger`, `badge-warning`, `badge-clean` по `hazardLevel` и `status`.
     - Срез сниппетов инцидентов до 70 символов с экранированием.
     - Четырехуровневый каскад размещения печати в HTML (regex `sealDiv` → перед `session-vault` → перед `</body>` → append).

6. **Словари и каскады в `cotExporter.ts` (Раздел 5)**:
   - *Было*: Частичное упоминание словарей без точного состава и граничных условий.
   - *Стало*: Зафиксированы точные объемы словарей (`INTENT_MAP_EN`: 10 записей, `INTENT_MAP_RU`: 38 записей, `INTENT_KEY_TO_EN`: 21 запись), пятиступенчатый алгоритм `sanitizeCategoryTitle` с защитным барьером 60 символов, детальный алгоритм дедупликации `getReasoningSteps` (по ключу `seq-${sequenceId}` / `step-${stepId}` с выбором лучшей карточки) и фоллбэк копирования в буфер через невидимый `<textarea>`.

7. **Связи с другими частями системы (Раздел 9)**:
   - *Было*: Описаны только базовые связи со Store и AppHeader.
   - *Стало*: Добавлены связи `cotExporter` с `CotStreamView.tsx` (`formatTimestamp`, `getStepThoughtText`, `getStepCategoryTitle`, `getReasoningSteps`), `ThoughtCard.tsx` (`sanitizeCategoryTitle`), `CotHeaderControls.tsx` и `agentEventReducer.ts` (`formatTimestamp`).

8. **Матрица тестов (Раздел 11)**:
   - *Было*: Заявлено 23 теста (10 сьютов `ExportReportModal.test.tsx` и 13 `cotExporter.test.ts`), при этом в списке перечислялось 15 тестов.
   - *Стало*: Восстановлен полный список всех **32 тестов**:
     - 19 тестов в `ExportReportModal.test.tsx` (включая пропущенные тесты защиты от утечки `activeMetrics`, обогащения HTML-отчета, слияния путей и дедупликации).
     - 13 тестов в `cotExporter.test.ts`.

---

## 3. Подозрения на ошибки в коде

1. ⚠️ **Затененный проп `metrics: _metrics` в `ExportReportModal.tsx`**:
   - *Суть*: В строке 61 файла `src/components/export/ExportReportModal.tsx` проп переименовывается в `metrics: _metrics` и нигде в коде не читается. Все отображаемые значения берутся из `exportSessionReportJson`. При этом родительский компонент `src/components/modals/AppModals.tsx` передает `metrics={exportMetrics}`.
   - *Как должно быть по замыслу*: Если компонент обязан всегда отображать канонические метрики бэкенда, проп `metrics` должен быть исключен из `ExportReportModalProps` и убран из `AppModals.tsx`, чтобы устранить мертвое связывание данных.

2. ⚠️ **Мертвый параметр `metrics` в сигнатурах функций `reportGenerator.ts`**:
   - *Суть*: В функциях `synthesizeMarkdownReport` (строка 205) и `synthesizeHtmlReport` (строка 585) объявлен параметр `metrics?: { ... }`. Ни одна строчка в теле этих функций не читает `params.metrics`.
   - *Как должно быть по замыслу*: Параметр должен быть удален из интерфейсов входных параметров функций синтеза Markdown и HTML либо использован, если планировалось переопределение шапки отчета.

3. ⚠️ **Отсутствие нормализации путей в клиентском синтезаторе `synthesizeJsonReport`**:
   - *Суть*: В строке 514 `reportGenerator.ts` пути файлов проверяются только через `isValidModifiedFilePath(entry.filePath)`. В отличие от `synthesizeMarkdownReport`, функция не принимает `projectRoot` и не вызывает `normalizeFilePath`.
   - *Как должно быть по замыслу*: Даже в моковом синтезаторе пути должны проходить через `normalizeFilePath(entry.filePath, projectRoot)`, иначе относительные пути `./src/...` и пути с разным регистром дисков Windows `c:` vs `C:` дублируются в JSON.

4. ⚠️ **Жестко зашитая историческая дата фоллбэка `'2026-09-18T00:00:00.000Z'`**:
   - *Суть*: В строке 130 `ExportReportModal.tsx` и строке 472 `reportGenerator.ts` при отсутствии `snapshot` или `exportedAt` подставляется константа `'2026-09-18T00:00:00.000Z'`.
   - *Как должно быть по замыслу*: Должен использоваться динамический вызов `new Date().toISOString()`, чтобы дата экспорта всегда соответствовала моменту выгрузки.

---

## 4. Нерешённые вопросы и непонятные связи с другими частями

1. **Импорт утилит форматирования из presentation layer в store**:
   - `src/store/agentEventReducer.ts` импортирует `formatTimestamp` напрямую из `../components/cot/cotExporter`. Это нарушает слоистую архитектуру приложения (слой хранилища состояния и редьюсеров зависит от слоя UI-компонентов).
   - *Вопрос*: Планируется ли вынос `formatTimestamp` в независимый утилитный модуль ядра (например, `src/utils/time.ts`)?
2. **Передача `exportMetrics` из `AppModals.tsx`**:
   - В `src/components/modals/AppModals.tsx` в интерфейсе `AppModalsProps` объявлены обязательные поля `exportMetrics` (`duration`, `turns`, `tokens`, `costUsd`, `antiSlopScore`), которые формируются в `App.tsx` и передаются в `<ExportReportModal>`. Однако модальное окно их не читает.
   - *Вопрос*: Нужно ли сохранить `exportMetrics` в `AppModalsProps` для потенциального фоллбэка или интерфейс `AppModals` подлежит упрощению?
