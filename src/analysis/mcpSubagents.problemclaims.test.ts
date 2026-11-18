// Написан tester по ТЗ 9.18 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.attention[].problem_claims в checkAllSubagentsTool; спецификация: docs/tasks/step_9.18_tz.md п.1 и п.5
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';
import type { SubagentCheck } from './subagentCheck';

const DIR = '/s';

const makeStep = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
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

const makeRunSteps = (
  callIdx: number,
  resIdx: number,
  callId: string,
  text: string,
  exitCode = 0,
): DecodedStep[] => [
  makeStep(callIdx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'run_command',
        arguments: { CommandLine: 'npm test', Cwd: 'f:/repo' },
      },
    ],
  }),
  makeStep(resIdx, {
    step_type: 'ToolResult',
    tool_result: {
      call_id: callId,
      tool_name: 'run_command',
      status: 3,
      text,
      exit_code: exitCode,
      file_range: null,
    },
  }),
];

const sendMsg = (idx: number, callId: string, message: string): DecodedStep =>
  makeStep(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'send_message',
        arguments: { Recipient: 'orch-1', Message: message },
      },
    ],
  });

const writeTarget = (idx: number, callId: string, targetFile: string): DecodedStep =>
  makeStep(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'write_to_file',
        arguments: { TargetFile: targetFile },
      },
    ],
  });

const makeRawLink = (
  conversationId: string,
  over: {
    role?: string | null;
    reports?: Array<{ step_idx: number; content: string }>;
    kill_step_idx?: number | null;
    child?: Record<string, unknown> | null;
  } = {},
) => ({
  conversation_id: conversationId,
  call_step_idx: 10,
  result_step_idx: 11,
  call_id: `call-${conversationId}`,
  batch_index: 0,
  prompt: 'Выполни задачу',
  role: over.role === undefined ? 'Worker' : over.role,
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: (over.reports ?? []).map((r) => ({ step_idx: r.step_idx, title: null, content: r.content })),
  kill_step_idx: over.kill_step_idx ?? null,
  child:
    over.child === undefined
      ? {
          db_found: true,
          parent_cascade_id: 'orch-1',
          step_count: 5,
          last_step_idx: 5,
          models: ['model-a'],
          last_termination: 'STOP',
          error: null,
        }
      : over.child,
});

const makeSession = (
  parentCascadeId: string | null,
  steps: DecodedStep[] = [],
  subagents: unknown[] = [],
) => ({
  steps,
  parent_cascade_id: parentCascadeId,
  subagents: {
    subagents,
    problems: [],
    unlinked_reports: [],
  },
});

function makeMemoryReader(
  entries: Record<string, unknown>,
  throwingIds: Set<string> = new Set(),
): SessionReader {
  return {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      for (const badId of throwingIds) {
        if (path.endsWith(`/${badId}.db`)) {
          throw new Error(`read error for ${badId}`);
        }
      }
      return structuredClone(entries[path]);
    },
  };
}

interface ProblemClaimEntry {
  kind: string;
  text: string;
  status: string;
  detail: string;
  child_step_idx: number | null;
  report_parent_step_idx: number;
  report_child_step_idx: number | null;
}

interface AttentionEntry {
  id: string;
  role: string | null;
  verdict: string | null;
  problem_claims: ProblemClaimEntry[];
  signals: string[];
  error: boolean;
}

interface SummaryShape {
  needs_attention: number;
  attention_ids: string[];
  attention: AttentionEntry[];
}

interface SubagentEntry {
  check: SubagentCheck | null;
  error: string | null;
}

const ATTENTION_VERDICTS = new Set(['contradicted', 'unverified', 'no_report', 'no_child', 'not_accepted']);

describe('mcpSubagents: summary.attention[].problem_claims в checkAllSubagentsTool (шаг 9.18, п.5)', () => {
  it('1. Подтверждённые заявления — не проблема, ключи записи', async () => {
    const alphaSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const midSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      writeTarget(3, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(4, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-alpha', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-mid', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-alpha.db`]: makeSession('orch-1', alphaSteps),
      [`${DIR}/sub-mid.db`]: makeSession('orch-1', midSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];

    expect(subagents[1].check?.reports[0].claims.map((c) => c.status)).toEqual(['confirmed']);
    expect(summary.attention).toEqual([
      {
        id: 'sub-mid',
        role: 'Worker',
        verdict: 'confirmed',
        problem_claims: [],
        signals: ['tests_stale'],
        error: false,
      },
    ]);
    expect(Object.keys(summary.attention[0])).toEqual([
      'id',
      'role',
      'verdict',
      'problem_claims',
      'signals',
      'error',
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('2. Только неподтверждённые, порядок внутри отчёта', async () => {
    const mixReport = 'тесты прогнаны: 3 passed, потом ещё 5 passed\nкоммит 3f9c2ab';
    const mixSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', mixReport),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-mix', {
          reports: [{ step_idx: 10, content: mixReport }],
        }),
      ]),
      [`${DIR}/sub-mix.db`]: makeSession('orch-1', mixSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];

    expect(
      subagents[0].check?.reports[0].claims.map((c) => ({
        kind: c.kind,
        text: c.text,
        status: c.status,
      })),
    ).toEqual([
      { kind: 'tests_passed', text: '3 passed', status: 'confirmed' },
      { kind: 'tests_passed', text: '5 passed', status: 'contradicted' },
      { kind: 'commit', text: '3f9c2ab', status: 'contradicted' },
    ]);
    expect(summary.attention).toEqual([
      {
        id: 'sub-mix',
        role: 'Worker',
        verdict: 'contradicted',
        problem_claims: [
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'contradicted',
            detail: 'В прогонах саба passed: 3',
            child_step_idx: 2,
            report_parent_step_idx: 10,
            report_child_step_idx: 3,
          },
          {
            kind: 'commit',
            text: '3f9c2ab',
            status: 'contradicted',
            detail: 'В сессии саба нет такого коммита',
            child_step_idx: null,
            report_parent_step_idx: 10,
            report_child_step_idx: 3,
          },
        ],
        signals: [],
        error: false,
      },
    ]);
    for (const claim of summary.attention[0].problem_claims) {
      expect(Object.keys(claim)).toEqual([
        'kind',
        'text',
        'status',
        'detail',
        'child_step_idx',
        'report_parent_step_idx',
        'report_child_step_idx',
      ]);
    }
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('3. Непроверенные', async () => {
    const unparsedSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'всё хорошо', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-unparsed', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-nochild', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 5 passed' }],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
      [`${DIR}/sub-unparsed.db`]: makeSession('orch-1', unparsedSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.attention).toEqual([
      {
        id: 'sub-unparsed',
        role: 'Worker',
        verdict: 'unverified',
        problem_claims: [
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'unverified',
            detail: 'Тесты запускались, но итог прогона не распознан',
            child_step_idx: 1,
            report_parent_step_idx: 10,
            report_child_step_idx: 3,
          },
        ],
        signals: [],
        error: false,
      },
      {
        id: 'sub-nochild',
        role: 'Worker',
        verdict: 'no_child',
        problem_claims: [
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'unverified',
            detail: 'База саба не найдена',
            child_step_idx: null,
            report_parent_step_idx: 20,
            report_child_step_idx: null,
          },
        ],
        signals: ['no_child'],
        error: false,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('4. Несколько отчётов: по порядку, без удаления повторов', async () => {
    const r1 = 'тесты прогнаны, 5 passed';
    const r2 = 'всё сделано, 3 passed';
    const r3 = 'повторяю: 5 passed\nкоммит 3f9c2ab';
    const twoSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', r1),
      sendMsg(4, 's2', r2),
      sendMsg(5, 's3', r3),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-two', {
          reports: [
            { step_idx: 10, content: r1 },
            { step_idx: 20, content: r2 },
            { step_idx: 30, content: r3 },
          ],
        }),
      ]),
      [`${DIR}/sub-two.db`]: makeSession('orch-1', twoSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.attention).toEqual([
      {
        id: 'sub-two',
        role: 'Worker',
        verdict: 'contradicted',
        problem_claims: [
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'contradicted',
            detail: 'В прогонах саба passed: 3',
            child_step_idx: 2,
            report_parent_step_idx: 10,
            report_child_step_idx: 3,
          },
          {
            kind: 'tests_passed',
            text: '5 passed',
            status: 'contradicted',
            detail: 'В прогонах саба passed: 3',
            child_step_idx: 2,
            report_parent_step_idx: 30,
            report_child_step_idx: 5,
          },
          {
            kind: 'commit',
            text: '3f9c2ab',
            status: 'contradicted',
            detail: 'В сессии саба нет такого коммита',
            child_step_idx: null,
            report_parent_step_idx: 30,
            report_child_step_idx: 5,
          },
        ],
        signals: [],
        error: false,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('5. Пустой список', async () => {
    const quietSteps: DecodedStep[] = [sendMsg(1, 's1', 'готово')];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-quiet', {
            reports: [{ step_idx: 10, content: 'готово' }],
          }),
          makeRawLink('sub-gone', {
            reports: [],
            child: { db_found: false, models: [], last_termination: null },
          }),
          makeRawLink('sub-err', {
            reports: [{ step_idx: 20, content: 'тесты прогнаны, 5 passed' }],
          }),
        ]),
        [`${DIR}/sub-quiet.db`]: makeSession('orch-1', quietSteps),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    expect(summary.attention).toEqual([
      {
        id: 'sub-quiet',
        role: 'Worker',
        verdict: 'no_claims',
        problem_claims: [],
        signals: ['no_actions'],
        error: false,
      },
      {
        id: 'sub-gone',
        role: 'Worker',
        verdict: 'no_report',
        problem_claims: [],
        signals: ['no_child', 'no_report'],
        error: false,
      },
      {
        id: 'sub-err',
        role: 'Worker',
        verdict: null,
        problem_claims: [],
        signals: [],
        error: true,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });

  it('6. Сходится с subagents, повторы связок', async () => {
    const dupSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
      sendMsg(4, 's2', 'тесты прогнаны, 7 passed\nкоммит 3f9c2ab'),
    ];
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const norunSteps: DecodedStep[] = [
      writeTarget(1, 'w1', 'f:/repo/src/a.ts'),
      sendMsg(2, 's1', 'тесты прогнаны, 4 passed'),
    ];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-dup', {
            reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
          }),
          makeRawLink('sub-clean', {
            reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-norun', {
            role: 'Tester',
            reports: [{ step_idx: 30, content: 'тесты прогнаны, 4 passed' }],
          }),
          makeRawLink('sub-err', { reports: [] }),
          makeRawLink('sub-dup', {
            reports: [{ step_idx: 40, content: 'тесты прогнаны, 7 passed\nкоммит 3f9c2ab' }],
          }),
        ]),
        [`${DIR}/sub-dup.db`]: makeSession('orch-1', dupSteps),
        [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
        [`${DIR}/sub-norun.db`]: makeSession('orch-1', norunSteps),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];

    const expectedProblemClaimsFromSubagents = subagents
      .filter(
        (s) =>
          s.error !== null ||
          (s.check !== null &&
            (ATTENTION_VERDICTS.has(s.check.verdict) || s.check.signals.length > 0)),
      )
      .map((s) =>
        s.check !== null
          ? s.check.reports.flatMap((r) =>
              r.claims
                .filter((c) => c.status !== 'confirmed')
                .map((c) => ({
                  kind: c.kind,
                  text: c.text,
                  status: c.status,
                  detail: c.detail,
                  child_step_idx: c.child_step_idx,
                  report_parent_step_idx: r.parent_step_idx,
                  report_child_step_idx: r.child_step_idx,
                })),
            )
          : [],
      );

    expect(summary.attention.map((e) => e.problem_claims)).toEqual(expectedProblemClaimsFromSubagents);
    expect(summary.attention.map((e) => e.id)).toEqual([
      'sub-dup',
      'sub-norun',
      'sub-err',
      'sub-dup',
    ]);
    expect(summary.attention[3].problem_claims).toEqual([
      {
        kind: 'tests_passed',
        text: '7 passed',
        status: 'contradicted',
        detail: 'В прогонах саба passed: 3',
        child_step_idx: 2,
        report_parent_step_idx: 40,
        report_child_step_idx: 4,
      },
      {
        kind: 'commit',
        text: '3f9c2ab',
        status: 'contradicted',
        detail: 'В сессии саба нет такого коммита',
        child_step_idx: null,
        report_parent_step_idx: 40,
        report_child_step_idx: 4,
      },
    ]);
    expect(summary.attention[1].role).toBe('Tester');
    expect(summary.attention[1].problem_claims).toEqual([
      {
        kind: 'tests_passed',
        text: '4 passed',
        status: 'contradicted',
        detail: 'Саб не запускал тесты',
        child_step_idx: null,
        report_parent_step_idx: 30,
        report_child_step_idx: 2,
      },
    ]);
    expect(summary.attention.map((e) => e.id)).toEqual(summary.attention_ids);
    expect(summary.attention).toHaveLength(summary.needs_attention);
  });
});
