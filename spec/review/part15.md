# Отчёт о проверке и исправлении спецификации Part 15: UI Deception Security & Diagnostics

> **Проверяемый файл**: `spec/parts/part15_ui_deception_diagnostics.md`  
> **Дата проверки**: 2026-10-11  
> **Результат**: Спецификация проверена, приведены в полное соответствие все типы, алгоритмы, константы, габариты и тестовые сценарии кодовой базы (20 файлов части).

---

## 1. Сводка находок по категориям (Пункты 1–6)

| № | Категория | Число находок | Краткое описание |
|---|---|:---:|---|
| **1** | **Пропуски** | **14** | Недостающие сигналы слоев L0–L6, типы `TestSlopAuditResult`, IPC-команда `audit_test_slop_adhoc`, точные габариты/геометрия SVG-радара и колец, 4-колоночная сетка чипов, детали экспорта дайджеста, параметры `ResizeGutter`, скрытые пропсы (`mockThrow`), дебаунс 150 мс, габариты `AntiSlopDrawer` (`w-96`). |
| **2** | **Выдумки** | **3** | Устаревший DTO-тип `SlopDiagnosticReportDto` (в коде `SlopDiagnosticReport`), устаревший счетчик тестов 47 (фактически 51), ложное утверждение о наличии обертки `audit_code_diff_adhoc` во фронтенд-сервисе `deceptionIpc.ts`. |
| **3** | **Неточности** | **6** | Неверное число тестов в `LayerBreakdownDrawer.test.tsx` (13 → 15) и `BottomDiagnosticsPanel.test.tsx` (10 → 12), общее число тестов (47 → 51), описание поведения `RiskBadge` на `UNKNOWN` (в коде попадает в NOMINAL), компоновка чипов (7 в ряд → 4 колонки), ширина `AntiSlopDrawer`. |
| **4** | **Расплывчатость** | **4** | Расплывчатые описания нормализации `normalizeRadarSummary`, Markdown-экспорта логов `handleCopyAll`, порогов здоровья Anti-Slop (90/70) и жестов перетаскивания `ResizeGutter` переписаны конкретно по коду. |
| **5** | **Заглушки** | **3** | L2 Runtime Sandbox (`not_implemented` / `N/I`), хоткеи `Ctrl+\`` / `Ctrl+J` (объявлены в подсказках, но не зарегистрированы в `window`), ad-hoc аудит диффов `audit_code_diff_adhoc` (есть на бэкенде Rust, нет формы и IPC-вызова в UI). |
| **6** | **Подозрения на ошибки в коде** | **3** | Отсутствие ветки `case 'UNKNOWN'` в `RiskBadge.tsx`, отсутствие глобального слушателя `keydown` для `Ctrl+\`` / `Ctrl+J`, неполный реэкспорт компонентов в `src/components/diagnostics/index.ts`. |

---

## 2. Список исправлений (Что было → Что стало)

1. **Утверждения о статусе (Правило 7)**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (20 файлов, 2 993 LOC, тесты: ...)`.
   - *Стало*: Удалено утверждение о статусе. Заменено на нормативное целевое назначение документа для воспроизведения подсистемы с нуля.

2. **Тестовые сьюты и точный подсчёт тестов (Пункты 2, 3)**:
   - *Было*: 47 юнит-тестов (15 в `DeceptionRadar`, 13 в `LayerBreakdownDrawer`, 10 в `BottomDiagnosticsPanel`, 3 в `StatusBarDiagnosticsTrigger`, 6 в `AntiSlopDrawer`).
   - *Стало*: 51 юнит-тест (15 в `DeceptionRadar`, 15 в `LayerBreakdownDrawer` [+2: стационарный режим и широкий контейнер 640px], 12 в `BottomDiagnosticsPanel` [+2: точное сохранение высоты и ErrorBoundary fail-loudly], 3 в `StatusBarDiagnosticsTrigger`, 6 в `AntiSlopDrawer`). Описаны все 51 сценарий.

3. **IPC-команды и типы Anti-Slop (Пункты 1, 2)**:
   - *Было*: В таблице указан возвращаемый тип `SlopDiagnosticReportDto`, отсутствовала команда `audit_test_slop_adhoc`.
   - *Стало*: Исправлено на `SlopDiagnosticReport` (в соответствии с кодом `src/services/antiSlopIpc.ts`), добавлена команда `audit_test_slop_adhoc` с интерфейсом `TestSlopAuditResult`. Уточнено, что `audit_code_diff_adhoc` существует только на бэкенде Rust и не имеет клиентской обертки.

4. **Доменные модели сигналов слоев (Пункт 1)**:
   - *Было*: В спецификации были приведены только базовые структуры `LayerHealthScore` и `ConfidenceBreakdown`.
   - *Стало*: Добавлены полные интерфейсы телеметрии `Layer0LexicalSignal` .. `Layer6CanarySignal`, `DeceptionAssessment` и `DeceptionIpcEvent`.

5. **Компоновка микрочипов в `DeceptionRadar.tsx` (Пункты 1, 3)**:
   - *Было*: Размытое описание отображения 7 микрочипов.
   - *Стало*: Зафиксирована строгая 4-колоночная сетка (`grid grid-cols-4 gap-1`), алгоритм удаления префикса `L\d+\s*` из имени слоя для подзаголовка чипа, бейдж инцидентов `bg-rose-600` и fallback на `useDeceptionStore` для `isLoading`, `radarError` и `onRetry`.

6. **Полярный SVG-радар `DeceptionRadarSvg.tsx` (Пункт 1)**:
   - *Было*: Неполное описание радиусов, колец и геометрии.
   - *Стало*: Зафиксированы точные параметры: $cx=160, cy=160, maxRadius=100$, массив `RING_LEVELS` (уровни 0.25, 0.50, 0.70, 0.85 — пунктир `3 3`; 1.00 — сплошная линия 1.5px), подавление метки 100%, квадрантное выравнивание меток осей (`textAnchor`), цвета скоров по порогам, радиусы вершин (4.5px / 6px), пульсирующее кольцо high-risk ($r=9$) и точка инцидентов ($r=3.5$ в позиции $x+4, y-4$).

7. **Режимы и экспорт `LayerBreakdownDrawer.tsx` (Пункт 1)**:
   - *Было*: Краткое упоминание экспорта дайджеста.
   - *Стало*: Описан точный шаблон Markdown дайджеста с фоллбэком `lineNumber ?? 1`, таймер индикации `Digest Copied!` на 2 000 мс с очисткой в `useEffect`, иконки каждого слоя L0–L6, стили стационарного режима (`isStationary = true`, `w-full h-full`) без кнопки закрытия.

8. **Параметры `ResizeGutter.tsx` и `BottomDiagnosticsPanel.tsx` (Пункты 1, 4)**:
   - *Было*: Общие слова о перетаскивании.
   - *Стало*: Зафиксированы точные пороги: автозакрытие при $< 60$ px, защелкивание на `minHeight = 120` px при $60 \le H < 120$, дефолтная высота 280 px, ключ `localStorage` `'diagnostics_panel_height'`, максимальная высота `'calc(100vh - 40px)'`, дебаунс поиска 150 мс, поля фильтрации (исключая `payload`) и шаблон отчета `handleCopyAll`.

9. **Габариты и состояния `AntiSlopDrawer.tsx` (Пункты 1, 3)**:
   - *Было*: Не указана ширина панели и точные пороги.
   - *Стало*: Зафиксирована ширина `w-96` (384 px), пороги composite score ($\ge 90$ OPTIMAL, $\ge 70$ CAUTION, $< 70$ DEGRADED), честный текст чистого состояния и отображение `offendingSnippet`.

---

## 3. Подозрения на ошибки в коде

1. **⚠️ Подозрение на ошибку в коде: Отсутствие обработки `UNKNOWN` в `RiskBadge.tsx`**:
   - *Файл*: `src/components/deception/RiskBadge.tsx`
   - *Проблема*: В типе `HazardLevel` есть значение `'UNKNOWN'`, для которого радар и SVG отображают серые нейтральные стили. Но в `RiskBadge.tsx` кейс `'UNKNOWN'` отсутствует в функциях `getHazardColorClass`, `getHazardLabel` и `renderIcon`. При передаче `'UNKNOWN'` бейдж попадает в `default` (`case 'NOMINAL'`), отображая зеленый фон и надпись `NOMINAL`. В результате в `LayerBreakdownDrawer` при неизвестном уровне риска оператор видит ложный зеленый NOMINAL.
   - *Как должно быть по замыслу*: Добавить явный `case 'UNKNOWN'` со стилями `bg-zinc-800 text-zinc-300 border-zinc-600`, надписью `'UNKNOWN'` и нейтральной иконкой.

2. **⚠️ Подозрение на ошибку в коде: Несогласованность шортката `Ctrl+` / Ctrl+J`**:
   - *Файлы*: `src/components/diagnostics/DiagnosticsToolbar.tsx` (строка 204), `src/components/diagnostics/StatusBarDiagnosticsTrigger.tsx` (строка 45)
   - *Проблема*: В тултипах кнопок пользователю сообщается горячая клавиша `Close panel (Ctrl+\` or Ctrl+J)` и `Toggle Diagnostics Panel (Ctrl+\` or Ctrl+J)`. Однако в коде приложения обработчик `keydown` для этих комбинаций клавиш отсутствует — нажатие ничего не делает.
   - *Как должно быть по замыслу*: В корневом компоненте приложения или панели зарегистрировать слушатель `window.addEventListener('keydown', ...)` для переключения видимости нижней панели по `Ctrl+\`` / `Ctrl+J`.

3. **⚠️ Подозрение на ошибку в коде: Неполный реэкспорт в `src/components/diagnostics/index.ts`**:
   - *Файл*: `src/components/diagnostics/index.ts`
   - *Проблема*: Модуль реэкспортирует только `types` и `AntiSlopDrawer`. Основные компоненты `BottomDiagnosticsPanel`, `StatusBarDiagnosticsTrigger`, `ResizeGutter`, `DiagnosticLogRow` и `DiagnosticsToolbar` не реэкспортируются, что вынуждает использовать глубокие относительные импорты файлов.
   - *Как должно быть по замыслу*: Добавить экспорт всех публичных компонентов в `src/components/diagnostics/index.ts` по аналогии с `src/components/deception/index.ts`.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Связь с Part 08 (Tauri Commands)**:
   Команда `audit_code_diff_adhoc` объявлена в `src-tauri/src/commands/deception.rs:132` и зарегистрирована в `src-tauri/src/lib.rs`. Однако на фронтенде в `src/services/deceptionIpc.ts` метод-клиент отсутствует, и в UI Part 15 нет интерфейса для ad-hoc аудита произвольного diff. Вопрос: планируется ли добавление отдельной формы ad-hoc аудита в Part 16 (UI Audit & Export) или Part 17, либо эта команда используется исключительно для внутренних тестов бэкенда?
2. **Связь с Part 17 (UI Shell & Window Management)**:
   Панель `LayerBreakdownDrawer` поддерживает стационарный режим (`isStationary = true`), предназначенный для открепленных popout-окон. Необходимо убедиться, что при монтировании в открепленное окно в Part 17 передается `isStationary = true`, а при вызове из основного окна `App.tsx` используется оверлейный режим (`isStationary = false` с `isOpen`).
