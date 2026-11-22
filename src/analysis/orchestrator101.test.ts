import '../../tests/_guard.mjs';
// Тесты шага 10.1-A (§7 ТЗ docs/tasks/step_10.1a_tz.md):
// - реальная фикстура tests/fixtures/orchestrator101_real.json (6 оркестраторов, 28 сессий);
// - summarizeSubagentChecks / subagentNeedsAttention и делегирование в checkAllSubagentsTool;
// - reportClaimSources, neededDelegateIds, buildOrchestratorReview (сабы, события, task/final_response, неизменность входов).
// SYNTHETIC-FIXTURE: синтетические DecodedStep, SubagentLink, SubagentCheck и SessionReader в памяти
// для покрытия всех веток и граничных условий §1–§4 и §7; спецификация: docs/tasks/step_10.1a_tz.md §1–§4, §7.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../types/domain';
import type { ChildReport, SubagentLink, SubagentLinks } from '../types/sessions';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';
import {
  buildOrchestratorReview,
  neededDelegateIds,
  type ChildLoad,
  type OrchestratorReview,
  type OrchestratorSession,
} from './orchestratorReview';
import {
  checkSubagent,
  reportClaimSources,
  type SubagentCheck,
  type SubagentLinkInput,
  type SubClaim,
  type SubSignal,
  type SubVerdict,
} from './subagentCheck';
import {
  subagentNeedsAttention,
  summarizeSubagentChecks,
  type SubagentSummaryEntry,
  type SubagentsSummary,
} from './subagentSummary';

vi.mock('./subagentSummary', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./subagentSummary')>();
  return {
    ...actual,
    subagentNeedsAttention: vi.fn((...args: Parameters<typeof actual.subagentNeedsAttention>) =>
      actual.subagentNeedsAttention(...args),
    ),
    summarizeSubagentChecks: vi.fn((...args: Parameters<typeof actual.summarizeSubagentChecks>) =>
      actual.summarizeSubagentChecks(...args),
    ),
  };
});

interface FixtureCase {
  parent: string;
  note: string;
  sessions: string[];
  expect: OrchestratorReview;
}

interface Fixture101 {
  _source: string;
  sessions: Record<string, OrchestratorSession>;
  cases: FixtureCase[];
}

const FIXTURE: Fixture101 = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/orchestrator101_real.json'), 'utf8'),
) as Fixture101;

const findFixtureCase = (prefix: string): FixtureCase => {
  const found = FIXTURE.cases.find((c) => c.parent.startsWith(prefix));
  if (!found) {
    throw new Error(`В фикстуре orchestrator101_real.json не найден случай ${prefix}`);
  }
  return found;
};

function buildFixtureChildren(c: FixtureCase, ids: readonly string[] = c.sessions): Map<string, ChildLoad> {
  const map = new Map<string, ChildLoad>();
  for (const id of ids) {
    const sess = FIXTURE.sessions[id];
    if (!sess) {
      throw new Error(`В sessions фикстуры нет сессии ${id}`);
    }
    map.set(id, {
      status: 'ok',
      steps: sess.steps,
      subagents: sess.subagents,
    });
  }
  return map;
}

function makeFixtureReader(c: FixtureCase, dir = '/mem'): SessionReader {
  const allowed = new Set<string>([c.parent, ...c.sessions]);
  const prefix = `${dir.replace(/[/\\]+$/, '')}/`;
  const idFromPath = (p: string): string | null => {
    if (!p.startsWith(prefix) || !p.endsWith('.db')) {
      return null;
    }
    return p.slice(prefix.length, -3);
  };
  return {
    async fileExists(p: string): Promise<boolean> {
      const id = idFromPath(p);
      return id !== null && allowed.has(id) && Boolean(FIXTURE.sessions[id]);
    },
    async readSession(p: string): Promise<unknown> {
      const id = idFromPath(p);
      if (id === null || !allowed.has(id) || !FIXTURE.sessions[id]) {
        throw new Error(`ENOENT: ${p}`);
      }
      const sess = FIXTURE.sessions[id];
      return {
        cascade_id: sess.cascade_id,
        parent_cascade_id: null,
        steps: sess.steps,
        subagents: sess.subagents,
      };
    },
  };
}

const emptySubagents = (): SubagentLinks => ({
  subagents: [],
  problems: [],
  unlinked_reports: [],
});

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

const makeUserStep = (idx: number, prompt: string | null): DecodedStep =>
  makeStep(idx, { step_type: 'UserPrompt', user_prompt: prompt });

const makeCallStep = (idx: number, calls: ToolCallInfo[]): DecodedStep =>
  makeStep(idx, { step_type: 'ModelTurn', tool_calls: calls });

const makeResultStep = (idx: number, result: ToolResultInfo): DecodedStep =>
  makeStep(idx, { step_type: 'ToolResult', status: result.status, tool_result: result });

const makeLink = (over: Partial<SubagentLink> = {}): SubagentLink => ({
  conversation_id: 'sub-1111',
  call_step_idx: 2,
  result_step_idx: 3,
  call_id: 'call-sub-1',
  batch_index: 0,
  prompt: 'Выполни задачу.',
  role: 'Worker',
  type_name: 'self',
  model_requested: 'inherit',
  workspace: 'f:/repo',
  instructions: [],
  reports: [],
  kill_step_idx: null,
  child: {
    db_found: true,
    parent_cascade_id: 'parent-1',
    step_count: 4,
    last_step_idx: 3,
    models: ['model-x'],
    last_termination: 'STOP',
    error: null,
  },
  ...over,
});

const makeReport = (step_idx: number, content: string, title: string | null = null): ChildReport => ({
  step_idx,
  title,
  content,
});

const makeCheck = (over: Partial<SubagentCheck> = {}): SubagentCheck => ({
  conversation_id: 'sub-1',
  task: 'Task',
  instructions: [],
  facts: null,
  reports: [],
  signals: [],
  verdict: 'confirmed',
  ...over,
});

const makeParent = (over: Partial<OrchestratorSession> = {}): OrchestratorSession => ({
  cascade_id: 'orch-101a',
  steps: [makeUserStep(0, 'Основное задание оркестратора')],
  subagents: emptySubagents(),
  ...over,
});

const makeChildWithWrite = (
  filePath: string,
  reportText = 'Готово.',
  writeTool: 'write_file' | 'edit_file' = 'write_file',
): DecodedStep[] => [
  makeCallStep(1, [
    {
      call_id: 'cw-1',
      tool_name: writeTool,
      arguments:
        writeTool === 'write_file'
          ? { Path: filePath, Content: 'export const v = 42;\n' }
          : { Path: filePath, Target: 'a', Replacement: 'b' },
    },
  ]),
  makeResultStep(2, {
    call_id: 'cw-1',
    tool_name: writeTool,
    status: 3,
    text: 'OK',
    exit_code: null,
    file_range: null,
  }),
  makeCallStep(3, [
    {
      call_id: 'sm-1',
      tool_name: 'send_message',
      arguments: { Recipient: 'orch-101a', Message: reportText },
    },
  ]),
];

const validBlockReport = (payload: Record<string, unknown> = { files_changed: ['src/a.ts'] }): string =>
  `Отчёт готов.\n\`\`\`aoi-report\n${JSON.stringify(payload)}\n\`\`\``;

const brokenBlockReport = (body = '{not-json'): string =>
  `Отчёт готов. 10 passed\n\`\`\`aoi-report\n${body}\n\`\`\``;

beforeEach(() => {
  vi.mocked(summarizeSubagentChecks).mockClear();
  vi.mocked(subagentNeedsAttention).mockClear();
});

// ============================================================================
// §7.1. Реальная фикстура tests/fixtures/orchestrator101_real.json
// ============================================================================

describe('§7.1: реальная фикстура tests/fixtures/orchestrator101_real.json', () => {
  it('T1.0: фикстура содержит ровно 6 ожидаемых оркестраторов', () => {
    expect(FIXTURE.cases.map((c) => c.parent.slice(0, 8))).toEqual([
      'fbb4319e',
      '99115745',
      '7363ff4a',
      '27ab49d8',
      '16d2fec1',
      'd82a58f5',
    ]);
  });

  for (const c of FIXTURE.cases) {
    const shortId = c.parent.slice(0, 8);

    it(`T1.1 (${shortId}): buildOrchestratorReview совпадает с expect по значениям и порядку ключей`, () => {
      const parent = FIXTURE.sessions[c.parent];
      const children = buildFixtureChildren(c);
      const review = buildOrchestratorReview(parent, children);

      expect(review).toEqual(c.expect);
      expect(JSON.stringify(review)).toBe(JSON.stringify(c.expect));
    });

    it(`T1.2 (${shortId}): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке`, async () => {
      const parent = FIXTURE.sessions[c.parent];
      const children = buildFixtureChildren(c);
      const review = buildOrchestratorReview(parent, children);

      const reader = makeFixtureReader(c);
      const outcome = await checkAllSubagentsTool({ id: c.parent, max_chars: 20000 }, '/mem', reader);

      expect(outcome.ok).toBe(true);
      if (!outcome.ok) {
        return;
      }
      expect(outcome.payload.masked_secrets).toBe(0);
      expect(outcome.payload.truncated_strings).toBe(0);
      expect(outcome.payload.summary).toEqual(review.summary);
      expect(JSON.stringify(outcome.payload.summary)).toBe(JSON.stringify(review.summary));

      const mcpSubs = outcome.payload.subagents as Array<{ check: SubagentCheck | null }>;
      expect(mcpSubs.map((s) => s.check)).toEqual(review.subs.map((s) => s.check));
    });
  }
});

// ============================================================================
// §7.2. summarizeSubagentChecks и subagentNeedsAttention (§1)
// ============================================================================

describe('§7.2: summarizeSubagentChecks и subagentNeedsAttention (§1)', () => {
  it('T2.1: subagentNeedsAttention для null и каждого вердикта с сигналами и без', () => {
    expect(subagentNeedsAttention(null)).toBe(true);

    const attentionVerdicts: SubVerdict[] = [
      'contradicted',
      'unverified',
      'no_report',
      'no_child',
      'not_accepted',
    ];
    for (const verdict of attentionVerdicts) {
      expect(subagentNeedsAttention(makeCheck({ verdict, signals: [] }))).toBe(true);
    }

    expect(subagentNeedsAttention(makeCheck({ verdict: 'confirmed', signals: [] }))).toBe(false);
    expect(subagentNeedsAttention(makeCheck({ verdict: 'no_claims', signals: [] }))).toBe(false);

    const sampleSignal: SubSignal = {
      code: 'last_tests_failed',
      parent_step_idx: 10,
      child_step_idx: 4,
      detail: 'Последний прогон: 2 passed, 1 failed',
    };
    expect(subagentNeedsAttention(makeCheck({ verdict: 'confirmed', signals: [sampleSignal] }))).toBe(
      true,
    );
    expect(subagentNeedsAttention(makeCheck({ verdict: 'no_claims', signals: [sampleSignal] }))).toBe(
      true,
    );
  });

  it('T2.2: summarizeSubagentChecks([]) — нули и точный порядок ключей §1.2 (JSON.stringify)', () => {
    const summary = summarizeSubagentChecks([]);
    const expected: SubagentsSummary = {
      total: 0,
      needs_attention: 0,
      attention_ids: [],
      attention: [],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 0,
      by_signal: {
        no_child: 0,
        no_report: 0,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 0,
        tests_stale: 0,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    };

    expect(summary).toEqual(expected);
    expect(JSON.stringify(summary)).toBe(JSON.stringify(expected));
  });

  it('T2.3: ошибка чтения (check: null) — errors/needs_attention +1, не влияет на by_verdict/by_signal/with_signals, порядок ключей', () => {
    const entries: SubagentSummaryEntry[] = [
      { id: 'err-sub-1', role: 'Builder', check: null },
      { id: 'ok-sub-2', role: null, check: makeCheck({ conversation_id: 'ok-sub-2', verdict: 'confirmed' }) },
    ];
    const summary = summarizeSubagentChecks(entries);

    expect(summary.total).toBe(2);
    expect(summary.errors).toBe(1);
    expect(summary.needs_attention).toBe(1);
    expect(summary.with_signals).toBe(0);
    expect(summary.attention_ids).toEqual(['err-sub-1']);
    expect(summary.by_verdict.confirmed).toBe(1);
    expect(summary.by_verdict.no_child).toBe(0);
    expect(Object.values(summary.by_signal).every((n) => n === 0)).toBe(true);

    const expectedAttn = {
      id: 'err-sub-1',
      role: 'Builder',
      verdict: null,
      problem_claims: [],
      signals: [],
      error: true,
    };
    expect(summary.attention).toEqual([expectedAttn]);
    expect(JSON.stringify(summary.attention[0])).toBe(JSON.stringify(expectedAttn));
  });

  it('T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления', () => {
    const sig = (code: SubSignal['code'], detail: string): SubSignal => ({
      code,
      parent_step_idx: 12,
      child_step_idx: 3,
      detail,
    });
    const entries: SubagentSummaryEntry[] = [
      {
        id: 'sub-dup-1',
        role: 'QA',
        check: makeCheck({
          conversation_id: 'sub-dup-1',
          verdict: 'no_claims',
          signals: [
            sig('suspicious_code', 'first todo'),
            sig('repeat_loop', 'loop 1'),
            sig('suspicious_code', 'second todo'),
            sig('repeat_loop', 'loop 2'),
            sig('suspicious_code', 'third todo'),
          ],
        }),
      },
      {
        id: 'sub-dup-2',
        role: 'Dev',
        check: makeCheck({
          conversation_id: 'sub-dup-2',
          verdict: 'confirmed',
          signals: [sig('suspicious_code', 'another sub')],
        }),
      },
      {
        id: 'sub-clean',
        role: 'Clean',
        check: makeCheck({
          conversation_id: 'sub-clean',
          verdict: 'no_claims',
          signals: [],
        }),
      },
    ];

    const summary = summarizeSubagentChecks(entries);
    expect(summary.total).toBe(3);
    expect(summary.with_signals).toBe(2);
    expect(summary.needs_attention).toBe(2);
    expect(summary.attention_ids).toEqual(['sub-dup-1', 'sub-dup-2']);
    expect(summary.by_signal.suspicious_code).toBe(2);
    expect(summary.by_signal.repeat_loop).toBe(1);
    expect(summary.by_verdict.no_claims).toBe(2);
    expect(summary.by_verdict.confirmed).toBe(1);
    expect(summary.attention[0].signals).toEqual(['suspicious_code', 'repeat_loop']);
    expect(summary.attention[1].signals).toEqual(['suspicious_code']);
  });

  it('T2.5: problem_claims берёт только не-confirmed заявления из всех отчётов с шагами отчёта и точным порядком ключей', () => {
    const claimConfirmed: SubClaim = {
      kind: 'file_changed',
      text: 'src/ok.ts',
      status: 'confirmed',
      child_step_idx: 2,
      detail: 'Файл записан: шаги 2',
    };
    const claimContradicted: SubClaim = {
      kind: 'command',
      text: 'npm test: exit 0',
      status: 'contradicted',
      child_step_idx: 5,
      detail: 'Код выхода: 1',
    };
    const claimUnverified: SubClaim = {
      kind: 'commit',
      text: 'abcdef1',
      status: 'unverified',
      child_step_idx: null,
      detail: 'Хеш есть в выводе команд',
    };

    const entries: SubagentSummaryEntry[] = [
      {
        id: 'sub-multi',
        role: 'Builder',
        check: makeCheck({
          conversation_id: 'sub-multi',
          verdict: 'contradicted',
          signals: [],
          reports: [
            {
              parent_step_idx: 15,
              child_step_idx: 6,
              content: 'r1',
              claims: [claimConfirmed, claimContradicted],
            },
            {
              parent_step_idx: 28,
              child_step_idx: null,
              content: 'r2',
              claims: [claimUnverified, claimConfirmed],
            },
          ],
        }),
      },
    ];

    const summary = summarizeSubagentChecks(entries);
    expect(summary.needs_attention).toBe(1);
    const expectedAttn = {
      id: 'sub-multi',
      role: 'Builder',
      verdict: 'contradicted',
      problem_claims: [
        {
          kind: 'command',
          text: 'npm test: exit 0',
          status: 'contradicted',
          detail: 'Код выхода: 1',
          child_step_idx: 5,
          report_parent_step_idx: 15,
          report_child_step_idx: 6,
        },
        {
          kind: 'commit',
          text: 'abcdef1',
          status: 'unverified',
          detail: 'Хеш есть в выводе команд',
          child_step_idx: null,
          report_parent_step_idx: 28,
          report_child_step_idx: null,
        },
      ],
      signals: [],
      error: false,
    };
    expect(summary.attention).toEqual([expectedAttn]);
    expect(JSON.stringify(summary.attention[0])).toBe(JSON.stringify(expectedAttn));
  });

  it('T2.6: все семь вердиктов в одном списке считаются в by_verdict и attention корректно', () => {
    const verdicts: SubVerdict[] = [
      'confirmed',
      'contradicted',
      'unverified',
      'no_claims',
      'no_report',
      'no_child',
      'not_accepted',
    ];
    const entries: SubagentSummaryEntry[] = verdicts.map((v, i) => ({
      id: `v-${i}-${v}`,
      role: `R-${v}`,
      check: makeCheck({ conversation_id: `v-${i}-${v}`, verdict: v, signals: [] }),
    }));
    const summary = summarizeSubagentChecks(entries);
    expect(summary.total).toBe(7);
    expect(summary.errors).toBe(0);
    expect(summary.with_signals).toBe(0);
    expect(summary.needs_attention).toBe(5);
    expect(summary.attention_ids).toEqual([
      'v-1-contradicted',
      'v-2-unverified',
      'v-4-no_report',
      'v-5-no_child',
      'v-6-not_accepted',
    ]);
    for (const v of verdicts) {
      expect(summary.by_verdict[v]).toBe(1);
    }
  });
});

// ============================================================================
// §7.3. MCP: checkAllSubagentsTool делегирует подсчёт в summarizeSubagentChecks
// ============================================================================

describe('§7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3)', () => {
  it('T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения', async () => {
    const subOkLink = makeLink({
      conversation_id: 'mcp-sub-ok',
      role: 'Builder',
      reports: [makeReport(10, validBlockReport({ files_changed: ['f:/repo/a.ts'] }))],
    });
    const subErrLink = makeLink({
      conversation_id: 'mcp-sub-err',
      role: 'BrokenDB',
      call_step_idx: 4,
      reports: [],
    });
    const subMissingLink = makeLink({
      conversation_id: 'mcp-sub-missing',
      role: null,
      call_step_idx: 6,
      reports: [makeReport(14, 'Готово.')],
    });

    const parentSession = {
      cascade_id: 'mcp-parent-1',
      parent_cascade_id: null,
      steps: [],
      subagents: {
        subagents: [subOkLink, subErrLink, subMissingLink],
        problems: [],
        unlinked_reports: [],
      },
    };
    const okChildSession = {
      cascade_id: 'mcp-sub-ok',
      parent_cascade_id: 'mcp-parent-1',
      steps: makeChildWithWrite('f:/repo/a.ts', subOkLink.reports[0].content),
      subagents: emptySubagents(),
    };

    const reader: SessionReader = {
      async fileExists(p: string): Promise<boolean> {
        return p.endsWith('/mcp-parent-1.db') || p.endsWith('/mcp-sub-ok.db') || p.endsWith('/mcp-sub-err.db');
      },
      async readSession(p: string): Promise<unknown> {
        if (p.endsWith('/mcp-parent-1.db')) return parentSession;
        if (p.endsWith('/mcp-sub-ok.db')) return okChildSession;
        if (p.endsWith('/mcp-sub-err.db')) throw new Error('disk read fault 101a');
        throw new Error(`unexpected path: ${p}`);
      },
    };

    const spy = vi.mocked(summarizeSubagentChecks);
    spy.mockClear();

    const outcome = await checkAllSubagentsTool({ id: 'mcp-parent-1', max_chars: 20000 }, '/mem', reader);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(spy).toHaveBeenCalledTimes(1);
    const passedEntries = spy.mock.calls[0][0];
    expect(passedEntries.map((e) => ({ id: e.id, role: e.role }))).toEqual([
      { id: 'mcp-sub-ok', role: 'Builder' },
      { id: 'mcp-sub-err', role: 'BrokenDB' },
      { id: 'mcp-sub-missing', role: null },
    ]);
    expect(passedEntries[0].check?.verdict).toBe('confirmed');
    expect(passedEntries[1].check).toBeNull();
    expect(passedEntries[2].check?.verdict).toBe('no_child');

    const summary = outcome.payload.summary as SubagentsSummary;
    expect(summary.total).toBe(3);
    expect(summary.errors).toBe(1);
    expect(summary.needs_attention).toBe(2);
    expect(summary.attention_ids).toEqual(['mcp-sub-err', 'mcp-sub-missing']);
    expect(summary.attention[0]).toEqual({
      id: 'mcp-sub-err',
      role: 'BrokenDB',
      verdict: null,
      problem_claims: [],
      signals: [],
      error: true,
    });
  });

  it('T3.2: checkAllSubagentsTool возвращает именно результат summarizeSubagentChecks (sentinel-проверка)', async () => {
    const c = findFixtureCase('d82a58f5');
    const reader = makeFixtureReader(c);
    const sentinelSummary: SubagentsSummary = {
      total: 777,
      needs_attention: 1,
      attention_ids: ['sentinel-nonce-101a'],
      attention: [],
      by_verdict: {
        confirmed: 0,
        contradicted: 0,
        unverified: 0,
        no_claims: 0,
        no_report: 0,
        no_child: 0,
        not_accepted: 0,
      },
      with_signals: 0,
      by_signal: {
        no_child: 0,
        no_report: 0,
        killed: 0,
        report_not_in_child: 0,
        work_after_report: 0,
        last_tests_failed: 0,
        tests_stale: 0,
        repeat_loop: 0,
        no_actions: 0,
        suspicious_code: 0,
        no_report_block: 0,
        bad_report_block: 0,
      },
      errors: 0,
    };

    const spy = vi.mocked(summarizeSubagentChecks);
    spy.mockClear();
    spy.mockReturnValueOnce(sentinelSummary);

    const outcome = await checkAllSubagentsTool({ id: c.parent, max_chars: 20000 }, '/mem', reader);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(spy).toHaveBeenCalledTimes(1);
    expect(outcome.payload.summary).toEqual(sentinelSummary);
  });

  it('T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect', async () => {
    const c = findFixtureCase('99115745');
    const reader = makeFixtureReader(c);
    const spy = vi.mocked(summarizeSubagentChecks);
    spy.mockClear();

    const outcome = await checkAllSubagentsTool({ id: c.parent, max_chars: 20000 }, '/mem', reader);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].map((e) => e.id)).toEqual(
      FIXTURE.sessions[c.parent].subagents.subagents.map((s) => s.conversation_id),
    );
    expect(outcome.payload.summary).toEqual(c.expect.summary);
    expect(JSON.stringify(outcome.payload.summary)).toBe(JSON.stringify(c.expect.summary));
  });
});

// ============================================================================
// §7.4. reportClaimSources (§2)
// ============================================================================

describe('§7.4: reportClaimSources (§2)', () => {
  const linkInput = (
    prompt: string | null,
    reports: Array<{ step_idx: number; title: string | null; content: string }>,
  ): SubagentLinkInput => ({
    conversation_id: 'sub-rcs',
    prompt,
    workspace: 'f:/repo',
    instructions: [],
    reports,
    kill_step_idx: null,
  });

  it('T4.1: без отчётов возвращает [] (с контрактом и без контракта)', () => {
    expect(reportClaimSources(linkInput('Обычное задание', []))).toEqual([]);
    expect(reportClaimSources(linkInput('Верни блок aoi-report', []))).toEqual([]);
    expect(reportClaimSources(linkInput(null, []))).toEqual([]);
  });

  it('T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none)', () => {
    // block: корректный блок (в том числе пустой {}, и с контрактом, и без)
    expect(reportClaimSources(linkInput('Верни aoi-report', [makeReport(5, validBlockReport())]))).toEqual([
      'block',
    ]);
    expect(reportClaimSources(linkInput('Без контракта', [makeReport(5, validBlockReport({}))]))).toEqual([
      'block',
    ]);

    // bad_block: битый JSON, неизвестное поле, два блока (даже без контракта и с текстом "10 passed")
    expect(reportClaimSources(linkInput('Верни aoi-report', [makeReport(5, brokenBlockReport('{bad'))]))).toEqual([
      'bad_block',
    ]);
    expect(
      reportClaimSources(linkInput(null, [makeReport(5, brokenBlockReport('{"unknown_key":[]}'))])),
    ).toEqual(['bad_block']);
    const twoBlocks = `${validBlockReport({})}\n${validBlockReport({})}`;
    expect(reportClaimSources(linkInput('Верни aoi-report', [makeReport(5, twoBlocks)]))).toEqual([
      'bad_block',
    ]);

    // no_block: контракт в prompt есть, блока нет (даже если в тексте "10 passed")
    expect(
      reportClaimSources(linkInput('Обязателен блок aoi-report', [makeReport(5, 'Прошло 10 passed')])),
    ).toEqual(['no_block']);
    expect(
      reportClaimSources(linkInput('Обязателен блок aoi-report', [makeReport(5, 'Всё готово')])),
    ).toEqual(['no_block']);

    // text: контракта нет, в тексте есть заявления
    expect(reportClaimSources(linkInput(null, [makeReport(5, 'Итог: 12 tests passed')]))).toEqual(['text']);
    expect(
      reportClaimSources(linkInput('Сделай задачу', [makeReport(5, 'Сделан коммит a1b2c3d')])),
    ).toEqual(['text']);

    // none: контракта нет, в тексте нет заявлений (включая заявления только внутри fenced-кода)
    expect(reportClaimSources(linkInput('Сделай задачу', [makeReport(5, 'Работа завершена.')]))).toEqual([
      'none',
    ]);
    expect(
      reportClaimSources(linkInput(null, [makeReport(5, 'Пример вывода:\n```\n42 tests passed\n```')])),
    ).toEqual(['none']);
  });

  it('T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без)', () => {
    const reports = [
      makeReport(10, validBlockReport()),
      makeReport(20, brokenBlockReport()),
      makeReport(30, 'Итог: 7 passed'),
      makeReport(40, 'Просто текст без заявлений'),
    ];
    expect(reportClaimSources(linkInput('Без контракта', reports))).toEqual([
      'block',
      'bad_block',
      'text',
      'none',
    ]);
    expect(reportClaimSources(linkInput('Нужен блок aoi-report', reports))).toEqual([
      'block',
      'bad_block',
      'no_block',
      'no_block',
    ]);
  });
});

// ============================================================================
// §7.5. neededDelegateIds (§3)
// ============================================================================

describe('§7.5: neededDelegateIds (§3)', () => {
  it('T5.1: на реальной фикстуре 16d2fec1 возвращает id сабов посредников по порядку', () => {
    const c = findFixtureCase('16d2fec1');
    const parent = FIXTURE.sessions[c.parent];
    const directIds = parent.subagents.subagents.map((s) => s.conversation_id);
    const directOnly = buildFixtureChildren(c, directIds);

    expect(neededDelegateIds(parent, directOnly)).toEqual([
      'ba65fa89-59fc-4241-99d3-268fbebefd6f',
      '8a46eebf-2c82-40fc-966b-e5e35efd6f76',
    ]);
  });

  it('T5.2: порядок, без повторов (первое появление), пропуск error/not_found/отсутствующих и нестроковых conversation_id', () => {
    const parent = makeParent({
      subagents: {
        subagents: [
          makeLink({ conversation_id: 'med-ok-1' }),
          makeLink({ conversation_id: 'med-err' }),
          makeLink({ conversation_id: 'med-not-found' }),
          makeLink({ conversation_id: 'med-absent' }),
          makeLink({ conversation_id: 'med-ok-2' }),
        ],
        problems: [],
        unlinked_reports: [],
      },
    });

    const badLink = { ...makeLink(), conversation_id: null as unknown as string };
    const numLink = { ...makeLink(), conversation_id: 42 as unknown as string };

    const children = new Map<string, ChildLoad>([
      [
        'med-ok-1',
        {
          status: 'ok',
          steps: [],
          subagents: {
            subagents: [
              makeLink({ conversation_id: 'del-b' }),
              badLink,
              makeLink({ conversation_id: 'del-a' }),
              makeLink({ conversation_id: 'del-b' }),
            ],
            problems: [],
            unlinked_reports: [],
          },
        },
      ],
      ['med-err', { status: 'error', message: 'read failed' }],
      ['med-not-found', { status: 'not_found' }],
      [
        'med-ok-2',
        {
          status: 'ok',
          steps: [],
          subagents: {
            subagents: [
              makeLink({ conversation_id: 'del-c' }),
              makeLink({ conversation_id: 'del-a' }),
              numLink,
              makeLink({ conversation_id: 'del-d' }),
            ],
            problems: [],
            unlinked_reports: [],
          },
        },
      ],
    ]);

    expect(neededDelegateIds(parent, children)).toEqual(['del-b', 'del-a', 'del-c', 'del-d']);
    expect(neededDelegateIds(makeParent(), new Map())).toEqual([]);
  });
});

// ============================================================================
// §7.6. Сабы ReviewSub в buildOrchestratorReview (§4.2)
// ============================================================================

describe('§7.6: сабы ReviewSub в buildOrchestratorReview (§4.2)', () => {
  it('T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent', () => {
    const linkLoaded = makeLink({
      conversation_id: 'sub-loaded',
      role: 'Loaded',
      call_step_idx: 2,
      reports: [makeReport(10, validBlockReport({ files_changed: ['f:/repo/one.ts'] }))],
    });
    const linkNotFoundExplicit = makeLink({
      conversation_id: 'sub-nf-explicit',
      role: 'MissingExplicit',
      call_step_idx: 4,
      reports: [makeReport(12, 'Сделано.')],
    });
    const linkNotFoundAbsent = makeLink({
      conversation_id: 'sub-nf-absent',
      role: 'MissingAbsent',
      call_step_idx: 6,
      reports: [makeReport(14, 'Сделано.')],
    });
    const linkError = makeLink({
      conversation_id: 'sub-err',
      role: 'Corrupt',
      call_step_idx: 8,
      reports: [makeReport(16, 'Сделано.')],
    });

    const loadedSteps = makeChildWithWrite('f:/repo/one.ts', linkLoaded.reports[0].content);
    const parent = makeParent({
      subagents: {
        subagents: [linkLoaded, linkNotFoundExplicit, linkNotFoundAbsent, linkError],
        problems: [{ step_idx: 9, code: 'no_ids' }],
        unlinked_reports: [{ step_idx: 18, sender: 'ghost', title: 'Orphan' }],
      },
    });
    const children = new Map<string, ChildLoad>([
      ['sub-loaded', { status: 'ok', steps: loadedSteps, subagents: emptySubagents() }],
      ['sub-nf-explicit', { status: 'not_found' }],
      ['sub-err', { status: 'error', message: 'SQLITE_CORRUPT: page 7' }],
    ]);

    const review = buildOrchestratorReview(parent, children);

    expect(review.problems).toEqual(parent.subagents.problems);
    expect(review.unlinked_reports).toEqual(parent.subagents.unlinked_reports);
    expect(review.subs).toHaveLength(4);

    // loaded
    expect(review.subs[0].state).toBe('loaded');
    expect(review.subs[0].error).toBeNull();
    expect(review.subs[0].check).toEqual(checkSubagent(linkLoaded, loadedSteps, []));
    expect(review.subs[0].needs_attention).toBe(false);
    expect(review.subs[0].report_sources).toEqual(['block']);

    // explicit not_found
    expect(review.subs[1].state).toBe('not_found');
    expect(review.subs[1].error).toBeNull();
    expect(review.subs[1].check).toEqual(checkSubagent(linkNotFoundExplicit, null, []));
    expect(review.subs[1].needs_attention).toBe(true);
    expect(review.subs[1].orchestrator_read_files).toEqual([]);

    // absent from children === not_found
    expect(review.subs[2].state).toBe('not_found');
    expect(review.subs[2].error).toBeNull();
    expect(review.subs[2].check).toEqual(checkSubagent(linkNotFoundAbsent, null, []));
    expect(review.subs[2].needs_attention).toBe(true);
    expect(review.subs[2].orchestrator_read_files).toEqual([]);

    // error
    expect(review.subs[3].state).toBe('error');
    expect(review.subs[3].error).toBe('SQLITE_CORRUPT: page 7');
    expect(review.subs[3].check).toBeNull();
    expect(review.subs[3].needs_attention).toBe(true);
    expect(review.subs[3].orchestrator_read_files).toEqual([]);

    expect(review.summary.errors).toBe(1);
    expect(review.summary.by_verdict.confirmed).toBe(1);
    expect(review.summary.by_verdict.no_child).toBe(2);
    expect(review.summary.needs_attention).toBe(3);
  });

  it('T6.2: сабы посредников из children влияют на check (случай 16d2fec1 с ними и без них — разные check)', () => {
    const c = findFixtureCase('16d2fec1');
    const parent = FIXTURE.sessions[c.parent];
    const directIds = parent.subagents.subagents.map((s) => s.conversation_id);

    const withDelegates = buildOrchestratorReview(parent, buildFixtureChildren(c));
    const withoutDelegates = buildOrchestratorReview(parent, buildFixtureChildren(c, directIds));

    expect(withDelegates.subs[0].check?.verdict).toBe('confirmed');
    expect(withDelegates.subs[1].check?.verdict).toBe('contradicted');
    expect(withoutDelegates.subs[0].check).not.toEqual(withDelegates.subs[0].check);
    expect(withoutDelegates.subs[1].check).not.toEqual(withDelegates.subs[1].check);
    expect(withoutDelegates.subs[0].check?.verdict).toBe('unverified');
    expect(withoutDelegates.subs[1].check?.verdict).toBe('unverified');
  });

  it('T6.2b: невалидные связи посредников (нестроковый id, нецелый call_step_idx, нет ok в children) пропускаются', () => {
    const reportText = validBlockReport({ files_changed: ['f:/repo/delegated.ts'] });
    const mediatorLink = makeLink({
      conversation_id: 'med-1',
      prompt: 'Нужен aoi-report',
      reports: [makeReport(20, reportText)],
    });
    const mediatorSteps: DecodedStep[] = [
      makeCallStep(1, [{ call_id: 'inv-1', tool_name: 'invoke_subagent', arguments: {} }]),
      makeCallStep(5, [
        { call_id: 'sm-med', tool_name: 'send_message', arguments: { Recipient: 'orch-101a', Message: reportText } },
      ]),
    ];
    const delegateSteps = makeChildWithWrite('f:/repo/delegated.ts', 'delegate done');

    const badIdLink = { ...makeLink({ call_step_idx: 1 }), conversation_id: null as unknown as string };
    const floatStepLink = makeLink({ conversation_id: 'del-float', call_step_idx: 1.5 });
    const missingDelLink = makeLink({ conversation_id: 'del-missing', call_step_idx: 1 });
    const validDelLink = makeLink({ conversation_id: 'del-ok', call_step_idx: 1, workspace: 'f:/repo' });

    const parent = makeParent({
      subagents: { subagents: [mediatorLink], problems: [], unlinked_reports: [] },
    });
    const children = new Map<string, ChildLoad>([
      [
        'med-1',
        {
          status: 'ok',
          steps: mediatorSteps,
          subagents: {
            subagents: [badIdLink, floatStepLink, missingDelLink, validDelLink],
            problems: [],
            unlinked_reports: [],
          },
        },
      ],
      ['del-float', { status: 'ok', steps: delegateSteps, subagents: emptySubagents() }],
      ['del-ok', { status: 'ok', steps: delegateSteps, subagents: emptySubagents() }],
    ]);

    const review = buildOrchestratorReview(parent, children);
    expect(review.subs[0].check).toEqual(
      checkSubagent(mediatorLink, mediatorSteps, [
        { conversation_id: 'del-ok', call_step_idx: 1, workspace: 'f:/repo', steps: delegateSteps },
      ]),
    );
    expect(review.subs[0].check?.verdict).toBe('confirmed');
  });

  it('T6.3: last_report_step_idx при отчётах не по порядку и при отсутствии отчётов', () => {
    const linkUnsorted = makeLink({
      conversation_id: 'sub-unsorted-rep',
      reports: [makeReport(30, 'r1'), makeReport(52, 'r3'), makeReport(41, 'r2')],
    });
    const linkNoReports = makeLink({
      conversation_id: 'sub-empty-rep',
      reports: [],
    });
    const parent = makeParent({
      subagents: { subagents: [linkUnsorted, linkNoReports], problems: [], unlinked_reports: [] },
    });
    const review = buildOrchestratorReview(parent, new Map());

    expect(review.subs[0].last_report_step_idx).toBe(52);
    expect(review.subs[1].last_report_step_idx).toBeNull();
  });

  it('T6.4: aoi_checked_after_last_report — положительные и каждое отрицательное условие отдельно', () => {
    const makeAoiSteps = (
      callStepIdx: number,
      tool: string,
      argsObj: Record<string, unknown>,
      resultStatus: number | null,
    ): DecodedStep[] => {
      const steps: DecodedStep[] = [
        makeUserStep(0, 'Task'),
        makeCallStep(callStepIdx, [
          {
            call_id: `aoi-${callStepIdx}`,
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: tool, Arguments: argsObj },
          },
        ]),
      ];
      if (resultStatus !== null) {
        steps.push(
          makeResultStep(callStepIdx + 1, {
            call_id: `aoi-${callStepIdx}`,
            tool_name: 'call_mcp_tool',
            status: resultStatus,
            text: '{}',
            exit_code: null,
            file_range: null,
          }),
        );
      }
      return steps;
    };

    const sub = makeLink({
      conversation_id: 'sub-target',
      call_step_idx: 2,
      reports: [makeReport(10, 'r1'), makeReport(20, 'r2')],
    });

    // Положительные: check_subagent, check_all_subagents, get_steps с result='ok' и step_idx > 20
    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(21, 'check_subagent', { id: 'sub-target' }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(true);

    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(21, 'check_all_subagents', { id: 'orch-101a' }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(true);

    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(21, 'get_steps', { id: 'sub-target', from: 0, to: 10 }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(true);

    // Отрицательное 1: result='error' (status 6 и 7)
    for (const errStatus of [6, 7]) {
      expect(
        buildOrchestratorReview(
          makeParent({
            steps: makeAoiSteps(25, 'check_subagent', { id: 'sub-target' }, errStatus),
            subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
          }),
          new Map(),
        ).subs[0].aoi_checked_after_last_report,
      ).toBe(false);
    }

    // Отрицательное 2: result='missing'
    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(25, 'check_subagent', { id: 'sub-target' }, null),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(false);

    // Отрицательное 3: другой tool (list_subagents и audit_session, даже когда sub_ids содержит id!)
    const listReview = buildOrchestratorReview(
      makeParent({
        steps: makeAoiSteps(25, 'list_subagents', { id: 'orch-101a' }, 3),
        subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
      }),
      new Map(),
    );
    expect(listReview.events[0].kind === 'aoi' && listReview.events[0].sub_ids).toEqual(['sub-target']);
    expect(listReview.subs[0].aoi_checked_after_last_report).toBe(false);

    const auditReview = buildOrchestratorReview(
      makeParent({
        steps: makeAoiSteps(25, 'audit_session', { path: 'f:/db/sub-target.db' }, 3),
        subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
      }),
      new Map(),
    );
    expect(auditReview.events[0].kind === 'aoi' && auditReview.events[0].sub_ids).toEqual(['sub-target']);
    expect(auditReview.subs[0].aoi_checked_after_last_report).toBe(false);

    // Отрицательное 4: step_idx === last_report_step_idx (строгое >) и step_idx < last_report_step_idx
    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(20, 'check_subagent', { id: 'sub-target' }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(false);

    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(15, 'check_subagent', { id: 'sub-target' }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(false);

    // Отрицательное 5: другой саб в sub_ids
    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(25, 'check_subagent', { id: 'other-sub' }, 3),
          subagents: { subagents: [sub], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(false);

    // Отрицательное 6: у саба нет отчётов (last_report_step_idx === null)
    const subNoReports = makeLink({ conversation_id: 'sub-target', call_step_idx: 2, reports: [] });
    expect(
      buildOrchestratorReview(
        makeParent({
          steps: makeAoiSteps(25, 'check_subagent', { id: 'sub-target' }, 3),
          subagents: { subagents: [subNoReports], problems: [], unlinked_reports: [] },
        }),
        new Map(),
      ).subs[0].aoi_checked_after_last_report,
    ).toBe(false);
  });

  it('T6.5: orchestrator_read_files — после запуска, только удачные, нормализация (слэши/регистр/file:// и file:///), view_file AbsolutePath, самое раннее чтение', () => {
    const link = makeLink({
      conversation_id: 'sub-writer',
      call_step_idx: 10,
      reports: [makeReport(30, 'Записал 4 файла.')],
    });

    const childSteps: DecodedStep[] = [
      makeCallStep(1, [
        { call_id: 'w1', tool_name: 'write_file', arguments: { Path: 'F:\\Repo\\Src\\Alpha.ts', Content: '1' } },
        { call_id: 'w2', tool_name: 'write_file', arguments: { Path: 'f:/Repo/Src/Beta.ts', Content: '2' } },
        { call_id: 'w3', tool_name: 'write_file', arguments: { Path: 'f:/Repo/Src/Gamma.ts', Content: '3' } },
        { call_id: 'w4', tool_name: 'write_file', arguments: { Path: 'f:/Repo/Src/Unread.ts', Content: '4' } },
      ]),
      makeResultStep(2, { call_id: 'w1', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null }),
      makeResultStep(3, { call_id: 'w2', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null }),
      makeResultStep(4, { call_id: 'w3', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null }),
      makeResultStep(5, { call_id: 'w4', tool_name: 'write_file', status: 3, text: 'ok', exit_code: null, file_range: null }),
      makeCallStep(6, [{ call_id: 'sm', tool_name: 'send_message', arguments: { Message: 'Записал 4 файла.' } }]),
    ];

    const parentSteps: DecodedStep[] = [
      makeUserStep(0, 'Task'),
      // Чтение ДО запуска саба (шаг 5 < 10) и НА шаге запуска (10 === 10) — не считаются
      makeCallStep(5, [{ call_id: 'r-pre', tool_name: 'read_file', arguments: { Path: 'f:/Repo/Src/Alpha.ts' } }]),
      makeResultStep(6, { call_id: 'r-pre', tool_name: 'read_file', status: 3, text: '1', exit_code: null, file_range: null }),
      makeCallStep(10, [{ call_id: 'r-eq', tool_name: 'read_file', arguments: { Path: 'f:/Repo/Src/Unread.ts' } }]),
      makeResultStep(11, { call_id: 'r-eq', tool_name: 'read_file', status: 3, text: '4', exit_code: null, file_range: null }),
      // Неудачные чтения после запуска (status 6, status 7 и без результата) — не считаются
      makeCallStep(12, [
        { call_id: 'r-f6', tool_name: 'read_file', arguments: { Path: 'f:/Repo/Src/Alpha.ts' } },
        { call_id: 'r-f7', tool_name: 'view_file', arguments: { AbsolutePath: 'f:/Repo/Src/Beta.ts' } },
        { call_id: 'r-miss', tool_name: 'read_file', arguments: { Path: 'f:/Repo/Src/Unread.ts' } },
      ]),
      makeResultStep(13, { call_id: 'r-f6', tool_name: 'read_file', status: 6, text: 'err', exit_code: null, file_range: null }),
      makeResultStep(14, { call_id: 'r-f7', tool_name: 'view_file', status: 7, text: 'err', exit_code: null, file_range: null }),
      // Удачное чтение Alpha через file:/// + обратные слэши + другой регистр (шаг вызова 22, результат 23)
      makeCallStep(22, [{ call_id: 'r-a1', tool_name: 'read_file', arguments: { Path: 'FILE:///F:\\REPO\\SRC\\ALPHA.TS' } }]),
      makeResultStep(23, { call_id: 'r-a1', tool_name: 'read_file', status: 3, text: '1', exit_code: null, file_range: null }),
      // Повторное чтение Alpha на шаге 35 — должно остаться самое раннее (22)
      makeCallStep(35, [{ call_id: 'r-a2', tool_name: 'read_file', arguments: { Path: 'f:/Repo/Src/Alpha.ts' } }]),
      makeResultStep(36, { call_id: 'r-a2', tool_name: 'read_file', status: 3, text: '1', exit_code: null, file_range: null }),
      // Удачное чтение Beta через view_file с AbsolutePath и префиксом file:// (шаг 25)
      makeCallStep(25, [{ call_id: 'r-b1', tool_name: 'view_file', arguments: { AbsolutePath: 'file://F:\\repo\\src\\beta.ts' } }]),
      makeResultStep(26, { call_id: 'r-b1', tool_name: 'view_file', status: 3, text: '2', exit_code: null, file_range: null }),
      // Удачное чтение Gamma: пустой Path -> fallback на AbsolutePath (шаг 28)
      makeCallStep(28, [
        { call_id: 'r-g1', tool_name: 'read_file', arguments: { Path: '', AbsolutePath: 'F:\\REPO\\Src\\gamma.ts' } },
      ]),
      makeResultStep(29, { call_id: 'r-g1', tool_name: 'read_file', status: 3, text: '3', exit_code: null, file_range: null }),
    ];

    const review = buildOrchestratorReview(
      makeParent({ steps: parentSteps, subagents: { subagents: [link], problems: [], unlinked_reports: [] } }),
      new Map([['sub-writer', { status: 'ok', steps: childSteps, subagents: emptySubagents() }]]),
    );

    expect(review.subs[0].orchestrator_read_files).toEqual([
      { path: 'f:/Repo/Src/Alpha.ts', step_idx: 22 },
      { path: 'f:/Repo/Src/Beta.ts', step_idx: 25 },
      { path: 'f:/Repo/Src/Gamma.ts', step_idx: 28 },
    ]);
  });
});

// ============================================================================
// §7.7. События events в buildOrchestratorReview (§4.3)
// ============================================================================

describe('§7.7: события events в buildOrchestratorReview (§4.3)', () => {
  it('T7.1: события user — все UserPrompt, кроме первого (включая user_prompt: null → "")', () => {
    const parent = makeParent({
      steps: [
        makeUserStep(20, null),
        makeUserStep(10, 'Второе уточнение'),
        makeUserStep(1, 'Первое задание'),
      ],
    });
    const review = buildOrchestratorReview(parent, new Map());

    expect(review.task).toBe('Первое задание');
    expect(review.events).toEqual([
      { kind: 'user', step_idx: 10, text: 'Второе уточнение' },
      { kind: 'user', step_idx: 20, text: '' },
    ]);
  });

  it('T7.2: aoi — регистр ServerName, Arguments (объект / JSON-строка / битый JSON / массив / примитив), from/to целые vs нецелые', () => {
    const parent = makeParent({
      steps: [
        makeUserStep(0, 'Task'),
        makeCallStep(5, [
          {
            call_id: 'a1',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'AOI',
              ToolName: 'get_steps',
              Arguments: '{"id":"sub-1","path":"C:/x/sub-1.db","from":0,"to":15}',
            },
          },
          {
            call_id: 'a2',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'Aoi',
              ToolName: 'get_steps',
              Arguments: '{broken-json',
            },
          },
          {
            call_id: 'a3',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'aoi',
              ToolName: 'get_steps',
              Arguments: '[1,2,3]',
            },
          },
          {
            call_id: 'a4',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'aoi',
              ToolName: 123,
              Arguments: { id: 99, path: false, from: 1.5, to: '20' },
            },
          },
          {
            call_id: 'a5',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'aoi',
              ToolName: 'check_subagent',
              Arguments: ['not-an-object'],
            },
          },
        ]),
        makeResultStep(6, { call_id: 'a1', tool_name: 'call_mcp_tool', status: 3, text: 'ok', exit_code: null, file_range: null }),
        makeResultStep(7, { call_id: 'a2', tool_name: 'call_mcp_tool', status: 3, text: 'ok', exit_code: null, file_range: null }),
        makeResultStep(8, { call_id: 'a3', tool_name: 'call_mcp_tool', status: 3, text: 'ok', exit_code: null, file_range: null }),
        makeResultStep(9, { call_id: 'a4', tool_name: 'call_mcp_tool', status: 3, text: 'ok', exit_code: null, file_range: null }),
        makeResultStep(10, { call_id: 'a5', tool_name: 'call_mcp_tool', status: 3, text: 'ok', exit_code: null, file_range: null }),
      ],
      subagents: {
        subagents: [makeLink({ conversation_id: 'sub-1', call_step_idx: 2 })],
        problems: [],
        unlinked_reports: [],
      },
    });

    const review = buildOrchestratorReview(parent, new Map());
    expect(review.events).toEqual([
      {
        kind: 'aoi',
        step_idx: 5,
        tool: 'get_steps',
        target_id: 'sub-1',
        target_path: 'C:/x/sub-1.db',
        from: 0,
        to: 15,
        sub_ids: ['sub-1'],
        result: 'ok',
        result_step_idx: 6,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 5,
        tool: 'get_steps',
        target_id: null,
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 7,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 5,
        tool: 'get_steps',
        target_id: null,
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 8,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 5,
        tool: '',
        target_id: null,
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 9,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 5,
        tool: 'check_subagent',
        target_id: null,
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 10,
        saved_to: null,
        saved_read_step_idx: null,
      },
    ]);
  });

  it('T7.3: aoi sub_ids — все три правила (target_id, target_path без регистра, check_all_subagents/list_subagents с call_step_idx < шага, чужой id → [])', () => {
    const parent = makeParent({
      cascade_id: 'orch-main',
      subagents: {
        subagents: [
          makeLink({ conversation_id: 'sub-early', call_step_idx: 5 }),
          makeLink({ conversation_id: 'sub-same-step', call_step_idx: 20 }),
          makeLink({ conversation_id: 'sub-late', call_step_idx: 25 }),
        ],
        problems: [],
        unlinked_reports: [],
      },
      steps: [
        makeUserStep(0, 'Task'),
        makeCallStep(20, [
          // 1) exact target_id
          {
            call_id: 's1',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 'sub-late' } },
          },
          // 2) target_path case-insensitive contains conversation_id
          {
            call_id: 's2',
            tool_name: 'call_mcp_tool',
            arguments: {
              ServerName: 'aoi',
              ToolName: 'audit_session',
              Arguments: { path: 'F:\\Sessions\\SUB-EARLY.db' },
            },
          },
          // 3a) check_all_subagents по id оркестратора: входит только sub-early (5 < 20), sub-same-step (20) и sub-late (25) не входят
          {
            call_id: 's3',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_all_subagents', Arguments: { id: 'orch-main' } },
          },
          // 3b) list_subagents по id оркестратора: то же правило
          {
            call_id: 's4',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'list_subagents', Arguments: { id: 'orch-main' } },
          },
          // 3c) check_all_subagents по чужому id → []
          {
            call_id: 's5',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_all_subagents', Arguments: { id: 'foreign-orch' } },
          },
          // 3d) check_subagent по id оркестратора (не check_all_subagents/list_subagents) → []
          {
            call_id: 's6',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 'orch-main' } },
          },
        ]),
      ],
    });

    const review = buildOrchestratorReview(parent, new Map());
    const aoiEvents = review.events.filter((e) => e.kind === 'aoi');
    expect(aoiEvents.map((e) => e.sub_ids)).toEqual([
      ['sub-late'],
      ['sub-early'],
      ['sub-early'],
      ['sub-early'],
      [],
      [],
    ]);
  });

  it('T7.4: aoi result (missing/error/ok), saved_to и saved_read_step_idx (только удачное чтение строго после вызова)', () => {
    const parent = makeParent({
      steps: [
        makeUserStep(0, 'Task'),
        // Чтение файла output1.txt ДО и НА шаге вызова AOI (шаг 10) — не считается
        makeCallStep(4, [{ call_id: 'r-before', tool_name: 'read_file', arguments: { Path: 'C:/tmp/s11/output1.txt' } }]),
        makeResultStep(5, { call_id: 'r-before', tool_name: 'read_file', status: 3, text: 'old', exit_code: null, file_range: null }),
        makeCallStep(10, [
          { call_id: 'r-same', tool_name: 'read_file', arguments: { Path: 'C:/tmp/s11/output1.txt' } },
          {
            call_id: 'aoi-ok-read',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 's1' } },
          },
          {
            call_id: 'aoi-ok-unread',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 's1' } },
          },
          {
            call_id: 'aoi-err-6',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 's1' } },
          },
          {
            call_id: 'aoi-err-7',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 's1' } },
          },
          {
            call_id: 'aoi-missing',
            tool_name: 'call_mcp_tool',
            arguments: { ServerName: 'aoi', ToolName: 'check_subagent', Arguments: { id: 's1' } },
          },
        ]),
        makeResultStep(11, {
          call_id: 'r-same',
          tool_name: 'read_file',
          status: 3,
          text: 'same-step',
          exit_code: null,
          file_range: null,
        }),
        makeResultStep(12, {
          call_id: 'aoi-ok-read',
          tool_name: 'call_mcp_tool',
          status: 3,
          text: 'Output saved to: file:///C:/tmp/s11/output1.txt\nIgnored saved to: C:/tmp/other.txt',
          exit_code: null,
          file_range: null,
        }),
        makeResultStep(13, {
          call_id: 'aoi-ok-unread',
          tool_name: 'call_mcp_tool',
          status: 3,
          text: 'SAVED TO: C:\\tmp\\s13\\output2.txt',
          exit_code: null,
          file_range: null,
        }),
        makeResultStep(14, {
          call_id: 'aoi-err-6',
          tool_name: 'call_mcp_tool',
          status: 6,
          text: 'timeout',
          exit_code: null,
          file_range: null,
        }),
        makeResultStep(15, {
          call_id: 'aoi-err-7',
          tool_name: 'call_mcp_tool',
          status: 7,
          text: 'cancelled',
          exit_code: null,
          file_range: null,
        }),
        // Неудачное чтение output1.txt (шаг 16) и output2.txt (шаг 16) — не считаются
        makeCallStep(16, [
          { call_id: 'r-fail1', tool_name: 'read_file', arguments: { Path: 'C:/tmp/s11/output1.txt' } },
          { call_id: 'r-fail2', tool_name: 'view_file', arguments: { AbsolutePath: 'C:/tmp/s13/output2.txt' } },
        ]),
        makeResultStep(17, { call_id: 'r-fail1', tool_name: 'read_file', status: 6, text: 'err', exit_code: null, file_range: null }),
        makeResultStep(18, { call_id: 'r-fail2', tool_name: 'view_file', status: 7, text: 'err', exit_code: null, file_range: null }),
        // Первое удачное чтение output1.txt после вызова (шаг 20, view_file + AbsolutePath + backslashes + lowercase)
        makeCallStep(20, [{ call_id: 'r-ok1', tool_name: 'view_file', arguments: { AbsolutePath: 'c:\\tmp\\s11\\output1.txt' } }]),
        makeResultStep(21, { call_id: 'r-ok1', tool_name: 'view_file', status: 3, text: 'body', exit_code: null, file_range: null }),
        // Более позднее чтение output1.txt (шаг 25) — должно остаться 20
        makeCallStep(25, [{ call_id: 'r-ok2', tool_name: 'read_file', arguments: { Path: 'C:/tmp/s11/output1.txt' } }]),
        makeResultStep(26, { call_id: 'r-ok2', tool_name: 'read_file', status: 3, text: 'body', exit_code: null, file_range: null }),
      ],
    });

    const review = buildOrchestratorReview(parent, new Map());
    expect(review.events).toEqual([
      {
        kind: 'aoi',
        step_idx: 10,
        tool: 'check_subagent',
        target_id: 's1',
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 12,
        saved_to: 'C:/tmp/s11/output1.txt',
        saved_read_step_idx: 20,
      },
      {
        kind: 'aoi',
        step_idx: 10,
        tool: 'check_subagent',
        target_id: 's1',
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'ok',
        result_step_idx: 13,
        saved_to: 'C:\\tmp\\s13\\output2.txt',
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 10,
        tool: 'check_subagent',
        target_id: 's1',
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'error',
        result_step_idx: 14,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 10,
        tool: 'check_subagent',
        target_id: 's1',
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'error',
        result_step_idx: 15,
        saved_to: null,
        saved_read_step_idx: null,
      },
      {
        kind: 'aoi',
        step_idx: 10,
        tool: 'check_subagent',
        target_id: 's1',
        target_path: null,
        from: null,
        to: null,
        sub_ids: [],
        result: 'missing',
        result_step_idx: null,
        saved_to: null,
        saved_read_step_idx: null,
      },
    ]);
  });

  it('T7.5: command — exit_code из поля и из текста (parseExitCodeFromText), отсутствие результата, sub_ids без учёта регистра', () => {
    const parent = makeParent({
      subagents: {
        subagents: [
          makeLink({ conversation_id: 'alpha-111' }),
          makeLink({ conversation_id: 'beta-222' }),
        ],
        problems: [],
        unlinked_reports: [],
      },
      steps: [
        makeUserStep(0, 'Task'),
        makeCallStep(4, [
          {
            call_id: 'c-field',
            tool_name: 'run_command',
            arguments: { CommandLine: 'echo BETA-222 and Alpha-111' },
          },
          {
            call_id: 'c-text',
            tool_name: 'run_command',
            arguments: { CommandLine: 'git status' },
          },
          {
            call_id: 'c-no-code',
            tool_name: 'run_command',
            arguments: { CommandLine: 'npm test' },
          },
          {
            call_id: 'c-missing',
            tool_name: 'run_command',
            arguments: { CommandLine: 42 },
          },
        ]),
        makeResultStep(5, {
          call_id: 'c-field',
          tool_name: 'run_command',
          status: 3,
          text: 'Command exited with code 99.',
          exit_code: 0,
          file_range: null,
        }),
        makeResultStep(6, {
          call_id: 'c-text',
          tool_name: 'run_command',
          status: 3,
          text: 'Created At: 2026-11-22T10:00:00Z\nCompleted At: 2026-11-22T10:00:01Z\nCommand exited with code 2.\n',
          exit_code: null,
          file_range: null,
        }),
        makeResultStep(7, {
          call_id: 'c-no-code',
          tool_name: 'run_command',
          status: 3,
          text: 'running in background',
          exit_code: null,
          file_range: null,
        }),
      ],
    });

    const review = buildOrchestratorReview(parent, new Map());
    expect(review.events).toEqual([
      {
        kind: 'command',
        step_idx: 4,
        command: 'echo BETA-222 and Alpha-111',
        exit_code: 0,
        sub_ids: ['alpha-111', 'beta-222'],
      },
      {
        kind: 'command',
        step_idx: 4,
        command: 'git status',
        exit_code: 2,
        sub_ids: [],
      },
      {
        kind: 'command',
        step_idx: 4,
        command: 'npm test',
        exit_code: null,
        sub_ids: [],
      },
      {
        kind: 'command',
        step_idx: 4,
        command: '',
        exit_code: null,
        sub_ids: [],
      },
    ]);
  });

  it('T7.6: question — с текстом и без текста (пустой массив, не объект, не строка, нет questions)', () => {
    const parent = makeParent({
      steps: [
        makeUserStep(0, 'Task'),
        makeCallStep(3, [
          {
            call_id: 'q1',
            tool_name: 'ask_question',
            arguments: { questions: [{ question: 'Подтвердить деплой?' }, { question: 'Второй' }] },
          },
          { call_id: 'q2', tool_name: 'ask_question', arguments: { questions: [] } },
          { call_id: 'q3', tool_name: 'ask_question', arguments: { questions: [null] } },
          { call_id: 'q4', tool_name: 'ask_question', arguments: { questions: [{ question: 123 }] } },
          { call_id: 'q5', tool_name: 'ask_question', arguments: {} },
        ]),
      ],
    });

    const review = buildOrchestratorReview(parent, new Map());
    expect(review.events).toEqual([
      { kind: 'question', step_idx: 3, text: 'Подтвердить деплой?' },
      { kind: 'question', step_idx: 3, text: null },
      { kind: 'question', step_idx: 3, text: null },
      { kind: 'question', step_idx: 3, text: null },
      { kind: 'question', step_idx: 3, text: null },
    ]);
  });

  it('T7.7: порядок событий при шагах не по порядку; порядок внутри шага; прочие инструменты событий не дают', () => {
    const parent = makeParent({
      steps: [
        // Входные шаги намеренно перемешаны
        makeCallStep(15, [
          { call_id: 'c15', tool_name: 'run_command', arguments: { CommandLine: 'git diff' } },
        ]),
        makeUserStep(10, 'Дополнение пользователя'),
        makeCallStep(5, [
          { call_id: 'ign-sm', tool_name: 'send_message', arguments: { Recipient: 'sub-1', Message: 'hi' } },
          { call_id: 'ign-ms', tool_name: 'manage_subagents', arguments: { Action: 'kill', ConversationIds: ['sub-1'] } },
          { call_id: 'ign-inv', tool_name: 'invoke_subagent', arguments: { Role: 'R', Prompt: 'P' } },
          { call_id: 'ign-mcp', tool_name: 'call_mcp_tool', arguments: { ServerName: 'context7', ToolName: 'query-docs', Arguments: {} } },
          { call_id: 'ign-rf', tool_name: 'read_file', arguments: { Path: 'f:/repo/a.ts' } },
          { call_id: 'ev-q', tool_name: 'ask_question', arguments: { questions: [{ question: 'Шаг 5 первый' }] } },
          { call_id: 'ev-cmd', tool_name: 'run_command', arguments: { CommandLine: 'echo step5' } },
          { call_id: 'ev-aoi', tool_name: 'call_mcp_tool', arguments: { ServerName: 'aoi', ToolName: 'list_subagents', Arguments: {} } },
        ]),
        makeUserStep(1, 'Первое задание'),
      ],
    });

    const review = buildOrchestratorReview(parent, new Map());
    expect(review.events.map((e) => ({ kind: e.kind, step_idx: e.step_idx }))).toEqual([
      { kind: 'question', step_idx: 5 },
      { kind: 'command', step_idx: 5 },
      { kind: 'aoi', step_idx: 5 },
      { kind: 'user', step_idx: 10 },
      { kind: 'command', step_idx: 15 },
    ]);
  });
});

// ============================================================================
// §7.8. task и final_response (§4.1)
// ============================================================================

describe('§7.8: task и final_response (§4.1)', () => {
  it('T8.1: task — user_prompt первого UserPrompt по idx; null при отсутствии или user_prompt: null', () => {
    const noUser = buildOrchestratorReview(
      makeParent({ steps: [makeStep(0, { final_response: 'ответ' })] }),
      new Map(),
    );
    expect(noUser.task).toBeNull();

    const firstNull = buildOrchestratorReview(
      makeParent({
        steps: [makeUserStep(5, 'Второй шаг'), makeUserStep(1, null)],
      }),
      new Map(),
    );
    expect(firstNull.task).toBeNull();
    expect(firstNull.events).toEqual([{ kind: 'user', step_idx: 5, text: 'Второй шаг' }]);

    const firstValid = buildOrchestratorReview(
      makeParent({
        steps: [makeUserStep(8, 'Поздний'), makeUserStep(2, 'Ранний')],
      }),
      new Map(),
    );
    expect(firstValid.task).toBe('Ранний');
  });

  it('T8.2: final_response — последний непробельный ответ по idx; пробельные и пустые игнорируются; нет → null', () => {
    const withTrailingBlank = buildOrchestratorReview(
      makeParent({
        steps: [
          makeStep(10, { final_response: '   \n\t  ' }),
          makeStep(2, { final_response: 'Ранний ответ' }),
          makeStep(12, { final_response: '' }),
          makeStep(7, { final_response: 'Итоговый ответ' }),
          makeStep(15, { final_response: null }),
        ],
      }),
      new Map(),
    );
    expect(withTrailingBlank.final_response).toBe('Итоговый ответ');

    const onlyBlank = buildOrchestratorReview(
      makeParent({
        steps: [
          makeUserStep(0, 'Task'),
          makeStep(1, { final_response: '   ' }),
          makeStep(2, { final_response: '\r\n\t' }),
          makeStep(3, { final_response: '' }),
        ],
      }),
      new Map(),
    );
    expect(onlyBlank.final_response).toBeNull();
  });
});

// ============================================================================
// §7.9. Неизменность входных данных (§4, §5)
// ============================================================================

describe('§7.9: входные данные не изменяются (§4, §5)', () => {
  it('T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы', () => {
    // 1) Реальный случай fbb4319e
    const c = findFixtureCase('fbb4319e');
    const realParent = structuredClone(FIXTURE.sessions[c.parent]);
    const realChildren = buildFixtureChildren(c);
    const realParentSnap = structuredClone(realParent);
    const realChildrenSnap = structuredClone([...realChildren.entries()]);

    buildOrchestratorReview(realParent, realChildren);
    neededDelegateIds(realParent, realChildren);

    expect(realParent).toEqual(realParentSnap);
    expect([...realChildren.entries()]).toEqual(realChildrenSnap);

    // 2) Синтетический случай с шагами и отчётами не по порядку
    const synthLink = makeLink({
      conversation_id: 'sub-immut',
      reports: [makeReport(30, 'r2'), makeReport(10, 'r1')],
    });
    const synthParent = makeParent({
      steps: [makeStep(9, { final_response: 'done' }), makeUserStep(5, 'u2'), makeUserStep(1, 'u1')],
      subagents: {
        subagents: [synthLink],
        problems: [{ step_idx: 2, code: 'no_ids' }],
        unlinked_reports: [{ step_idx: 4, sender: null, title: null }],
      },
    });
    const synthChildren = new Map<string, ChildLoad>([
      ['sub-immut', { status: 'ok', steps: makeChildWithWrite('f:/repo/x.ts', 'r2'), subagents: emptySubagents() }],
    ]);
    const synthParentSnap = structuredClone(synthParent);
    const synthChildrenSnap = structuredClone([...synthChildren.entries()]);

    const review = buildOrchestratorReview(synthParent, synthChildren);
    expect(synthParent).toEqual(synthParentSnap);
    expect([...synthChildren.entries()]).toEqual(synthChildrenSnap);

    // 3) reportClaimSources, summarizeSubagentChecks, subagentNeedsAttention
    const linkSnap = structuredClone(synthLink);
    reportClaimSources(synthLink);
    expect(synthLink).toEqual(linkSnap);

    const checkObj = makeCheck({
      verdict: 'contradicted',
      signals: [{ code: 'repeat_loop', parent_step_idx: null, child_step_idx: 2, detail: 'loop' }],
      reports: [
        {
          parent_step_idx: 10,
          child_step_idx: 3,
          content: 'r1',
          claims: [{ kind: 'command', text: 'x: exit 0', status: 'contradicted', child_step_idx: 1, detail: 'exit 1' }],
        },
      ],
    });
    const checkSnap = structuredClone(checkObj);
    subagentNeedsAttention(checkObj);
    expect(checkObj).toEqual(checkSnap);

    const entries: SubagentSummaryEntry[] = [{ id: 's1', role: 'R', check: checkObj }];
    const entriesSnap = structuredClone(entries);
    summarizeSubagentChecks(entries);
    expect(entries).toEqual(entriesSnap);
    expect(review.session_id).toBe('orch-101a');
  });
});
