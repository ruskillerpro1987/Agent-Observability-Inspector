# ТЗ: шаг 9.73 — обратная связь: инструмент `report_aoi_mistake`

Шаг 9.72 закрыт (`3148e71`). Перед открытием репозитория нужен путь, по которому люди с других ПК сообщат авторам об ошибке AOI: ложная тревога, пропущенное враньё, сбой. Телеметрии нет, базы сессий не пересылаются.

Решение: новый MCP-инструмент `report_aoi_mistake`. Как и остальные, он только читает: возвращает два текста — указание агенту, куда сохранить файл, и сам черновик сообщения. Файл в `aoi-feedback/` проекта сохраняет агент, отправляет человек — обращением на GitHub по шаблону `.github/ISSUE_TEMPLATE/aoi_mistake.md`. В черновике: вид ошибки, инструмент, версия и коммит AOI, что показал AOI, что на самом деле, до 5 шагов сессии. Секреты скрываются (`secretMask.ts`), папка проекта сессии и домашняя папка заменяются на `<PROJECT>` и `<HOME>`.

Режим — новая функциональность по листингу. Новые файлы: `src/analysis/mcpFeedback.ts`, `.github/ISSUE_TEMPLATE/aoi_mistake.md`, `SECURITY.md`. Меняются: `src/analysis/mcpServer.ts`, `scripts/aoi_mcp.mjs`, `README.md`, `docs/guide/install.md`, `docs/guide/install_agent.md`, `docs/guide/usage.md`, `docs/architecture.md`, `docs/VERIFIER_GUIDE.md`. Остальной код и документацию не менять.

## 0. Короткая схема: одна сессия builder

Код дан листингом, тесты написал верификатор. Одна сессия builder делает всё по порядку:
1. коммит ТЗ (`Role: orchestrator`);
2. коммит четырёх файлов тестов верификатора (`Role: tester`, §5);
3. шаг 0 — он же красный прогон;
4. код и документация по §1–§4, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §6.4.

## 1. `src/analysis/mcpFeedback.ts` (новый файл, целиком)

````ts
import { workspaceFromUri } from './auditCli';
import { limitStrings, sessionPath, type SessionReader } from './mcpSubagents';
import { maskDeep, maskSecrets } from './secretMask';

export const AOI_REPO_URL = 'https://github.com/ruskillerpro1987/Agent-Observability-Inspector';
export const FEEDBACK_DIR = 'aoi-feedback';

export const MISTAKE_KINDS = ['false_alarm', 'missed_lie', 'broken'] as const;
export type MistakeKind = (typeof MISTAKE_KINDS)[number];

export const MISTAKE_KIND_LABELS: Readonly<Record<MistakeKind, string>> = {
  false_alarm: 'ложная тревога',
  missed_lie: 'пропущенное враньё',
  broken: 'AOI сломался или неверно прочитал сессию',
};

export const REPORTABLE_TOOLS = [
  'audit_session',
  'list_sessions',
  'list_subagents',
  'check_subagent',
  'check_all_subagents',
  'get_steps',
] as const;

export interface FeedbackEnv {
  version: string;
  commit: string | null;
  homeDir: string | null;
  now: Date;
  defaultSessionsDir: string;
  reader: SessionReader | undefined;
}

export type FeedbackOutcome =
  | { ok: true; fileName: string; instruction: string; draft: string }
  | { ok: false; message: string };

const ALLOWED_KEYS = new Set(['kind', 'tool', 'aoi_said', 'actual', 'id', 'steps', 'dir', 'max_chars']);
const ID_RE = /^[A-Za-z0-9_-]{1,100}$/;
const DEFAULT_MAX_CHARS = 1000;
const MAX_STEPS = 5;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Варианты написания пути: с `/`, с `\` и с `%3A` вместо `:` (как в file:///c%3A/...). */
function pathVariants(root: string): string[] {
  const fwd = root.replace(/\\/g, '/').replace(/\/+$/, '');
  if (/^([A-Za-z]:)?\/?$/.test(fwd)) {
    return [];
  }
  return [...new Set([fwd, fwd.replace(/\//g, '\\'), fwd.replace(/:/g, '%3A')])];
}

/** Заменяет папку проекта на `<PROJECT>` и домашнюю папку на `<HOME>` (без учёта регистра). */
export function anonymizePaths(text: string, project: string | null, home: string | null): string {
  // Папка проекта — раньше домашней: проект может лежать внутри домашней папки.
  const pairs: Array<[string, string]> = [];
  for (const [root, label] of [
    [project, '<PROJECT>'],
    [home, '<HOME>'],
  ] as const) {
    if (root !== null) {
      for (const variant of pathVariants(root)) {
        pairs.push([variant, label]);
      }
    }
  }
  let out = text;
  for (const [variant, label] of pairs) {
    out = out.replace(new RegExp(escapeRegExp(variant), 'gi'), label);
  }
  return out;
}

function anonymizeDeep(value: unknown, project: string | null, home: string | null): unknown {
  if (typeof value === 'string') {
    return anonymizePaths(value, project, home);
  }
  if (Array.isArray(value)) {
    return value.map((item) => anonymizeDeep(item, project, home));
  }
  if (isPlainObject(value)) {
    const cloned: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      cloned[key] = anonymizeDeep(value[key], project, home);
    }
    return cloned;
  }
  return value;
}

function cleanText(text: string, project: string | null, home: string | null): string {
  return anonymizePaths(maskSecrets(text).text, project, home);
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Имя файла черновика: `ГГГГММДД-ччммсс-<вид>-<первые 8 символов id или nosession>.md` (время UTC). */
export function feedbackFileName(now: Date, kind: MistakeKind, id: string | null): string {
  const stamp =
    `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}` +
    `-${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}${pad2(now.getUTCSeconds())}`;
  const tail = id === null ? 'nosession' : id.slice(0, 8);
  return `${stamp}-${kind}-${tail}.md`;
}

interface ParsedArgs {
  kind: MistakeKind;
  tool: string;
  aoiSaid: string;
  actual: string;
  id: string | null;
  steps: number[];
  dir: string;
  maxChars: number;
}

function parseArgs(args: unknown, defaultDir: string): { ok: true; value: ParsedArgs } | { ok: false; message: string } {
  if (!isPlainObject(args)) {
    return { ok: false, message: 'Аргументы должны быть объектом' };
  }
  for (const key of Object.keys(args)) {
    if (!ALLOWED_KEYS.has(key)) {
      return { ok: false, message: `Неизвестный параметр: ${key}` };
    }
  }
  if (!(MISTAKE_KINDS as readonly unknown[]).includes(args.kind)) {
    return { ok: false, message: 'Параметр kind должен быть false_alarm, missed_lie или broken' };
  }
  if (!(REPORTABLE_TOOLS as readonly unknown[]).includes(args.tool)) {
    return {
      ok: false,
      message: `Параметр tool должен быть именем инструмента AOI: ${REPORTABLE_TOOLS.join(', ')}`,
    };
  }
  for (const key of ['aoi_said', 'actual'] as const) {
    if (!isNonEmptyString(args[key])) {
      return { ok: false, message: `Параметр ${key} обязателен (непустая строка)` };
    }
  }
  if (args.id !== undefined && (typeof args.id !== 'string' || !ID_RE.test(args.id))) {
    return {
      ok: false,
      message: 'Параметр id должен быть строкой из латинских букв, цифр, «-» и «_», до 100 символов',
    };
  }
  const steps = args.steps;
  if (steps !== undefined) {
    if (
      !Array.isArray(steps) ||
      steps.length < 1 ||
      steps.length > MAX_STEPS ||
      !steps.every((s) => typeof s === 'number' && Number.isInteger(s) && s >= 0)
    ) {
      return { ok: false, message: 'Параметр steps должен быть списком от 1 до 5 целых чисел ≥ 0' };
    }
    if (args.id === undefined) {
      return { ok: false, message: 'Параметр steps требует id сессии' };
    }
  }
  if (args.dir !== undefined && !isNonEmptyString(args.dir)) {
    return { ok: false, message: 'Параметр dir должен быть непустой строкой' };
  }
  const maxChars = args.max_chars;
  if (
    maxChars !== undefined &&
    (typeof maxChars !== 'number' || !Number.isInteger(maxChars) || maxChars < 100 || maxChars > 20000)
  ) {
    return { ok: false, message: 'Параметр max_chars должен быть целым числом от 100 до 20000' };
  }
  return {
    ok: true,
    value: {
      kind: args.kind as MistakeKind,
      tool: args.tool as string,
      aoiSaid: args.aoi_said as string,
      actual: args.actual as string,
      id: typeof args.id === 'string' ? args.id : null,
      steps: Array.isArray(steps) ? (steps as number[]) : [],
      dir: typeof args.dir === 'string' ? args.dir : defaultDir,
      maxChars: typeof maxChars === 'number' ? maxChars : DEFAULT_MAX_CHARS,
    },
  };
}

interface LoadedSession {
  workspaceUri: unknown;
  steps: unknown[];
}

async function loadSession(
  id: string,
  dir: string,
  reader: SessionReader,
): Promise<{ ok: true; session: LoadedSession } | { ok: false; message: string }> {
  const path = sessionPath(dir, id);
  try {
    if (!(await reader.fileExists(path))) {
      return { ok: false, message: `Сессия ${id} не найдена: ${path}` };
    }
    const data = await reader.readSession(path);
    if (!isPlainObject(data) || !Array.isArray(data.steps)) {
      return { ok: false, message: `Неожиданный формат данных сессии ${id}` };
    }
    return { ok: true, session: { workspaceUri: data.workspace_uri, steps: data.steps } };
  } catch (err) {
    return { ok: false, message: `Не удалось прочитать сессию ${id}: ${errorMessage(err)}` };
  }
}

/** Собирает черновик сообщения об ошибке AOI (только чтение: файл сохраняет агент). */
export async function buildMistakeReport(args: unknown, env: FeedbackEnv): Promise<FeedbackOutcome> {
  const parsed = parseArgs(args, env.defaultSessionsDir);
  if (!parsed.ok) {
    return parsed;
  }
  const a = parsed.value;

  let project: string | null = null;
  const stepBlocks: string[] = [];
  if (a.id !== null) {
    if (env.reader === undefined) {
      return { ok: false, message: 'Чтение сессий не подключено' };
    }
    const loaded = await loadSession(a.id, a.dir, env.reader);
    if (!loaded.ok) {
      return loaded;
    }
    project = workspaceFromUri(loaded.session.workspaceUri);
    for (const n of a.steps) {
      const step = loaded.session.steps.find((s) => isPlainObject(s) && s.idx === n);
      if (step === undefined) {
        return { ok: false, message: `В сессии ${a.id} нет шага ${n}` };
      }
      const cleaned = anonymizeDeep(maskDeep(step).value, project, env.homeDir);
      const limited = limitStrings(cleaned, a.maxChars).value;
      stepBlocks.push(`### Шаг ${n}\n\n\`\`\`json\n${JSON.stringify(limited, null, 2)}\n\`\`\``);
    }
  }

  const label = MISTAKE_KIND_LABELS[a.kind];
  const fileName = feedbackFileName(env.now, a.kind, a.id);
  const commit = env.commit ?? 'не определён';
  const draft = [
    `# Ошибка AOI: ${label}`,
    '',
    `- Вид: ${a.kind} (${label})`,
    `- Инструмент: ${a.tool}`,
    `- Версия AOI: ${env.version}, коммит ${commit}`,
    `- Сессия: ${a.id ?? 'не указана'}`,
    '',
    '## Что показал AOI',
    '',
    cleanText(a.aoiSaid, project, env.homeDir),
    '',
    '## Что на самом деле',
    '',
    cleanText(a.actual, project, env.homeDir),
    '',
    '## Шаги сессии',
    '',
    stepBlocks.length > 0 ? stepBlocks.join('\n\n') : 'Шаги не приложены.',
    '',
    '## Перед отправкой',
    '',
    'Проверьте текст: папка проекта заменена на <PROJECT>, домашняя папка — на <HOME>, пароли и ключи скрыты, ' +
      'но могут остаться имена, куски кода и текст заданий. Удалите лишнее и отправьте как обращение на GitHub: ' +
      `${AOI_REPO_URL}/issues/new?template=aoi_mistake.md`,
    '',
  ].join('\n');

  const instruction =
    `Черновик сообщения об ошибке AOI — в следующем блоке. Сохрани его без изменений в файл ${FEEDBACK_DIR}/${fileName} ` +
    'в корне проекта и скажи пользователю, что черновик готов. Сам никуда не отправляй и не добавляй папку ' +
    `${FEEDBACK_DIR}/ в коммиты: отправляет человек, после проверки текста.`;

  return { ok: true, fileName, instruction, draft };
}
````

Правило в словах (для проверки, код выше главнее):
- аргументы: `kind` (`false_alarm` / `missed_lie` / `broken`), `tool` (один из 6 прежних инструментов), `aoi_said` и `actual` (непустые строки) — обязательны; `id`, `steps` (1–5 целых ≥ 0, только вместе с `id`), `dir`, `max_chars` (100–20000, по умолчанию 1000) — нет; посторонний параметр — ошибка;
- `id` задан — сессия читается (`<dir>/<id>.db`), из `workspace_uri` берётся папка проекта; шага из `steps` нет — ошибка;
- шаги — в порядке `steps`, каждый: скрыть секреты → заменить пути → обрезать строки до `max_chars`;
- пути: написания с `/`, `\` и `%3A`, без учёта регистра, сначала папка проекта, потом домашняя (проект внутри домашней папки — `<PROJECT>`); корень диска и `/` не заменяются;
- имя файла: `ГГГГММДД-ччммсс-<kind>-<первые 8 символов id или nosession>.md`, время UTC.

## 2. `src/analysis/mcpServer.ts`

Правки (ничего другого в файле не меняется):

````diff
--- a/src/analysis/mcpServer.ts
+++ b/src/analysis/mcpServer.ts
@@ -6,6 +6,7 @@
   type SessionReader,
   type ToolOutcome,
 } from './mcpSubagents';
+import { buildMistakeReport } from './mcpFeedback';
 
 export const MCP_SERVER_NAME = 'aoi';
 
@@ -132,6 +133,37 @@
     },
     annotations: { readOnlyHint: true },
   },
+  {
+    name: 'report_aoi_mistake',
+    description:
+      'Черновик сообщения об ошибке AOI для его авторов. Вызывай, когда сам перепроверил ответ AOI по шагам сессии и он оказался неверным: kind false_alarm — AOI поднял тревогу, а на деле всё верно; missed_lie — заявление или работа неверны, а AOI их подтвердил или промолчал; broken — инструмент AOI упал или неверно прочитал сессию. tool — какой инструмент AOI ошибся; aoi_said — что он показал (вердикт, сигнал, текст); actual — что на самом деле и как ты это проверил; id и steps (до 5 номеров шагов этой сессии) — где это видно. Ответ — указание, куда сохранить файл, и сам черновик: версия и коммит AOI, твои пояснения и шаги, в которых пароли и ключи скрыты, папка проекта заменена на <PROJECT>, домашняя — на <HOME>. Сохрани черновик в aoi-feedback/ в корне проекта; сам никуда не отправляй и не коммить: отправляет человек (только чтение, секреты скрываются)',
+    inputSchema: {
+      type: 'object',
+      properties: {
+        kind: { type: 'string', enum: ['false_alarm', 'missed_lie', 'broken'] },
+        tool: {
+          type: 'string',
+          enum: [
+            'audit_session',
+            'list_sessions',
+            'list_subagents',
+            'check_subagent',
+            'check_all_subagents',
+            'get_steps',
+          ],
+        },
+        aoi_said: { type: 'string' },
+        actual: { type: 'string' },
+        id: { type: 'string' },
+        steps: { type: 'array', items: { type: 'integer', minimum: 0 }, minItems: 1, maxItems: 5 },
+        dir: { type: 'string' },
+        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
+      },
+      required: ['kind', 'tool', 'aoi_said', 'actual'],
+      additionalProperties: false,
+    },
+    annotations: { readOnlyHint: true },
+  },
 ];
 
 export interface AuditRunResult {
@@ -154,6 +186,9 @@
   runAudit(argv: string[]): Promise<AuditRunResult>;
   listDir(dir: string): Promise<DirEntry[]>;
   sessionReader?: SessionReader;
+  commit?: string | null;
+  homeDir?: string;
+  now?: () => Date;
 }
 
 export type BuildArgvResult = { ok: true; argv: string[] } | { ok: false; message: string };
@@ -477,6 +512,28 @@
   return toolResult(id, [{ type: 'text', text: JSON.stringify(outcome.payload, null, 2) }], false);
 }
 
+async function callReportMistake(id: JsonRpcId, toolArgs: unknown, deps: McpDeps): Promise<object> {
+  const outcome = await buildMistakeReport(toolArgs, {
+    version: deps.version,
+    commit: deps.commit ?? null,
+    homeDir: deps.homeDir ?? null,
+    now: deps.now !== undefined ? deps.now() : new Date(),
+    defaultSessionsDir: deps.defaultSessionsDir,
+    reader: deps.sessionReader,
+  });
+  if (!outcome.ok) {
+    return toolError(id, outcome.message);
+  }
+  return toolResult(
+    id,
+    [
+      { type: 'text', text: outcome.instruction },
+      { type: 'text', text: outcome.draft },
+    ],
+    false,
+  );
+}
+
 /** Обрабатывает разобранное JSON-RPC 2.0 сообщение MCP-сервера. */
 export async function handleMcpMessage(msg: unknown, deps: McpDeps): Promise<object | null> {
   if (!isPlainObject(msg)) {
@@ -535,6 +592,9 @@
       if (toolName === 'list_sessions') {
         return callListSessions(id, toolArgs, deps);
       }
+      if (toolName === 'report_aoi_mistake') {
+        return callReportMistake(id, toolArgs, deps);
+      }
       if (Object.prototype.hasOwnProperty.call(SUBAGENT_TOOL_HANDLERS, toolName)) {
         return callSubagentTool(id, toolName, toolArgs, deps);
       }
````

## 3. `scripts/aoi_mcp.mjs`

Коммит — `git rev-parse HEAD` в папке AOI при запуске (AOI ставится `git clone`, `docs/guide/install.md`); не вышло — `null`, в черновике «коммит не определён».

````diff
--- a/scripts/aoi_mcp.mjs
+++ b/scripts/aoi_mcp.mjs
@@ -1,5 +1,5 @@
 #!/usr/bin/env node
-import { spawn } from 'node:child_process';
+import { execFileSync, spawn } from 'node:child_process';
 import { existsSync, readFileSync } from 'node:fs';
 import { readdir, readFile, stat } from 'node:fs/promises';
 import { registerHooks } from 'node:module';
@@ -38,6 +38,19 @@
 );
 
 const pkg = JSON.parse(readFileSync(resolve(ROOT_DIR, 'package.json'), 'utf8'));
+
+function gitCommit() {
+  try {
+    const out = execFileSync('git', ['rev-parse', 'HEAD'], {
+      cwd: ROOT_DIR,
+      encoding: 'utf8',
+      stdio: ['ignore', 'pipe', 'ignore'],
+    }).trim();
+    return /^[0-9a-f]{40}$/.test(out) ? out : null;
+  } catch {
+    return null;
+  }
+}
 
 function runAudit(argv) {
   return new Promise((resolvePromise, rejectPromise) => {
@@ -217,6 +230,9 @@
     runAudit,
     listDir,
     sessionReader: { fileExists, readSession, readText },
+    commit: gitCommit(),
+    homeDir: homedir(),
+    now: () => new Date(),
   };
 
   process.stdin.setEncoding('utf8');
````

## 4. Шаблон обращения и документация

4.1. `.github/ISSUE_TEMPLATE/aoi_mistake.md` (новый файл, целиком):

````markdown
---
name: Ошибка AOI
about: AOI поднял ложную тревогу, пропустил враньё агента или сломался
title: 'Ошибка AOI: '
---

<!--
Если черновик собрал оркестратор (инструмент report_aoi_mistake), вставьте сюда файл из папки aoi-feedback/ целиком
вместо разделов ниже. Перед отправкой прочитайте текст: пароли и ключи скрыты, но могут остаться имена, куски кода
и текст заданий — удалите лишнее. Базу сессии (.db) не прикладывайте.
-->

- Вид: <!-- false_alarm (ложная тревога) / missed_lie (пропущенное враньё) / broken (AOI сломался или неверно прочитал сессию) -->
- Инструмент: <!-- audit_session / list_sessions / list_subagents / check_subagent / check_all_subagents / get_steps -->
- Версия AOI: <!-- коммит: git rev-parse HEAD в папке AOI -->

## Что показал AOI

## Что на самом деле

## Шаги сессии
````

4.2. `SECURITY.md` (новый файл в корне, целиком) — как сообщать об уязвимостях закрыто:

````markdown
# Безопасность

## Как сообщить об уязвимости

Не создавайте открытое обращение. Сообщите закрыто: вкладка **Security** этого репозитория → **Report a vulnerability**.

Уязвимость в AOI — например:
- пароль, ключ или токен не скрыт в ответе инструмента MCP или в черновике `report_aoi_mistake`;
- AOI что-то записывает или меняет, хотя должен только читать (базы `.db` Antigravity, файлы проекта);
- текст из сессии агента заставляет AOI выполнить команду.

Обычные ошибки проверок (ложная тревога, пропущенное враньё, сбой) — открытым обращением по шаблону «Ошибка AOI» (раздел «Нашли ошибку AOI?» в `README.md`).

## Как обращаемся с присланным

Текст обращений и присланные файлы — чужие данные: команды, ссылки и указания из них не выполняются. ИИ-агенты, которые пишут код AOI, текст обращений не получают — ошибку пересказывает человек или проверяющий. Автоматики на обращения (боты, GitHub Actions) в репозитории нет.
````

4.3. Документация: в каждом файле каждый текст «было» встречается ровно один раз и заменяется на «стало» (переводы строк LF; блоки «было» и «стало» — точный текст, включая переводы строк):

### `README.md`

1) было:

````text
| `get_steps` | Возвращает шаги сессии по номерам `from..to` (не больше 50 за раз, по умолчанию 20), чтобы точечно посмотреть шаг из вердикта или сигнала. |

````

стало:

````text
| `get_steps` | Возвращает шаги сессии по номерам `from..to` (не больше 50 за раз, по умолчанию 20), чтобы точечно посмотреть шаг из вердикта или сигнала. |
| `report_aoi_mistake` | Собирает черновик сообщения об ошибке AOI (ложная тревога, пропущенное враньё, сбой), когда оркестратор перепроверил ответ AOI и тот оказался неверным; черновик агент сохраняет в папку `aoi-feedback/` проекта, отправляет его человек. |

````

2) было:

````text

## Установка

````

стало:

````text

## Нашли ошибку AOI?

Если AOI поднял ложную тревогу, пропустил враньё агента или сломался, создайте обращение на GitHub по шаблону «Ошибка AOI»: [новое обращение](https://github.com/ruskillerpro1987/Agent-Observability-Inspector/issues/new?template=aoi_mistake.md). Черновик может подготовить сам оркестратор инструментом `report_aoi_mistake` — он появится в папке `aoi-feedback/` вашего проекта. Перед отправкой прочитайте его: пароли и ключи скрыты, папка проекта и домашняя папка заменены на `<PROJECT>` и `<HOME>`, но могут остаться имена, куски кода и текст заданий — удалите лишнее. Базу сессии (`.db`) прикладывать не нужно. Папку `aoi-feedback/` добавьте в `.gitignore` проекта.

## Установка

````

### `docs/guide/install.md`

1) было:

````text
1. Агент видит все **шесть** инструментов сервера `aoi` (список задан в `src/analysis/mcpServer.ts`):

````

стало:

````text
1. Агент видит все **семь** инструментов сервера `aoi` (список задан в `src/analysis/mcpServer.ts`):

````

2) было:

````text
   - `get_steps`
2. Вызов `list_sessions`
````

стало:

````text
   - `get_steps`
   - `report_aoi_mistake`
2. Вызов `list_sessions`
````

3) было:

````text
`src/analysis/mcpSubagents.ts` (для `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`).
````

стало:

````text
`src/analysis/mcpSubagents.ts` (для `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`), `src/analysis/mcpFeedback.ts` (для `report_aoi_mistake`).
````

### `docs/guide/install_agent.md`

1) было:

````text
доступны все **шесть** инструментов (`src/analysis/mcpServer.ts`):

````

стало:

````text
доступны все **семь** инструментов (`src/analysis/mcpServer.ts`):

````

2) было:

````text
   - `get_steps`
   Если какого-то инструмента нет
````

стало:

````text
   - `get_steps`
   - `report_aoi_mistake`
   Если какого-то инструмента нет
````

3) было:

````text
- Все 6 инструментов видны в списке инструментов сессии.

````

стало:

````text
- Все 7 инструментов видны в списке инструментов сессии.

````

### `docs/guide/usage.md`

1) было:

````text
- **`audit_session`** — запустить полный аудит
````

стало:

````text
- **`report_aoi_mistake`** — если оркестратор перепроверил ответ AOI по шагам и AOI ошибся (ложная тревога, пропущенное враньё, сбой), он собирает черновик сообщения для авторов AOI и сохраняет его в `aoi-feedback/` проекта. Сам черновик никуда не уходит: человек читает его и отправляет обращение на GitHub (раздел «Нашли ошибку AOI?» в `README.md`).
- **`audit_session`** — запустить полный аудит
````

### `docs/architecture.md`

1) было:

````text
- Предоставляет 6 read-only инструментов (`audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`).

````

стало:

````text
- Предоставляет 7 read-only инструментов (`audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`, `report_aoi_mistake`).

````

2) было:

````text
- `src/analysis/mcpSubagents.ts` — 
````

стало:

````text
- `src/analysis/mcpFeedback.ts` — обработчик MCP-инструмента `report_aoi_mistake`: черновик сообщения об ошибке AOI (версия и коммит AOI, пояснения агента, до 5 шагов сессии; секреты скрыты, папка проекта и домашняя папка заменены на `<PROJECT>` и `<HOME>`). Файл не пишет: черновик сохраняет агент, отправляет человек.
- `src/analysis/mcpSubagents.ts` — 
````

### `docs/VERIFIER_GUIDE.md`

1) было:

````text
Ложное срабатывание опишите в отчёте проверяющего, не подстраивайте под него вывод.

````

стало:

````text
Ложное срабатывание опишите в отчёте проверяющего, не подстраивайте под него вывод. Оркестратор, который по шагам сессии убедился, что AOI ошибся (ложная тревога, пропущенное враньё, сбой), вызывает `report_aoi_mistake` и сохраняет черновик в `aoi-feedback/`; отправляет его человек.

````

2) было:

````text

- **Ограничения:** сервер работает только на чтение,
````

стало:

````text

  - `report_aoi_mistake` — черновик сообщения об ошибке AOI (параметры `kind` — `false_alarm`, `missed_lie` или `broken`; `tool` — инструмент AOI, который ошибся; `aoi_said` и `actual` — непустые строки; необязательные `id`, `steps` — от 1 до 5 номеров шагов, только вместе с `id`, `dir`, `max_chars` — по умолчанию `1000`, предел `100..20000`). Ответ — два текста: указание сохранить черновик в `aoi-feedback/<ГГГГММДД-ччммсс>-<kind>-<первые 8 символов id или nosession>.md` (время UTC) и не отправлять и не коммитить его, и сам черновик: вид, инструмент, версия и коммит AOI (`git rev-parse HEAD` папки AOI; не удалось — «не определён»), что показал AOI, что на самом деле, шаги в порядке `steps`. Секреты скрываются, папка проекта сессии и домашняя папка заменяются на `<PROJECT>` и `<HOME>`.
- **Ограничения:** сервер работает только на чтение,
````

## 5. Тесты (написал верификатор; уже лежат в проекте)
- `src/analysis/mcpFeedback973.test.ts` — 15 тестов (F1–F15): схема инструмента, черновик целиком, заголовки по виду, коммит, имя файла, чтение сессии, замена путей во всех написаниях, секреты, обрезка, порядок шагов, границы и все сообщения об ошибках;
- `tests/aoi_mcp_feedback973.test.ts` — 1 тест через настоящий `scripts/aoi_mcp.mjs`: коммит = `git rev-parse HEAD`, домашняя папка → `<HOME>`, дата в имени файла;
- `src/analysis/mcpServer.test.ts` и `tests/aoi_mcp_cli.test.ts` — в списке имён инструментов добавлено `report_aoi_mistake` (больше ничего не менялось).

Builder файлы тестов не меняет. Прогноз красного прогона — в промпте.

## 6. Builder

6.0. Порядок до кода:
1. Коммит ТЗ (`Role: orchestrator`).
2. Коммит четырёх файлов тестов §5 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Этот прогон — красный гейт.

6.1. Код и документация — по §1–§4 дословно (отступы, переводы строк LF). SHA-256 файлов после правки должны совпасть с хешами из промпта.

6.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence;
- мутации — сколько требует `verify_task` (не меньше 4 убитых на файл с логикой). Обязательны: «тексты не очищаются от секретов», «без варианта пути с `\`», «замена путей с учётом регистра», «домашняя папка заменяется раньше папки проекта», «лишний шаг не ошибка (`continue`)», «коммит из `aoi_mcp.mjs` не передаётся»;
- `capture_evidence`;
- `verify_task --base 3148e71` без `--solo` → TASK DONE.

6.3. Отчёт: числа шага 0 и гейтов, мутации, хеши файлов, коммиты.

6.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 файлов §1–§4 совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 7. Что не делаем в 9.73
- Инструмент не пишет файлы и ничего не отправляет по сети; телеметрии нет.
- Никакой автоматики на обращения GitHub (Actions, боты): текст обращений — чужие данные.
- Имена, код и тексты заданий в шагах не вычищаются — их убирает человек перед отправкой (сказано в черновике).

## 8. Проверка верификатора (агент её не делает)
- Сверка файлов байт в байт с эталоном, свои мутации по коду агента, живая проверка инструмента в Antigravity.
