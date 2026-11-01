import type { AuditConfig, RequiredAction } from './audit';

export interface RequiredActionError {
  line: number;
  text: string;
  message: string;
}

export interface AuditFormValues {
  workspaceRoot: string;
  allowPush: boolean;
  allowedOutsideText: string;
  requiredText: string;
}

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

export function makeAuditConfig(form: AuditFormValues): {
  config: AuditConfig;
  errors: RequiredActionError[];
} {
  const { actions, errors } = parseRequiredActions(form.requiredText);
  return {
    config: {
      workspaceRoot: form.workspaceRoot.trim(),
      allowedOutside: parseLines(form.allowedOutsideText),
      allow: form.allowPush ? ['push'] : [],
      requiredActions: actions,
    },
    errors,
  };
}
