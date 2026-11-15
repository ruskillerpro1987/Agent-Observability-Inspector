// Доп. тест верификатора к шагу 9.4 (после мутаций на эталоне верификатора). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: поддельный SessionReader в памяти, спецификация: docs/tasks/step_9.4_tz.md п.1.1, п.1.3–1.4, п.1.7.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { checkSubagentTool, getSteps, listSubagents, type SessionReader } from './mcpSubagents';

const reader = (db: Record<string, unknown>): SessionReader => ({
  fileExists: async (p) => db[p] !== undefined,
  readSession: async (p) => db[p],
});

const session = (over: Record<string, unknown> = {}) => ({
  steps: [],
  parent_cascade_id: null,
  subagents: { subagents: [], problems: [], unlinked_reports: [] },
  ...over,
});

const step = (idx: number, text: string) => ({
  idx,
  step_type: 'ModelTurn',
  status: 3,
  user_prompt: null,
  thoughts: text,
  final_response: null,
  tool_calls: [],
  tool_result: null,
});

describe('9.4 доп. тест верификатора', () => {
  it('Z1: простой объект с прототипом null — и в аргументах, и в данных сессии', async () => {
    const args = Object.assign(Object.create(null) as Record<string, unknown>, { id: 's' });
    const raw = Object.assign(Object.create(null) as Record<string, unknown>, session());
    const out = await listSubagents(args, 'D', reader({ 'D/s.db': raw }));
    expect(out.ok).toBe(true);
  });

  it('Z2: max_chars по умолчанию — 2000', async () => {
    const db = { 'D/s.db': session({ steps: [step(0, 'a'.repeat(2000)), step(1, 'b'.repeat(2001))] }) };
    const out = await getSteps({ id: 's', from: 0 }, 'D', reader(db));
    if (!out.ok) throw new Error(out.message);
    const steps = out.payload.steps as { thoughts: string }[];
    expect(steps[0].thoughts).toBe('a'.repeat(2000));
    expect(steps[1].thoughts).toBe(`${'b'.repeat(2000)}…[+1]`);
    expect(out.payload.truncated_strings).toBe(1);
  });

  it('Z3: subagents — не простой объект (экземпляр класса с нужными массивами) → неожиданный формат', async () => {
    class Links {
      subagents = [];
      problems = [];
      unlinked_reports = [];
    }
    const out = await listSubagents({ id: 's' }, 'D', reader({ 'D/s.db': session({ subagents: new Links() }) }));
    expect(out).toEqual({ ok: false, message: 'Неожиданный формат данных сессии s' });
  });

  it('Z4: check_subagent берёт models и last_termination из сводки базы саба', async () => {
    const link = (child: unknown) => ({
      conversation_id: 'c',
      prompt: 'p',
      role: 'r',
      type_name: 't',
      model_requested: 'inherit',
      workspace: null,
      instructions: [],
      reports: [],
      call_step_idx: 1,
      kill_step_idx: null,
      child,
    });
    const run = async (child: unknown) => {
      const db = {
        'D/c.db': session({ parent_cascade_id: 'p' }),
        'D/p.db': session({ subagents: { subagents: [link(child)], problems: [], unlinked_reports: [] } }),
      };
      const out = await checkSubagentTool({ id: 'c' }, 'D', reader(db));
      if (!out.ok) throw new Error(out.message);
      return out.payload.subagent as { models: unknown; last_termination: unknown };
    };
    expect(await run({ models: ['gemini-x'], last_termination: 'EXECUTOR_TERMINATION_REASON_ERROR' })).toMatchObject({
      models: ['gemini-x'],
      last_termination: 'EXECUTOR_TERMINATION_REASON_ERROR',
    });
    expect(await run({ models: 'не массив' })).toMatchObject({ models: [], last_termination: null });
  });
});
