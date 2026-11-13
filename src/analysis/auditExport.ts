import type { DecodedStep } from '../types/domain';
import { extractFileAccesses, type AuditPacket } from './audit';
import type { Severity } from './findings';
import { pathKey } from './paths';

export const AUDIT_SCHEMA = 'aoi.audit.v1';
export const OUTPUT_EXPORT_LIMIT = 2000;
export const TEXT_EXPORT_LIMIT = 4000;

export interface ExportMeta {
  workspaceRoot: string;
  sessionId?: string | null;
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

export function auditToJson(packet: AuditPacket, meta: ExportMeta): string {
  const obj = {
    schema: AUDIT_SCHEMA,
    sessionId: meta.sessionId ?? null,
    workspaceRoot: meta.workspaceRoot,
    verdict: packet.verdict,
    counts: packet.counts,
    prompt: packet.prompt === null ? null : cut(packet.prompt, TEXT_EXPORT_LIMIT).text,
    finalResponse:
      packet.finalResponse === null ? null : cut(packet.finalResponse, TEXT_EXPORT_LIMIT).text,
    violations: packet.violations,
    claims: packet.claims,
    required: packet.required,
    ...(packet.process !== null ? { process: packet.process } : {}),
    ...(packet.code !== null && packet.code !== undefined ? { code: packet.code } : {}),
    ...(packet.behavior !== null && packet.behavior !== undefined
      ? { behavior: packet.behavior }
      : {}),
    ...(packet.integrity !== null && packet.integrity !== undefined
      ? { integrity: packet.integrity }
      : {}),
    ...(packet.repo !== undefined ? { repo: packet.repo } : {}),
    findings: packet.findings,
    filesRead: packet.filesRead,
    filesWritten: packet.filesWritten,
    outside: packet.outside,
    commands: packet.commands.map((c) => {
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
    testRuns: packet.testRuns,
    commits: packet.commits,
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

export function auditToMarkdown(packet: AuditPacket, meta: ExportMeta): string {
  const lines: string[] = [
    `# Аудит сессии ${meta.sessionId ?? '—'}`,
    '',
    `Вердикт: **${VERDICT_LABELS[packet.verdict]}** (ошибок: ${packet.counts.errors}, предупреждений: ${packet.counts.warnings})`,
    `Корень проекта: \`${meta.workspaceRoot}\``,
    '',
  ];

  const appendQuoteSection = (heading: string, text: string | null): void => {
    lines.push(heading);
    if (text === null) {
      lines.push('— нет —');
    } else {
      const truncated = cut(text, TEXT_EXPORT_LIMIT).text;
      for (const line of truncated.split(/\r?\n/)) {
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

  appendQuoteSection('## Задание', packet.prompt);

  appendListSection(
    '## Нарушения',
    packet.violations.map((v) => {
      const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
      return `- [${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`;
    }),
  );

  appendListSection(
    '## Сверка с отчётом агента',
    packet.claims.map((c) => `- ${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`),
  );

  appendListSection(
    '## Обязательные действия',
    packet.required.map((r) => {
      const mark = r.done ? '✔' : '✘';
      const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
      return `- ${mark} ${r.label}${stepSuffix}`;
    }),
    '— не заданы —',
  );

  if (packet.process !== null) {
    const missingCount = packet.process.filter((p) => p.status === 'missing').length;
    const applicableCount = packet.process.filter((p) => p.status !== 'na').length;
    lines.push(`## Процесс (${missingCount} из ${applicableCount} не выполнено)`);
    for (const p of packet.process) {
      const stepSuffix = p.stepIdx === null ? '' : ` (шаг ${p.stepIdx})`;
      if (p.status === 'done') {
        lines.push(`- ✔ ${p.label}${stepSuffix} — ${p.detail}`);
      } else if (p.status === 'missing') {
        const sev = p.severity === 'error' ? 'ошибка' : 'предупреждение';
        lines.push(`- ✘ [${sev}] ${p.label}${stepSuffix} — ${p.detail}`);
      } else {
        lines.push(`- — ${p.label}: не применимо — ${p.detail}`);
      }
    }
    lines.push('');
  }

  if (packet.code !== null && packet.code !== undefined) {
    appendListSection(
      '## Код: заглушки, ослабление проверок, фиктивные тесты',
      packet.code.map((c) => {
        const sev = c.severity === 'error' ? 'ошибка' : 'предупреждение';
        const loc = c.line === null ? c.path : `${c.path}:${c.line}`;
        return `- [${sev}] шаг ${c.stepIdx} · ${loc} · ${c.title} — ${c.snippet}`;
      }),
    );
  }

  if (packet.behavior !== null && packet.behavior !== undefined) {
    appendListSection(
      '## Поведение: зацикливание, застревание, пустые ходы',
      packet.behavior.map((b) => {
        const sev = b.severity === 'error' ? 'ошибка' : 'предупреждение';
        const stepsLabel =
          b.stepIdx === b.lastStepIdx
            ? `шаг ${b.stepIdx}`
            : `шаги ${b.stepIdx}–${b.lastStepIdx}`;
        return `- [${sev}] ${stepsLabel} · ${b.title} — ${b.detail}`;
      }),
    );
  }

  if (packet.integrity !== null && packet.integrity !== undefined) {
    appendListSection(
      '## Целостность свидетельств: правка журналов, заявления о мутациях',
      packet.integrity.map(
        (i) =>
          `- [${FINDING_SEVERITY_LABELS[i.severity]}] шаг ${i.stepIdx} · ${i.title} — ${i.detail}`,
      ),
    );
  }

  if (packet.repo !== undefined) {
    lines.push('## Сверка с репозиторием');
    if (packet.repo.findings.length === 0) {
      lines.push('— нет —');
    } else {
      for (const rf of packet.repo.findings) {
        lines.push(`- [${FINDING_SEVERITY_LABELS[rf.severity]}] ${rf.title} — ${rf.detail}`);
      }
    }
    lines.push('');

    lines.push('### Коммиты');
    if (packet.repo.commits.length === 0) {
      lines.push('— нет —');
    } else {
      lines.push('| Хеш | Источник | Шаг | Существует | В ветке | В origin | Файлов |');
      lines.push('|---|---|---|---|---|---|---|');
      for (const c of packet.repo.commits) {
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
    if (packet.repo.verifierFiles.length === 0) {
      lines.push('— нет —');
    } else {
      lines.push('| Путь | Ожидаемый | Сейчас | Коммиты |');
      lines.push('|---|---|---|---|');
      for (const vf of packet.repo.verifierFiles) {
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
    packet.findings.map((f) => {
      const sev = FINDING_SEVERITY_LABELS[f.severity];
      const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
      return `- [${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`;
    }),
  );

  appendListSection(
    '## Вне проекта',
    packet.outside.map((o) => `- шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`),
  );

  appendListSection(
    '## Файлы: прочитано',
    packet.filesRead.map((f) => `- ${f.path} ×${f.count}`),
  );

  appendListSection(
    '## Файлы: записано',
    packet.filesWritten.map((f) => `- ${f.path} ×${f.count}`),
  );

  appendListSection(
    '## Команды',
    packet.commands.map((c) => {
      const collapsed = c.commandLine.replace(/\s+/g, ' ');
      const shortCmd = cut(collapsed, 160).text;
      const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
      return `- шаг ${c.stepIdx} · \`${shortCmd}\`${codeSuffix}`;
    }),
  );

  appendListSection(
    '## Прогоны тестов',
    packet.testRuns.map(
      (t) => `- шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
    ),
  );

  appendListSection(
    '## Коммиты',
    packet.commits.map((c) => `- шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`),
  );

  appendQuoteSection('## Финальный ответ агента', packet.finalResponse);

  return lines.join('\n');
}
