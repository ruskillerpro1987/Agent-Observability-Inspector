# ТЗ: шаг 10.1-A — данные экрана «Проверка оркестратора»

Шаг 9.54 закрыт (`ec054a3`). План шага 10.1 — `docs/tasks/step_10.1_plan.md` (редакция 2, после ревью). В окне AOI появится вкладка «Сабы»: по каждому сабу оркестратора видно задание, что саб заявил, что нашёл AOI и что сделал оркестратор. Шаг 10.1 делится на три части: **10.1-A данные (это ТЗ)**, 10.1-B загрузка сабов в Rust, 10.1-C экран.

10.1-A — только TypeScript, без экрана и без Rust. Нужно:
- TS-типы связей оркестратора с сабами (то, что Rust уже отдаёт в `SessionDetailsDto.subagents`);
- общий подсчёт итога (`summary` ответа `check_all_subagents`) — одна функция для MCP и экрана;
- источник заявлений каждого отчёта саба;
- сводка `buildOrchestratorReview`: проверка каждого саба тем же `checkSubagent`, что в MCP, и действия оркестратора по его шагам.

Замер верификатора (архив, 41 оркестратор, 175 сабов, код `ec054a3` + эталон этого ТЗ):
- `check_all_subagents` после переноса подсчёта в общую функцию — байт в байт как на `ec054a3` у всех 41;
- `summary` сводки = `summary` MCP у всех 41; `check` каждого саба сводки = `check` MCP у всех 175 (после маскировки и обрезки строк, которые делает только MCP).

Режим — починка: код существует. Меняются `src/types/sessions.ts` (только типы), `src/analysis/subagentCheck.ts` (новая функция, `checkSubagent` не менять), `src/analysis/mcpSubagents.ts` (подсчёт через общую функцию, ответ не меняется), новые `src/analysis/subagentSummary.ts` и `src/analysis/orchestratorReview.ts`. Остальной код (Rust, UI, `audit.ts`, `scripts/*`, `docs/VERIFIER_GUIDE.md`) не менять.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Чтобы тесты tester компилировались, orchestrator вносит заготовку с маркером `CONTRACT-STUB` (тела пишет builder). Ровно эти правки, больше в коде ничего не менять. Поведение с заготовкой не меняется: новые функции нигде не вызываются, новое поле типа необязательное.

Правка верификатора `tests/sessions_contract.test.ts` (уже лежит в проекте, хеш в п.6: ключ `subagents` в `detailsKeys` и в списке теста C7) в коммит orchestrator не входит — роль orchestrator не может менять `tests/**`. На шаге 0 она лежит в рабочем дереве (без неё `npm run typecheck` с новым полем типа не проходит), коммитит её tester вместе со своими тестами.

0.1. `src/types/sessions.ts`, `export interface SessionDetails` — после строки `  telemetry?: SessionTelemetry;` добавить две строки:
```ts
  // CONTRACT-STUB 10.1-A: поле и типы связей объявлены orchestrator; маркер убирает builder.
  subagents?: SubagentLinks;
```
а после закрывающей `}` интерфейса — дословно:
```ts

/** Сообщение оркестратора сабу (send_message), шаг оркестратора. */
export interface ParentInstruction {
  step_idx: number;
  text: string;
}

/** Отчёт саба, полученный оркестратором на шаге step_idx. */
export interface ChildReport {
  step_idx: number;
  title: string | null;
  content: string;
}

export interface LinkProblem {
  step_idx: number;
  code: string;
}

export interface UnlinkedReport {
  step_idx: number;
  sender: string | null;
  title: string | null;
}

export interface ChildError {
  code: string;
  message: string;
}

export interface ChildSummary {
  db_found: boolean;
  parent_cascade_id: string | null;
  step_count: number;
  last_step_idx: number | null;
  models: string[];
  last_termination: string | null;
  error: ChildError | null;
}

/** Связь оркестратора с сабом (src-tauri/src/engine/subagent_links.rs SubagentLink). */
export interface SubagentLink {
  conversation_id: string;
  call_step_idx: number;
  result_step_idx: number;
  call_id: string;
  batch_index: number;
  prompt: string | null;
  role: string | null;
  type_name: string | null;
  model_requested: string | null;
  workspace: string | null;
  instructions: ParentInstruction[];
  reports: ChildReport[];
  kill_step_idx: number | null;
  child: ChildSummary | null;
}

/** Сабы сессии (src-tauri/src/engine/subagent_links.rs SubagentLinks). */
export interface SubagentLinks {
  subagents: SubagentLink[];
  problems: LinkProblem[];
  unlinked_reports: UnlinkedReport[];
}
```
Типы — окончательные: builder в этом файле только убирает строку с маркером `CONTRACT-STUB`.

0.2. `src/analysis/subagentCheck.ts` — перед блоком комментария `/**` над `export function checkSubagent(` вставить дословно:
```ts
/**
 * Откуда взяты заявления каждого отчёта саба (порядок link.reports), как их берёт checkSubagent:
 * block — из корректного блока aoi-report; bad_block — блок есть, но с ошибкой; no_block — в задании
 * контракт aoi-report, а блока нет; text — контракта нет, заявления найдены в тексте; none — контракта
 * нет и в тексте заявлений нет.
 */
export type ReportClaimSource = 'block' | 'bad_block' | 'no_block' | 'text' | 'none';

/** CONTRACT-STUB 10.1-A: источник заявлений каждого отчёта; тело пишет builder. */
export function reportClaimSources(_link: SubagentLinkInput): ReportClaimSource[] {
  throw new Error('CONTRACT-STUB 10.1-A: reportClaimSources не реализована');
}

```

0.3. Новый файл `src/analysis/subagentSummary.ts` — дословно:
```ts
import type {
  SubagentCheck,
  SubClaimKind,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from './subagentCheck';

// CONTRACT-STUB 10.1-A: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.1).

export interface SubagentProblemClaim {
  kind: SubClaimKind;
  text: string;
  status: SubClaimStatus;
  detail: string;
  child_step_idx: number | null;
  report_parent_step_idx: number;
  report_child_step_idx: number | null;
}

export interface SubagentAttention {
  id: string;
  role: unknown;
  verdict: SubVerdict | null;
  problem_claims: SubagentProblemClaim[];
  signals: SubSignalCode[];
  error: boolean;
}

export interface SubagentsSummary {
  total: number;
  needs_attention: number;
  attention_ids: string[];
  attention: SubagentAttention[];
  by_verdict: Record<SubVerdict, number>;
  with_signals: number;
  by_signal: Record<SubSignalCode, number>;
  errors: number;
}

/** Проверка одного саба: check === null — базу саба прочитать не удалось. */
export interface SubagentSummaryEntry {
  id: string;
  role: unknown;
  check: SubagentCheck | null;
}

/** CONTRACT-STUB 10.1-A: требует ли саб внимания; тело пишет builder. */
export function subagentNeedsAttention(_check: SubagentCheck | null): boolean {
  throw new Error('CONTRACT-STUB 10.1-A: subagentNeedsAttention не реализована');
}

/** CONTRACT-STUB 10.1-A: итог проверки сабов (summary check_all_subagents); тело пишет builder. */
export function summarizeSubagentChecks(
  _entries: readonly SubagentSummaryEntry[],
): SubagentsSummary {
  throw new Error('CONTRACT-STUB 10.1-A: summarizeSubagentChecks не реализована');
}
```

0.4. Новый файл `src/analysis/orchestratorReview.ts` — дословно:
```ts
import type { DecodedStep } from '../types/domain';
import type { LinkProblem, SubagentLink, SubagentLinks, UnlinkedReport } from '../types/sessions';
import type { ReportClaimSource, SubagentCheck } from './subagentCheck';
import type { SubagentsSummary } from './subagentSummary';

// CONTRACT-STUB 10.1-A: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.3–4).

/** Сессия оркестратора: шаги и связи с сабами (как в SessionDetails). */
export interface OrchestratorSession {
  cascade_id: string;
  steps: readonly DecodedStep[];
  subagents: SubagentLinks;
}

/** Загрузка базы саба (или саба саба): ok, базы нет, ошибка чтения. */
export type ChildLoad =
  | { status: 'ok'; steps: readonly DecodedStep[]; subagents: SubagentLinks }
  | { status: 'not_found' }
  | { status: 'error'; message: string };

export type ReviewSubState = 'loaded' | 'not_found' | 'error';

export interface ReviewSub {
  id: string;
  link: SubagentLink;
  state: ReviewSubState;
  error: string | null;
  check: SubagentCheck | null;
  report_sources: ReportClaimSource[];
  needs_attention: boolean;
  last_report_step_idx: number | null;
  aoi_checked_after_last_report: boolean;
  orchestrator_read_files: { path: string; step_idx: number }[];
}

export type AoiCallResult = 'ok' | 'error' | 'missing';

export type OrchestratorEvent =
  | {
      kind: 'aoi';
      step_idx: number;
      tool: string;
      target_id: string | null;
      target_path: string | null;
      from: number | null;
      to: number | null;
      sub_ids: string[];
      result: AoiCallResult;
      result_step_idx: number | null;
      saved_to: string | null;
      saved_read_step_idx: number | null;
    }
  | {
      kind: 'command';
      step_idx: number;
      command: string;
      exit_code: number | null;
      sub_ids: string[];
    }
  | { kind: 'question'; step_idx: number; text: string | null }
  | { kind: 'user'; step_idx: number; text: string };

export interface OrchestratorReview {
  session_id: string;
  task: string | null;
  final_response: string | null;
  summary: SubagentsSummary;
  problems: LinkProblem[];
  unlinked_reports: UnlinkedReport[];
  subs: ReviewSub[];
  events: OrchestratorEvent[];
}

/** CONTRACT-STUB 10.1-A: id сабов посредников для загрузки; тело пишет builder. */
export function neededDelegateIds(
  _parent: OrchestratorSession,
  _children: ReadonlyMap<string, ChildLoad>,
): string[] {
  throw new Error('CONTRACT-STUB 10.1-A: neededDelegateIds не реализована');
}

/** CONTRACT-STUB 10.1-A: сводка экрана «Проверка оркестратора»; тело пишет builder. */
export function buildOrchestratorReview(
  _parent: OrchestratorSession,
  _children: ReadonlyMap<string, ChildLoad>,
): OrchestratorReview {
  throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована');
}
```

## 1. Итог проверки сабов (`src/analysis/subagentSummary.ts`)

1.1. `subagentNeedsAttention(check)`: `check === null` → `true`; иначе `true`, если `check.verdict` — один из `contradicted`, `unverified`, `no_report`, `no_child`, `not_accepted` или `check.signals` непустой; иначе `false`. Это ровно нынешнее условие попадания в `needs_attention` в `checkAllSubagentsTool`.

1.2. `summarizeSubagentChecks(entries)` — ровно нынешний расчёт поля `summary` в `checkAllSubagentsTool` (`mcpSubagents.ts`), перенесённый в функцию. Записи перебираются по порядку:
- `check === null` (ошибка чтения базы саба): `errors` +1, `needs_attention` +1, `id` — в `attention_ids`, в `attention` — `{ id, role, verdict: null, problem_claims: [], signals: [], error: true }`; в `by_verdict`, `by_signal`, `with_signals` не считается;
- иначе: `by_verdict[verdict]` +1; `with_signals` +1, если сигналы есть; `by_signal[code]` +1 по каждому коду сигнала **один раз на саба** (повторы кода у одного саба не считаются); если `subagentNeedsAttention(check)` — `needs_attention` +1, `id` в `attention_ids`, в `attention` — `{ id, role, verdict, problem_claims, signals, error: false }`, где `signals` — коды без повторов в порядке первого появления, `problem_claims` — по всем `check.reports` по порядку все заявления со `status` не `confirmed`: `{ kind, text, status, detail, child_step_idx, report_parent_step_idx: report.parent_step_idx, report_child_step_idx: report.child_step_idx }`.
- `total` — число записей (вместе с ошибками).

Порядок ключей результата и вложенных объектов — как сейчас в ответе MCP: `total, needs_attention, attention_ids, attention, by_verdict, with_signals, by_signal, errors`; `by_verdict`: `confirmed, contradicted, unverified, no_claims, no_report, no_child, not_accepted`; `by_signal`: `no_child, no_report, killed, report_not_in_child, work_after_report, last_tests_failed, tests_stale, repeat_loop, no_actions, suspicious_code, no_report_block, bad_report_block`; запись `attention`: `id, role, verdict, problem_claims, signals, error`; заявление: `kind, text, status, detail, child_step_idx, report_parent_step_idx, report_child_step_idx`.

1.3. `checkAllSubagentsTool` считает `summary` только через `summarizeSubagentChecks` (запись на каждого саба в порядке `subagents`: `id` — `id` саба, `role` — `role` из `buildSubagentMeta`, `check` — проверка или `null` при ошибке чтения). Свой подсчёт в функции убрать. Ответ MCP (все поля, порядок ключей, `masked_secrets`, `truncated_strings`) — байт в байт как на `ec054a3`.

## 2. Источник заявлений отчёта: `reportClaimSources(link)` (`subagentCheck.ts`)

Возвращает по одному значению на каждый `link.reports[i]` в том же порядке (нет отчётов → `[]`). Для каждого отчёта — ровно та ветка, по которой `checkSubagent` берёт его заявления:
- блок `aoi-report` разобран без ошибки (тот же разбор, что в `checkSubagent`) → `'block'`;
- блок есть, но разбор дал ошибку → `'bad_block'`;
- блока нет, а в задании контракт (то же условие, что в `checkSubagent`: `prompt` — строка и содержит `aoi-report`) → `'no_block'`;
- блока нет, контракта нет: заявления из текста (тот же разбор текста, что в `checkSubagent`) есть → `'text'`, нет → `'none'`.
`checkSubagent` и его ответ не меняются.

## 3. Сабы посредников: `neededDelegateIds(parent, children)` (`orchestratorReview.ts`)

Id сабов, базы которых нужны `buildOrchestratorReview` для посредников: для каждой связи `parent.subagents.subagents` по порядку, если `children.get(id)` — `{ status: 'ok' }`, — `conversation_id` всех связей из её `subagents.subagents` по порядку. Связи без строкового `conversation_id` пропускаются, повторы — нет (первое появление). Сабы без записи в `children` или со статусом не `ok` — пропускаются.

## 4. Сводка: `buildOrchestratorReview(parent, children)` (`orchestratorReview.ts`)

Вход: `parent` — `{ cascade_id, steps, subagents }` оркестратора; `children` — загрузки баз по id (сабы и сабы посредников). Id без записи в `children` — то же, что `{ status: 'not_found' }`. Входные данные не менять.

Шаги `parent.steps` берутся по возрастанию `idx`; пары «вызов — результат» — `pairCalls` (`callPairing.ts`) по этим шагам. «Шаг вызова» — `idx` шага с вызовом, «шаг результата» — `idx` шага с результатом. Результат «неудачный» — `status` 6 или 7.

4.1. Поля (порядок ключей как в типе `OrchestratorReview`):
- `session_id` — `parent.cascade_id`;
- `task` — `user_prompt` первого шага с `step_type` `UserPrompt` (`null`, если такого шага нет или `user_prompt` `null`);
- `final_response` — `final_response` последнего шага, у которого это строка с непробельными символами; иначе `null`;
- `summary` — `summarizeSubagentChecks` по `subs` в их порядке: `{ id, role: link.role, check }`;
- `problems`, `unlinked_reports` — из `parent.subagents` как есть;
- `subs` — п.4.2, по одному на связь `parent.subagents.subagents` в том же порядке;
- `events` — п.4.3.

4.2. Саб (`ReviewSub`, ключи в порядке типа). `id` — `link.conversation_id`, `link` — связь как есть.
- `state` / `error` / `check` по `children.get(id)`:
  - `error` → `state: 'error'`, `error` — `message`, `check: null`;
  - `ok` → `state: 'loaded'`, `error: null`, `check` — `checkSubagent(link, steps, delegates)`, где `delegates` — как `loadDelegates` в `mcpSubagents.ts`, но из `children`: по связям `subagents.subagents` загруженного саба по порядку, пропуская связи без строкового `conversation_id` или с нецелым `call_step_idx` и сабов, у которых в `children` нет записи `ok`; элемент — `{ conversation_id, call_step_idx, workspace (строка или null), steps }`;
  - нет записи или `not_found` → `state: 'not_found'`, `error: null`, `check` — `checkSubagent(link, null, [])` (как MCP для саба без базы).
  `check` обязан совпадать с `check` этого саба в `check_all_subagents` до маскировки и обрезки строк.
- `report_sources` — `reportClaimSources(link)`.
- `needs_attention` — `subagentNeedsAttention(check)`.
- `last_report_step_idx` — наибольший `step_idx` среди `link.reports` (порядок в списке не важен); нет отчётов → `null`.
- `aoi_checked_after_last_report` — `true`, если `last_report_step_idx` не `null` и в `events` есть событие `aoi` с `result: 'ok'`, `tool` из `check_subagent`, `check_all_subagents`, `get_steps`, `sub_ids` содержит `id` и `step_idx` > `last_report_step_idx`; иначе `false`.
- `orchestrator_read_files` — файлы, записанные сабом, которые оркестратор потом прочитал: по `check.facts.files_written` по порядку (нет `check` или `facts` → `[]`); файл входит, если есть удачное чтение (п.4.4) с шагом вызова > `link.call_step_idx` и тем же путём после нормализации (п.4.4); элемент — `{ path: путь из files_written как есть, step_idx: шаг вызова самого раннего такого чтения }`.

4.3. События (`events`) — по возрастанию `step_idx`; при равных шагах — в порядке пар `pairCalls` (вызовы одного шага — в порядке `tool_calls`). Виды:
- `user` — каждый шаг `UserPrompt`, **кроме первого**: `{ kind: 'user', step_idx, text: user_prompt ?? '' }`.
- `aoi` — вызов `call_mcp_tool`, у которого `String(arguments.ServerName ?? '')` в нижнем регистре равно `aoi`:
  - `tool` — `arguments.ToolName`, если строка, иначе `''`;
  - `a` — `arguments.Arguments`: объект (не массив) — как есть; строка — `JSON.parse`, если получился объект (не массив), иначе (ошибка разбора, не объект) `{}`; прочее — `{}`;
  - `target_id` — `a.id`, если строка, иначе `null`; `target_path` — `a.path`, если строка, иначе `null`;
  - `from`, `to` — `a.from`, `a.to`, если целое число, иначе `null`;
  - `sub_ids` — `conversation_id` связей `parent.subagents.subagents` (в их порядке), для которых верно хотя бы одно: `conversation_id === target_id`; `target_path` содержит `conversation_id` без учёта регистра; `tool` — `check_all_subagents` или `list_subagents`, `target_id === parent.cascade_id` и `link.call_step_idx` < шага вызова;
  - `result` — результата нет → `'missing'`; неудачный → `'error'`; иначе `'ok'`; `result_step_idx` — шаг результата или `null`;
  - `saved_to` — первое совпадение в тексте результата с `/saved to:\s*(?:file:\/\/\/)?(\S+)/i` (группа 1, как есть), иначе `null`;
  - `saved_read_step_idx` — при `saved_to`: шаг вызова самого раннего удачного чтения (п.4.4) с шагом вызова > шага этого вызова `call_mcp_tool` и путём, равным `saved_to` после нормализации; иначе `null`.
- `command` — вызов `run_command`: `command` — `arguments.CommandLine`, если строка, иначе `''`; `exit_code` — результата нет → `null`, иначе `exit_code` результата, а если он `null` — `parseExitCodeFromText(текст результата)` из `audit.ts`; `sub_ids` — `conversation_id` связей (в их порядке), которые входят в `command` без учёта регистра.
- `question` — вызов `ask_question`: `text` — `arguments.questions[0].question`, если `questions` — массив, его первый элемент — объект, а `question` — строка; иначе `null`.
Другие вызовы событий не дают (`send_message`, `manage_subagents` и запуск сабов уже есть в `link`: `instructions`, `kill_step_idx`, `call_step_idx`, `reports`).

4.4. Чтение файла оркестратором — вызов `read_file` или `view_file` с путём `arguments.Path` (непустая строка), иначе `arguments.AbsolutePath` (непустая строка). «Удачное» — результат есть и не неудачный. Нормализация пути для сравнения: убрать в начале `file://` или `file:///` (без учёта регистра), `\` заменить на `/`, всё в нижний регистр.

Пример (реальная сессия `fbb4319e`, фикстура п.6): `check_subagent` на шаге 22 — ответ в тексте (`saved_to: null`); на шаге 31 — ответ сохранён в `output.txt` и прочитан на шаге 35 (`saved_read_step_idx: 35`); `get_steps` на шаге 37 — `from: 17`, `to: 35`; `check_all_subagents` на шаге 49 по `id` самого оркестратора — `sub_ids` оба саба; `ask_question` на шаге 25; у первого саба `orchestrator_read_files` — `capabilities_test.rs` на шаге 31, `report_sources` `['block', 'block']`.

## 5. Ограничения
- Функции чистые: без чтения диска, сети и глобального состояния; входные объекты не меняются.
- Никакой подмены при непонятных данных, кроме описанных выше (`{}` для неразобранных `Arguments`, `null` для отсутствующих полей).

## 6. Данные верификатора (уже лежат в проекте)
- `tests/sessions_contract.test.ts` — правка верификатора (ключ `subagents`), коммитит tester вместе с тестами (п.0).
- `tests/fixtures/orchestrator101_real.json` — коммитится вместе с тестами tester. `{ _source, sessions, cases }`: `sessions` — 28 реальных сессий (`cascade_id`, `steps`, `subagents` из `aoi_dump`, шаги обрезаны без влияния на `expect`, содержимое файлов правил заменено заглушкой); `cases` — 6 оркестраторов: `parent` (id), `note`, `sessions` (id сабов и сабов посредников из `sessions`), `expect` — `buildOrchestratorReview(sessions[parent], children)` по этому ТЗ, где `children` — `Map` id → `{ status: 'ok', steps, subagents }` для всех `cases[].sessions`.
  Случаи: `fbb4319e` (AOI с сохранённым ответом, `get_steps`, `ask_question`, сообщение и остановка сабов, чтение файла саба, команда с id саба), `99115745` (контракт, `no_block` → `not_accepted`, `check_all_subagents` и три `get_steps` на одном шаге), `7363ff4a` (сабы без заявлений, второе задание пользователя, два `ask_question`, AOI не вызывался), `27ab49d8` (заявления из текста, событий нет), `16d2fec1` (сабы-посредники со своими сабами; `get_steps` по сабу посредника — `sub_ids` пуст), `d82a58f5` (без `UserPrompt`, `problems` `no_ids`).

Хеши SHA-256:
- `tests/sessions_contract.test.ts` — `2C17C5BE672B879442A82AAFEB265D36C247588E479F6675FABAE2CD84B3ED20`
- `tests/fixtures/orchestrator101_real.json` — `8A97265F9D90B1E66A9311D4491CEFBE6229E42933F39846D8120549924B6B86`

## 7. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/orchestrator101.test.ts`.
1. Фикстура п.6: для каждого случая сводка `toEqual` `expect`. Ответ `checkAllSubagentsTool` по тем же данным (`max_chars` 20000; читатель сессий в памяти по `sessions` фикстуры, у прочитанной сессии `parent_cascade_id: null`, сессии не из случая — нет файла): `masked_secrets` 0, `truncated_strings` 0, `summary` равен `summary` сводки, `check` каждого саба равен `check` сводки.
2. `summarizeSubagentChecks` и `subagentNeedsAttention` по п.1: пустой список — нули и порядок ключей п.1.2 (`JSON.stringify`); ошибка чтения; повтор кода сигнала у одного саба считается один раз; `with_signals`; `problem_claims` без `confirmed` из нескольких отчётов с номерами шагов отчёта; `no_claims` без сигналов — не внимание, с сигналом — внимание; каждый вердикт п.1.1.
3. MCP: `checkAllSubagentsTool` считает `summary` через `summarizeSubagentChecks` (например, `vi.mock`/`vi.spyOn` модуля `subagentSummary` — вызов с записями в порядке сабов, `check: null` у саба с ошибкой чтения), ответ на данных фикстуры не изменился относительно ожидаемого (`summary` = п.1).
4. `reportClaimSources` — все пять значений; несколько отчётов в одном списке; без отчётов `[]`; с контрактом корректный блок → `block`, битый → `bad_block`.
5. `neededDelegateIds` по п.3: порядок, без повторов, саб со статусом `error`/`not_found`/без записи пропускается.
6. Сабы п.4.2: `loaded` / `not_found` (нет записи и явный `not_found`) / `error`; `check` = `checkSubagent` с теми же аргументами; сабы посредника из `children` влияют на `check` (случай `16d2fec1`: с сабами посредников и без них — разные `check`); `last_report_step_idx` при отчётах не по порядку; `aoi_checked_after_last_report` — по каждому условию отдельно (`result` не `ok`, другой `tool`, шаг не позже отчёта, нет отчётов); `orchestrator_read_files` — чтение до запуска саба не считается, неудачное не считается, разные слэши / регистр / `file:///` совпадают, `view_file` с `AbsolutePath`, берётся самое раннее подходящее чтение.
7. События п.4.3: `user` (кроме первого `UserPrompt`); `aoi` — `ServerName` в другом регистре, `Arguments` строкой JSON, битой строкой и не объектом, `from`/`to` нецелые → `null`, все три правила `sub_ids` (в т. ч. `check_all_subagents` по чужому id → пусто и саб, запущенный на шаге вызова, не входит), `result` `missing`/`error`/`ok`, `saved_to` и чтение сохранённого файла только после вызова; `command` — `exit_code` из поля и из текста, `sub_ids` без учёта регистра; `question` с текстом и без; порядок по шагам при входных шагах не по порядку; другие инструменты (`send_message`, `manage_subagents`, вызовы `call_mcp_tool` другого сервера) событий не дают.
8. `task` / `final_response`: первый `UserPrompt`; последний непустой ответ (ответ из пробелов не считается); нет — `null`.
9. Входные данные не меняются (глубокое сравнение до и после).

### Старые тесты
Не менять (кроме правки верификатора `tests/sessions_contract.test.ts` из п.6), фикстуры не трогать.

## 8. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.7.
- Убрать все маркеры `CONTRACT-STUB` п.0 вместе с заготовками тел (типы, имена и сигнатуры остаются).
- `src/types/sessions.ts`: builder только удаляет строку с маркером, логики там нет — мутации для него не требуются. Верификатор разрешает пустой коммит с трейлерами `Role: auditor` и `Mutation-Exempt: src/types/sessions.ts — только типы, удалена строка CONTRACT-STUB` (как в прошлых шагах).
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 4 KILLED в `orchestratorReview.ts` (1 — правило `sub_ids` для `check_all_subagents`, 1 — чтение сохранённого ответа только после вызова, 1 — `aoi_checked_after_last_report`, 1 — нормализация пути), 2 в `subagentSummary.ts` (1 — сигнал один раз на саба, 1 — ошибка чтения), 1 в `subagentCheck.ts` (`reportClaimSources`), 1 в `mcpSubagents.ts` (подсчёт через общую функцию).
- `verify_task --base ec054a3` без `--solo` → TASK DONE.

## 9. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 41 оркестратору архива: `check_all_subagents` байт в байт как на `ec054a3`; сводка = эталон.
