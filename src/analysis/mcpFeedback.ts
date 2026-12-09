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
