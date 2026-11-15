// Доп. тест верификатора к шагу 9.6 (после мутаций по эталону). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную DecodedStep, спецификация: docs/tasks/step_9.6_tz.md п.2.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkSubagent, type SubagentLinkInput } from './subagentCheck';

const link = (content: string): SubagentLinkInput => ({
  conversation_id: 'sub-x',
  prompt: 'p',
  workspace: 'f:/repo',
  instructions: [],
  reports: [{ step_idx: 100, title: null, content }],
  kill_step_idx: null,
});

const send = (message: string): DecodedStep[] => [
  {
    idx: 1,
    step_type: 'ModelTurn',
    status: 3,
    user_prompt: null,
    thoughts: null,
    final_response: null,
    tool_calls: [{ call_id: 'm1', tool_name: 'send_message', arguments: { Recipient: 'p', Message: message } }],
    tool_result: null,
  },
];

const texts = (message: string): string[] =>
  checkSubagent(link(message), send(message)).reports[0].claims.map((c) => c.text);

describe('9.6 доп. тест верификатора: цитаты', () => {
  it('X1: незакрытая кавычка с текстом после заявления — не кавычка, заявление остаётся', () => {
    expect(texts('не могу: «12 тестов прошли, ок')).toEqual(['12 тестов прошли']);
  });

  it('X2: кавычка заменяется пробелом — слово «не» сразу после неё остаётся отрицанием', () => {
    expect(texts('их«12 passed»не')).toEqual([]);
    expect(texts('их«12 passed»нет')).toEqual([]);
  });
});
