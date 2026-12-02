// Доп. тест верификатора 9.64: строка 2 таблицы §1.1 — между «RUN_LOG.» и «.md» непустое.
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep; спецификация: docs/tasks/step_9.64_tz.md §1.1
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const W = 'f:/repo';
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null,
  tool_calls: [], tool_result: null, ...over,
});
const claimFor = (file: string) => {
  const report = `Готово.\n\n\`\`\`aoi-report\n${JSON.stringify({ files_changed: [file], commands: [], test_runs: [], commits: [] })}\n\`\`\``;
  const link: SubagentLinkInput = {
    conversation_id: 'sub-x', prompt: 'Сделай. В конце блок aoi-report.', workspace: W, instructions: [],
    reports: [{ step_idx: 100, title: null, content: report }], kill_step_idx: null,
  };
  const steps: DecodedStep[] = [
    step(3, { tool_calls: [{ call_id: 'c1', tool_name: 'run_command', arguments: { CommandLine: 'node scripts/evidence.mjs --reset', Cwd: W } }] }),
    step(4, { step_type: 'ToolResult', tool_result: { call_id: 'c1', tool_name: 'run_command', status: 3, text: 'ok', exit_code: 0, file_range: null } }),
    step(9, { tool_calls: [{ call_id: 's1', tool_name: 'send_message', arguments: { Recipient: 'p', Message: report } }] }),
  ];
  return checkSubagent(link, steps).reports[0].claims[0];
};

describe('9.64 extra: строка 2 таблицы — непустая середина', () => {
  it('RUN_LOG..md — не журнал: evidence не подтверждает', () => {
    const c = claimFor('artifacts/test-evidence/RUN_LOG..md');
    expect(c.status).toBe('contradicted');
  });
  it('RUN_LOG.x.md — журнал: evidence подтверждает', () => {
    const c = claimFor('artifacts/test-evidence/RUN_LOG.x.md');
    expect(c).toEqual({
      kind: 'file_changed', text: 'artifacts/test-evidence/RUN_LOG.x.md', status: 'confirmed',
      child_step_idx: 4, detail: 'Файл пишет scripts/evidence.mjs: шаг 4',
    });
  });
});
