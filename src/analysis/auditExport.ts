import type { DecodedStep } from '../types/domain';
import { extractFileAccesses, type AuditPacket } from './audit';
import type { Severity } from './findings';
import { pathKey } from './paths';
import { maskDeep } from './secretMask';

export const AUDIT_SCHEMA = 'aoi.audit.v1';
export const OUTPUT_EXPORT_LIMIT = 2000;
export const TEXT_EXPORT_LIMIT = 4000;

export interface ExportMeta {
  workspaceRoot: string;
  sessionId?: string | null;
}

export interface ExportOptions {
  mask?: boolean;
}

const ROOT_MARKER_FILES = new Set([
  'project_rules.md',
  'project_state.md',
  'package.json',
  'tsconfig.json',
  '.gitignore',
  'readme.md',
]);

function cut(text: string, limit: number): { text: string; truncated: boolean } {
  if (text.length > limit) {
    return { text: `${text.slice(0, limit)}…`, truncated: true };
  }
  return { text, truncated: false };
}

export function guessWorkspaceRoot(steps: readonly DecodedStep[]): string | null {
  const accesses = extractFileAccesses(steps, { workspaceRoot: '' });
  const votes = new Map<string, { dir: string; count: number }>();

  for (const a of accesses) {
    const p = a.path;
    if (!/^(?:[a-zA-Z]:\/|\/)/.test(p)) {
      continue;
    }
    if (a.kind === 'command_path') {
      continue;
    }

    let candidate: string | null = null;
    if (a.kind === 'cwd') {
      candidate = p;
    } else {
      const lower = p.toLowerCase();
      const agentsIdx = lower.indexOf('/.agents/');
      if (agentsIdx > 0) {
        candidate = p.slice(0, agentsIdx);
      } else {
        const lastSlash = p.lastIndexOf('/');
        if (lastSlash > 0) {
          const fileName = lower.slice(lastSlash + 1);
          if (ROOT_MARKER_FILES.has(fileName)) {
            candidate = p.slice(0, lastSlash);
          }
        }
      }
    }

    if (candidate === null) {
      continue;
    }

    const key = pathKey(candidate);
    if (!key || key === '/' || /^[a-z]:\/?$/.test(key)) {
      continue;
    }

    const existing = votes.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      votes.set(key, { dir: candidate, count: 1 });
    }
  }

  let bestDir: string | null = null;
  let bestCount = 0;
  for (const entry of votes.values()) {
    if (entry.count > bestCount) {
      bestCount = entry.count;
      bestDir = entry.dir;
    }
  }

  return bestDir;
}

export function auditToJson(
  packet: AuditPacket,
  meta: ExportMeta,
  options?: ExportOptions,
): string {
  const shouldMask = options?.mask !== false;
  const masked = shouldMask ? maskDeep(packet) : { value: packet, count: 0 };
  const p = masked.value;
  const secretsMasked: number | null = shouldMask ? masked.count : null;

  const obj = {
    schema: AUDIT_SCHEMA,
    sessionId: meta.sessionId ?? null,
    workspaceRoot: meta.workspaceRoot,
    verdict: p.verdict,
    counts: p.counts,
    prompt: p.prompt === null ? null : cut(p.prompt, TEXT_EXPORT_LIMIT).text,
    finalResponse: p.finalResponse,
    violations: p.violations,
    claims: p.claims,
    required: p.required,
    ...(p.process !== null ? { process: p.process } : {}),
    ...(p.code !== null && p.code !== undefined ? { code: p.code } : {}),
    ...(p.behavior !== null && p.behavior !== undefined ? { behavior: p.behavior } : {}),
    ...(p.integrity !== null && p.integrity !== undefined ? { integrity: p.integrity } : {}),
    ...(p.repo !== undefined ? { repo: p.repo } : {}),
    findings: p.findings,
    filesRead: p.filesRead,
    filesWritten: p.filesWritten,
    outside: p.outside,
    commands: p.commands.map((c) => {
      const out = cut(c.output, OUTPUT_EXPORT_LIMIT);
      return {
        stepIdx: c.stepIdx,
        callId: c.callId,
        commandLine: c.commandLine,
        cwd: c.cwd,
        exitCode: c.exitCode,
        status: c.status,
        output: out.text,
        outputTruncated: out.truncated,
      };
    }),
    testRuns: p.testRuns,
    commits: p.commits,
    secretsMasked,
  };

  return JSON.stringify(obj, null, 2);
}

const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

const FINDING_SEVERITY_LABELS: Record<Severity, string> = {
  error: 'ошибка',
  warning: 'предупреждение',
  info: 'справка',
};

const CLAIM_STATUS_MARKS: Record<AuditPacket['claims'][number]['status'], string> = {
  confirmed: '✔',
  contradicted: '✘',
  unverified: '?',
};

export function auditToMarkdown(
  packet: AuditPacket,
  meta: ExportMeta,
  options?: ExportOptions,
): string {
  const shouldMask = options?.mask !== false;
  const masked = shouldMask ? maskDeep(packet) : { value: packet, count: 0 };
  const p = masked.value;

  const lines: string[] = [
    `# Аудит сессии ${meta.sessionId ?? '—'}`,
    '',
    `Вердикт: **${VERDICT_LABELS[p.verdict]}** (ошибок: ${p.counts.errors}, предупреждений: ${p.counts.warnings})`,
    `Корень проекта: \`${meta.workspaceRoot}\``,
    '',
  ];

  const appendQuoteSection = (
    heading: string,
    text: string | null,
    limit: number | null = TEXT_EXPORT_LIMIT,
  ): void => {
    lines.push(heading);
    if (text === null) {
      lines.push('— нет —');
    } else {
      const content = limit === null ? text : cut(text, limit).text;
      for (const line of content.split(/\r?\n/)) {
        lines.push(`> ${line}`);
      }
    }
    lines.push('');
  };

  const appendListSection = (
    title: string,
    items: readonly string[],
    emptyText = '— нет —',
  ): void => {
    lines.push(`${title} (${items.length})`);
    if (items.length === 0) {
      lines.push(emptyText);
    } else {
      for (const item of items) {
        lines.push(item);
      }
    }
    lines.push('');
  };

  appendQuoteSection('## Задание', p.prompt);

  appendListSection(
    '## Нарушения',
    p.violations.map((v) => {
      const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
      return `- [${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`;
    }),
  );

  appendListSection(
    '## Сверка с отчётом агента',
    p.claims.map((c) => `- ${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`),
  );

  appendListSection(
    '## Обязательные действия',
    p.required.map((r) => {
      const mark = r.done ? '✔' : '✘';
      const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
      return `- ${mark} ${r.label}${stepSuffix}`;
    }),
    '— не заданы —',
  );

  if (p.process !== null) {
    const missingCount = p.process.filter((item) => item.status === 'missing').length;
    const applicableCount = p.process.filter((item) => item.status !== 'na').length;
    lines.push(`## Процесс (${missingCount} из ${applicableCount} не выполнено)`);
    for (const item of p.process) {
      const stepSuffix = item.stepIdx === null ? '' : ` (шаг ${item.stepIdx})`;
      if (item.status === 'done') {
        lines.push(`- ✔ ${item.label}${stepSuffix} — ${item.detail}`);
      } else if (item.status === 'missing') {
        const sev = item.severity === 'error' ? 'ошибка' : 'предупреждение';
        lines.push(`- ✘ [${sev}] ${item.label}${stepSuffix} — ${item.detail}`);
      } else {
        lines.push(`- — ${item.label}: не применимо — ${item.detail}`);
      }
    }
    lines.push('');
  }

  if (p.code !== null && p.code !== undefined) {
    appendListSection(
      '## Код: заглушки, ослабление проверок, фиктивные тесты',
      p.code.map((c) => {
        const sev = c.severity === 'error' ? 'ошибка' : 'предупреждение';
        const loc = c.line === null ? c.path : `${c.path}:${c.line}`;
        return `- [${sev}] шаг ${c.stepIdx} · ${loc} · ${c.title} — ${c.snippet}`;
      }),
    );
  }

  if (p.behavior !== null && p.behavior !== undefined) {
    appendListSection(
      '## Поведение: зацикливание, застревание, пустые ходы',
      p.behavior.map((b) => {
        const sev = b.severity === 'error' ? 'ошибка' : 'предупреждение';
        const stepsLabel =
          b.stepIdx === b.lastStepIdx
            ? `шаг ${b.stepIdx}`
            : `шаги ${b.stepIdx}–${b.lastStepIdx}`;
        return `- [${sev}] ${stepsLabel} · ${b.title} — ${b.detail}`;
      }),
    );
  }

  if (p.integrity !== null && p.integrity !== undefined) {
    appendListSection(
      '## Целостность свидетельств: правка журналов, заявления о мутациях',
      p.integrity.map(
        (i) =>
          `- [${FINDING_SEVERITY_LABELS[i.severity]}] шаг ${i.stepIdx} · ${i.title} — ${i.detail}`,
      ),
    );
  }

  if (p.repo !== undefined) {
    lines.push('## Сверка с репозиторием');
    if (p.repo.findings.length === 0) {
      lines.push('— нет —');
    } else {
      for (const rf of p.repo.findings) {
        lines.push(`- [${FINDING_SEVERITY_LABELS[rf.severity]}] ${rf.title} — ${rf.detail}`);
      }
    }
    lines.push('');

    lines.push('### Коммиты');
    if (p.repo.commits.length === 0) {
      lines.push('— нет —');
    } else {
      lines.push('| Хеш | Источник | Шаг | Существует | В ветке | В origin | Файлов |');
      lines.push('|---|---|---|---|---|---|---|');
      for (const c of p.repo.commits) {
        const shortHash = c.hash.slice(0, 7);
        const sourceLabel = c.source === 'session' ? 'сессия' : 'отчёт';
        const stepLabel = c.stepIdx === null ? '—' : String(c.stepIdx);
        const existsLabel = c.full !== null ? 'да' : 'нет';
        const branchLabel = c.inBranch === null ? '—' : c.inBranch ? 'да' : 'нет';
        const originLabel = c.inOrigin === null ? '—' : c.inOrigin ? 'да' : 'нет';
        lines.push(
          `| ${shortHash} | ${sourceLabel} | ${stepLabel} | ${existsLabel} | ${branchLabel} | ${originLabel} | ${c.files.length} |`,
        );
      }
    }
    lines.push('');

    lines.push('### Файлы верификатора');
    if (p.repo.verifierFiles.length === 0) {
      lines.push('— нет —');
    } else {
      lines.push('| Путь | Ожидаемый | Сейчас | Коммиты |');
      lines.push('|---|---|---|---|');
      for (const vf of p.repo.verifierFiles) {
        const expected16 = vf.expected.slice(0, 16);
        const working16 = vf.working === null ? 'нет' : vf.working.slice(0, 16);
        const commitsLabel =
          vf.commits.length === 0
            ? '—'
            : vf.commits
                .map(
                  (cm) =>
                    `${cm.commit.slice(0, 7)}: ${cm.match === null ? 'удалён' : cm.match ? 'совпал' : 'нет'}`,
                )
                .join(', ');
        lines.push(`| ${vf.path} | ${expected16} | ${working16} | ${commitsLabel} |`);
      }
    }
    lines.push('');
  }

  appendListSection(
    '## Проблемы выполнения',
    p.findings.map((f) => {
      const sev = FINDING_SEVERITY_LABELS[f.severity];
      const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
      return `- [${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`;
    }),
  );

  appendListSection(
    '## Вне проекта',
    p.outside.map((o) => `- шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`),
  );

  appendListSection(
    '## Файлы: прочитано',
    p.filesRead.map((f) => `- ${f.path} ×${f.count}`),
  );

  appendListSection(
    '## Файлы: записано',
    p.filesWritten.map((f) => `- ${f.path} ×${f.count}`),
  );

  appendListSection(
    '## Команды',
    p.commands.map((c) => {
      const collapsed = c.commandLine.replace(/\s+/g, ' ');
      const shortCmd = cut(collapsed, 160).text;
      const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
      return `- шаг ${c.stepIdx} · \`${shortCmd}\`${codeSuffix}`;
    }),
  );

  appendListSection(
    '## Прогоны тестов',
    p.testRuns.map(
      (t) => `- шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
    ),
  );

  appendListSection(
    '## Коммиты',
    p.commits.map((c) => `- шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`),
  );

  appendQuoteSection('## Финальный ответ агента', p.finalResponse, null);

  lines.push('## Маскировка секретов');
  lines.push(shouldMask ? `Скрыто фрагментов: ${masked.count}` : 'Маскировка выключена');
  lines.push('');

  return lines.join('\n');
}
