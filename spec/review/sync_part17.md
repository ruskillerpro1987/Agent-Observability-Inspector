# Отчёт о сверке Part 17 (UI Shell & Window Management) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026  
> **Объект сверки**: [`spec/parts/part17_ui_shell_popouts.md`](file:///f:/AI/Verification/spec/parts/part17_ui_shell_popouts.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур**: Исходный код `src/App.tsx`, `src/DetachedApp.tsx`, `src/main.tsx`, `src/components/header/AppHeader.tsx`, `src/components/modals/AppModals.tsx`, `src/components/export/ExportReportModal.tsx`, `src/services/opencodeIpc.ts`, `src/services/deceptionIpc.ts`, `src/services/backendLogIpc.ts`, `src-tauri/src/commands/conflict.rs`, `src-tauri/src/commands/window.rs`, `src/domain/types.ts`  
> **Статус кода проекта**: Код проекта не изменялся (строго соблюдён запрет на правки кода в `src/` и `src-tauri/`).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part17_ui_shell_popouts.md` проведён детальный терминологический аудит на соответствие Глоссарию `SPEC.md`. Все контекстные жаргонизмы и устаревшие формулировки заменены на канонические термины:

| Строка / Раздел Part 17 | Исходная формулировка | Заменено на каноническую | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| Заголовок (строка 1) | `Popout Windows & Modals` | `Detached Windows & Modals` | Канонический термин: **`Detached Window` / Открепленное окно**. Запрещены: *Popout window, Floating window, Separate window*. |
| §1 (строка 9, 59) | `всплывающие окна агентов (Popout windows)` | `открепленные окна (Detached Windows)` | Устранение запрещенного термина *Popout window*. |
| §1 (строка 56) | `процентом детектора обмана` | `процентом совокупного риска Deception Radar` | Канонический термин: **`Deception Radar` / Радар детекции обмана, 7-уровневый радар**. Запрещены: *Anti-cheat radar, Risk radar*. |
| §1 (строка 56) | `инспектором Anti-Slop` | `инспектором Anti-Slop Guardian` | Канонический термин: **`Anti-Slop Guardian` / Инспектор анти-слопа**. Запрещены: *Code health checker, Test auditor*. |
| §1 (строка 56) | `радаром коллизий роя` | `Swarm Conflict Radar (Радаром конфликтов роя)` | Канонический термин: **`Swarm Conflict Radar` / Радар конфликтов роя**. Запрещены: *Collision matrix, Divergence tracker*. |
| §1 (строка 56) | `печатью SHA-256` | `криптографической печатью (Cryptographic Seal) SHA-256` | Канонический термин: **`Cryptographic Seal` / Криптографическая печать**. Запрещены: *Audit hash, Integrity seal*. |
| §2 (строка 68) | `INV-12 Context & Telemetry Invariant` | `INV-12 Model-Agnostic Telemetry` | Точная синхронизация названия инварианта с `SPEC.md §3.2` и `§9`. |
| §2 (строка 70) | — | Добавлен инвариант `UI-KEY-01: Global Keyboard Shortcuts` | Требование SPEC.md §6.4 и §10.6.52 по глобальным горячим клавишам. |
| §4.1 (строка 136) | `trayStatus?: 'idle' | 'attention' | 'critical'` | Помечено как `deprecated` per SPEC.md §10.6.58 | Удаление мертвого свойства из интерфейса `AppHeaderProps`. |
| §4.2 (строка 258) | `exportMetrics?: { ... }` | Помечено как подлежащее удалению per SPEC.md §11.2.4 / §10.6.54 | Устранение передачи неиспользуемого объекта в модальное окно экспорта. |
| §4.4 (строка 296) | `backend-log` | `diagnostics:backend-log` | Каноническое системное событие ядра Rust (SPEC.md §11.2.5). |
| §4.4 (строка 297) | `critical-hazard-detected` | `deception:critical-hazard` | Каноническое системное событие детектора обмана (SPEC.md §11.2.5). |
| §4.4 (строка 298) | — | Добавлено событие `deception:radar-updated` | Синхронизация реестра событий с решением SPEC.md §11.2.5. |
| §6.2 (строка 778) | `since_ms: u64 (обычно 0)` | `window_ms: Option<u64> (0 = весь период)` | Точная сигнатура команды `get_swarm_conflicts` в Rust бэкенде (SPEC.md §11.1.21). |

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 17 внесены нормативные архитектурные требования, утвержденные в разделах 10 и 11 `SPEC.md`:

### 2.1. Удаление неиспользуемых свойств `trayStatus` из `AppHeaderProps` (решение SPEC.md §10.6.58)
- **Контекст и проверка по коду**:
  - В `src/components/header/AppHeader.tsx:304` интерфейс `AppHeaderProps` объявляет `trayStatus?: 'idle' | 'attention' | 'critical'` и `onOpenTrayStatus?: () => void`.
  - При этом в сигнатуре компонента `export const AppHeader = memo(function AppHeader(...)` эти свойства не деструктурируются и в разметке хедера не участвуют.
  - В `src/App.tsx:334` статус системного трея выводится исключительно в футере (`Tray: {trayStatus.status}`).
  - В тестах `src/components/header/AppHeader.test.tsx:143` зафиксировано явное утверждение: `expect(screen.queryByTestId('tray-status-badge-btn')).toBeNull()`.
- **Оценка решения**: Решение координатора полностью обосновано — поля остались как рудимент старых прототипов до выноса трея в футер (веха BUG-009 для устранения jank при драге окна).
- **Внесено в Part 17 (§4.1, §5.4, §9 п. 1, §10 п. 4)**: Зафиксировано нормативное требование об удалении `trayStatus` и `onOpenTrayStatus` из интерфейса `AppHeaderProps`.

### 2.2. Унификация детекции режима `detached` в точке входа (решение SPEC.md §10.6.59)
- **Контекст и проверка по коду**:
  - В `src/main.tsx:13` проверка режима окна выполнялась строго как `window.location.search.includes('mode=detached')`.
  - При этом внутри `src/DetachedApp.tsx:13-20` заложен разбор параметров как из `window.location.search`, так и из хэш-маршрутизации (`window.location.hash.includes('?')`).
  - При запуске в окружении с хэш-роутингом (например, `index.html#/?mode=detached`) `main.tsx` ошибочно монтировал главное окно `App` вместо `DetachedApp`.
- **Внесено в Part 17 (§5.1, §9 п. 2, §10 п. 8)**: Закреплено нормативное требование — `main.tsx` обязан проверять подстроку `mode=detached` как в `window.location.search`, так и в `window.location.hash`.

### 2.3. Устранение мертвого слушателя критических угроз в `App.tsx` (решение SPEC.md §10.6.60)
- **Контекст и проверка по коду**:
  - В `src/App.tsx:198` вызывался `subscribeToCriticalHazard(() => {})` с пустым телом обработчика.
  - Реальная подписка на события `deception:critical-hazard` и обновление состояния детектора обмана централизованы в `useDeceptionStore.initializeSubscriptions()`.
  - Пустой слушатель в `App.tsx` приводил к созданию избыточных IPC-подписок на уровне Tauri.
- **Внесено в Part 17 (§5.6, §9 п. 3, §10 п. 7)**: Зафиксировано удаление мертвого вызова `subscribeToCriticalHazard` из `App.tsx`.

### 2.4. Полный маппинг движков в `exportEngine` (решение SPEC.md §10.6.61)
- **Контекст и проверка по коду**:
  - В `src/App.tsx:296-300` функция `exportEngine` проверяла только `'antigravity'` и `'claude_code'`, а для всех остальных возвращала `'OpenCode'`.
  - При экспорте отчета сессии Cursor или Cline/Roo движок ошибочно фиксировался как `OpenCode`.
- **Внесено в Part 17 (§5.6, §9 п. 4, §10 п. 7)**: Закреплено требование явного маппинга всех 6 движков: `Antigravity`, `Claude Code`, `Cursor`, `Cline`, `Roo`, `OpenCode`.

### 2.5. Удаление мертвого пропа `exportMetrics` из `AppModalsProps` (решения SPEC.md §11.2.4 и §10.6.54)
- **Контекст и проверка по коду**:
  - В `src/App.tsx:344` формировался объект `exportMetrics`, который передавался в `AppModals.tsx:158`, а оттуда в `ExportReportModal.tsx:61`.
  - В `src/components/export/ExportReportModal.tsx:61` этот проп затенялся как `metrics: _metrics` и нигде в коде не читался, так как модальное окно запрашивает канонический снимок сессии от Rust бэкенда (`exportSessionReportJson(sessionId)`).
- **Внесено в Part 17 (§4.2, §5.5, §8, §9 п. 5, §10 п. 5)**: Проп `exportMetrics` помечен как подлежащий полному удалению из интерфейса `AppModalsProps` и вызовов компонентов.

### 2.6. Отображение `activeDbLabel` в нижнем статус-баре (решение SPEC.md §11.1.20)
- **Контекст и проверка по коду**:
  - В `src/App.tsx:320-335` отсутствовала ветка для `engine === 'claude_code'` (сессия ошибочно падала в `opencode.db` / `Local Storage`).
  - Для `engine === 'antigravity'` выводился устаревший прототипный ярлык `${sessId.slice(0, 8)}.db (Live WAL)`, хотя Antigravity читается из `state.vscdb` и Protobuf.
- **Внесено в Part 17 (§5.6, §9 п. 6, §10 п. 7)**: Для Claude Code зафиксирован ярлык `'claude-transcripts.jsonl'`, для Antigravity — `'state.vscdb / protobuf'`.

### 2.7. Параметры опроса конфликтов роя `get_swarm_conflicts` (решение SPEC.md §11.1.21)
- **Контекст и проверка по коду**:
  - В `src-tauri/src/commands/conflict.rs` команда объявлена как `pub async fn get_swarm_conflicts(window_ms: Option<u64>)`.
  - Во фронтенде `src/services/opencodeIpc.ts:74` вызывает `invoke('get_swarm_conflicts', { windowMs })`. В `src/App.tsx:288` передаётся `0`.
  - В старой редакции Part 17 ошибочно фигурировал параметр `since_ms: u64`.
- **Внесено в Part 17 (§5.6, §6.2, §8, §9 п. 9, §10 п. 7)**: Зафиксирован параметр `window_ms: Option<u64>` (0 = весь период), а возможный переход на инкрементальный опрос `since_ms` задокументирован как открытый вопрос §11.1.21 для будущей оптимизации роя.

### 2.8. Унификация системных событий Tauri IPC (решение SPEC.md §11.2.5)
- **Контекст и проверка по коду**:
  - В `src/services/backendLogIpc.ts` используется событие `diagnostics:backend-log` (payload `BackendLogPayload`).
  - В `src/services/deceptionIpc.ts` используются события `deception:critical-hazard` (payload `{ sessionId, timestampMs, riskScore }`) и `deception:radar-updated` (payload `DeceptionRadarSummary`).
- **Внесено в Part 17 (§4.4, §6.2, §8, §10 п. 7)**: Таблица IPC и описание подписок обновлены на канонические имена с префиксами подсистем.

### 2.9. Глобальные клавиатурные сокращения UI-KEY-01 (решение SPEC.md §10.6.52 / §6.4)
- **Контекст и проверка по коду**:
  - В `src/App.tsx` реализован перехват клавиш: `Ctrl+\`` / `Ctrl+J` переключают `BottomDiagnosticsPanel`, а `Escape` закрывает активные модальные окна и шторки.
- **Внесено в Part 17 (§2, §5.6, §9 п. 7, §10 п. 7)**: Инвариант UI-KEY-01 формализован в спецификации Part 17.

### 2.10. Инвариант Model-Agnostic Telemetry (решение SPEC.md §10.5.30 / INV-12)
- **Контекст и проверка по коду**:
  - В `src/domain/types.ts:46` поле `costUsd` типизировано как `number | null`.
  - В старых черновиках Part 17 и фоллбэках `DetachedApp.tsx` проскальзывало `costUsd: 0`.
- **Внесено в Part 17 (§2, §4.2, §5.7, §9 п. 8, §10 п. 6)**: Зафиксирован строгий запрет на синтетические нули — `costUsd: null`.

---

## 3. Выявленные расхождения между SPEC.md, Part 17 и реальным кодом

В ходе глубокой кросс-верификации выявлены следующие расхождения и определены правила их трактовки:

### Расхождение №1: Сигнатура и аргументы IPC-команды `get_swarm_conflicts`
- **В старой редакции Part 17 (§6.2, §8)**: Указывался параметр `since_ms: u64 (обычно 0)` с описанием инкрементального опроса.
- **В реальном коде бэкенда (`src-tauri/src/commands/conflict.rs:18`)**:
  ```rust
  #[tauri::command]
  pub async fn get_swarm_conflicts(
      state: State<'_, AppState>,
      window_ms: Option<u64>,
  ) -> Result<Vec<ConflictRecord>, String>
  ```
- **В коде фронтенда (`src/services/opencodeIpc.ts:74` и `src/App.tsx:288`)**:
  ```typescript
  export async function getSwarmConflicts(windowMs?: number): Promise<ConflictRecord[]> {
    return invoke('get_swarm_conflicts', { windowMs });
  }
  // в App.tsx:
  const records = await getSwarmConflicts(0);
  ```
- **В SPEC.md §11.1.21 (Вопрос 21)**: Зафиксировано расхождение между проектным планом (инкрементальный опрос `since_ms`) и кодовой базой (`window_ms: Option<u64>`).
- **Вердикт**: Согласно базовому правилу сверки (*«правильным считать то, что подтверждено реальным кодом»*), каноническим параметром команды является **`window_ms: Option<u64>`**. Переход на инкрементальный опрос `since_ms` оставлен как архитектурный вопрос масштабирования. В спецификации Part 17 таблица 6.2 и описание поллинга исправлены на `window_ms: Option<u64>`.

### Расхождение №2: Наименование событий Tauri IPC ядра Rust и детектора обмана
- **В старой редакции Part 17 (§4.4, §6.2)**: Указывались устаревшие имена событий `backend-log` и `critical-hazard-detected`.
- **В реальном коде (`src/services/backendLogIpc.ts:16`, `src/services/deceptionIpc.ts:40, 52`)**:
  - `diagnostics:backend-log` с полезной нагрузкой `BackendLogPayload`.
  - `deception:critical-hazard` с полезной нагрузкой `{ sessionId: string, timestampMs: number, riskScore: number }`.
  - `deception:radar-updated` с полезной нагрузкой `DeceptionRadarSummary`.
- **В SPEC.md §11.2.5 (Противоречие 5)**: Утверждено приведение всех событий к формату `<подсистема>:<событие>`.
- **Вердикт**: В спецификации Part 17 зафиксированы реальные имена событий из кодовой базы и SPEC.md §11.2.5.

### Расхождение №3: Неиспользуемый проп `exportMetrics` в цепочке `App.tsx` -> `AppModals` -> `ExportReportModal`
- **В коде проекта**:
  - `src/App.tsx:344`: собирает объект `exportMetrics` из состояния UI и передает его в `AppModals`.
  - `src/components/modals/AppModals.tsx:158`: принимает `exportMetrics` и пробрасывает в `ExportReportModal`.
  - `src/components/export/ExportReportModal.tsx:61`: деструктурирует `{ metrics: _metrics }` и **полностью игнорирует его**, запрашивая канонический снимок сессии от бэкенда Rust через IPC `exportSessionReportJson(sessionId)` (инвариант SEAL-01).
- **В SPEC.md §11.2.4 (Противоречие 4)**: Утверждено удаление мертвого пропа `exportMetrics` из интерфейса `AppModalsProps`.
- **Вердикт**: В Part 17 внесено примечание о статусе `deprecated` и требование об удалении пропа `exportMetrics` в целевой архитектуре.

### Расхождение №4: Ярлык базы данных Antigravity в статус-баре
- **В коде проекта (`src/App.tsx:327`)**:
  ```typescript
  if (selectedAgent?.engine === 'antigravity') {
    return `${currentSessionId.slice(0, 8)}.db (Live WAL)`;
  }
  ```
- **В архитектуре проекта (SPEC.md §3.2, §11.1.20)**: Агент Antigravity считывается через VS Code SQLite State DB (`state.vscdb`) и Protobuf-сессии (`~/.gemini/antigravity/conversations/`), а не через произвольный файл `.db (Live WAL)`.
- **В SPEC.md §11.1.20 (Вопрос 20)**: Утверждено выводить для Antigravity ярлык `'state.vscdb / protobuf'`, а для Claude Code — `'claude-transcripts.jsonl'`.
- **Вердикт**: В спецификации Part 17 зафиксировано каноническое решение SPEC.md §11.1.20, отражающее реальный источник данных адаптера Antigravity.

### Расхождение №5: Поле `costUsd` в объекте fallback-сессии `DetachedApp`
- **В коде проекта (`src/DetachedApp.tsx:57`)**: В объекте-заглушке `fallbackSession` указано `costUsd: 0`.
- **В инварианте INV-12 Model-Agnostic Telemetry (SPEC.md §3.2, §9, §10.5.30)**: Расчет стоимости токенов запрещен, прайс-таблицы отсутствуют, `costUsd` обязан быть строго `null`.
- **Вердикт**: В спецификации Part 17 зафиксировано требование `costUsd: null` в соответствии с архитектурным инвариантом INV-12.

---

## 4. Резюме

Документ [`spec/parts/part17_ui_shell_popouts.md`](file:///f:/AI/Verification/spec/parts/part17_ui_shell_popouts.md) полностью синхронизирован с мастер-спецификацией [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) и подтвержден реальным кодом:
1. **Терминология**: Внедрены канонические термины `Detached Window`, `Deception Radar`, `Anti-Slop Guardian`, `Swarm Conflict Radar`, `Cryptographic Seal`, `CoT`, `StepCard`.
2. **Решения разделов 10 и 11**: Интегрированы решения §10.6.58 (очистка `AppHeaderProps`), §10.6.59 (унификация детекции `mode=detached`), §10.6.60 (удаление мертвого слушателя `subscribeToCriticalHazard`), §10.6.61 (полный маппинг 6 движков в `exportEngine`), §11.2.4 (удаление `exportMetrics`), §11.1.20 (исправление `activeDbLabel`), §11.1.21 (сигнатура `get_swarm_conflicts`), §11.2.5 (неймспейсы событий Tauri), §10.6.52 (UI-KEY-01), §10.5.30 (INV-12).
3. **Расхождения**: Зафиксированы и подтверждены кодовой базой 5 ключевых расхождений (сигнатура `window_ms: Option<u64>`, неймспейсы событий, рудимент `exportMetrics`, ярлык `activeDbLabel` и `costUsd: null`).
4. **Код проекта**: В соответствии со строгим запретом кодовая база проекта (`src/`, `src-tauri/`) **не изменялась**.
