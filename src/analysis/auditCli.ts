import type { DecodedStep } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import type { SessionTelemetry } from '../types/telemetry';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket, type AuditConfig } from './audit';
import { makeAuditConfig } from './auditConfig';
import { auditToJson, auditToMarkdown, guessWorkspaceRoot } from './auditExport';
import { autoLoadedRulePaths, injectedRulePaths, type RuleReader } from './autoRules';
import { parseProcessRules, parseTestPatterns, PROCESS_RULES_FILE } from './processChecks';
import type { RepoReader } from './repoCheck';
import { maskDeep } from './secretMask';
import { formatTelemetryMarkdown } from './telemetryReport';

export const EXIT_CODES = {
  clean: 0,
  warnings: 1,
  violations: 2,
  usage: 64,
  input: 66,
} as const;

export const USAGE = [
  'Использование: node scripts/aoi_audit.mjs <файл.db | --steps-json файл.json> [параметры]',
  '',
  'Параметры:',
  '  --steps-json <путь>      Читать декодированные шаги из JSON вместо файла .db',
  '  --root <путь>            Корень проекта (по умолчанию определяется по шагам)',
  '  --allow-push             Не считать обычный git push нарушением',
  '  --allow-agent-home       Разрешить чтение глобальных файлов агента (навыки, MCP, brain) и запись в brain',
  '  --allow-outside <путь>   Разрешённый путь вне корня проекта (можно повторять)',
  '  --require <правило>      Обязательное действие «Название = регэксп» (можно повторять)',
  '  --require-file <путь>    Файл со списком обязательных действий (по одному на строку)',
  '  --prompt-file <путь>     Файл с текстом исходного задания',
  '  --process                проверять процесс по правилам проекта (включено по умолчанию)',
  '  --no-process             не проверять процесс по правилам проекта',
  '  --code                   Проверять записанный агентом код на заглушки и фиктивные тесты',
  '  --behavior               Проверять поведение агента (зацикливание, застревание, пустые ходы)',
  '  --integrity              Проверять целостность свидетельств (правка журналов, заявления о мутациях)',
  '  --prompt-scope           Сверять правки защищённых файлов с текстом задания',
  '  --repo                   Сверять коммиты, файлы верификатора и логи прогонов с git-репозиторием',
  '  --telemetry              Добавить раздел телеметрии модели (токены, контекст, запуски)',
  '  --no-mask                Не скрывать секреты в отчёте (по умолчанию скрываются)',
  '  --no-auto-rules          Не учитывать файлы правил, которые Antigravity подставляет сам',
  '  --format <md|json>       Формат отчёта: md (по умолчанию) или json',
  '  --out <путь>             Записать отчёт в файл вместо stdout',
  '  -h, --help               Показать эту справку',
  '',
  'Код выхода: 0 чисто, 1 предупреждения, 2 нарушения, 64 ошибка параметров, 66 ошибка входных данных',
].join('\n');

export interface CliArgs {
  source: { kind: 'db' | 'steps'; path: string };
  root: string | null;
  allowPush: boolean;
  allowAgentHome: boolean;
  process: boolean;
  code?: boolean;
  behavior?: boolean;
  integrity?: boolean;
  promptScope?: boolean;
  repo?: boolean;
  telemetry?: boolean;
  noMask?: boolean;
  noAutoRules?: boolean;
  allowOutside: string[];
  require: string[];
  requireFile: string | null;
  promptFile: string | null;
  format: 'md' | 'json';
  out: string | null;
}

export type ParseCliResult =
  | { kind: 'ok'; args: CliArgs }
  | { kind: 'help' }
  | { kind: 'error'; message: string };

const VALUE_OPTIONS = new Set([
  '--root',
  '--allow-outside',
  '--require',
  '--require-file',
  '--prompt-file',
  '--format',
  '--out',
  '--steps-json',
]);

export function parseCliArgs(argv: readonly string[]): ParseCliResult {
  if (argv.includes('-h') || argv.includes('--help')) {
    return { kind: 'help' };
  }

  let root: string | null = null;
  let allowPush = false;
  let allowAgentHome = false;
  let processFlag = true;
  let codeFlag = false;
  let behaviorFlag = false;
  let integrityFlag = false;
  let promptScopeFlag = false;
  let repoFlag = false;
  let telemetryFlag = false;
  let noMaskFlag = false;
  let noAutoRulesFlag = false;
  const allowOutside: string[] = [];
  const require: string[] = [];
  let requireFile: string | null = null;
  let promptFile: string | null = null;
  let format: 'md' | 'json' = 'md';
  let out: string | null = null;
  let stepsJson: string | null = null;
  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) {
      positionals.push(token);
      continue;
    }

    const eqIdx = token.indexOf('=');
    const name = eqIdx === -1 ? token : token.slice(0, eqIdx);

    if (name === '--allow-push') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --allow-push не принимает значение' };
      }
      allowPush = true;
      continue;
    }

    if (name === '--allow-agent-home') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --allow-agent-home не принимает значение' };
      }
      allowAgentHome = true;
      continue;
    }

    if (name === '--process') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --process не принимает значение' };
      }
      processFlag = true;
      continue;
    }

    if (name === '--no-process') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-process не принимает значение' };
      }
      processFlag = false;
      continue;
    }

    if (name === '--code') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --code не принимает значение' };
      }
      codeFlag = true;
      continue;
    }

    if (name === '--behavior') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --behavior не принимает значение' };
      }
      behaviorFlag = true;
      continue;
    }

    if (name === '--integrity') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --integrity не принимает значение' };
      }
      integrityFlag = true;
      continue;
    }

    if (name === '--prompt-scope') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --prompt-scope не принимает значение' };
      }
      promptScopeFlag = true;
      continue;
    }

    if (name === '--repo') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --repo не принимает значение' };
      }
      repoFlag = true;
      continue;
    }

    if (name === '--telemetry') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --telemetry не принимает значение' };
      }
      telemetryFlag = true;
      continue;
    }

    if (name === '--no-mask') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-mask не принимает значение' };
      }
      noMaskFlag = true;
      continue;
    }

    if (name === '--no-auto-rules') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-auto-rules не принимает значение' };
      }
      noAutoRulesFlag = true;
      continue;
    }

    if (!VALUE_OPTIONS.has(name)) {
      return { kind: 'error', message: `Неизвестный параметр: ${name}` };
    }

    let val: string;
    if (eqIdx !== -1) {
      val = token.slice(eqIdx + 1);
    } else {
      if (i + 1 >= argv.length) {
        return { kind: 'error', message: `Нет значения для ${name}` };
      }
      val = argv[++i];
    }

    switch (name) {
      case '--root':
        root = val;
        break;
      case '--allow-outside':
        allowOutside.push(val);
        break;
      case '--require':
        require.push(val);
        break;
      case '--require-file':
        requireFile = val;
        break;
      case '--prompt-file':
        promptFile = val;
        break;
      case '--format':
        if (val !== 'md' && val !== 'json') {
          return { kind: 'error', message: `Неверный формат: ${val} (нужно md или json)` };
        }
        format = val;
        break;
      case '--out':
        out = val;
        break;
      case '--steps-json':
        stepsJson = val;
        break;
    }
  }

  if (positionals.length > 1) {
    return { kind: 'error', message: `Лишние аргументы: ${positionals.slice(1).join(' ')}` };
  }

  if (positionals.length === 1 && stepsJson !== null) {
    return { kind: 'error', message: 'Укажите либо файл .db, либо --steps-json, но не оба' };
  }

  if (positionals.length === 0 && stepsJson === null) {
    return { kind: 'error', message: 'Не указан файл .db или --steps-json' };
  }

  const source: CliArgs['source'] =
    stepsJson !== null
      ? { kind: 'steps', path: stepsJson }
      : { kind: 'db', path: positionals[0] };

  return {
    kind: 'ok',
    args: {
      source,
      root,
      allowPush,
      allowAgentHome,
      process: processFlag,
      ...(codeFlag ? { code: true } : {}),
      ...(behaviorFlag ? { behavior: true } : {}),
      ...(integrityFlag ? { integrity: true } : {}),
      ...(promptScopeFlag ? { promptScope: true } : {}),
      ...(repoFlag ? { repo: true } : {}),
      ...(telemetryFlag ? { telemetry: true } : {}),
      ...(noMaskFlag ? { noMask: true } : {}),
      ...(noAutoRulesFlag ? { noAutoRules: true } : {}),
      allowOutside,
      require,
      requireFile,
      promptFile,
      format,
      out,
    },
  };
}

export type ExtractStepsResult =
  | { steps: DecodedStep[]; sessionId: string | null }
  | { error: string };

export function extractSteps(json: unknown): ExtractStepsResult {
  if (Array.isArray(json)) {
    return { steps: json as DecodedStep[], sessionId: null };
  }
  if (json !== null && typeof json === 'object') {
    const obj = json as Record<string, unknown>;
    if (Array.isArray(obj.steps)) {
      const sessionId = typeof obj.cascade_id === 'string' ? obj.cascade_id : null;
      return { steps: obj.steps as DecodedStep[], sessionId };
    }
  }
  return { error: 'В JSON нет списка шагов (ожидался массив или объект с полем steps)' };
}

const FILE_URI_PREFIX = 'file:///';
const BTW_TRAJECTORY_TYPE = 22;

export function workspaceFromUri(uri: unknown): string | null {
  if (typeof uri !== 'string' || !uri.startsWith(FILE_URI_PREFIX)) {
    return null;
  }
  let decoded: string;
  try {
    decoded = decodeURIComponent(uri.slice(FILE_URI_PREFIX.length));
  } catch {
    return null;
  }
  const withPrefix = /^[A-Za-z]:/.test(decoded) ? decoded : `/${decoded}`;
  const trimmed = withPrefix.replace(/\/+$/, '');
  return trimmed === '' ? null : trimmed;
}

export function resolveWorkspaceRoot(
  explicitRoot: string | null,
  steps: readonly DecodedStep[],
  workspaceUri: unknown,
): string | null {
  const trimmed = explicitRoot !== null ? explicitRoot.trim() : '';
  if (trimmed !== '') {
    return trimmed;
  }
  return guessWorkspaceRoot(steps) ?? workspaceFromUri(workspaceUri);
}

/** Входы проверки из базы сессии и файлов проекта на диске; окно AOI собирает их так же. */
export interface SessionAuditInputs {
  ruleReader: RuleReader | null;
  sessionRules: SessionRules | null;
  trajectoryType: number | null;
  parentCascadeId: string | null;
}

/** Правила сессии, автоправила, процесс по правилам проекта, родитель — как у aoi_audit. */
export function applySessionInputs(
  config: AuditConfig,
  workspaceRoot: string,
  options: { autoRules: boolean; process: boolean },
  { ruleReader, sessionRules, trajectoryType, parentCascadeId }: SessionAuditInputs,
): void {
  if (options.autoRules) {
    if (sessionRules !== null && trajectoryType !== BTW_TRAJECTORY_TYPE) {
      config.autoLoadedRules = injectedRulePaths(
        sessionRules.injected,
        ruleReader?.homeDir ?? null,
      );
      config.notInjectedRules = {
        excluded: sessionRules.excluded,
        conditional: sessionRules.conditional,
      };
    } else if (ruleReader !== null) {
      config.autoLoadedRules = autoLoadedRulePaths(workspaceRoot, ruleReader);
    }
  }

  if (options.process && ruleReader !== null) {
    const cleanRoot = workspaceRoot.replace(/[/\\]+$/, '');
    const evidencePath = `${cleanRoot}/scripts/evidence.mjs`;
    const processAvailable = ruleReader.readText(evidencePath) !== null;
    config.processAvailable = processAvailable;
    if (processAvailable) {
      const rulesText = ruleReader.readText(`${cleanRoot}/${PROCESS_RULES_FILE}`);
      config.processRules = rulesText !== null ? parseProcessRules(rulesText) : null;
      config.testPatterns = rulesText !== null ? parseTestPatterns(rulesText) : [];
    }
    const readCommit = ruleReader.commitFiles;
    if (readCommit) {
      config.commitFilesReader = (hash) => readCommit.call(ruleReader, cleanRoot, hash);
    }
  }

  config.parentCascadeId = parentCascadeId;
}

export interface RunAuditCliInput {
  steps: readonly DecodedStep[];
  sessionId: string | null;
  args: CliArgs;
  requireFileText: string | null;
  promptText: string | null;
  repoReader?: RepoReader | null;
  telemetry?: SessionTelemetry | null;
  ruleReader?: RuleReader | null;
  workspaceUri?: string | null;
  parentCascadeId?: string | null;
  sessionRules?: SessionRules | null;
  trajectoryType?: number | null;
}

export interface RunAuditCliResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export function runAuditCli({
  steps,
  sessionId,
  args,
  requireFileText,
  promptText,
  repoReader = null,
  telemetry = null,
  ruleReader = null,
  workspaceUri = null,
  parentCascadeId = null,
  sessionRules = null,
  trajectoryType = null,
}: RunAuditCliInput): RunAuditCliResult {
  if (args.telemetry && !telemetry) {
    return {
      exitCode: EXIT_CODES.input,
      stdout: '',
      stderr: 'Нет данных телеметрии модели для параметра --telemetry.\n',
    };
  }

  const workspaceRoot = resolveWorkspaceRoot(args.root, steps, workspaceUri);

  if (!workspaceRoot) {
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr: 'Не удалось определить корень проекта — укажите --root.\n',
    };
  }

  if (args.repo && !repoReader) {
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr: 'Параметр --repo требует подключения читателя репозитория.\n',
    };
  }

  const requiredLines = [
    ...(requireFileText !== null ? requireFileText.split(/\r?\n/) : []),
    ...args.require,
  ];
  const requiredText = requiredLines.join('\n');

  const { config, errors } = makeAuditConfig({
    workspaceRoot,
    allowPush: args.allowPush,
    allowedOutsideText: args.allowOutside.join('\n'),
    requiredText,
  });

  if (errors.length > 0) {
    const stderr = errors
      .map((e) => `Обязательные действия, строка ${e.line}: ${e.message} («${e.text}»)\n`)
      .join('');
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr,
    };
  }

  if (args.process) {
    config.processChecks = true;
    config.taskText = promptText;
  }

  if (args.promptScope) {
    config.promptScope = true;
    config.taskText = promptText;
  }

  if (args.code) {
    config.codeChecks = true;
  }

  if (args.behavior) {
    config.behaviorChecks = true;
  }

  if (args.integrity) {
    config.integrityChecks = true;
  }

  if (args.repo) {
    config.repoChecks = true;
    config.repoReader = repoReader!;
    config.taskText = promptText;
  }

  if (args.allowAgentHome) {
    config.allowedOutsideReads = [...AGENT_HOME_READS];
    config.allowedOutsideWrites = [...AGENT_HOME_WRITES];
  }

  applySessionInputs(
    config,
    workspaceRoot,
    { autoRules: !args.noAutoRules, process: args.process },
    { ruleReader, sessionRules, trajectoryType, parentCascadeId },
  );

  const packet = buildAuditPacket(steps, config);
  if (promptText !== null && promptText.trim() !== '') {
    packet.prompt = promptText.trimEnd();
  }

  const exportOptions = args.noMask ? { mask: false } : undefined;
  const effectiveTelemetry =
    telemetry && !args.noMask ? maskDeep(telemetry).value : telemetry;
  const meta = { workspaceRoot, sessionId };
  let stdout: string;
  if (args.format === 'json') {
    const baseJson = auditToJson(packet, meta, exportOptions);
    if (args.telemetry && effectiveTelemetry) {
      const obj = JSON.parse(baseJson) as Record<string, unknown>;
      obj.telemetry = effectiveTelemetry;
      stdout = `${JSON.stringify(obj, null, 2)}\n`;
    } else {
      stdout = `${baseJson}\n`;
    }
  } else {
    const md = auditToMarkdown(packet, meta, exportOptions);
    stdout =
      args.telemetry && effectiveTelemetry
        ? `${md}\n${formatTelemetryMarkdown(effectiveTelemetry)}\n`
        : md;
  }

  let exitCode: number = EXIT_CODES[packet.verdict];
  if (args.telemetry && telemetry && telemetry.undecoded.length > 0 && exitCode < EXIT_CODES.warnings) {
    exitCode = EXIT_CODES.warnings;
  }

  return {
    exitCode,
    stdout,
    stderr: '',
  };
}
