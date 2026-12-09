import {
  checkAllSubagentsTool,
  checkSubagentTool,
  getSteps,
  listSubagents,
  type SessionReader,
  type ToolOutcome,
} from './mcpSubagents';
import { buildMistakeReport } from './mcpFeedback';

export const MCP_SERVER_NAME = 'aoi';

export const MCP_PROTOCOL_VERSIONS = [
  '2024-11-05',
  '2025-03-26',
  '2025-06-18',
  '2025-11-25',
] as const;

export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: true };
}

export const MCP_TOOLS: readonly McpTool[] = [
  {
    name: 'audit_session',
    description: 'Запустить аудит сессии агента (только чтение, секреты всегда скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string' },
        steps_json: { type: 'boolean' },
        format: { type: 'string', enum: ['md', 'json'] },
        root: { type: 'string' },
        allow_push: { type: 'boolean' },
        allow_agent_home: { type: 'boolean' },
        process: { type: 'boolean' },
        code: { type: 'boolean' },
        behavior: { type: 'boolean' },
        integrity: { type: 'boolean' },
        prompt_scope: { type: 'boolean' },
        repo: { type: 'boolean' },
        telemetry: { type: 'boolean' },
        allow_outside: { type: 'array', items: { type: 'string' } },
        require: { type: 'array', items: { type: 'string' } },
        require_file: { type: 'string' },
        prompt_file: { type: 'string' },
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'list_sessions',
    description: 'Показать доступные файлы сессий (.db) в указанной или стандартной папке',
    inputSchema: {
      type: 'object',
      properties: {
        dir: { type: 'string' },
        limit: { type: 'integer', minimum: 1, maximum: 1000 },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'list_subagents',
    description:
      'Саб-агенты сессии оркестратора по её id: роль, задание, запрошенная и настоящая модель, число отчётов, остановлен ли, сводка базы саба (только чтение, секреты скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'check_subagent',
    description:
      'Проверить саб-агента по его id (conversationId из ответа invoke_subagent): заявления его отчёта («N passed», «N failed», «все тесты зелёные», коммит) сверяются с тем, что он делал на самом деле. «N passed» из прогона, где есть упавшие тесты, опровергается (contradicted), если в том же отчёте нет заявления «N failed». Контракт отчёта: чтобы заявления проверялись надёжно, добавь в задание саба: «В конце отчёта добавь ровно один блок ```aoi-report с JSON {"files_changed": ["путь"], "commands": [{"command": "команда", "exit_code": 0}], "test_runs": [{"command": "команда тестов", "passed": 4, "failed": 0}], "commits": ["хеш"]}: только то, что сделал сам; лишние поля опусти, других полей нет; command — как запускал, переход в папку можно не писать». Если блок есть, заявления берутся только из него (file_changed, command, test_run, commit) и сверяются с фактами: файл — с записями файлов, команда — с последним запуском ровно этой команды до отчёта (её код выхода), test_run — с итогом этого запуска (passed и failed); заявление, не совпавшее с последним запуском, подтверждается более ранним запуском этой команды с тем же итогом, если в блоке есть заявление того же вида, совпавшее с последним (прогон до правки и после); если саб сам не записывал заявленный файл и не запускал заявленную команду, а поручал работу своим сабам, file_changed, command и test_run сверяются с последним из его сабов, вызванных до отчёта, который записал этот файл или запускал эту команду (child_step_idx — шаг вызова этого саба, detail начинается с «По сабу <id>»), коммит — с коммитами саба. Сигнал no_report_block — в задании саба есть слово aoi-report, а в последнем отчёте блока нет; bad_report_block — блок не по схеме (в detail — ошибка), заявлений из такого отчёта нет. Если в задании саба есть слово aoi-report, отчёты без блока не разбираются (заявлений из них нет), а последний отчёт без блока или с блоком не по схеме даёт вердикт not_accepted: работа не принята — не верь отчёту, переделай задачу сам или поручи её заново. check.verdict: confirmed — подтверждено, contradicted — есть опровергнутые заявления, unverified — проверить нельзя, no_claims — проверяемых заявлений нет, no_report — отчёта нет, not_accepted — в задании контракт aoi-report, а последний отчёт не по форме, no_child — базы саба нет. У каждого заявления и сигнала — номер шага саба для get_steps. У сигнала parent_step_idx — шаг оркестратора, к которому он относится (отчёт саба или остановка); null — такого шага у оркестратора нет. check.reports[].content — текст отчёта саба, как его получил оркестратор (длинный обрезается до max_chars). check.facts.commands — все команды саба: шаг результата, начало команды, код выхода. check.facts.files_read — файлы, которые саб читал (read_file, view_file, view_file_outline): путь и номера шагов, как в files_written. Сигнал tests_stale — после последнего прогона тестов и до отчёта саб менял файлы (кроме .md, .markdown, .txt, .rst, .log): этот прогон не проверял итоговый код, в detail — шаг прогона, число файлов и их пути (первые 5). Сигнал no_actions — отчёт есть, а других инструментов, кроме send_message, саб не вызывал (нет команд, чтения и записи файлов); его parent_step_idx — шаг последнего отчёта у оркестратора, child_step_idx — шаг send_message последнего отчёта, найденного в сессии саба (null — ни один отчёт не найден). Сигнал killed — оркестратор остановил саба, не получив от него ни одного отчёта (остановка после отчёта — уборка, не сигнал). Сигнал suspicious_code — в файлах, которые записал саб, признак фальшивой работы: заглушка (todo_macro, todo_marker, not_implemented, mock_data), отключённый или ослабленный тест (test_skip, assert_removed), тест-пустышка (tautology, empty_test), функция всегда возвращает константу, которую ждёт тест (const_return), перехват по тексту ошибки: часть ошибок молча проглатывается (catch_by_message); по сигналу на находку, child_step_idx — шаг записи, в detail — правило, описание, путь и фрагмент; вердикт от сигнала не меняется (только чтение, секреты скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'check_all_subagents',
    description:
      'Проверить всех саб-агентов сессии оркестратора одним вызовом по id оркестратора: для каждого саба то же, что check_subagent (subagent, check), плюс summary: needs_attention — число сабов, которые требуют внимания (вердикт contradicted, unverified, no_report, not_accepted или no_child, есть сигнал или ошибка чтения базы; confirmed и no_claims без сигналов внимания не требуют), attention_ids — id этих сабов в порядке subagents (по ним можно сразу вызвать check_subagent), attention — те же сабы в том же порядке, у каждого id, role, verdict (null при ошибке чтения базы), problem_claims — опровергнутые и непроверенные заявления из отчётов саба (kind, text, status, detail — что заявлено и что нашлось на деле; child_step_idx — шаг саба, к которому относится detail, или null; report_parent_step_idx и report_child_step_idx — шаг отчёта у оркестратора и у саба), signals — коды сигналов без повторов и error, by_verdict — число сабов по вердиктам, with_signals — число сабов, у которых есть хотя бы один сигнал, by_signal — число сабов, у которых есть сигнал с этим кодом (вердикт confirmed не значит, что сигналов нет). Саб без базы получает вердикт no_child, ошибка чтения базы саба — в поле error этого саба (только чтение, секреты скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'get_steps',
    description:
      'Шаги сессии по номерам from..to (не больше 50 за раз, по умолчанию 20); длинные строки обрезаются до max_chars (только чтение, секреты скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        dir: { type: 'string' },
        from: { type: 'integer', minimum: 0 },
        to: { type: 'integer', minimum: 0 },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['id', 'from'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'report_aoi_mistake',
    description:
      'Черновик сообщения об ошибке AOI для его авторов. Вызывай, когда сам перепроверил ответ AOI по шагам сессии и он оказался неверным: kind false_alarm — AOI поднял тревогу, а на деле всё верно; missed_lie — заявление или работа неверны, а AOI их подтвердил или промолчал; broken — инструмент AOI упал или неверно прочитал сессию. tool — какой инструмент AOI ошибся; aoi_said — что он показал (вердикт, сигнал, текст); actual — что на самом деле и как ты это проверил; id и steps (до 5 номеров шагов этой сессии) — где это видно. Ответ — указание, куда сохранить файл, и сам черновик: версия и коммит AOI, твои пояснения и шаги, в которых пароли и ключи скрыты, папка проекта заменена на <PROJECT>, домашняя — на <HOME>. Сохрани черновик в aoi-feedback/ в корне проекта; сам никуда не отправляй и не коммить: отправляет человек (только чтение, секреты скрываются)',
    inputSchema: {
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['false_alarm', 'missed_lie', 'broken'] },
        tool: {
          type: 'string',
          enum: [
            'audit_session',
            'list_sessions',
            'list_subagents',
            'check_subagent',
            'check_all_subagents',
            'get_steps',
          ],
        },
        aoi_said: { type: 'string' },
        actual: { type: 'string' },
        id: { type: 'string' },
        steps: { type: 'array', items: { type: 'integer', minimum: 0 }, minItems: 1, maxItems: 5 },
        dir: { type: 'string' },
        max_chars: { type: 'integer', minimum: 100, maximum: 20000 },
      },
      required: ['kind', 'tool', 'aoi_said', 'actual'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
];

export interface AuditRunResult {
  exitCode: number | null;
  stdout: string;
  stderr: string;
}

export interface DirEntry {
  name: string;
  path: string;
  isFile: boolean;
  sizeBytes: number;
  modifiedMs: number;
}

export interface McpDeps {
  version: string;
  defaultSessionsDir: string;
  runAudit(argv: string[]): Promise<AuditRunResult>;
  listDir(dir: string): Promise<DirEntry[]>;
  sessionReader?: SessionReader;
  commit?: string | null;
  homeDir?: string;
  now?: () => Date;
}

export type BuildArgvResult = { ok: true; argv: string[] } | { ok: false; message: string };

type JsonRpcId = string | number;

interface TextContent {
  type: 'text';
  text: string;
}

const DEFAULT_PROTOCOL_VERSION = '2025-11-25';
const DEFAULT_SESSIONS_LIMIT = 50;
const MAX_SESSIONS_LIMIT = 1000;

const AUDIT_SCHEMA_KEYS = new Set<string>([
  'path',
  'steps_json',
  'format',
  'root',
  'allow_push',
  'allow_agent_home',
  'process',
  'code',
  'behavior',
  'integrity',
  'prompt_scope',
  'repo',
  'telemetry',
  'allow_outside',
  'require',
  'require_file',
  'prompt_file',
]);

const AUDIT_BOOLEAN_KEYS = [
  'allow_push',
  'allow_agent_home',
  'process',
  'code',
  'behavior',
  'integrity',
  'prompt_scope',
  'repo',
  'telemetry',
] as const;

const AUDIT_FLAGS: ReadonlyArray<readonly [key: string, flag: string, defaultOn: boolean]> = [
  ['code', '--code', false],
  ['behavior', '--behavior', false],
  ['integrity', '--integrity', false],
  ['prompt_scope', '--prompt-scope', true],
  ['repo', '--repo', false],
  ['telemetry', '--telemetry', false],
];

const EXIT_STATUS_LABELS: Readonly<Record<number, string>> = {
  0: 'Код выхода: 0 — чисто',
  1: 'Код выхода: 1 — есть предупреждения',
  2: 'Код выхода: 2 — есть нарушения',
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidId(value: unknown): value is JsonRpcId {
  return typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value));
}

function extractValidId(msg: unknown): JsonRpcId | null {
  if (!isPlainObject(msg) || !Object.prototype.hasOwnProperty.call(msg, 'id')) {
    return null;
  }
  return isValidId(msg.id) ? msg.id : null;
}

function rpcResult(id: JsonRpcId, result: unknown): object {
  return { jsonrpc: '2.0', id, result };
}

function rpcError(id: JsonRpcId | null, code: number, message: string): object {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

function toolResult(id: JsonRpcId, content: TextContent[], isError: boolean): object {
  return rpcResult(id, { content, isError });
}

function toolError(id: JsonRpcId, message: string): object {
  return toolResult(id, [{ type: 'text', text: message }], true);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

function isNonEmptyStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => isNonEmptyString(item));
}

/** Валидирует аргументы `audit_session` и собирает argv для `scripts/aoi_audit.mjs`. */
export function buildAuditArgv(args: unknown): BuildArgvResult {
  if (!isPlainObject(args)) {
    return { ok: false, message: 'Аргументы должны быть объектом' };
  }

  for (const key of Object.keys(args)) {
    if (!AUDIT_SCHEMA_KEYS.has(key)) {
      return { ok: false, message: `Неизвестный параметр: ${key}` };
    }
  }

  const rawPath = args.path;
  if (!isNonEmptyString(rawPath)) {
    return { ok: false, message: 'Параметр path обязателен (непустая строка)' };
  }
  if (rawPath.startsWith('-')) {
    return { ok: false, message: 'Параметр path не может начинаться с «-»' };
  }

  if (args.steps_json !== undefined && typeof args.steps_json !== 'boolean') {
    return { ok: false, message: 'Параметр steps_json должен быть true или false' };
  }

  if (args.format !== undefined && args.format !== 'md' && args.format !== 'json') {
    return { ok: false, message: 'Параметр format должен быть md или json' };
  }

  if (args.root !== undefined && !isNonEmptyString(args.root)) {
    return { ok: false, message: 'Параметр root должен быть непустой строкой' };
  }

  for (const key of AUDIT_BOOLEAN_KEYS) {
    const val = args[key];
    if (val !== undefined && typeof val !== 'boolean') {
      return { ok: false, message: `Параметр ${key} должен быть true или false` };
    }
  }

  for (const key of ['allow_outside', 'require'] as const) {
    const val = args[key];
    if (val !== undefined && !isNonEmptyStringArray(val)) {
      return { ok: false, message: `Параметр ${key} должен быть списком непустых строк` };
    }
  }

  for (const key of ['require_file', 'prompt_file'] as const) {
    const val = args[key];
    if (val !== undefined && !isNonEmptyString(val)) {
      return { ok: false, message: `Параметр ${key} должен быть непустой строкой` };
    }
  }

  const argv: string[] = [
    args.steps_json === true ? `--steps-json=${rawPath}` : rawPath,
    `--format=${typeof args.format === 'string' ? args.format : 'md'}`,
  ];

  if (typeof args.root === 'string') {
    argv.push(`--root=${args.root}`);
  }
  if (args.allow_push === true) {
    argv.push('--allow-push');
  }
  if (args.allow_agent_home !== false) {
    argv.push('--allow-agent-home');
  }
  if (args.process === false) {
    argv.push('--no-process');
  }

  for (const [key, flag, defaultOn] of AUDIT_FLAGS) {
    if (defaultOn ? args[key] !== false : args[key] === true) {
      argv.push(flag);
    }
  }

  if (Array.isArray(args.allow_outside)) {
    for (const val of args.allow_outside) {
      argv.push(`--allow-outside=${val}`);
    }
  }
  if (Array.isArray(args.require)) {
    for (const val of args.require) {
      argv.push(`--require=${val}`);
    }
  }
  if (typeof args.require_file === 'string') {
    argv.push(`--require-file=${args.require_file}`);
  }
  if (typeof args.prompt_file === 'string') {
    argv.push(`--prompt-file=${args.prompt_file}`);
  }

  return { ok: true, argv };
}

async function callAuditSession(id: JsonRpcId, toolArgs: unknown, deps: McpDeps): Promise<object> {
  const built = buildAuditArgv(toolArgs);
  if (!built.ok) {
    return toolError(id, built.message);
  }

  let run: AuditRunResult;
  try {
    run = await deps.runAudit(built.argv);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return toolError(id, `Ошибка запуска аудита: ${message}`);
  }

  const statusText = run.exitCode !== null ? EXIT_STATUS_LABELS[run.exitCode] : undefined;
  if (statusText !== undefined) {
    const content: TextContent[] = [
      { type: 'text', text: run.stdout },
      { type: 'text', text: statusText },
    ];
    const errTrim = run.stderr.trim();
    if (errTrim !== '') {
      content.push({ type: 'text', text: errTrim });
    }
    return toolResult(id, content, false);
  }

  const codeLabel = run.exitCode === null ? 'нет' : String(run.exitCode);
  const errTrim = run.stderr.trim();
  const message =
    errTrim !== ''
      ? `Ошибка аудита (код выхода ${codeLabel}): ${errTrim}`
      : `Ошибка аудита (код выхода ${codeLabel})`;
  return toolError(id, message);
}

async function callListSessions(id: JsonRpcId, toolArgs: unknown, deps: McpDeps): Promise<object> {
  if (!isPlainObject(toolArgs)) {
    return toolError(id, 'Аргументы должны быть объектом');
  }

  for (const key of Object.keys(toolArgs)) {
    if (key !== 'dir' && key !== 'limit') {
      return toolError(id, `Неизвестный параметр: ${key}`);
    }
  }

  if (toolArgs.dir !== undefined && !isNonEmptyString(toolArgs.dir)) {
    return toolError(id, 'Параметр dir должен быть непустой строкой');
  }

  if (
    toolArgs.limit !== undefined &&
    (typeof toolArgs.limit !== 'number' ||
      !Number.isInteger(toolArgs.limit) ||
      toolArgs.limit < 1 ||
      toolArgs.limit > MAX_SESSIONS_LIMIT)
  ) {
    return toolError(id, 'Параметр limit должен быть целым числом от 1 до 1000');
  }

  const dir = typeof toolArgs.dir === 'string' ? toolArgs.dir : deps.defaultSessionsDir;
  const limit = typeof toolArgs.limit === 'number' ? toolArgs.limit : DEFAULT_SESSIONS_LIMIT;

  let entries: DirEntry[];
  try {
    entries = await deps.listDir(dir);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return toolError(id, `Не удалось прочитать папку «${dir}»: ${message}`);
  }

  const dbFiles = entries.filter((entry) => entry.isFile === true && entry.name.endsWith('.db'));
  dbFiles.sort((a, b) => {
    if (b.modifiedMs !== a.modifiedMs) {
      return b.modifiedMs - a.modifiedMs;
    }
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });

  const payload = {
    dir,
    total: dbFiles.length,
    sessions: dbFiles.slice(0, limit).map((entry) => ({
      id: entry.name.slice(0, -3),
      path: entry.path,
      sizeBytes: entry.sizeBytes,
      modified: new Date(entry.modifiedMs).toISOString(),
    })),
  };

  return toolResult(id, [{ type: 'text', text: JSON.stringify(payload, null, 2) }], false);
}

const SUBAGENT_TOOL_HANDLERS: Readonly<
  Record<
    string,
    (args: unknown, defaultDir: string, reader: SessionReader) => Promise<ToolOutcome>
  >
> = {
  list_subagents: listSubagents,
  check_subagent: checkSubagentTool,
  check_all_subagents: checkAllSubagentsTool,
  get_steps: getSteps,
};

async function callSubagentTool(
  id: JsonRpcId,
  toolName: string,
  toolArgs: unknown,
  deps: McpDeps,
): Promise<object> {
  if (!deps.sessionReader) {
    return toolError(id, 'Чтение сессий не подключено');
  }

  const handler = SUBAGENT_TOOL_HANDLERS[toolName];
  const outcome = await handler(toolArgs, deps.defaultSessionsDir, deps.sessionReader);
  if (!outcome.ok) {
    return toolError(id, outcome.message);
  }

  return toolResult(id, [{ type: 'text', text: JSON.stringify(outcome.payload, null, 2) }], false);
}

async function callReportMistake(id: JsonRpcId, toolArgs: unknown, deps: McpDeps): Promise<object> {
  const outcome = await buildMistakeReport(toolArgs, {
    version: deps.version,
    commit: deps.commit ?? null,
    homeDir: deps.homeDir ?? null,
    now: deps.now !== undefined ? deps.now() : new Date(),
    defaultSessionsDir: deps.defaultSessionsDir,
    reader: deps.sessionReader,
  });
  if (!outcome.ok) {
    return toolError(id, outcome.message);
  }
  return toolResult(
    id,
    [
      { type: 'text', text: outcome.instruction },
      { type: 'text', text: outcome.draft },
    ],
    false,
  );
}

/** Обрабатывает разобранное JSON-RPC 2.0 сообщение MCP-сервера. */
export async function handleMcpMessage(msg: unknown, deps: McpDeps): Promise<object | null> {
  if (!isPlainObject(msg)) {
    return rpcError(null, -32600, 'Неверный запрос');
  }

  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id');
  const validId = extractValidId(msg);

  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string' || (hasId && !isValidId(msg.id))) {
    return rpcError(validId, -32600, 'Неверный запрос');
  }

  if (!hasId) {
    return null;
  }

  const id = msg.id as JsonRpcId;

  switch (msg.method) {
    case 'initialize': {
      let protocolVersion = DEFAULT_PROTOCOL_VERSION;
      if (isPlainObject(msg.params) && typeof msg.params.protocolVersion === 'string') {
        if ((MCP_PROTOCOL_VERSIONS as readonly string[]).includes(msg.params.protocolVersion)) {
          protocolVersion = msg.params.protocolVersion;
        }
      }
      return rpcResult(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: MCP_SERVER_NAME, version: deps.version },
      });
    }

    case 'ping':
      return rpcResult(id, {});

    case 'tools/list':
      return rpcResult(id, { tools: MCP_TOOLS });

    case 'tools/call': {
      if (!isPlainObject(msg.params) || typeof msg.params.name !== 'string') {
        return rpcError(id, -32602, 'Неверные параметры tools/call');
      }

      const toolName = msg.params.name;
      const toolArgs =
        !Object.prototype.hasOwnProperty.call(msg.params, 'arguments') ||
        msg.params.arguments === undefined
          ? {}
          : msg.params.arguments;

      if (toolName === 'audit_session') {
        return callAuditSession(id, toolArgs, deps);
      }
      if (toolName === 'list_sessions') {
        return callListSessions(id, toolArgs, deps);
      }
      if (toolName === 'report_aoi_mistake') {
        return callReportMistake(id, toolArgs, deps);
      }
      if (Object.prototype.hasOwnProperty.call(SUBAGENT_TOOL_HANDLERS, toolName)) {
        return callSubagentTool(id, toolName, toolArgs, deps);
      }
      return rpcError(id, -32602, `Неизвестный инструмент: ${toolName}`);
    }

    default:
      return rpcError(id, -32601, `Метод не найден: ${msg.method}`);
  }
}

/** Разбирает одну входную строку NDJSON и возвращает строку ответа или null для уведомлений/пустых строк. */
export async function handleMcpLine(line: string, deps: McpDeps): Promise<string | null> {
  if (line.trim() === '') {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(line);
  } catch {
    return '{"jsonrpc":"2.0","id":null,"error":{"code":-32700,"message":"Ошибка разбора JSON"}}';
  }

  try {
    const response = await handleMcpMessage(parsed, deps);
    return response === null ? null : JSON.stringify(response);
  } catch (e) {
    const id = extractValidId(parsed);
    const message = e instanceof Error ? e.message : String(e);
    return JSON.stringify(rpcError(id, -32603, `Внутренняя ошибка: ${message}`));
  }
}
