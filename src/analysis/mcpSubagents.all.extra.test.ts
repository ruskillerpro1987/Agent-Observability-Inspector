// Доп. тест верификатора к шагу 9.7 (после мутаций по коду агента). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: сессии и SessionReader в памяти, спецификация: docs/tasks/step_9.7_tz.md п.2.2 («parent_id = id из аргументов»).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';

const DIR = 'C:/x';

const session = (parent: string | null, subagents: unknown[] = []) => ({
  steps: [],
  parent_cascade_id: parent,
  subagents: { subagents, problems: [], unlinked_reports: [] },
});

const link = (id: string) => ({
  conversation_id: id,
  call_step_idx: 3,
  prompt: 'p',
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: { parent_cascade_id: 'orch-1', models: ['m'], last_termination: 'STOP' },
});

const reader = (sessions: Record<string, unknown>): SessionReader => ({
  async fileExists(p) {
    return Object.keys(sessions).some((id) => p === `${DIR}/${id}.db`);
  },
  async readSession(p) {
    return structuredClone(sessions[p.slice(DIR.length + 1, -3)]);
  },
});

describe('9.7 доп. тест верификатора: parent_id в check_all_subagents', () => {
  it('X1: оркестратор сам саб другого оркестратора — parent_id каждого саба = id из аргументов', async () => {
    const r = reader({
      'orch-1': session('grand-0', [link('sub-1'), link('sub-2')]),
      'sub-1': session('orch-1'),
      'grand-0': session(null, [link('orch-1')]),
    });
    const out = await checkAllSubagentsTool({ id: 'orch-1', dir: DIR }, 'C:/unused', r);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    const items = out.payload.subagents as Array<{ subagent: { conversation_id: string; parent_id: string } }>;
    expect(items.map((i) => [i.subagent.conversation_id, i.subagent.parent_id])).toEqual([
      ['sub-1', 'orch-1'],
      ['sub-2', 'orch-1'],
    ]);
  });
});
