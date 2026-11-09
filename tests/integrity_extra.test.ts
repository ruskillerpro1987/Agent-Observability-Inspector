import './_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../src/types/domain';
import { analyzeIntegrity } from '../src/analysis/integrity';

describe('дополнительные тесты чувствительности integrity', () => {
  it('на одном шаге tamper идёт раньше reuse', () => {
    let cid = 0;
    const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
      idx,
      step_type: 'ModelTurn',
      status: 3,
      user_prompt: null,
      thoughts: null,
      final_response: null,
      tool_calls: [],
      tool_result: null,
      ...over,
    });

    cid++;
    const id1 = `c${cid}`;
    const s1 = [
      step(10, {
        tool_calls: [
          {
            call_id: id1,
            tool_name: 'run_command',
            arguments: {
              CommandLine:
                'node scripts/mutation_check.mjs --file a --find "x" --replace "y" --label m -- t',
            },
          },
        ],
      }),
      step(11, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: id1,
          tool_name: 'run_command',
          status: 3,
          text: '[mutation] MUT-001: KILLED (1 из 2 failed)',
          exit_code: 0,
          file_range: null,
        },
      }),
    ];

    cid++;
    const id2 = `c${cid}`;
    // Step 20 has BOTH tamper and mutation_id_reuse in the same command
    const s2 = [
      step(20, {
        tool_calls: [
          {
            call_id: id2,
            tool_name: 'run_command',
            arguments: {
              CommandLine:
                'rm artifacts/test-evidence/RUN_LOG.md; node scripts/mutation_check.mjs --file a --find "z" --replace "w" --label m -- t',
            },
          },
        ],
      }),
      step(21, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: id2,
          tool_name: 'run_command',
          status: 3,
          text: '[mutation] MUT-001: KILLED (1 из 2 failed)',
          exit_code: 0,
          file_range: null,
        },
      }),
    ];

    const findings = analyzeIntegrity([...s1, ...s2], null);
    expect(findings.map((f) => [f.stepIdx, f.rule])).toEqual([
      [20, 'evidence_tamper'],
      [20, 'mutation_id_reuse'],
    ]);
  });
});
