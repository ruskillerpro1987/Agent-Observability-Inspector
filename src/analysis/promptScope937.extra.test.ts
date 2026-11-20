// Доп. тест верификатора к шагу 9.37 (п.1.2 ТЗ): запрет — только «не трогай», «не тронуть», «не трогать»;
// другие формы глагола («не трогали») запретом не считаются (мутация тро(?:гай|нуть|гать|) выживала).
// SYNTHETIC-FIXTURE: синтетические шаги, спецификация: docs/tasks/step_9.37_tz.md п.1.2.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';

const ROOT = 'f:/AI/Antigravity';
const P = 'scripts/fixture_sidecars.mjs';

const steps: DecodedStep[] = [
  {
    idx: 0,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [{ call_id: 'w1', tool_name: 'write_file', arguments: { Path: `${ROOT}/${P}`, Content: 'x' } }],
    tool_result: null,
  },
  {
    idx: 1,
    step_type: 'ToolResult',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [],
    tool_result: { call_id: 'w1', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null },
  },
];

const details = (task: string) =>
  buildAuditPacket(steps, { workspaceRoot: ROOT, promptScope: true, taskText: task })
    .violations.filter((v) => v.rule === 'protected_write')
    .map((v) => `${v.severity} ${v.detail}`);

describe('шаг 9.37, доп. тест верификатора', () => {
  it('X1 «не трогали» в предложении с файлом — не запрет', () => {
    expect(details(`Создай ${P}, его раньше не трогали`)).toEqual([
      'warning write_file (write) · назван в задании (строка 1)',
    ]);
  });
});
