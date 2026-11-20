// Доп. тест верификатора к шагу 9.39 (п.1.2 ТЗ): правило журналов прогонов проверяет путь и для file_created
// (мутация «любой file_created при запуске evidence.mjs → unverified» выживала).
// SYNTHETIC-FIXTURE: синтетические шаги, спецификация: docs/tasks/step_9.39_tz.md п.1.2.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket } from './audit';

const ROOT = 'f:/W';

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

const fileClaims = (finalResponse: string) =>
  buildAuditPacket(
    [
      step(1, {
        tool_calls: [
          {
            call_id: 'c1',
            tool_name: 'run_command',
            arguments: { CommandLine: 'node scripts/evidence.mjs --label "g" -- "npm test"' },
          },
        ],
      }),
      step(2, {
        step_type: 'ToolResult',
        tool_result: {
          call_id: 'c1',
          tool_name: 'run_command',
          status: 3,
          text: 'ok',
          exit_code: 0,
          file_range: null,
        },
      }),
      step(3, { final_response: finalResponse }),
    ],
    {
      workspaceRoot: ROOT,
      allowedOutsideReads: [...AGENT_HOME_READS],
      allowedOutsideWrites: [...AGENT_HOME_WRITES],
    },
  )
    .claims.filter((c) => c.kind.startsWith('file_'))
    .map(({ kind, text, status, detail }) => ({ kind, text, status, detail }));

describe('шаг 9.39, доп. тест верификатора', () => {
  it('X1 «Создан» не журнал при запуске evidence.mjs → contradicted', () => {
    for (const p of ['src/a.ts', 'RUN-12.txt', 'artifacts/RUN_LOG.txt']) {
      expect(fileClaims(`Создан ${p}`), p).toEqual([
        { kind: 'file_created', text: p, status: 'contradicted', detail: 'В сессии нет записи в этот файл' },
      ]);
    }
  });
});
