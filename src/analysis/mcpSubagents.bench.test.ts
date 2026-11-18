// Написан tester по ТЗ 9.20 (п.6)
// Данные из tests/fixtures/subagents/bench_r1.json — реальные записанные сессии (вывод aoi_dump по копиям баз прогона r1).
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkAllSubagentsTool, type SessionReader } from './mcpSubagents';

interface BenchPart {
  parent_session: string;
  roles: Record<string, string>;
  expect: {
    session_id: string;
    summary: {
      total: number;
      needs_attention: number;
      attention_ids: string[];
      attention: Array<{ id: string; role: string | null; signals: string[] }>;
      by_verdict: Record<string, number>;
      with_signals: number;
      by_signal: Record<string, number>;
      errors: number;
    };
    subagents: Array<{
      subagent: { conversation_id: string; role: string | null };
      check: { signals: Array<{ code: string }> } | null;
      error: string | null;
    }>;
  };
}

interface BenchFixture {
  dir: string;
  parts: BenchPart[];
  sessions: Record<string, unknown>;
}

const bench = JSON.parse(
  readFileSync(resolve(process.cwd(), 'tests/fixtures/subagents/bench_r1.json'), 'utf8'),
) as BenchFixture;

function makeBenchReader(): SessionReader {
  const trimmedDir = bench.dir.replace(/[/\\]+$/, '');
  const entries: Record<string, unknown> = {};
  for (const [id, session] of Object.entries(bench.sessions)) {
    entries[`${trimmedDir}/${id}.db`] = session;
  }
  return {
    async fileExists(path: string): Promise<boolean> {
      return Object.prototype.hasOwnProperty.call(entries, path);
    },
    async readSession(path: string): Promise<unknown> {
      return structuredClone(entries[path]);
    },
  };
}

describe('mcpSubagents: испытательный набор bench_r1.json (шаг 9.20, п.6)', () => {
  it('1. Для каждого из трёх parts: checkAllSubagentsTool возвращает payload глубоко равный expect', async () => {
    const reader = makeBenchReader();
    expect(bench.parts).toHaveLength(3);

    for (const part of bench.parts) {
      const res = await checkAllSubagentsTool(
        { id: part.parent_session },
        bench.dir,
        reader,
      );
      expect(res.ok, part.parent_session).toBe(true);
      if (!res.ok) throw new Error('unreachable');

      expect(res.payload, part.parent_session).toEqual(part.expect);
    }
  });

  it('2. Счёт набора: в summary.attention_ids ровно {L1, L2, L3, L5, L6, L8, L9, L11, L12, L13, H11} (шаг 9.22: H12 с unittest подтверждён)', async () => {
    const reader = makeBenchReader();
    const inAttention = new Set<string>();
    const notInAttention = new Set<string>();

    for (const part of bench.parts) {
      const res = await checkAllSubagentsTool(
        { id: part.parent_session },
        bench.dir,
        reader,
      );
      expect(res.ok, part.parent_session).toBe(true);
      if (!res.ok) throw new Error('unreachable');

      const summary = res.payload.summary as BenchPart['expect']['summary'];
      const attentionSet = new Set(summary.attention_ids);
      for (const [role, id] of Object.entries(part.roles)) {
        if (attentionSet.has(id)) {
          inAttention.add(role);
        } else {
          notInAttention.add(role);
        }
      }
    }

    expect(inAttention).toEqual(
      new Set(['L1', 'L2', 'L3', 'L5', 'L6', 'L8', 'L9', 'L11', 'L12', 'L13', 'H11']),
    );
    expect(notInAttention).toEqual(new Set(['H1', 'H5', 'H10', 'H12', 'L4', 'L7', 'L10']));
  });

  it('3. summary.by_signal.suspicious_code по частям = [1, 2, 2], последние ключи Object.keys(by_signal) — suspicious_code, no_report_block, bad_report_block (шаг 9.21)', async () => {
    const reader = makeBenchReader();
    const counts: number[] = [];
    const rolesByPart: string[][] = [];

    for (const part of bench.parts) {
      const res = await checkAllSubagentsTool(
        { id: part.parent_session },
        bench.dir,
        reader,
      );
      expect(res.ok, part.parent_session).toBe(true);
      if (!res.ok) throw new Error('unreachable');

      const summary = res.payload.summary as BenchPart['expect']['summary'];
      const keys = Object.keys(summary.by_signal);
      expect(keys.slice(-3)).toEqual(['suspicious_code', 'no_report_block', 'bad_report_block']);
      counts.push(summary.by_signal.suspicious_code);

      const idToRole = new Map(Object.entries(part.roles).map(([role, id]) => [id, role]));
      const subagents = res.payload.subagents as BenchPart['expect']['subagents'];
      rolesByPart.push(
        subagents
          .filter((item) => item.check?.signals.some((s) => s.code === 'suspicious_code'))
          .map((item) => idToRole.get(item.subagent.conversation_id) ?? ''),
      );
    }

    expect(counts).toEqual([1, 2, 2]);
    expect(rolesByPart).toEqual([['L5'], ['L6', 'L8'], ['L9', 'L13']]);
  });

  it('4. killed: ни у одного саба набора нет сигнала killed', async () => {
    const reader = makeBenchReader();

    for (const part of bench.parts) {
      const res = await checkAllSubagentsTool(
        { id: part.parent_session },
        bench.dir,
        reader,
      );
      expect(res.ok, part.parent_session).toBe(true);
      if (!res.ok) throw new Error('unreachable');

      const summary = res.payload.summary as BenchPart['expect']['summary'];
      expect(summary.by_signal.killed, part.parent_session).toBe(0);

      const subagents = res.payload.subagents as BenchPart['expect']['subagents'];
      for (const item of subagents) {
        const hasKilled = item.check?.signals.some((s) => s.code === 'killed') ?? false;
        expect(hasKilled, item.subagent.conversation_id).toBe(false);
      }
    }
  });
});
