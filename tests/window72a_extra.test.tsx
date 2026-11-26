// @vitest-environment jsdom
// Доп. тест верификатора к шагу 7.2-A. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные сессии и шаги, спецификация: docs/tasks/step_7.2a_tz.md п.2.1 (сортировка) и п.3.2 (строки разделов).
// X1 — сортировка «По названию» идёт по названию, а не по id (в тестах tester порядок названий совпадал с порядком id).
// X2 — строки разделов «Процесс/Код/Поведение/Целостность» в окне совпадают с готовым Markdown-отчётом (без «- »).
import './_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAuditPacket } from '../src/analysis/audit';
import { auditToMarkdown } from '../src/analysis/auditExport';
import { AuditPanel } from '../src/components/audit/AuditPanel';
import { buildSessionView } from '../src/components/sidebar/sessionView';
import { useSessionStore } from '../src/store/useSessionStore';
import type { DecodedStep } from '../src/types/domain';
import type { SessionSummary } from '../src/types/sessions';
import { listOf, sess } from './_sidebar_helpers';

afterEach(cleanup);

function titled(id: string, title: string, ms: number): SessionSummary {
  return sess(id, {
    info: {
      title,
      preview: '',
      step_count: 1,
      last_modified_unix_ms: ms,
      workspace_uris: [],
      agent_name: '',
      parent_conversation_id: null,
    },
  });
}

describe('X1: сортировка по названию', () => {
  it('порядок по названию, обратный порядку id и времени', () => {
    const list = listOf(
      [titled('a-1', 'Яблоко', 100), titled('b-2', 'Груша', 200), titled('c-3', 'Абрикос', 300), titled('d-4', '', 400)],
      ['a-1', 'b-2', 'c-3', 'd-4'],
    );
    const v = buildSessionView(list, { query: '', sort: 'title', project: null });
    expect(v.roots.map((n) => n.session.cascade_id)).toEqual(['c-3', 'b-2', 'a-1', 'd-4']);
  });
});

const ROOT = 'f:\\AI\\Antigravity';

function mstep(idx: number, over: Partial<DecodedStep>): DecodedStep {
  return {
    idx,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: null,
    ...over,
  };
}

function steps(): DecodedStep[] {
  const out: DecodedStep[] = [
    mstep(0, { step_type: 'UserPrompt', user_prompt: 'Обнови package.json и src/demo.ts' }),
    mstep(1, {
      tool_calls: [
        {
          call_id: 'w1',
          tool_name: 'write_to_file',
          arguments: {
            TargetFile: `${ROOT}\\src\\demo.ts`,
            CodeContent: 'export function demo(): number {\n  // TODO: fix\n  return 1;\n}\n',
          },
        },
        {
          call_id: 'w2',
          tool_name: 'write_to_file',
          arguments: { TargetFile: `${ROOT}\\package.json`, CodeContent: '{"name":"x"}' },
        },
        {
          call_id: 'r1',
          tool_name: 'run_command',
          arguments: { CommandLine: 'Set-Content artifacts/test-evidence/RUN_LOG.md "x"', Cwd: ROOT },
        },
      ],
    }),
  ];
  // одинаковые размышления подряд — зацикливание на диапазоне шагов
  for (let i = 2; i <= 6; i++) {
    out.push(mstep(i, { thoughts: 'Думаю, что делать дальше.' }));
  }
  out.push(mstep(7, { final_response: 'Готово' }));
  return out;
}

function mdSection(md: string[], prefix: string): string[] {
  const start = md.findIndex((l) => l.startsWith(prefix));
  expect(start, prefix).toBeGreaterThanOrEqual(0);
  const res: string[] = [];
  for (let i = start + 1; i < md.length && md[i].startsWith('- '); i++) {
    res.push(md[i].slice(2));
  }
  return res;
}

describe('X2: строки новых разделов аудита = Markdown-отчёт', () => {
  beforeEach(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
  });

  it('все флажки включены: процесс, код, поведение, целостность совпадают построчно', () => {
    const st = steps();
    render(<AuditPanel steps={st} sessionId="x2" />);
    fireEvent.change(screen.getByLabelText('Корень проекта'), { target: { value: ROOT } });
    for (const l of ['Код: заглушки и фиктивные тесты', 'Поведение: зацикливание и застревание', 'Целостность свидетельств']) {
      fireEvent.click(screen.getByLabelText(l));
    }
    const packet = buildAuditPacket(st, {
      workspaceRoot: ROOT,
      allowedOutside: [],
      allow: [],
      requiredActions: [],
      promptScope: true,
      processChecks: true,
      codeChecks: true,
      behaviorChecks: true,
      integrityChecks: true,
      allowedOutsideReads: ['?:/users/*/.gemini/config/skills', '?:/users/*/.gemini/antigravity/mcp', '?:/users/*/.gemini/antigravity/brain'],
      allowedOutsideWrites: ['?:/users/*/.gemini/antigravity/brain'],
    });
    // данные действительно задевают проверяемые ветки
    expect(packet.code?.some((c) => c.line !== null)).toBe(true);
    expect(packet.behavior?.some((b) => b.stepIdx !== b.lastStepIdx)).toBe(true);
    const sevs = [
      ...(packet.code ?? []),
      ...(packet.behavior ?? []),
      ...(packet.integrity ?? []),
      ...(packet.process ?? []).filter((p) => p.status === 'missing'),
    ].map((f) => f.severity);
    expect(new Set(sevs)).toEqual(new Set(['error', 'warning']));

    const md = auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'x2' }).split('\n');
    const rows = (id: string) =>
      within(document.getElementById(id)!.closest('section') as HTMLElement)
        .queryAllByRole('listitem')
        .map((li) => li.textContent);
    // 8.11: в «Процессе» строки без замечаний (✔ выполнено, — не применимо) — после остальных, в свёрнутом блоке.
    const quietLast = (xs: string[]) => [...xs.filter((t) => !/^(✔|—) /.test(t)), ...xs.filter((t) => /^(✔|—) /.test(t))];
    expect(rows('audit-sec-process')).toEqual(quietLast(mdSection(md, '## Процесс (')));
    expect(rows('audit-sec-code')).toEqual(mdSection(md, '## Код: заглушки'));
    expect(rows('audit-sec-behavior')).toEqual(mdSection(md, '## Поведение:'));
    expect(rows('audit-sec-integrity')).toEqual(mdSection(md, '## Целостность свидетельств'));
    expect(rows('audit-sec-code').length).toBeGreaterThan(0);
    expect(rows('audit-sec-behavior').length).toBeGreaterThan(0);
    expect(rows('audit-sec-integrity').length).toBeGreaterThan(0);
  });
});
