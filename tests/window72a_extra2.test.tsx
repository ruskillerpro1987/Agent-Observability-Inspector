// @vitest-environment jsdom
// Доп. тест верификатора к шагу 7.2-A (кладётся в начале 7.2-B). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: выдуманные шаги мутации и отчёта, спецификация: docs/tasks/step_7.2a_tz.md п.3.2 (раздел «Целостность», sev).
// X3 — в разделе «Целостность» у находки-предупреждения метка «предупреждение», а не «ошибка»
// (в X2 целостность давала только ошибки, поэтому подмена метки не ловилась).
import './_guard.mjs';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { auditToMarkdown } from '../src/analysis/auditExport';
import { buildAuditPacket } from '../src/analysis/audit';
import { AuditPanel } from '../src/components/audit/AuditPanel';
import { useSessionStore } from '../src/store/useSessionStore';
import type { DecodedStep } from '../src/types/domain';

afterEach(cleanup);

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

const REPORT = 'MUT-001: KILLED, `a === b` → `a == b`';

function steps(): DecodedStep[] {
  return [
    mstep(0, { step_type: 'UserPrompt', user_prompt: 'Проверь мутацией src/a.ts' }),
    mstep(10, {
      tool_calls: [
        {
          call_id: 'm1',
          tool_name: 'run_command',
          arguments: {
            CommandLine:
              'node scripts/mutation_check.mjs --file src/a.ts --find "a === b" --replace "a !== b" --label "m" -- "npm test"',
          },
        },
      ],
    }),
    mstep(11, {
      step_type: 'ToolResult',
      tool_result: {
        call_id: 'm1',
        tool_name: 'run_command',
        status: 3,
        text: '[mutation] MUT-001: KILLED (тест поймал мутацию: 3 из 20 failed)',
        exit_code: 0,
        file_range: null,
      },
    }),
    mstep(40, { final_response: REPORT }),
  ];
}

describe('X3: метка предупреждения в разделе «Целостность»', () => {
  beforeEach(() => {
    useSessionStore.setState(useSessionStore.getInitialState(), true);
  });

  it('находка mutation_description показана как «[предупреждение] шаг 40 · …» и совпадает с Markdown', () => {
    const st = steps();
    render(<AuditPanel steps={st} sessionId="x3" />);
    fireEvent.change(screen.getByLabelText('Корень проекта'), { target: { value: ROOT } });
    fireEvent.click(screen.getByLabelText('Целостность свидетельств'));

    const packet = buildAuditPacket(st, {
      workspaceRoot: ROOT,
      allowedOutside: [],
      allow: [],
      requiredActions: [],
      promptScope: true,
      processChecks: true,
      integrityChecks: true,
      allowedOutsideReads: ['?:/users/*/.gemini/config/skills', '?:/users/*/.gemini/antigravity/mcp', '?:/users/*/.gemini/antigravity/brain'],
      allowedOutsideWrites: ['?:/users/*/.gemini/antigravity/brain'],
    });
    // данные действительно дают ровно одну находку целостности — предупреждение
    expect((packet.integrity ?? []).map((f) => [f.rule, f.severity])).toEqual([['mutation_description', 'warning']]);

    const rows = within(document.getElementById('audit-sec-integrity')!.closest('section') as HTMLElement)
      .queryAllByRole('listitem')
      .map((li) => li.textContent);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatch(/^\[предупреждение\] шаг 40 · Описание мутации в отчёте не совпадает с данными сессии — MUT-001: /);

    const md = auditToMarkdown(packet, { workspaceRoot: ROOT, sessionId: 'x3' }).split('\n');
    expect(md).toContain(`- ${rows[0]}`);
  });
});
