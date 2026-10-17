# Отчёт об аудите плана реализации для Part 14 (UI Inspection, Time-Travel & Swarm Conflict)

> **Статус документа**: Аналитический аудит существующего плана реализации (`implementation_plan.md`) на соответствие нормативным требованиям Part 14.  
> **Анализируемый документ**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`  
> **Первичные эталонные источники**:  
> 1. `spec/parts/part14_ui_inspection_replay.md`  
> 2. `spec/SPEC.md` (§5.1, §5.2, §6.3, §9, §10.6, §11.1, §11.2, §14)  
> 3. `spec/review/sync_part14.md` и `spec/review/part14.md`  
> 4. `spec/review/SYNC.md` (расхождения №13, №23, №24)  
> 5. Исходный код: `src/components/timetravel/`, `src/components/swarm/`, `src/components/diff/`, `src/components/telemetry/`, `src-tauri/src/lib.rs`, `src-tauri/src/commands/conflict.rs`  

---

## 1. Резюме аудита

В ходе аудита плана реализации (`implementation_plan.md`) применительно к части **Part 14 (UI Inspection, Time-Travel & Swarm Conflict)** выявлено **9 существенных искажений, упущений и самовольных решений**:

1. **Выдуманная IPC-команда `scrub_timetravel_state` (команда №16 плана)**: план записал несуществующую команду `scrub_timetravel_state` в официальный реестр 34 IPC-команд бэкенда (таблица 6.2). В SPEC.md §5.1 и коде Tauri такой команды нет; перемотка Time-Travel в UI (`TimeTravelScrubber.tsx`) выполняется исключительно на стороне клиента в React/Zustand.
2. **Выдуманный канал событий `timetravel:scrub-position` (канал №11 плана)**: план добавил несуществующее событие `timetravel:scrub-position` в реестр 11 каналов шины Tauri (таблица 6.3), исказив системную архитектуру шины событий.
3. **Искажение команды `get_swarm_conflicts` и потеря команды `get_blast_radius_matrix`**: в таблице 6.2 плана команда 25 `get_swarm_conflicts` названа «Матрица конфликтов роя агентов (blast radius)», а реальная команда `get_blast_radius_matrix` полностью потеряна. В спецификации `get_swarm_conflicts(window_ms: Option<u64>)` возвращает `Vec<SwarmConflictDto>`, а матрицу возвращает отдельная команда `get_blast_radius_matrix`.
4. **Упущение архитектуры вызовов `SwarmConflictRadar.tsx`**: план не зафиксировал, что компонент `SwarmConflictRadar` вызывает **только** `get_blast_radius_matrix`, а коллизии инкапсулированы внутри `BlastRadiusMatrixDto.conflicts` (прямой вызов `get_swarm_conflicts` из UI является выдумкой).
5. **Полная потеря нормативного решения SPEC.md §11.17 по `CompactionLedger`**: в плане ни в Фазе 5 (Part 10 `useAgentStore`), ни в Фазе 6 (Part 14 `ContextHealthRadar`), ни в Фазе 7 (Part 17 `AppModals`) не упомянута обязательная агрегация записей `CompactionRecord` в хранилище и их проброс в радар здоровья контекста, устраняющий заглушку пустого массива `[]`.
6. **Упрощение формулы безопасного времени до сжатия ($S_{\text{safe}}$)**: план декларативно указал `(возврат ∞ при расходе ≤ 0)`, проигнорировав обязательные условия: возврат `∞` допустим только при известном окне модели ($T_{\text{max}} \neq \text{null}$) и наличии запаса ($T_{\text{current}} < 0.85 \cdot T_{\text{max}}$). При неизвестном окне модели ($T_{\text{max}} = \text{null}$) по инварианту INV-12 строго возвращается `"n/a"`.
7. **Упущение дефекта парсинга удалений `/dev/null` (SPEC.md §10.6, п. 48)**: план упомянул «корректную обработку удалений», но не зафиксировал строгий алгоритмический контракт: при `parsed.newPath === '/dev/null'` приоритет выбора пути в `extractDiffHistoryFromSteps` обязан отдаваться `parsed.oldPath || argTarget` (в старом коде строка `'/dev/null'` была truthy и затирала настоящий путь к файлу).
8. **Упущение граничного случая завершения автовоспроизведения (SPEC.md §10.6, п. 50)**: в плане не отражено обязательное требование безусловного вызова `onReturnToLive()` при завершении автовоспроизведения шкалы в `TimeTravelScrubber.tsx` при пустом `availableSequences` (предотвращение застревания в историческом режиме).
9. **Упущение раскладки тестов Part 14 (5 сьютов, 42 теста Vitest)**: план указал агрегированное число 162 теста для всей Фазы 6, потеряв конкретную спецификацию 5 тест-сьютов Part 14.

---

## 2. Детальный реестр находок и расхождений

| № | Объект / Тема | Фрагмент плана (`implementation_plan.md`) | Источник требований | Что неверно в плане | Необходимая замена | Статус решения пользователя |
|---|---|---|---|---|---|---|
| **1** | **Выдуманная IPC-команда `scrub_timetravel_state`** | Раздел 6.2 строка 440: `| 16 | scrub_timetravel_state | Перемотка сессии на указанный шаг sequence_id | Фаза 1 / Фаза 4 |`. Раздел 5 Фаза 1 строка 181–182: «Снапшоты Time-Travel... Валидация границы шага с генерацией TimeTravelError::SequenceOutOfRange». | `SPEC.md` (§5.1 строки 992–1032), `part14_ui_inspection_replay.md` (§1 п. 6, §3.2, §5.5), `src-tauri/src/lib.rs:54-89`. | В перечне 34 IPC-команд команды `scrub_timetravel_state` не существует. Команда №16 в SPEC.md — это `open_popout_window`. Перемотка Time-Travel в UI является полностью клиентской операцией (фильтрация событий/шагов по `currentScrubSequence` и управление плеером в React). На бэкенде `TimeTravelEngine` — это внутренний механизм без отдельной IPC-ручки. | Удалить `scrub_timetravel_state` из таблицы 6.2. Описать Time-Travel как клиентский компонент `TimeTravelScrubber.tsx`, управляющий указателем `currentScrubSequence` через колбэки `onScrub` и `onReturnToLive`. | **Выдумка плана отклонена.** Действует канонический перечень SPEC.md §5.1. |
| **2** | **Выдуманный канал событий `timetravel:scrub-position`** | Раздел 6.3 строка 476: `| 11 | timetravel:scrub-position | UI -> Rust | Синхронизация позиции скруббера времени |`. | `SPEC.md` (§5.2 строки 1044–1060), `part14_ui_inspection_replay.md` (§1, §5.5, §6.1), `sync_part14.md` (§1 строки 19, 30). | Канала `timetravel:scrub-position` в шине Tauri не существует. Позиция скруббера — локальный стейт UI (`useState`/Zustand). Позиция не транслируется в Rust через события Tauri. Реальный канал №11 в SPEC.md §5.2 — это `notification:action-clicked`. | Удалить `timetravel:scrub-position` из таблицы 6.3. Зафиксировать канонические 11 событий шины Tauri из SPEC.md §5.2. | **Выдумка плана отклонена.** Действует SPEC.md §5.2. |
| **3** | **Искажение `get_swarm_conflicts` и потеря `get_blast_radius_matrix`** | Раздел 6.2 строка 449: `| 25 | get_swarm_conflicts | Матрица конфликтов роя агентов (blast radius) | Фаза 3 / Фаза 4 |`. | `SPEC.md` (§5.1 строки 1030–1031), `part14_ui_inspection_replay.md` (§1 п. 5, §3.4, §6.1 п. 2), `src-tauri/src/commands/conflict.rs:32, 48`, `SYNC.md` (расхождение №13). | План смешал две разные команды: 1) `get_swarm_conflicts(window_ms: Option<u64>)` возвращает `Vec<SwarmConflictDto>`; 2) `get_blast_radius_matrix()` возвращает `Option<BlastRadiusMatrixDto>`. Команда `get_blast_radius_matrix` полностью пропущена в таблице плана. | Восстановить обе команды в таблице 6.2 с корректными сигнатурами: №33 `get_swarm_conflicts(windowMs: Option<u64>)` и №34 `get_blast_radius_matrix()`. | **Искажение плана исправлено.** Утверждены команды SPEC.md §5.1. |
| **4** | **Архитектура вызовов в `SwarmConflictRadar.tsx`** | Раздел 5 Фаза 6 строка 340: `SwarmConflictRadar.tsx: визуализация пересечения областей модификации файлов агентами роя.` (без деталей вызовов). | `part14_ui_inspection_replay.md` (§1 п. 5, §5.4, §6.1 п. 2), `review/part14.md` (§1 п. 2, §2 п. 5), `SYNC.md` (расхождение №24). | План не зафиксировал, что `SwarmConflictRadar.tsx` вызывает **исключительно** IPC-метод `get_blast_radius_matrix`. Список коллизий уже инкапсулирован внутри `BlastRadiusMatrixDto.conflicts`, прямой опрос `get_swarm_conflicts` из этого компонента не выполняется. Также имя компонента строго `SwarmConflictRadar.tsx` (не Modal). | Зафиксировать в описании Фазы 6, что `SwarmConflictRadar.tsx` использует `getBlastRadiusMatrix()`, выводит 3 HUD-метрики (`Files Touched`, `Active Collisions`, `Swarm Agents`), карточки коллизий и матрицу файлов с бейджем `RACE`. | **Утверждено в Part 14 §5.4 и SYNC.md №24.** |
| **5** | **Потеря агрегации `CompactionRecord` в Store (решение SPEC.md §11.17)** | Раздел 5 Фаза 5 строки 305–306; Фаза 6 строка 342; Фаза 7 строка 377. Упоминание агрегации записей сжатия отсутствует. | `SPEC.md` (§11.1 вопрос 17), `part14_ui_inspection_replay.md` (§1 п. 7, §3.3, §5.8, §6.1 п. 1), `sync_part14.md` (§2 п. 1). | План полностью потерял нормативное решение SPEC.md §11.17: события `compactionOccurred` обязаны сохранять `record: CompactionRecord` в `useAgentStore.compactions: Record<SessionId, CompactionRecord[]>`. В `AppModals.tsx` этот массив должен передаваться в `ContextHealthRadar`, устраняя заглушку `[]`. | Добавить в Фазу 5 агрегацию `compactions` в `useAgentStore` и `agentEventReducer`, в Фазу 6 — приём пропа `compactions` в `ContextHealthRadar`/`CompactionLedger`, в Фазу 7 — передачу из `AppModals`. Унифицировать `CompactionMilestone` с `CompactionRecord` по полю `timestampMs`. | **Решение SPEC.md §11.17 является нормативным.** Включить в план. |
| **6** | **Расчёт безопасного времени до сжатия ($S_{\text{safe}}$) и инвариант INV-12** | Раздел 5 Фаза 6 строка 342: «Расчет скорости сгорания токенов (возврат $\infty$ при расходе $\le 0$)». | `part14_ui_inspection_replay.md` (§2 INV-12, §4.8 строки 507–517), `SPEC.md` (§10.6 п. 49). | Формулировка плана некорректна: возврат маркера бесконечности допустим **только** при известном окне модели ($T_{\text{max}} \neq \text{null}$) и $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$. Если $T_{\text{max}} = \text{null}$, по инварианту INV-12 строго возвращается `null` (`"n/a"` в UI). Если порог 85% превышен — строго `0`. | Уточнить логику в Фазе 6: $S_{\text{safe}} = \lfloor (0.85 \cdot T_{\text{max}} - T_{\text{current}}) / V_{\text{burn}} \rfloor$. При $T_{\text{max}} = \text{null}$ -> `null` (`"n/a"`); при $T_{\text{current}} \ge 0.85 \cdot T_{\text{max}}$ -> `0`; при $V_{\text{burn}} \le 0$ и наличии запаса -> `"∞"`. | **Утверждено в Part 14 §4.8 и SPEC.md §10.6 п. 49.** |
| **7** | **Разрешение пути при удалении файла в `diffParser.ts`** | Раздел 5 Фаза 6 строка 339: «корректная обработка удалений (`/dev/null`) с сохранением исходного пути». | `part14_ui_inspection_replay.md` (§4.5 строки 451–456), `SPEC.md` (§10.6 п. 48), `review/part14.md` (§3 п. 1). | План не зафиксировал суть дефекта: при удалении файла патч имеет `+++ /dev/null`, и старое выражение `newPath || oldPath || argTarget` выбирало строку `'/dev/null'`. Нормативное требование: если `parsed.newPath === '/dev/null'`, приоритет выбора пути обязан отдаваться `parsed.oldPath || argTarget`. | Явно зафиксировать алгоритмическое правило выбора пути при `newPath === '/dev/null'` в описании Фазы 6. | **Утверждено в SPEC.md §10.6 п. 48.** |
| **8** | **Завершение автовоспроизведения в `TimeTravelScrubber.tsx`** | Раздел 5 Фаза 6 строка 341: «Вызов `onReturnToLive()` при окончании воспроизведения». | `part14_ui_inspection_replay.md` (§5.5 строки 647–650), `SPEC.md` (§10.6 п. 50), `review/part14.md` (§3 п. 3). | План не указал причину и условия бага: в старом коде при пустом массиве `availableSequences` при `currentSequence >= maxSequence` вызывался только `setIsPlaying(false)` без `onReturnToLive()`, из-за чего интерфейс застревал в историческом режиме. Требование: вызывать `onReturnToLive()` в обоих режимах шкалы. | Дополнить описание в Фазе 6: безусловный вызов `onReturnToLive()` при `currentSequence >= maxSequence` независимо от наличия дискретных шагов. | **Утверждено в SPEC.md §10.6 п. 50.** |
| **9** | **Спецификация тестов Part 14 (5 сьютов, 42 теста Vitest)** | Раздел 4 строка 152; раздел 5 Фаза 6 строка 351, 355. | `part14_ui_inspection_replay.md` (§8.2 строки 756–805), `review/part14.md` (§1 п. 2, §2 п. 10). | В плане тесты Part 14 растворены в общем числе 162 теста без указания точной структуры. В Part 14 зафиксировано ровно 5 тест-сьютов и 42 теста Vitest: `diffParser.readonly.test.ts` (5), `diffParser.opencodeExport.test.ts` (4), `InlineDiffViewer.test.tsx` (14), `TimeTravelScrubber.test.tsx` (6), `ContextHealthRadar.test.tsx` (13). | Включить явный перечень 5 тест-сьютов и 42 тестов Part 14 в критерии приёмки Фазы 6. | **Утверждено в Part 14 §8.2.** |

---

## 3. Предложения плана, самовольно объявленные утверждёнными решениями

В анализируемом плане реализации выявлено **4 пункта**, где автор плана самовольно объявил утверждёнными свои предложения либо ввёл вымышленные интерфейсы:

1. **Объявление IPC-команды `scrub_timetravel_state` частью ядра системы (Раздел 6.2, №16)**:
   - *Что сделал план*: Включил вымышленную команду `scrub_timetravel_state` в реестр 34 команд Tauri под номером 16, вытеснив реальную команду `open_popout_window`.
   - *Фактический статус*: **Выдумка автора плана.** В SPEC.md §5.1, в `src-tauri/src/lib.rs` и спецификациях частей никакой команды `scrub_timetravel_state` нет. Перемотка Time-Travel в UI работает на клиенте без IPC-вызовов к Rust.
2. **Включение вымышленного события `timetravel:scrub-position` в Event Bus (Раздел 6.3, №11)**:
   - *Что сделал план*: Зафиксировал вымышленный канал `timetravel:scrub-position` (UI -> Rust) как один из 11 каналов событий приложения.
   - *Фактический статус*: **Выдумка автора плана.** В SPEC.md §5.2 и коде проекта такого события нет. События Tauri служат для оповещения фронтенда о фоновых процессах бэкенда (`agent:stream-batch`, `deception:radar-updated`, `diagnostics:backend-log` и др.).
3. **Объявление вопроса о Time-Travel границе решённым (Раздел 1.2, п. 1)**:
   - *Что сделал план*: Записал в неблокирующие вопросы: «Time-Travel граница шага... Рекомендация: Возвращать строгую ошибку SequenceOutOfRange с логированием, на клиенте ползунок ограничивается max_seq».
   - *Фактический статус*: **Не утверждено пользователем.** В SPEC.md §11.1 вопрос 1 прямо помечен как «*(решение координатора, не проверено по коду — утвердить пользователю)*». Более того, в клиентском UI (`TimeTravelScrubber.tsx`) при вводе шага больше `maxSequence` значение безопасно клампится: `Math.max(minVal, Math.min(maxSequence, parsed))`.
4. **Объединение `get_swarm_conflicts` и матрицы `BlastRadiusMatrix` в одну команду (Раздел 6.2, №25)**:
   - *Что сделал план*: Назвал команду 25 `get_swarm_conflicts` «Матрица конфликтов роя агентов (blast radius)», а саму команду `get_blast_radius_matrix` вычеркнул из плана.
   - *Фактический статус*: **Самовольное искажение.** В SPEC.md §5.1 и `src-tauri/src/commands/conflict.rs` это две раздельные команды с разными DTO (`Vec<SwarmConflictDto>` vs `Option<BlastRadiusMatrixDto>`).

---

## 4. Конкретные правки для внесения в `implementation_plan.md`

Для приведения плана реализации в полное соответствие со спецификацией Part 14 необходимо внести следующие исправления:

1. **Раздел 1.2, п. 1 (строки 66–67)**:
   - Уточнить статус вопроса: пометка «(требует утверждения пользователем; на клиенте в `TimeTravelScrubber` реализован безопасный клампинг к `maxSequence` через `Math.min`)».
2. **Раздел 5, Фаза 5 (строки 305–306)**:
   - Дополнить описание `useAgentStore.ts`: включить хранение `compactions: Record<SessionId, CompactionRecord[]>`.
   - Дополнить описание `agentEventReducer.ts`: обработка события `compactionOccurred` с сохранением `record: CompactionRecord` в сессию (решение SPEC.md §11.17).
3. **Раздел 5, Фаза 6 (строки 339–342)**:
   - В описании `InlineDiffViewer.tsx` и `diffParser.ts` зафиксировать:
     * При `parsed.newPath === '/dev/null'` выбирать `parsed.oldPath || argTarget` (SPEC.md §10.6 п. 48).
     * Создание файлов без diff формирует ревизию `created (no diff)` с `oldPath = '/dev/null'` (DIFF-03).
     * Отсечение read-only источников через `isReadOnlyDiffSource` (BUG-012).
     * При повреждённом diff рендерить плейсхолдер `Unable to parse unified diff structure` (SPEC.md §10.6 п. 41).
     * В Split-режиме внутристрочная подсветка символов намеренно отключается.
   - В описании `SwarmConflictRadar.tsx` указать:
     * Вызывает исключительно `get_blast_radius_matrix`.
     * Отображает 3 HUD-метрики (`totalFilesTouched`, `collisionCount`, `activeSwarmSessions`), карточки коллизий и матрицу файлов с бейджем `RACE`.
   - В описании `TimeTravelScrubber.tsx` указать:
     * Клиентский компонент без IPC; управляет `currentScrubSequence`.
     * Безусловный вызов `onReturnToLive()` при `currentSequence >= maxSequence` (SPEC.md §10.6 п. 50).
     * Статус: компонент автономной готовности (в layout временно не смонтирован).
   - В описании `ContextHealthRadar.tsx` и `CompactionLedger.tsx` указать:
     * Приём `compactions: CompactionRecord[]` из хранилища (решение SPEC.md §11.17), устранение заглушки пустого массива `[]`.
     * Расчёт безопасного времени: возврат `"∞"` только при $V_{\text{burn}} \le 0$ и $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$ при известном $T_{\text{max}}$; при $T_{\text{max}} = \text{null}$ строго `"n/a"` (INV-12, SPEC.md §10.6 п. 49).
     * 240-градусный SVG-спидометр `ContextGaugeSvg` ($R=60, C \approx 376.99$, arcFraction $= 2/3$, поворот `-rotate-120`).
4. **Раздел 5, Фаза 6, критерии приёмки (строка 355)**:
   - Зафиксировать обязательное прохождение 5 тест-сьютов (42 теста Vitest) Part 14:
     * `diffParser.readonly.test.ts` (5 тестов)
     * `diffParser.opencodeExport.test.ts` (4 теста)
     * `InlineDiffViewer.test.tsx` (14 тестов)
     * `TimeTravelScrubber.test.tsx` (6 тестов)
     * `ContextHealthRadar.test.tsx` (13 тестов)
5. **Раздел 5, Фаза 7 (строка 377)**:
   - В описании `AppModals.tsx` указать передачу активных вех сжатия сессии в `ContextHealthRadar`: `<ContextHealthRadar snapshot={contextSnapshot} compactions={activeCompactions} />`.
6. **Раздел 6.2, Таблица 34 IPC-команд (строки 423–459)**:
   - Удалить команду `scrub_timetravel_state` (№16).
   - Разделить команды №33 и №34:
     * `get_swarm_conflicts` (`windowMs: Option<u64>` -> `Vec<SwarmConflictDto>`)
     * `get_blast_radius_matrix` (*нет* -> `Option<BlastRadiusMatrixDto>`)
   - Привести всю таблицу к каноническому виду SPEC.md §5.1.
7. **Раздел 6.3, Таблица 11 каналов событий (строки 463–477)**:
   - Удалить канал `timetravel:scrub-position` (№11).
   - Привести таблицу к каноническому виду SPEC.md §5.2 (№11 — `notification:action-clicked`).
