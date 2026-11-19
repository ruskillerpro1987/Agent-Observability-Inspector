// Доп. тест верификатора к шагу 9.28 (п.1.2 ТЗ): после мутаций по коду агента.
// SYNTHETIC-FIXTURE: шаги сессии собраны вручную, спецификация: docs/tasks/step_9.28_tz.md п.1.2 (условие 2).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket } from './audit';

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const status = (idx: number, line: string, out: string): DecodedStep[] => [
  step(idx, { tool_calls: [{ call_id: `s${idx}`, tool_name: 'run_command', arguments: { CommandLine: line, Cwd: 'f:\\AI\\Antigravity' } }] }),
  step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: `s${idx}`, tool_name: 'run_command', status: 3, text: out, exit_code: 0, file_range: null } }),
];

describe('шаг 9.28: доп. тест верификатора', () => {
  it('X1 первый git status — `??`, последний (длинный формат) — modified: → contradicted', () => {
    const p = buildAuditPacket(
      [
        ...status(1, 'git status --short', '?? docs/a.md\n'),
        ...status(10, 'git status', 'On branch main\nChanges not staged for commit:\n\tmodified:   docs/a.md\n'),
        step(20, { final_response: 'Итог.\n- docs/a.md не изменялся.' }),
      ],
      { workspaceRoot: 'f:/AI/Antigravity', allowedOutsideReads: [...AGENT_HOME_READS], allowedOutsideWrites: [...AGENT_HOME_WRITES] },
    );
    expect(p.claims.filter((c) => c.kind === 'file_unchanged').map(({ text, status: st, detail }) => ({ text, status: st, detail }))).toEqual([
      { text: 'docs/a.md', status: 'contradicted', detail: 'Файл значится изменённым в git status' },
    ]);
  });
});
