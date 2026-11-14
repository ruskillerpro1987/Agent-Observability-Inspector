// CONTRACT-STUB
import React, { useState } from 'react';
import { buildAuditPacket, type AuditPacket } from '../../analysis/audit';
import { makeAuditConfig } from '../../analysis/auditConfig';
import {
  auditToJson,
  auditToMarkdown,
  guessWorkspaceRoot,
} from '../../analysis/auditExport';
import type { Severity } from '../../analysis/findings';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';

export interface AuditPanelProps {
  steps: readonly DecodedStep[];
  sessionId: string;
}

interface AuditRowItem {
  key: string;
  text: string;
  stepIdx: number | null;
}

interface AuditSectionDef {
  id: string;
  title: string;
  items: AuditRowItem[];
  emptyText?: string;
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

function truncateCommand(commandLine: string): string {
  const collapsed = commandLine.replace(/\s+/g, ' ');
  return collapsed.length > 160 ? `${collapsed.slice(0, 160)}…` : collapsed;
}

function buildSections(packet: AuditPacket): AuditSectionDef[] {
  return [
    {
      id: 'audit-sec-violations',
      title: 'Нарушения',
      items: packet.violations.map((v, i) => {
        const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
        return {
          key: `${v.id}-${i}`,
          text: `[${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`,
          stepIdx: v.stepIdx,
        };
      }),
    },
    {
      id: 'audit-sec-claims',
      title: 'Сверка с отчётом агента',
      items: packet.claims.map((c, i) => ({
        key: `claim-${i}`,
        text: `${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`,
        stepIdx: null,
      })),
    },
    {
      id: 'audit-sec-required',
      title: 'Обязательные действия',
      emptyText: '— не заданы —',
      items: packet.required.map((r) => {
        const mark = r.done ? '✔' : '✘';
        const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
        return {
          key: r.id,
          text: `${mark} ${r.label}${stepSuffix}`,
          stepIdx: r.stepIdx,
        };
      }),
    },
    {
      id: 'audit-sec-findings',
      title: 'Проблемы выполнения',
      items: packet.findings.map((f, i) => {
        const sev = FINDING_SEVERITY_LABELS[f.severity];
        const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
        return {
          key: `${f.id}-${i}`,
          text: `[${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`,
          stepIdx: f.stepIdx,
        };
      }),
    },
    {
      id: 'audit-sec-outside',
      title: 'Вне проекта',
      items: packet.outside.map((o, i) => ({
        key: `outside-${o.stepIdx}-${o.callId}-${i}`,
        text: `шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`,
        stepIdx: o.stepIdx,
      })),
    },
    {
      id: 'audit-sec-files-read',
      title: 'Файлы: прочитано',
      items: packet.filesRead.map((f) => ({
        key: `read-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
      })),
    },
    {
      id: 'audit-sec-files-written',
      title: 'Файлы: записано',
      items: packet.filesWritten.map((f) => ({
        key: `write-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
      })),
    },
    {
      id: 'audit-sec-commands',
      title: 'Команды',
      items: packet.commands.map((c, i) => {
        const shortCmd = truncateCommand(c.commandLine);
        const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
        return {
          key: `cmd-${c.stepIdx}-${c.callId}-${i}`,
          text: `шаг ${c.stepIdx} · ${shortCmd}${codeSuffix}`,
          stepIdx: c.stepIdx,
        };
      }),
    },
    {
      id: 'audit-sec-tests',
      title: 'Прогоны тестов',
      items: packet.testRuns.map((t, i) => ({
        key: `test-${t.stepIdx}-${t.callId}-${i}`,
        text: `шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
        stepIdx: t.stepIdx,
      })),
    },
    {
      id: 'audit-sec-commits',
      title: 'Коммиты',
      items: packet.commits.map((c, i) => ({
        key: `commit-${c.hash}-${i}`,
        text: `шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`,
        stepIdx: c.stepIdx,
      })),
    },
  ];
}

export function AuditPanel({ steps, sessionId }: AuditPanelProps): React.JSX.Element {
  const [workspaceRoot, setWorkspaceRoot] = useState<string>(
    () => guessWorkspaceRoot(steps) ?? '',
  );
  const [allowPush, setAllowPush] = useState<boolean>(false);
  const [allowedOutsideText, setAllowedOutsideText] = useState<string>('');
  const [requiredText, setRequiredText] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<string>('');

  const selectStep = useSessionStore((state) => state.selectStep);

  const { config, errors } = makeAuditConfig({
    workspaceRoot,
    allowPush,
    allowedOutsideText,
    requiredText,
    agentHome: true,
  });

  const hasRoot = config.workspaceRoot !== '';
  const packet = hasRoot ? buildAuditPacket(steps, config) : null;
  const sections = packet !== null ? buildSections(packet) : [];

  const copyToClipboard = async (text: string, successLabel: string): Promise<void> => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        setCopyStatus('Не удалось скопировать');
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopyStatus(successLabel);
    } catch {
      setCopyStatus('Не удалось скопировать');
    }
  };

  const handleCopyReport = (): void => {
    if (!packet) {
      return;
    }
    const md = auditToMarkdown(packet, {
      workspaceRoot: config.workspaceRoot,
      sessionId,
    });
    void copyToClipboard(md, 'Отчёт: скопировано');
  };

  const handleCopyJson = (): void => {
    if (!packet) {
      return;
    }
    const json = auditToJson(packet, {
      workspaceRoot: config.workspaceRoot,
      sessionId,
    });
    void copyToClipboard(json, 'JSON: скопировано');
  };

  return (
    <div className="audit-panel" role="region" aria-label="Аудит сессии">
      <div className="audit-form">
        <label>
          Корень проекта
          <input
            type="text"
            value={workspaceRoot}
            onChange={(e) => setWorkspaceRoot(e.target.value)}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={allowPush}
            onChange={(e) => setAllowPush(e.target.checked)}
          />
          Разрешить git push
        </label>
        <label>
          Разрешённые пути вне проекта (по одному в строке)
          <textarea
            value={allowedOutsideText}
            onChange={(e) => setAllowedOutsideText(e.target.value)}
          />
        </label>
        <label>
          Обязательные действия (по строке: название = регулярное выражение)
          <textarea
            value={requiredText}
            onChange={(e) => setRequiredText(e.target.value)}
          />
        </label>
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="audit-errors">
          {errors.map((err) => (
            <li key={err.line}>{`Строка ${err.line}: ${err.message}`}</li>
          ))}
        </ul>
      )}

      {!hasRoot || packet === null ? (
        <p role="status">Не удалось определить корень проекта — укажите его в поле выше.</p>
      ) : (
        <>
          <p role="status" data-verdict={packet.verdict} className="audit-verdict">
            {`Вердикт: ${VERDICT_LABELS[packet.verdict]}`}
          </p>
          <p>{`Ошибок: ${packet.counts.errors} · Предупреждений: ${packet.counts.warnings}`}</p>
          <div className="audit-actions">
            <button type="button" onClick={handleCopyReport}>
              Скопировать отчёт
            </button>
            <button type="button" onClick={handleCopyJson}>
              Скопировать JSON
            </button>
            <span aria-live="polite">{copyStatus}</span>
          </div>

          <details>
            <summary>Задание</summary>
            <pre>{packet.prompt ?? '— нет —'}</pre>
          </details>

          {sections.map((sec) => (
            <section key={sec.id} aria-labelledby={sec.id}>
              <h3 id={sec.id}>{`${sec.title} (${sec.items.length})`}</h3>
              {sec.items.length === 0 ? (
                <p>{sec.emptyText ?? '— нет —'}</p>
              ) : (
                <ul>
                  {sec.items.map((item) => (
                    <li key={item.key}>
                      {item.stepIdx !== null ? (
                        <button
                          type="button"
                          className="audit-row"
                          onClick={() => selectStep(item.stepIdx)}
                        >
                          {item.text}
                        </button>
                      ) : (
                        <span className="audit-row">{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <details>
            <summary>Финальный ответ агента</summary>
            <pre>{packet.finalResponse ?? '— нет —'}</pre>
          </details>
        </>
      )}
    </div>
  );
}
