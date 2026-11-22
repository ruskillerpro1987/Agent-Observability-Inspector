import '../../tests/_guard.mjs';
// Доп. тест верификатора к шагу 10.1-A (ТЗ docs/tasks/step_10.1a_tz.md §4.2, §4.3): закрывает две мутации,
// которые тесты tester не ловили.
// SYNTHETIC-FIXTURE: синтетические DecodedStep и SubagentLink в памяти; спецификация: ТЗ 10.1-A §4.2 (сабы посредника
// только со статусом ok), §4.3 (target_path содержит conversation_id без учёта регистра).

import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import type { SubagentLink, SubagentLinks } from '../types/sessions';
import { buildOrchestratorReview, type ChildLoad } from './orchestratorReview';
import { checkSubagent } from './subagentCheck';

const noSubs = (): SubagentLinks => ({ subagents: [], problems: [], unlinked_reports: [] });

const link = (id: string, callStep: number, over: Partial<SubagentLink> = {}): SubagentLink => ({
  conversation_id: id,
  call_step_idx: callStep,
  result_step_idx: callStep + 1,
  call_id: `inv-${id}`,
  batch_index: 0,
  prompt: 'Задание',
  role: `role-${id}`,
  type_name: 'self',
  model_requested: null,
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: null,
  ...over,
});

const step = (idx: number, over: Partial<DecodedStep>): DecodedStep => ({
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

describe('10.1-A доп. тест верификатора', () => {
  it('X1: саб посредника с явным not_found или error в children не передаётся в checkSubagent (только ok)', () => {
    const report = 'Готово.\n```aoi-report\n{"files_changed":["f:/repo/delegated.ts"]}\n```';
    const mediator = link('med-1', 2, { prompt: 'Нужен блок aoi-report', reports: [{ step_idx: 20, title: null, content: report }] });
    const mediatorSteps: DecodedStep[] = [
      step(1, { tool_calls: [{ call_id: 'inv', tool_name: 'invoke_subagent', arguments: {} }] }),
      step(5, { tool_calls: [{ call_id: 'sm', tool_name: 'send_message', arguments: { Recipient: 'orch', Message: report } }] }),
    ];
    const delegateSteps: DecodedStep[] = [
      step(1, { tool_calls: [{ call_id: 'w', tool_name: 'write_file', arguments: { Path: 'f:/repo/delegated.ts', Content: 'x' } }] }),
      step(2, { step_type: 'ToolResult', tool_result: { call_id: 'w', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null } }),
    ];
    const parent = { cascade_id: 'orch', steps: [], subagents: { subagents: [mediator], problems: [], unlinked_reports: [] } };
    const children = new Map<string, ChildLoad>([
      ['med-1', {
        status: 'ok',
        steps: mediatorSteps,
        // del-nf и del-err запущены позже del-ok: посредник сверяется с ними раньше, чем с del-ok
        subagents: { subagents: [link('del-nf', 3), link('del-err', 3), link('del-ok', 1)], problems: [], unlinked_reports: [] },
      }],
      ['del-nf', { status: 'not_found' }],
      ['del-err', { status: 'error', message: 'битая база' }],
      ['del-ok', { status: 'ok', steps: delegateSteps, subagents: noSubs() }],
    ]);
    const review = buildOrchestratorReview(parent, children);
    expect(review.subs[0].check).toEqual(
      checkSubagent(mediator, mediatorSteps, [
        { conversation_id: 'del-ok', call_step_idx: 1, workspace: 'f:/repo', steps: delegateSteps },
      ]),
    );
  });

  it('X2: target_path содержит id саба без учёта регистра — и когда в id есть заглавные буквы', () => {
    const parent = {
      cascade_id: 'orch',
      steps: [
        step(10, {
          tool_calls: [{
            call_id: 'a',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'audit_session', Arguments: { path: 'f:/db/sub-abc.db' } },
          }],
        }),
      ],
      subagents: { subagents: [link('SUB-ABC', 2)], problems: [], unlinked_reports: [] },
    };
    const review = buildOrchestratorReview(parent, new Map());
    const ev = review.events[0];
    expect(ev.kind).toBe('aoi');
    expect(ev.kind === 'aoi' ? ev.sub_ids : null).toEqual(['SUB-ABC']);
  });
});
