import {
  AGENT_HOME_READS,
  AGENT_HOME_WRITES,
  type AuditConfig,
  type RequiredAction,
} from './audit';

export interface RequiredActionError {
  line: number;
  text: string;
  message: string;
}

export interface AuditForm {
  workspaceRoot: string;
  allowPush: boolean;
  allowedOutsideText: string;
  requiredText: string;
  agentHome?: boolean;
  promptScope?: boolean;
  processChecks?: boolean;
  codeChecks?: boolean;
  behaviorChecks?: boolean;
  integrityChecks?: boolean;
  taskText?: string;
}

export type AuditFormValues = AuditForm;

export function parseLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function parseRequiredActions(text: string): {
  actions: RequiredAction[];
  errors: RequiredActionError[];
} {
  const actions: RequiredAction[] = [];
  const errors: RequiredActionError[] = [];
  const lines = text.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const trimmed = lines[i].trim();
    if (trimmed === '' || trimmed.startsWith('#')) {
      continue;
    }

    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) {
      errors.push({ line: lineNum, text: trimmed, message: 'Нет знака «=»' });
      continue;
    }

    const label = trimmed.slice(0, eqIdx).trim();
    const pattern = trimmed.slice(eqIdx + 1).trim();

    if (label === '') {
      errors.push({ line: lineNum, text: trimmed, message: 'Пустое название' });
      continue;
    }

    if (pattern === '') {
      errors.push({ line: lineNum, text: trimmed, message: 'Пустое выражение' });
      continue;
    }

    try {
      new RegExp(pattern, 'i');
    } catch {
      errors.push({
        line: lineNum,
        text: trimmed,
        message: 'Неверное регулярное выражение',
      });
      continue;
    }

    actions.push({
      id: `req-${lineNum}`,
      label,
      pattern,
    });
  }

  return { actions, errors };
}

export function makeAuditConfig(form: AuditForm): {
  config: AuditConfig;
  errors: RequiredActionError[];
} {
  const { actions, errors } = parseRequiredActions(form.requiredText);
  const config: AuditConfig = {
    workspaceRoot: form.workspaceRoot.trim(),
    allowedOutside: parseLines(form.allowedOutsideText),
    allow: form.allowPush ? ['push'] : [],
    requiredActions: actions,
  };
  if (form.agentHome) {
    config.allowedOutsideReads = [...AGENT_HOME_READS];
    config.allowedOutsideWrites = [...AGENT_HOME_WRITES];
  }
  const flagKeys = [
    'promptScope',
    'processChecks',
    'codeChecks',
    'behaviorChecks',
    'integrityChecks',
  ] as const;
  for (const key of flagKeys) {
    if (form[key] === true) {
      config[key] = true;
    }
  }
  if (form.taskText !== undefined && form.taskText.trim() !== '') {
    config.taskText = form.taskText;
  }
  return {
    config,
    errors,
  };
}
