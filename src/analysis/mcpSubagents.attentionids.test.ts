// Написан tester по ТЗ 9.16 (п.5)
// SYNTHETIC-FIXTURE: поддельные объекты сессий и SessionReader в памяти для проверки summary.attention_ids в checkAllSubagentsTool; спецификация: docs/tasks/step_9.16_tz.md п.1 и п.5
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

const viewFile = (idx: number, callId: string, absPath: string): DecodedStep =>
  makeStep(idx, {
    tool_calls: [
      {
        call_id: callId,
        tool_name: 'view_file',
        arguments: { AbsolutePath: absPath },
      },
    ],
  });

const makeRawLink = (
  conversationId: string,
  over: {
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
  role: 'Worker',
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

interface SummaryShape {
  needs_attention: number;
  attention_ids: unknown;
  errors: number;
}

interface SubagentEntry {
  subagent: { conversation_id: string };
  check: SubagentCheck | null;
  error: string | null;
}

const ATTENTION_VERDICTS = new Set(['contradicted', 'unverified', 'no_report', 'no_child', 'not_accepted']);

describe('mcpSubagents: summary.attention_ids в checkAllSubagentsTool (шаг 9.16, п.5)', () => {
  it('1. Ключи и пустой список: сабов нет → Object.keys(summary) с attention_ids после needs_attention и attention_ids: []', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape & Record<string, unknown>;
    expect(Object.keys(summary)).toEqual([
      'total',
      'needs_attention',
      'attention_ids',
      'attention',
      'by_verdict',
      'with_signals',
      'by_signal',
      'errors',
    ]);
    expect(summary.attention_ids).toEqual([]);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('2. Чистые не попадают: confirmed без сигналов и no_claims без сигналов → attention_ids: [] (не null)', async () => {
    const confirmedSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const noClaimsSteps: DecodedStep[] = [
      viewFile(1, 'v1', 'f:/repo/README.md'),
      sendMsg(2, 's1', 'готово, всё сделал'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-confirmed', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-noclaims', {
          reports: [{ step_idx: 20, content: 'готово, всё сделал' }],
        }),
      ]),
      [`${DIR}/sub-confirmed.db`]: makeSession('orch-1', confirmedSteps),
      [`${DIR}/sub-noclaims.db`]: makeSession('orch-1', noClaimsSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('confirmed');
    expect(subagents[0].check?.signals).toEqual([]);
    expect(subagents[1].check?.verdict).toBe('no_claims');
    expect(subagents[1].check?.signals).toEqual([]);
    expect(summary.attention_ids).toEqual([]);
    expect(summary.attention_ids).not.toBeNull();
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('3. Порядок связок, без сортировки: sub-zeta, sub-alpha, sub-mid → ["sub-zeta", "sub-mid"] и совпадает с правилом фильтрации', async () => {
    const zetaSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
    ];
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
        makeRawLink('sub-zeta', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-alpha', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-mid', {
          reports: [{ step_idx: 30, content: 'тесты прогнаны, 3 passed' }],
        }),
      ]),
      [`${DIR}/sub-zeta.db`]: makeSession('orch-1', zetaSteps),
      [`${DIR}/sub-alpha.db`]: makeSession('orch-1', alphaSteps),
      [`${DIR}/sub-mid.db`]: makeSession('orch-1', midSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('contradicted');
    expect(subagents[0].check?.signals).toEqual([]);
    expect(subagents[1].check?.verdict).toBe('confirmed');
    expect(subagents[1].check?.signals).toEqual([]);
    expect(subagents[2].check?.verdict).toBe('confirmed');
    expect(subagents[2].check?.signals.map((s) => s.code)).toEqual(['tests_stale']);

    expect(summary.attention_ids).toEqual(['sub-zeta', 'sub-mid']);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);

    const byRule = subagents
      .filter(
        (s) =>
          s.error !== null ||
          (s.check !== null &&
            (ATTENTION_VERDICTS.has(s.check.verdict) || s.check.signals.length > 0)),
      )
      .map((s) => s.subagent.conversation_id);
    expect(summary.attention_ids).toEqual(byRule);
  });

  it('4. Только вердикт и только сигнал: sub-unver (unverified без сигналов) и sub-quiet (no_claims с no_actions) → ["sub-unver", "sub-quiet"]', async () => {
    const unverSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'done', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];
    const quietSteps: DecodedStep[] = [sendMsg(1, 's1', 'готово')];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-unver', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-quiet', {
          reports: [{ step_idx: 20, content: 'готово' }],
        }),
      ]),
      [`${DIR}/sub-unver.db`]: makeSession('orch-1', unverSteps),
      [`${DIR}/sub-quiet.db`]: makeSession('orch-1', quietSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('unverified');
    expect(subagents[0].check?.signals).toEqual([]);
    expect(subagents[1].check?.verdict).toBe('no_claims');
    expect(subagents[1].check?.signals.map((s) => s.code)).toEqual(['no_actions']);
    expect(summary.attention_ids).toEqual(['sub-unver', 'sub-quiet']);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('5. Без базы и без отчёта: sub-nochild (no_child) и sub-noreport (no_report) → ["sub-nochild", "sub-noreport"]', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-nochild', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
          child: { db_found: false, models: [], last_termination: null },
        }),
        makeRawLink('sub-noreport', {
          reports: [],
        }),
      ]),
      [`${DIR}/sub-noreport.db`]: makeSession('orch-1', []),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('no_child');
    expect(subagents[1].check?.verdict).toBe('no_report');
    expect(summary.attention_ids).toEqual(['sub-nochild', 'sub-noreport']);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('6. Ошибка чтения базы: sub-ok (confirmed без сигналов) и sub-err (readSession бросает) → ["sub-err"], errors: 1, check: null, error !== null', async () => {
    const okSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader(
      {
        [`${DIR}/orch-1.db`]: makeSession(null, [], [
          makeRawLink('sub-ok', {
            reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
          }),
          makeRawLink('sub-err', { reports: [] }),
        ]),
        [`${DIR}/sub-ok.db`]: makeSession('orch-1', okSteps),
        [`${DIR}/sub-err.db`]: makeSession('orch-1', []),
      },
      new Set(['sub-err']),
    );

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('confirmed');
    expect(subagents[0].check?.signals).toEqual([]);
    expect(subagents[1].subagent.conversation_id).toBe('sub-err');
    expect(subagents[1].check).toBeNull();
    expect(subagents[1].error).not.toBeNull();
    expect(summary.errors).toBe(1);
    expect(summary.attention_ids).toEqual(['sub-err']);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('7. Один саб в двух связках: sub-dup (contradicted), sub-clean (confirmed), sub-dup (contradicted) → needs_attention: 2, ["sub-dup", "sub-dup"]', async () => {
    const dupSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 5 passed'),
      sendMsg(4, 's2', 'тесты прогнаны, 7 passed'),
    ];
    const cleanSteps: DecodedStep[] = [
      ...makeRunSteps(1, 2, 't1', 'Tests  3 passed (3)', 0),
      sendMsg(3, 's1', 'тесты прогнаны, 3 passed'),
    ];

    const reader = makeMemoryReader({
      [`${DIR}/orch-1.db`]: makeSession(null, [], [
        makeRawLink('sub-dup', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 5 passed' }],
        }),
        makeRawLink('sub-clean', {
          reports: [{ step_idx: 20, content: 'тесты прогнаны, 3 passed' }],
        }),
        makeRawLink('sub-dup', {
          reports: [{ step_idx: 30, content: 'тесты прогнаны, 7 passed' }],
        }),
      ]),
      [`${DIR}/sub-dup.db`]: makeSession('orch-1', dupSteps),
      [`${DIR}/sub-clean.db`]: makeSession('orch-1', cleanSteps),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-1' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('contradicted');
    expect(subagents[1].check?.verdict).toBe('confirmed');
    expect(subagents[1].check?.signals).toEqual([]);
    expect(subagents[2].check?.verdict).toBe('contradicted');
    expect(summary.needs_attention).toBe(2);
    expect(summary.attention_ids).toEqual(['sub-dup', 'sub-dup']);
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });

  it('8. id саба, не оркестратора: orch-main с сабом sub-x (no_child) → ["sub-x"], без orch-main', async () => {
    const reader = makeMemoryReader({
      [`${DIR}/orch-main.db`]: makeSession(null, [], [
        makeRawLink('sub-x', {
          reports: [{ step_idx: 10, content: 'тесты прогнаны, 3 passed' }],
          child: { db_found: false, models: [], last_termination: null },
        }),
      ]),
    });

    const res = await checkAllSubagentsTool({ id: 'orch-main' }, DIR, reader);
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('unreachable');

    const summary = res.payload.summary as SummaryShape;
    const subagents = res.payload.subagents as SubagentEntry[];
    expect(subagents[0].check?.verdict).toBe('no_child');
    expect(summary.attention_ids).toEqual(['sub-x']);
    expect(summary.attention_ids).not.toContain('orch-main');
    expect(summary.attention_ids).toHaveLength(summary.needs_attention);
  });
});
