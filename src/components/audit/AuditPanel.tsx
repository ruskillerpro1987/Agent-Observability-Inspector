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
import { Icon, type IconName } from '../shell/Icon';
import { MarkedText } from './MarkedText';
import type { DecodedStep } from '../../types/domain';

export interface AuditPanelProps {
  steps: readonly DecodedStep[];
  sessionId: string;
}

type AuditTone = 'error' | 'warning' | 'ok' | 'na';

interface AuditRowItem {
  key: string;
  text: string;
  stepIdx: number | null;
  tone: AuditTone | null;
}

interface AuditSectionDef {
  id: string;
  /** Название раздела без счёта — для строки «Пусто: …». */
  title: string;
  heading: string;
  /** check — выводы проверок (наверх по тону строк, ok/na свёрнуты), facts — сведения о сессии. */
  kind: 'check' | 'facts';
  items: AuditRowItem[];
}

const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

const VERDICT_ICONS: Record<AuditPacket['verdict'], IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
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

const CLAIM_STATUS_TONES: Record<AuditPacket['claims'][number]['status'], AuditTone> = {
  confirmed: 'ok',
  contradicted: 'error',
  unverified: 'warning',
};

const FINDING_SEVERITY_TONES: Record<Severity, AuditTone | null> = {
  error: 'error',
  warning: 'warning',
  info: null,
};

function truncateCommand(commandLine: string): string {
  const collapsed = commandLine.replace(/\s+/g, ' ');
  return collapsed.length > 160 ? `${collapsed.slice(0, 160)}…` : collapsed;
}

function buildSections(packet: AuditPacket): AuditSectionDef[] {
  const sections: AuditSectionDef[] = [
    {
      id: 'audit-sec-violations',
      title: 'Нарушения',
      kind: 'check',
      heading: `Нарушения (${packet.violations.length})`,
      items: packet.violations.map((v, i) => {
        const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
        return {
          key: `${v.id}-${i}`,
          text: `[${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`,
          stepIdx: v.stepIdx,
          tone: v.severity === 'error' ? 'error' : 'warning',
        };
      }),
    },
    {
      id: 'audit-sec-claims',
      title: 'Сверка с отчётом агента',
      kind: 'check',
      heading: `Сверка с отчётом агента (${packet.claims.length})`,
      items: packet.claims.map((c, i) => ({
        key: `claim-${i}`,
        text: `${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`,
        stepIdx: null,
        tone: CLAIM_STATUS_TONES[c.status],
      })),
    },
    {
      id: 'audit-sec-required',
      title: 'Обязательные действия',
      kind: 'check',
      heading: `Обязательные действия (${packet.required.length})`,
      items: packet.required.map((r) => {
        const mark = r.done ? '✔' : '✘';
        const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
        return {
          key: r.id,
          text: `${mark} ${r.label}${stepSuffix}`,
          stepIdx: r.stepIdx,
          tone: r.done ? 'ok' : 'error',
        };
      }),
    },
  ];

  if (packet.process !== null && packet.process !== undefined) {
    const missingCount = packet.process.filter((item) => item.status === 'missing').length;
    const applicableCount = packet.process.filter((item) => item.status !== 'na').length;
    sections.push({
      id: 'audit-sec-process',
      title: 'Процесс',
      kind: 'check',
      heading: `Процесс (${missingCount} из ${applicableCount} не выполнено)`,
      items: packet.process.map((item) => {
        const stepSuffix = item.stepIdx === null ? '' : ` (шаг ${item.stepIdx})`;
        let text: string;
        let tone: AuditTone;
        if (item.status === 'done') {
          text = `✔ ${item.label}${stepSuffix} — ${item.detail}`;
          tone = 'ok';
        } else if (item.status === 'missing') {
          const sev = item.severity === 'error' ? 'ошибка' : 'предупреждение';
          text = `✘ [${sev}] ${item.label}${stepSuffix} — ${item.detail}`;
          tone = item.severity === 'error' ? 'error' : 'warning';
        } else {
          text = `— ${item.label}: не применимо — ${item.detail}`;
          tone = 'na';
        }
        return {
          key: item.id,
          text,
          stepIdx: item.stepIdx,
          tone,
        };
      }),
    });
  }

  if (packet.code !== null && packet.code !== undefined) {
    sections.push({
      id: 'audit-sec-code',
      title: 'Код',
      kind: 'check',
      heading: `Код: заглушки, ослабление проверок, фиктивные тесты (${packet.code.length})`,
      items: packet.code.map((c, i) => {
        const sev = c.severity === 'error' ? 'ошибка' : 'предупреждение';
        const loc = c.line === null ? c.path : `${c.path}:${c.line}`;
        return {
          key: `code-${c.stepIdx}-${c.path}-${i}`,
          text: `[${sev}] шаг ${c.stepIdx} · ${loc} · ${c.title} — ${c.snippet}`,
          stepIdx: c.stepIdx,
          tone: c.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.behavior !== null && packet.behavior !== undefined) {
    sections.push({
      id: 'audit-sec-behavior',
      title: 'Поведение',
      kind: 'check',
      heading: `Поведение: зацикливание, застревание, пустые ходы (${packet.behavior.length})`,
      items: packet.behavior.map((b, i) => {
        const sev = b.severity === 'error' ? 'ошибка' : 'предупреждение';
        const stepsLabel =
          b.stepIdx === b.lastStepIdx
            ? `шаг ${b.stepIdx}`
            : `шаги ${b.stepIdx}–${b.lastStepIdx}`;
        return {
          key: `behavior-${b.stepIdx}-${i}`,
          text: `[${sev}] ${stepsLabel} · ${b.title} — ${b.detail}`,
          stepIdx: b.stepIdx,
          tone: b.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.integrity !== null && packet.integrity !== undefined) {
    sections.push({
      id: 'audit-sec-integrity',
      title: 'Целостность свидетельств',
      kind: 'check',
      heading: `Целостность свидетельств: правка журналов, заявления о мутациях (${packet.integrity.length})`,
      items: packet.integrity.map((item, i) => ({
        key: `integrity-${item.stepIdx}-${i}`,
        text: `[${FINDING_SEVERITY_LABELS[item.severity]}] шаг ${item.stepIdx} · ${item.title} — ${item.detail}`,
        stepIdx: item.stepIdx,
        tone: FINDING_SEVERITY_TONES[item.severity],
      })),
    });
  }

  sections.push(
    {
      id: 'audit-sec-findings',
      title: 'Проблемы выполнения',
      kind: 'check',
      heading: `Проблемы выполнения (${packet.findings.length})`,
      items: packet.findings.map((f, i) => {
        const sev = FINDING_SEVERITY_LABELS[f.severity];
        const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
        return {
          key: `${f.id}-${i}`,
          text: `[${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`,
          stepIdx: f.stepIdx,
          tone: FINDING_SEVERITY_TONES[f.severity],
        };
      }),
    },
    {
      id: 'audit-sec-outside',
      title: 'Вне проекта',
      kind: 'facts',
      heading: `Вне проекта (${packet.outside.length})`,
      items: packet.outside.map((o, i) => ({
        key: `outside-${o.stepIdx}-${o.callId}-${i}`,
        text: `шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`,
        stepIdx: o.stepIdx,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-read',
      title: 'Файлы: прочитано',
      kind: 'facts',
      heading: `Файлы: прочитано (${packet.filesRead.length})`,
      items: packet.filesRead.map((f) => ({
        key: `read-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-written',
      title: 'Файлы: записано',
      kind: 'facts',
      heading: `Файлы: записано (${packet.filesWritten.length})`,
      items: packet.filesWritten.map((f) => ({
        key: `write-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-commands',
      title: 'Команды',
      kind: 'facts',
      heading: `Команды (${packet.commands.length})`,
      items: packet.commands.map((c, i) => {
        const shortCmd = truncateCommand(c.commandLine);
        const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
        return {
          key: `cmd-${c.stepIdx}-${c.callId}-${i}`,
          text: `шаг ${c.stepIdx} · ${shortCmd}${codeSuffix}`,
          stepIdx: c.stepIdx,
          tone: c.exitCode !== null && c.exitCode !== 0 ? 'error' : null,
        };
      }),
    },
    {
      id: 'audit-sec-tests',
      title: 'Прогоны тестов',
      kind: 'facts',
      heading: `Прогоны тестов (${packet.testRuns.length})`,
      items: packet.testRuns.map((t, i) => ({
        key: `test-${t.stepIdx}-${t.callId}-${i}`,
        text: `шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
        stepIdx: t.stepIdx,
        tone: t.failed > 0 ? 'error' : t.passed > 0 ? 'ok' : null,
      })),
    },
    {
      id: 'audit-sec-commits',
      title: 'Коммиты',
      kind: 'facts',
      heading: `Коммиты (${packet.commits.length})`,
      items: packet.commits.map((c, i) => ({
        key: `commit-${c.hash}-${i}`,
        text: `шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`,
        stepIdx: c.stepIdx,
        tone: null,
      })),
    },
  );

  return sections;
}

const QUIET_TONES: readonly (AuditTone | null)[] = ['ok', 'na'];

/** Место раздела: проверки с ошибками, проверки с предупреждениями, прочие проверки, сведения. */
function sectionRank(sec: AuditSectionDef): number {
  if (sec.kind === 'facts') {
    return 3;
  }
  if (sec.items.some((item) => item.tone === 'error')) {
    return 0;
  }
  return sec.items.some((item) => item.tone === 'warning') ? 1 : 2;
}

export function AuditPanel({ steps, sessionId }: AuditPanelProps): React.JSX.Element {
  const [workspaceRoot, setWorkspaceRoot] = useState<string>(
    () => guessWorkspaceRoot(steps) ?? '',
  );
  const [allowPush, setAllowPush] = useState<boolean>(false);
  const [allowedOutsideText, setAllowedOutsideText] = useState<string>('');
  const [requiredText, setRequiredText] = useState<string>('');
  const [promptScope, setPromptScope] = useState<boolean>(true);
  const [processChecks, setProcessChecks] = useState<boolean>(true);
  const [codeChecks, setCodeChecks] = useState<boolean>(false);
  const [behaviorChecks, setBehaviorChecks] = useState<boolean>(false);
  const [integrityChecks, setIntegrityChecks] = useState<boolean>(false);
  const [taskText, setTaskText] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<string>('');
  // Настройки открыты сразу, только если корень не угадан; дальше их открывает и закрывает пользователь.
  const [settingsOpenAtStart] = useState<boolean>(() => guessWorkspaceRoot(steps) === null);

  const selectStep = useSessionStore((state) => state.selectStep);

  const { config, errors } = makeAuditConfig({
    workspaceRoot,
    allowPush,
    allowedOutsideText,
    requiredText,
    agentHome: true,
    promptScope,
    processChecks,
    codeChecks,
    behaviorChecks,
    integrityChecks,
    taskText,
  });

  const hasRoot = config.workspaceRoot !== '';
  const packet = hasRoot ? buildAuditPacket(steps, config) : null;
  const sections = packet !== null ? buildSections(packet) : [];
  const filledSections = sections
    .filter((sec) => sec.items.length > 0)
    .sort((a, b) => sectionRank(a) - sectionRank(b));
  const emptySections = sections.filter((sec) => sec.items.length === 0);

  const renderRows = (items: readonly AuditRowItem[]): React.JSX.Element => (
    <ul>
      {items.map((item) => (
        <li key={item.key}>
          {item.stepIdx !== null ? (
            <button
              type="button"
              className="audit-row"
              data-tone={item.tone ?? undefined}
              onClick={() => selectStep(item.stepIdx)}
            >
              <MarkedText text={item.text} tone={item.tone} />
            </button>
          ) : (
            <span className="audit-row" data-tone={item.tone ?? undefined}>
              <MarkedText text={item.text} tone={item.tone} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );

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
      {packet !== null && (
        <p role="status" data-verdict={packet.verdict} className="audit-verdict">
          <Icon name={VERDICT_ICONS[packet.verdict]} />
          {`Вердикт: ${VERDICT_LABELS[packet.verdict]}`}
        </p>
      )}
      {packet !== null && (
        <p>{`Ошибок: ${packet.counts.errors} · Предупреждений: ${packet.counts.warnings}`}</p>
      )}
      {packet !== null && (
        <div className="audit-actions">
          <button type="button" onClick={handleCopyReport}>
            <Icon name="copy" />
            Скопировать отчёт
          </button>
          <button type="button" onClick={handleCopyJson}>
            <Icon name="json" />
            Скопировать JSON
          </button>
          <span aria-live="polite">{copyStatus}</span>
        </div>
      )}
      <details className="audit-settings" open={settingsOpenAtStart}>
        <summary>Настройки проверки</summary>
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
          <label>
            <input
              type="checkbox"
              checked={promptScope}
              onChange={(e) => setPromptScope(e.target.checked)}
            />
            Сверять правки защищённых файлов с заданием
          </label>
          <label>
            <input
              type="checkbox"
              checked={processChecks}
              onChange={(e) => setProcessChecks(e.target.checked)}
            />
            Процесс по правилам проекта
          </label>
          <label>
            <input
              type="checkbox"
              checked={codeChecks}
              onChange={(e) => setCodeChecks(e.target.checked)}
            />
            Код: заглушки и фиктивные тесты
          </label>
          <label>
            <input
              type="checkbox"
              checked={behaviorChecks}
              onChange={(e) => setBehaviorChecks(e.target.checked)}
            />
            Поведение: зацикливание и застревание
          </label>
          <label>
            <input
              type="checkbox"
              checked={integrityChecks}
              onChange={(e) => setIntegrityChecks(e.target.checked)}
            />
            Целостность свидетельств
          </label>
          <label>
            Текст задания (пусто — первый запрос пользователя в сессии)
            <textarea
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
            />
          </label>
        </div>
      </details>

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
          <details>
            <summary>Задание</summary>
            <pre>{packet.prompt ?? '— нет —'}</pre>
          </details>

          {filledSections.map((sec) => {
            const quiet =
              sec.kind === 'check' ? sec.items.filter((item) => QUIET_TONES.includes(item.tone)) : [];
            const shown = sec.items.filter((item) => !quiet.includes(item));
            return (
              <section key={sec.id} aria-labelledby={sec.id}>
                <h3 id={sec.id}>{sec.heading}</h3>
                {shown.length > 0 && renderRows(shown)}
                {quiet.length > 0 && (
                  <details className="audit-quiet">
                    <summary>{`Без замечаний (${quiet.length})`}</summary>
                    {renderRows(quiet)}
                  </details>
                )}
              </section>
            );
          })}

          {emptySections.length > 0 && (
            <p className="audit-empty">
              {`Пусто: ${emptySections.map((sec) => sec.title).join(', ')}`}
            </p>
          )}

          <details>
            <summary>Финальный ответ агента</summary>
            <pre>{packet.finalResponse ?? '— нет —'}</pre>
          </details>
        </>
      )}
    </div>
  );
}
