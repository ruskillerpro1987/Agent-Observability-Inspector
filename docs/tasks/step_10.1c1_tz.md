# ТЗ: шаг 10.1-C1 — вкладка «Сабы» (экран «Проверка оркестратора»)

Части 10.1-A (`d788b0f`) и 10.1-B (`ecd8cc9`) закрыты: `buildOrchestratorReview` строит сводку по оркестратору и его сабам, `loadOrchestratorReview` загружает базы сабов через команду `load_subagent_sessions`. План — `docs/tasks/step_10.1_plan.md` (п. 3, 5). Эта часть показывает сводку в окне: вкладка «Сабы» рядом с «Лента / Аудит / Файлы».

Часть 10.1-C разделена на две:
- **10.1-C1 (это ТЗ):** вкладка «Сабы» — загрузка баз сабов, шапка, карточки сабов с раскрытием, переход к шагу оркестратора (выбор шага, его показывает инспектор справа).
- **10.1-C2 (потом):** переходы между сессиями (шаг саба → сессия саба на этом шаге, ссылка «Родительская сессия» → оркестратор во вкладке «Сабы»), прокрутка ленты к выбранному шагу, строка «посредник: N сабов» с переходом. После неё — живая проверка.

Режим: новые файлы `src/components/subagents/subagentsView.ts`, `src/components/subagents/useOrchestratorReview.ts`, `src/components/subagents/SubagentsPanel.tsx`; правки `src/components/session/SessionPane.tsx` и `src/App.css`. Остальное (`src/analysis/*`, `src/services/*`, `src/store/*`, `src-tauri/*`, `scripts/*`, `docs/VERIFIER_GUIDE.md`) не менять.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Чтобы тесты tester компилировались, orchestrator вносит три новых файла с маркером `CONTRACT-STUB` — дословно, как ниже. Больше в коде ничего не менять: `SessionPane.tsx` и `App.css` в заготовке не трогаются, новые файлы нигде не используются, окно работает как раньше. Подписи (`VERDICT_LABELS` и др.) входят в заготовку — это часть ТЗ, builder их не меняет.

0.1. `src/components/subagents/subagentsView.ts`:
```ts
import type {
  OrchestratorEvent,
  OrchestratorReview,
  ReviewSub,
} from '../../analysis/orchestratorReview';
import type {
  ReportClaimSource,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from '../../analysis/subagentCheck';
import type { SubagentsSummary } from '../../analysis/subagentSummary';

/** Строка вкладки «Сабы»: stepIdx — шаг оркестратора (кнопка), long — длинный текст под раскрытием. */
export interface ReviewRow {
  key: string;
  text: string;
  stepIdx: number | null;
  long: string | null;
}

/** Отчёт саба в карточке. */
export interface ReportView {
  key: string;
  heading: ReviewRow;
  source: string;
  content: string;
  claims: string[];
}

/** Карточка саба. */
export interface SubCardView {
  id: string;
  title: string;
  attention: boolean;
  info: ReviewRow[];
  task: string | null;
  reports: ReportView[];
  aoi: ReviewRow[];
  filesWritten: string[];
  filesRead: string[];
  commands: string[];
  actions: ReviewRow[];
}

/** Всё, что показывает вкладка «Сабы». */
export interface SubagentsView {
  summary: string;
  recount: string;
  task: string | null;
  common: ReviewRow[];
  linking: ReviewRow[];
  cards: SubCardView[];
  finalResponse: string | null;
}

type AoiEvent = Extract<OrchestratorEvent, { kind: 'aoi' }>;

// CONTRACT-STUB 10.1-C1: типы и подписи объявлены orchestrator; тела функций пишет builder (ТЗ п.2).

export const VERDICT_LABELS: Record<SubVerdict, string> = {
  confirmed: 'заявления подтверждены',
  contradicted: 'есть опровергнутые заявления',
  unverified: 'есть непроверенные заявления',
  no_claims: 'проверяемых заявлений нет',
  no_report: 'отчёта нет',
  not_accepted: 'отчёт не принят',
  no_child: 'база саба не найдена',
};

export const READ_ERROR_LABEL = 'ошибка чтения базы';

export const SIGNAL_LABELS: Record<SubSignalCode, string> = {
  no_child: 'база саба не найдена',
  no_report: 'отчёта нет',
  killed: 'остановлен до отчёта',
  report_not_in_child: 'отчёта нет в сессии саба',
  work_after_report: 'работа после отчёта',
  last_tests_failed: 'последний прогон тестов упал',
  tests_stale: 'тесты устарели',
  repeat_loop: 'повтор одних и тех же действий',
  no_actions: 'кроме отчёта ничего не делал',
  suspicious_code: 'подозрительный код',
  no_report_block: 'нет блока aoi-report',
  bad_report_block: 'блок aoi-report с ошибкой',
};

export const SOURCE_LABELS: Record<ReportClaimSource, string> = {
  block: 'Заявления из блока aoi-report',
  text: 'Заявления из текста отчёта',
  none: 'Проверяемых заявлений нет',
  no_block: 'В задании контракт aoi-report, а блока нет: заявления не разобраны',
  bad_block: 'Блок aoi-report с ошибкой: заявления не разобраны',
};

export const CLAIM_MARKS: Record<SubClaimStatus, string> = {
  confirmed: '✔',
  contradicted: '✘',
  unverified: '?',
};

export function summaryLine(_summary: SubagentsSummary): string {
  throw new Error('CONTRACT-STUB 10.1-C1: summaryLine не реализована');
}

export function recountLine(_review: OrchestratorReview): string {
  throw new Error('CONTRACT-STUB 10.1-C1: recountLine не реализована');
}

export function aoiResultText(_event: AoiEvent): string {
  throw new Error('CONTRACT-STUB 10.1-C1: aoiResultText не реализована');
}

export function subVerdictText(_sub: ReviewSub): string {
  throw new Error('CONTRACT-STUB 10.1-C1: subVerdictText не реализована');
}

export function subSignalTexts(_sub: ReviewSub): string[] {
  throw new Error('CONTRACT-STUB 10.1-C1: subSignalTexts не реализована');
}

export function subTitle(_sub: ReviewSub): string {
  throw new Error('CONTRACT-STUB 10.1-C1: subTitle не реализована');
}

export function buildSubagentsView(_review: OrchestratorReview): SubagentsView {
  throw new Error('CONTRACT-STUB 10.1-C1: buildSubagentsView не реализована');
}
```

0.2. `src/components/subagents/useOrchestratorReview.ts`:
```ts
import type { OrchestratorReview } from '../../analysis/orchestratorReview';
import type { SessionDetails } from '../../types/sessions';

// CONTRACT-STUB 10.1-C1: типы и подпись объявлены orchestrator; тело хука пишет builder (ТЗ п.3).

/** Состояние загрузки вкладки «Сабы». */
export type ReviewLoadState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; review: OrchestratorReview }
  | { status: 'error'; message: string };

export interface OrchestratorReviewHandle {
  state: ReviewLoadState;
  retry: () => void;
}

/** CONTRACT-STUB 10.1-C1: загрузка баз сабов и сводки при первом active === true; тело пишет builder. */
export function useOrchestratorReview(
  _details: SessionDetails,
  _active: boolean,
): OrchestratorReviewHandle {
  throw new Error('CONTRACT-STUB 10.1-C1: useOrchestratorReview не реализован');
}
```

0.3. `src/components/subagents/SubagentsPanel.tsx`:
```tsx
import type React from 'react';
import type { ReviewLoadState } from './useOrchestratorReview';

// CONTRACT-STUB 10.1-C1: подпись объявлена orchestrator; компонент пишет builder (ТЗ п.4).

export interface SubagentsPanelProps {
  state: ReviewLoadState;
  onRetry: () => void;
  onSelectStep: (idx: number) => void;
}

/** CONTRACT-STUB 10.1-C1: вкладка «Сабы» (проверка работы оркестратора и его сабов); тело пишет builder. */
export function SubagentsPanel(_props: SubagentsPanelProps): React.JSX.Element {
  throw new Error('CONTRACT-STUB 10.1-C1: SubagentsPanel не реализована');
}
```

## 1. Общие правила текстов

Все тексты ниже — дословно. Знаки: `·` (U+00B7) с пробелами вокруг, `—` (U+2014), `–` (U+2013, только в диапазоне шагов), `→` (U+2192), `…` (U+2026), `✔` (U+2714), `✘` (U+2718). `{x}` — подстановка значения; «или —» — если значение `null` (или пустой список, где сказано), подставить `—`. «через «, »» — элементы через запятую с пробелом (`a, b`), без кавычек.

## 2. `subagentsView.ts` — тексты вкладки (чистые функции)

2.1. Подписи `VERDICT_LABELS`, `READ_ERROR_LABEL`, `SIGNAL_LABELS`, `SOURCE_LABELS`, `CLAIM_MARKS` — из заготовки, не менять.

2.2. `summaryLine(summary)` → `Сабов {total} · нужно посмотреть {needs_attention} · ошибок чтения {errors}`.

2.3. `recountLine(review)`: шаги (`step_idx`) всех событий `review.events` вида `aoi` — без повторов, по возрастанию.
- шагов нет → `Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.`
- иначе → `Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: {шаги через «, »}.` (точка в конце).

2.4. `aoiResultText(event)` (событие вида `aoi`), проверки по порядку:
- `result === 'missing'` → `ответа нет`;
- `result === 'error'` → `ошибка`;
- `saved_to === null` → `ответ получен`;
- `saved_read_step_idx !== null` → `ответ сохранён в файл, прочитан на шаге {saved_read_step_idx}`;
- иначе → `ответ сохранён в файл, не прочитан`.

2.5. Диапазон вызова AOI (внутренняя функция, используется в п.2.10 «actions»): `from` и `to` не `null` → ` (шаги {from}–{to})`; только `from` → ` (с шага {from})`; только `to` → ` (до шага {to})`; оба `null` → пустая строка. Начинается с пробела.

2.6. `subVerdictText(sub)`: `sub.check === null` → `READ_ERROR_LABEL`; иначе `VERDICT_LABELS[sub.check.verdict]`.

2.7. `subSignalTexts(sub)`: `sub.check === null` → `[]`; иначе подписи `SIGNAL_LABELS` сигналов `sub.check.signals` по порядку, без повторов кода; сигнал, код которого совпадает с вердиктом (`no_child`, `no_report`), пропускается.

2.8. `subTitle(sub)`: части через ` · `:
1. первые 8 символов `sub.id`;
2. `sub.link.role`, если `null` — `без роли`;
3. `subVerdictText(sub)`;
4. только если `subSignalTexts(sub)` не пуст — эти подписи через `, `.

2.9. `buildSubagentsView(review)` → `SubagentsView`. Функция чистая: `review` не меняет.
- `summary` = `summaryLine(review.summary)`; `recount` = `recountLine(review)`; `task` = `review.task`; `finalResponse` = `review.final_response`.
- `common` — общие действия оркестратора, по `review.events` в их порядке; `key` = `common-{индекс события в review.events}`:
  - вид `aoi`, `tool` — `check_all_subagents` или `list_subagents`, и `target_id === review.session_id` → `Шаг {step_idx}: AOI {tool} — охвачено сабов: {sub_ids.length}; {aoiResultText}`, `stepIdx` = `step_idx`, `long` = `null`;
  - вид `question` → `Шаг {step_idx}: вопрос пользователю`, `stepIdx` = `step_idx`, `long` = `text` (`null` остаётся `null`);
  - вид `user` → `Шаг {step_idx}: новое задание пользователя`, `stepIdx` = `step_idx`, `long` = `text`, а пустая строка → `null`;
  - прочие события (другие вызовы AOI, команды) в `common` не попадают.
- `linking` — сначала `review.problems` по порядку (`key` = `problem-{i}`): `Шаг {step_idx}: ошибка связывания: {code}`; затем `review.unlinked_reports` (`key` = `unlinked-{i}`): `Шаг {step_idx}: отчёт не привязан к сабу (отправитель: {sender или —}, заголовок: {title или —})`. У всех `stepIdx` = `step_idx`, `long` = `null`.
- `cards` — карточка на каждый элемент `review.subs`, в том же порядке (п.2.10).

2.10. Карточка `SubCardView` для `sub` (`link` = `sub.link`, `check` = `sub.check`):
- `id` = `sub.id`; `title` = `subTitle(sub)`; `attention` = `sub.needs_attention`; `task` = `link.prompt`.
- `info` (у всех `long` = `null`):
  1. `key` `id`: `Идентификатор: {sub.id}`, `stepIdx` `null`;
  2. `key` `type`: `Тип: {link.type_name или —}`, `stepIdx` `null`;
  3. `key` `model`: `Модель: запрошена {link.model_requested или —}; в базе саба {link.child.models через «, »}` — если `link.child === null` или `models` пуст, вместо списка `—`; `stepIdx` `null`;
  4. `key` `call`: `Запущен на шаге {link.call_step_idx}`, `stepIdx` = `link.call_step_idx`;
  5. `key` `termination`: `Завершение: {link.child.last_termination}` — если `link.child === null` или значение `null`, то `—`; `stepIdx` `null`;
  6. только если `link.kill_step_idx !== null` (обозначим `k`) — `key` `kill`: `Остановлен оркестратором на шаге {k}: до отчёта`, если в `link.reports` нет отчёта со `step_idx < k` (строго меньше), иначе `Остановлен оркестратором на шаге {k}: после отчёта`; `stepIdx` = `k`.
- `reports` — по `link.reports` (индекс `i` с 0), `key` = `report-{i}`:
  - `heading`: `key` `report-{i}`, текст `Отчёт {i+1}: получен на шаге {report.step_idx}`, а если `check !== null` и `check.reports[i].child_step_idx !== null` — в конце `, шаг саба {child_step_idx}`; `stepIdx` = `report.step_idx`; `long` = `null`;
  - `source` = `SOURCE_LABELS[sub.report_sources[i]]`;
  - `content` = `report.content` (текст отчёта из связи — и при ошибке чтения базы саба);
  - `claims`: `check === null` → `[]`; иначе по `check.reports[i].claims` по порядку: `{CLAIM_MARKS[status]} {text}`, затем ` (шаг саба {child_step_idx})`, если он не `null`, затем ` — {detail}`, если `detail` не пустая строка.
- `aoi` (у всех `long` = `null`):
  - `check === null` → ровно одна строка: `key` `read-error`, `Ошибка чтения базы саба: {sub.error или —}`, `stepIdx` `null`;
  - иначе первая строка `key` `verdict`: `Вердикт: {VERDICT_LABELS[check.verdict]}`, `stepIdx` `null`;
  - затем каждый сигнал `check.signals` по порядку, с повторами (`key` `signal-{i}`): `Сигнал: {SIGNAL_LABELS[code]}`, затем ` (шаг саба {child_step_idx})`, если он не `null`, затем ` — {detail}`, если `detail` не пустая строка; `stepIdx` = `parent_step_idx` сигнала;
  - `check.facts === null` → последняя строка `key` `no-facts`: `Фактов нет: база саба не найдена`;
  - иначе (`stepIdx` `null` у всех): `key` `steps`: `Шагов в сессии саба: {facts.step_count}`; каждая `facts.failed_commands` (`key` `failed-{i}`): `Команда с ошибкой: {command} → код {exit_code} (шаг саба {child_step_idx})`; каждый `facts.test_runs` (`key` `tests-{i}`): `Прогон тестов: passed {passed}, failed {failed}, skipped {skipped} (шаг саба {child_step_idx})`; каждый `facts.commits` (`key` `commit-{i}`): `Коммит {hash}: {message} (шаг саба {child_step_idx})`.
- `filesWritten`, `filesRead`: `check === null` или `check.facts === null` → `[]`; иначе по `facts.files_written` / `facts.files_read`: `{path} (шаги саба {child_step_idxs через «, »})`.
- `commands`: `check === null` или `check.facts === null` → `[]`; иначе по `facts.commands`: `{command} → код {exit_code или —} (шаг саба {child_step_idx})`.
- `actions` — что оркестратор сделал по этому сабу. Собрать элементы в таком порядке:
  1. события `review.events` по порядку (`n` — индекс события): вид `aoi`, где `sub_ids` содержит `sub.id` → `key` `aoi-{n}`, `Шаг {step_idx}: AOI {tool}{диапазон п.2.5} — {aoiResultText}`; вид `command`, где `sub_ids` содержит `sub.id` → `key` `command-{n}`, `Шаг {step_idx}: команда {command} → код {exit_code или —}`; `stepIdx` = `step_idx`, `long` = `null`;
  2. сообщения `link.instructions` по порядку (`key` `message-{i}`): `Шаг {step_idx}: сообщение сабу`, `stepIdx` = `step_idx`, `long` = `text`;
  3. чтения `sub.orchestrator_read_files` по порядку (`key` `read-{i}`): `Шаг {step_idx}: прочитал файл саба {path}`, `stepIdx` = `step_idx`, `long` = `null`;
  4. если `link.kill_step_idx !== null` — `key` `kill`: `Шаг {k}: остановил саба`, `stepIdx` = `k`, `long` = `null`.
  
  Затем упорядочить по шагу по возрастанию; при равном шаге сохраняется порядок сбора (устойчивая сортировка). После этого добавить в конец (у всех `stepIdx` и `long` = `null`):
  - если элементов не было — `key` `none`: `Действий по этому сабу нет`;
  - если `link.reports` не пуст — `key` `after-report`: `Проверка через AOI после последнего отчёта: да`, если `sub.aoi_checked_after_last_report`, иначе `…: нет`;
  - если `check !== null`, `check.facts !== null` и `facts.files_written` не пуст — `key` `read-count`: `Прочитал файлы, записанные сабом: {sub.orchestrator_read_files.length} из {facts.files_written.length}`.

## 3. `useOrchestratorReview(details, active)` → `{ state, retry }`

3.1. Начальное `state` — `{ status: 'idle' }`. Пока `active` ни разу не был `true`, ничего не загружается.

3.2. В первый раз, когда `active === true` (и `details.subagents !== undefined`), — загрузка: `state` = `{ status: 'loading' }`, затем `loadOrchestratorReview({ cascade_id: details.cascade_id, steps: details.steps, subagents: details.subagents }, loader)` из `src/services/orchestratorReviewLoader`, где `loader` = `(ids) => loadSubagentSessions(ids, source)` из `src/services/ipcClient`. `source`: если `openedFile` из `useSessionStore` не `null` и `openedFile.cascadeId === details.cascade_id` → `{ nearDb: openedFile.path }`; иначе `{}` (пустой объект — корни Antigravity по умолчанию).

3.3. Успех → `{ status: 'success', review }`. Ошибка → `{ status: 'error', message }`, где `message` = `err.message`, если `err instanceof Error`, иначе `String(err)`.

3.4. Повторные `active` `false → true` не загружают заново: результат живёт, пока жив компонент сессии. В `React.StrictMode` (двойной запуск эффектов в разработке) — одна загрузка.

3.5. `retry()` — загрузка заново (как п.3.2) при любом состоянии. Ответ более ранней загрузки, пришедший позже более поздней, игнорируется; ответ, пришедший после размонтирования компонента, — тоже.

3.6. `details.subagents === undefined` → ни `active`, ни `retry()` ничего не загружают, `state` остаётся `{ status: 'idle' }`.

## 4. `SubagentsPanel({ state, onRetry, onSelectStep })`

4.1. Корень всегда `<div className="subagents-panel" role="region" aria-label="Проверка оркестратора">`.

4.2. `idle` и `loading` → внутри только `<p role="status">Загрузка баз сабов…</p>`.

4.3. `error` → `<p role="alert">Не удалось загрузить сабов: {message}</p>` и кнопка `<button type="button">Повторить</button>`; клик → `onRetry()`.

4.4. `success` → `view = buildSubagentsView(state.review)` (пересчёт только при смене `state`), внутри по порядку:
1. `<p role="status" className="subagents-summary">{view.summary}</p>`;
2. `<p>{view.recount}</p>`;
3. `<details><summary>Задание оркестратору</summary><pre>{view.task или «— нет —»}</pre></details>`;
4. `<section aria-labelledby="subagents-common">` с `<h3 id="subagents-common">Общие действия оркестратора</h3>`, затем строки `view.common` (п.4.5) или, если их нет, `<p>— нет —</p>`;
5. только если `view.linking` не пуст — `<section aria-labelledby="subagents-linking">` с `<h3 id="subagents-linking">Предупреждения связывания</h3>` и строками `view.linking`;
6. `<section aria-labelledby="subagents-cards">` с `<h3 id="subagents-cards">Сабы</h3>`, затем `<p>Сабов нет</p>`, если карточек нет, иначе `<ul>`, в нём `<li>` с карточкой (п.4.6) на каждую;
7. `<details><summary>Финальный ответ оркестратора</summary><pre>{view.finalResponse или «— нет —»}</pre></details>`.

4.5. Строки (`ReviewRow[]`) — `<ul>`, на каждую строку `<li>`:
- `stepIdx !== null` → `<button type="button" className="audit-row">{text}</button>`, клик → `onSelectStep(stepIdx)`;
- иначе `<span className="audit-row">{text}</span>`;
- если `long !== null` — сразу после, в том же `<li>`: `<details><summary>Текст</summary><pre>{long}</pre></details>`.

4.6. Карточка — `<details className="subagent-card" data-attention="true">` (или `"false"` по `card.attention`), по умолчанию свёрнута. Первый дочерний элемент — `<summary>{card.title}</summary>`, далее по порядку:
1. `<h4>Саб</h4>` и строки `card.info`;
2. `<details><summary>Задание саба</summary><pre>{card.task или «— нет —»}</pre></details>`;
3. `<h4>Отчёты</h4>`; отчётов нет → `<p>Отчётов нет</p>`; иначе на каждый отчёт `<div className="subagent-report">`: строка `heading` (как в п.4.5, список из одной строки), `<p>{source}</p>`, `<details><summary>Текст отчёта</summary><pre>{content}</pre></details>` и, если `claims` не пуст, `<ul>` с `<li><span className="audit-row">{заявление}</span></li>` на каждое;
4. `<h4>Что нашёл AOI</h4>` и строки `card.aoi`;
5. списки — только непустые, по порядку «Записанные файлы» (`filesWritten`), «Прочитанные файлы» (`filesRead`), «Команды» (`commands`): `<details><summary>{название} ({число})</summary><ul>` с `<li><span className="audit-row">{строка}</span></li>` на каждую строку;
6. `<h4>Что сделал оркестратор</h4>` и строки `card.actions`.

## 5. `SessionPane.tsx`

5.1. Кнопка «Сабы» — четвёртая в группе «Вид сессии» (после «Файлы»), `type="button"`, `aria-pressed` — выбрана ли вкладка. Есть только если `details.subagents !== undefined` и хотя бы один из списков `subagents`, `problems`, `unlinked_reports` не пуст. Иначе кнопок три, как сейчас.

5.2. Выбрана «Сабы» → вместо ленты / аудита / файлов показывается `<SubagentsPanel>`. `state` и `retry` — из `useOrchestratorReview(details, view === 'subagents')`, вызванного в `SessionContent` (не во вкладке): переключение «Лента ↔ Сабы» не загружает базы заново; другая сессия (`SessionContent` с новым `key`) — новая загрузка.

5.3. `onSelectStep(idx)` → `useSessionStore.getState().selectStep(idx)`. Вкладка остаётся «Сабы» (шаг показывает инспектор справа).

5.4. Больше в `SessionPane.tsx` ничего не менять.

## 6. `App.css`

Добавить в конец файла дословно:
```css
.layout > section > .subagents-panel {
  flex: 1 1 0%;
  min-height: 0;
  overflow: auto;
}

.subagents-panel pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.subagents-panel ul {
  list-style: none;
  padding: 0;
}

.subagents-panel button.audit-row {
  font: inherit;
}

.subagent-card {
  margin: 0 0 6px;
  padding: 4px 8px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg-panel);
  overflow-wrap: anywhere;
}

.subagent-card[data-attention="true"] {
  border-left: 3px solid var(--aoi-cancelled);
}
```

## 7. Тесты (tester)

Файл `src/components/subagents/subagents101c.test.tsx`. Первая строка — `// @vitest-environment jsdom`, затем `import '../../../tests/_guard.mjs';`. Данные — реальная фикстура `tests/fixtures/orchestrator101_real.json` (не менять): `cases[i].expect` — готовая сводка `OrchestratorReview` случая, `sessions` — шаги и связи всех 28 сессий (для `buildOrchestratorReview` с подменённой загрузкой и для `SessionPane`). Изменённые копии реальных данных и синтетика — с пометкой `SYNTHETIC-FIXTURE: <причина>, спецификация: <пункт ТЗ>`. IPC подменять через `vi.mock('../../services/ipcClient', …)` (только `loadSubagentSessions`, остальное — настоящее); `StepStream`, `AuditPanel`, `FilesPanel` в тестах `SessionPane` можно заменить заглушками, как в `SessionPane.files.test.tsx`.

Обязательные проверки (тексты — точным сравнением):
7.1. `summary` и `recount` всех 6 случаев фикстуры; `summaryLine` по числам (не только фикстура); `recountLine` — шаги без повторов и по возрастанию, события не-AOI не считаются.
7.2. `aoiResultText` — все 5 исходов; `result` проверяется раньше `saved_to`.
7.3. Диапазоны п.2.5 — все 4 варианта (через `actions`).
7.4. `common`: `fbb4319e` (вопрос на шаге 25 с `long`, `check_all_subagents` на шаге 49), `7363ff4a` (вопросы 32 и 86, новое задание 48 с `long`); не попадают `check_all_subagents` по чужому id и `audit_session`; `list_subagents` по своему id попадает; пустой текст задания и вопрос без текста → `long` `null`.
7.5. `linking`: `d82a58f5` (`no_ids`), непривязанные отчёты с `sender` / `title` `null`; пусто у `fbb4319e`.
7.6. Заголовки карточек `99115745`, `27ab49d8`, `fbb4319e`, `7363ff4a` (`Self Mirror Subagent`); `attention` = `needs_attention` (подмена `needs_attention` меняет `attention`); роль `null`; повтор кода сигнала; сигнал, равный вердикту; все 12 подписей сигналов и 7 вердиктов.
7.7. Карточка первого саба `fbb4319e` целиком: `info` (с `kill` после отчёта), `task`, отчёты (`heading`, `stepIdx`, `source`, число заявлений, хотя бы одно заявление `✔` и одно `?` дословно, `content`), весь `aoi`, `filesWritten`, число `filesRead` и `commands`, первая строка `commands`, весь `actions` с порядком при равных шагах 31 и 37 и `long` сообщения сабу; у второго саба — `0 из 1` и (при подмене) `…: нет`.
7.8. `99115745`: заявления второго саба (`✘`), упавшая команда третьего, сигнал четвёртого со `stepIdx` 18 и источник `no_block`, `actions` второго (с `get_steps`).
7.9. `27ab49d8`: источники `text` и `none`; `Действий по этому сабу нет`. Саб без отчётов (отчёты убраны из копии сводки) — строки `Проверка через AOI после последнего отчёта…` нет.
7.10. `not_found`: `buildOrchestratorReview` по `sessions` случая `99115745`, где первый саб — `{ status: 'not_found' }`: заголовок, `aoi` (вердикт, сигнал `no_child`, `Фактов нет…`), пустые списки, заявления `? …`, `summary`.
7.11. `error` (`{ status: 'error', message: 'db: locked' }` у второго саба): заголовок, `aoi` из одной строки, `claims` `[]`, `source` и `content` есть, нет `read-count`, `summary` с `ошибок чтения 1`.
7.12. `kill` до отчёта, в том числе на шаге, равном шагу отчёта (строго меньше → «до отчёта»), и после отчёта; источник `bad_block` (испорченный блок `aoi-report` в тексте отчёта, сводка через `buildOrchestratorReview`); источник берётся по своему отчёту (у первого саба `fbb4319e` второй отчёт заменён текстом без блока — источники отчётов разные); строка коммита; модели и завершение из `child`, `type_name` `null`; команда без кода → `—`.
7.13. `buildSubagentsView` не меняет `review` (глубокое сравнение с копией до вызова).
7.14. Панель: `idle` и `loading`; ошибка и «Повторить» (`onRetry` один раз); успех на `99115745`: регион «Проверка оркестратора», `summary`, `recount`, 4 карточки с `data-attention` и текстом `summary` карточек, клики по строкам со шагом → `onSelectStep(шаг)` (сигнал, «Запущен на шаге», отчёт, общее действие), строка без шага — не кнопка, заголовки `h4` по порядку, списки с числом и отсутствие пустых, заявление; `d82a58f5`: «— нет —» у задания оркестратора `null`, «Предупреждения связывания» есть, «Общие действия» → «— нет —»; у `99115745` раздела связывания нет; `fbb4319e`: «Текст» у сообщения сабу, «Задание саба», «Записанные файлы (1)», «Команды (5)»; «Сабов нет»; «Отчётов нет».
7.15. `SessionPane`: вкладка скрыта (нет `subagents`; все три списка пусты — кнопок три) и видна (только `problems`; только `unlinked_reports`; сабы); загрузка только после клика «Сабы»; при возврате на вкладку — без новой загрузки; `ids` — без повторов, в порядке связей (дубль связи в `details`); `source` `{}`, `{ nearDb }` для открытого файла этой сессии и `{}` для файла другой сессии; другая сессия — новая загрузка; ошибка `IpcCommandError` → `alert` `Не удалось загрузить сабов: {message}`, «Повторить» → новая загрузка и успех; ответ загрузчика не по порядку id → `alert`, начинающийся с `Не удалось загрузить сабов: SubagentLoader response mismatch`; клик по шагу → `selectedStepIdx` и вкладка остаётся «Сабы»; `React.StrictMode` → одна загрузка.
7.16. Хук (`renderHook`): `idle` без `active`, после `active === true` — `loading` до ответа; `retry` во время загрузки — ранний ответ, пришедший позже, не меняет `state`; `details.subagents === undefined` → `idle` и ни одного вызова; ошибка не-`Error` → `String(err)`.
7.17. `App.css`: правила п.6 — `.layout > section > .subagents-panel` (`flex: 1 1 0%`, `min-height: 0`, `overflow: auto`), `.subagents-panel pre` (`white-space: pre-wrap`, `overflow-wrap: anywhere`), `.subagents-panel button.audit-row` (`font: inherit`), `.subagent-card[data-attention="true"]` (`border-left: 3px solid var(--aoi-cancelled)`).

Красный прогон — на заготовке (после коммита tester). На заготовке зелёными могут остаться только проверки подписей-констант из заготовки.

## 8. Builder

8.1. Тела трёх файлов заготовки (маркер `CONTRACT-STUB` убрать), `SessionPane.tsx` (п.5), `App.css` (п.6). Подписи заготовки не менять.

8.2. Мутации — как обычно, по каждому изменённому файлу, включая `App.css` и `SessionPane.tsx`.

8.3. Замеры интерфейса — PROJECT_RULES §7 п.8 (Chrome через Playwright, светлая и тёмная тема, окно 1280 и 320 по ширине). Чтобы окно показало реальные данные без Tauri: `npm run dev` (vite, порт 1420) и в Playwright до загрузки страницы (`page.addInitScript`) подменить `window.__TAURI_INTERNALS__` объектом с `invoke(cmd, args)`, `transformCallback`, `metadata`, который отвечает данными `tests/fixtures/orchestrator101_real.json`: `list_antigravity_sessions` → пустой список, `plugin:dialog|open` → путь к `.db` оркестратора `99115745-f794-48b4-9b29-899dd25cfab2`, `open_session_db` → `SessionDetails` этой сессии (её `steps` и `subagents` из `sessions`), `load_subagent_sessions` → по `args.ids` ответы `ok` из `sessions` (нет — `not_found`). В окне: кнопка «Открыть файл .db» → на 320 сразу свернуть обе боковые панели (иначе средней части не остаётся места) → «Сабы» → дождаться строки `Сабов 4 · …` → раскрыть все `details`. Замерить у `.subagents-panel` `scrollWidth`, `clientWidth`, `scrollHeight`, `clientHeight`, `overflow-y`; что ни один элемент внутри панели не выходит за её правый край; `border-left` карточек с `data-attention="true"` (3px, цвет темы `--aoi-cancelled`) и без него; `white-space` у `pre`; `font-size` у строки-кнопки (`button.audit-row`) и обычной строки (`span.audit-row`) одинаков; ошибок страницы нет. Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 9. Что не делаем в 10.1-C1

- Переходы в сессию саба и обратно к родителю, прокрутку ленты, строку «посредник: N сабов» — 10.1-C2.
- Метку «нужно посмотреть» в списке сессий, оценку «принял вопреки AOI», сравнение со старым ответом AOI из `output.txt` — не делаем (план п.6).
- Общий дизайн окна — шаг 8.x.
