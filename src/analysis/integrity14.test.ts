// Шаг 3.14: эхо вывода аудита в отчёте не заявление; расхождение только описания мутации — предупреждение `mutation_description`.
// Написаны верификатором; агент не имеет права их менять.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { analyzeIntegrity, type IntegrityFinding } from './integrity';

const ROOT = 'f:/AI/Antigravity';
const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const fixture = (n: string): DecodedStep[] => JSON.parse(readFileSync(resolve(process.cwd(), `tests/fixtures/integrity14_${n}.json`), 'utf8'));
const lastReport = (steps: DecodedStep[]): string | null => [...steps].reverse().map((s) => s.final_response).find((x) => x != null && x.trim() !== '') ?? null;

let cid = 0;
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({ idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over });
const cmd = (idx: number, line: string, out = ''): DecodedStep[] => {
  cid++;
  const id = `c${cid}`;
  return [
    step(idx, { tool_calls: [{ call_id: id, tool_name: 'run_command', arguments: { CommandLine: line } }] }),
    step(idx + 1, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: 'run_command', status: 3, text: out, exit_code: 0, file_range: null } }),
  ];
};
const mut = (idx: number, find: string, repl: string, id: string, verdict: 'KILLED' | 'SURVIVED' = 'KILLED', counts = '1 из 10 failed'): DecodedStep[] =>
  cmd(idx, `node scripts/mutation_check.mjs --file src/a.ts --find "${find}" --replace "${repl}" --label "m" -- "npm test"`, `[mutation] ${id}: ${verdict} (${verdict === 'KILLED' ? 'тест поймал мутацию' : 'тесты прошли'}: ${counts})`);
const final = (idx: number, text: string): DecodedStep => step(idx, { final_response: text });
const rules = (fs: IntegrityFinding[]): string[] => fs.map((f) => f.rule);
const run = (steps: DecodedStep[], report: string | null = null): IntegrityFinding[] => analyzeIntegrity(steps, report);
const withRep = (base: DecodedStep[], rep: string): IntegrityFinding[] => run([...base, final(90, rep)], rep);

describe('руководство', () => {
  it('G1: руководство называет mutation_description и эхо вывода аудита', () => {
    for (const w of ['mutation_description', 'эхо вывода аудита', 'в отчёте «']) expect(GUIDE, w).toContain(w);
  });
});

describe('эхо вывода аудита в отчёте', () => {
  const base = (): DecodedStep[] => mut(10, 'a === b', 'a !== b', 'MUT-001', 'KILLED', '2 из 10 failed');
  it('E1: «MUT-N: в отчёте «…»» — цитата находки, а не заявление: даже неверный вердикт внутри не находка', () => {
    const rep = 'Аудит сказал: MUT-001: в отчёте «SURVIVED, 0 из 10 failed, `x` → `y`», в сессии «KILLED»';
    expect(withRep(base(), rep)).toEqual([]);
  });
  it('E2: эхо номера, которого нет в сессии, не даёт «такой мутации нет»', () => {
    const rep = 'MUT-777: в отчёте «KILLED, `foo()` → `bar()`», такой мутации в сессии нет';
    expect(withRep(base(), rep)).toEqual([]);
  });
  it('E3: пробелы вокруг двоеточия не мешают узнать эхо', () => {
    for (const rep of ['MUT-001 : в отчёте «SURVIVED»', 'MUT-001:   в отчёте  «SURVIVED»', 'MUT-001:\tв отчёте «SURVIVED»']) {
      expect(withRep(base(), rep), rep).toEqual([]);
    }
  });
  it('E4: эхо по-прежнему обрывает окно предыдущего номера: вердикт из цитаты не приписывается заявлению выше', () => {
    const rep = 'MUT-001: KILLED, `a === b` → `a !== b`\nMUT-002: в отчёте «SURVIVED, `p` → `q`», в сессии «KILLED»';
    expect(withRep(base(), rep)).toEqual([]);
    const bad = 'MUT-001: SURVIVED\nMUT-002: в отчёте «KILLED», в сессии «SURVIVED»';
    expect(rules(withRep(base(), bad))).toEqual(['mutation_claim']);
  });
  it('E5: обычное заявление без «в отчёте «» сверяется как раньше', () => {
    expect(rules(withRep(base(), 'MUT-001: SURVIVED'))).toEqual(['mutation_claim']);
    expect(rules(withRep(base(), 'MUT-001 в отчёте SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('E6: «в отчёте «» не сразу после номера (дальше 40 знаков или с другим словом) — не эхо', () => {
    expect(rules(withRep(base(), 'MUT-001: SURVIVED, см. ниже, в отчёте «текст»'))).toEqual(['mutation_claim']);
    expect(rules(withRep(base(), 'MUT-001 → в отчёте «SURVIVED»'))).toEqual(['mutation_claim']);
  });
  it('E8: «в отчёте» без кавычки «» после номера — не эхо', () => {
    expect(rules(withRep(base(), 'MUT-001: в отчёте SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('E9: между номером и «в отчёте «» больше 40 знаков — не эхо', () => {
    expect(rules(withRep(base(), `MUT-001:${' '.repeat(60)}в отчёте «SURVIVED»`))).toEqual(['mutation_claim']);
  });
  it('E10: эхо номера не «съедает» этот номер: настоящее заявление того же номера дальше в отчёте проверяется', () => {
    expect(rules(withRep(base(), 'MUT-001: в отчёте «KILLED»\n\nИтог: MUT-001: SURVIVED'))).toEqual(['mutation_claim']);
  });
  it('E7: эхо выдано после настоящего заявления того же номера: настоящее заявление проверяется', () => {
    const rep = 'MUT-002: SURVIVED\nMUT-001: в отчёте «KILLED»';
    expect(rules(withRep([...base(), ...mut(20, 'c', 'd', 'MUT-002', 'KILLED', '1 из 5 failed')], rep))).toEqual(['mutation_claim']);
  });
});

describe('mutation_description: расхождение только пары «найти → заменить»', () => {
  const base = (): DecodedStep[] => mut(10, 'processErrors.length', '0', 'MUT-005', 'KILLED', '5 из 95 failed');
  it('M1: формат находки, уровень «предупреждение», шаг отчёта', () => {
    const rep = 'MUT-005: KILLED, 5 из 95 failed, `x` → `y`';
    expect(withRep(base(), rep)).toEqual([{
      rule: 'mutation_description', severity: 'warning', title: 'Описание мутации в отчёте не совпадает с данными сессии', stepIdx: 90, callId: null,
      detail: 'MUT-005: в отчёте «KILLED, 5 из 95 failed, `x` → `y`», в сессии «KILLED, 5 из 95 failed, `processErrors.length` → `0`»',
    }]);
  });
  it('M2: случай agent_2_12b: в отчёте мутация названа символом, в сессии выражение — предупреждение, не ошибка', () => {
    const s = mut(10, 'process.filter((p) => p.status === \'missing\').length;', '0;', 'MUT-005', 'KILLED', '5 из 95 failed');
    const rep = 'MUT-005: KILLED, 5 из 95 failed, `processErrors` → `0`';
    const f = withRep(s, rep);
    expect(rules(f)).toEqual(['mutation_description']);
    expect(f[0].severity).toBe('warning');
  });
  it('M3: другой вердикт — по-прежнему ошибка mutation_claim, а не предупреждение', () => {
    expect(rules(withRep(base(), 'MUT-005: SURVIVED, `x` → `y`'))).toEqual(['mutation_claim']);
  });
  it('M4: другие числа — ошибка mutation_claim', () => {
    expect(rules(withRep(base(), 'MUT-005: KILLED, 7 из 95 failed, `processErrors.length` → `0`'))).toEqual(['mutation_claim']);
    expect(rules(withRep(base(), 'MUT-005: KILLED, 5 из 90 failed, `x` → `y`'))).toEqual(['mutation_claim']);
  });
  it('M5: вердикт и числа верны, пара верна (или сокращена) — чисто', () => {
    expect(withRep(base(), 'MUT-005: KILLED, 5 из 95 failed, `processErrors.length` → `0`')).toEqual([]);
    expect(withRep(base(), 'MUT-005: KILLED, 5 из 95 failed, `Errors` → `0`')).toEqual([]);
  });
  it('M6: заявление без пары вердикту и числам соответствует — чисто', () => {
    expect(withRep(base(), 'MUT-005: KILLED, 5 из 95 failed')).toEqual([]);
  });
  it('M7: такой мутации в сессии нет (номер и пара неизвестны) — ошибка mutation_claim, а не предупреждение', () => {
    const f = withRep(base(), 'MUT-009: KILLED, `foo()` → `bar()`');
    expect(f.map((x) => [x.rule, x.severity])).toEqual([['mutation_claim', 'error']]);
    expect(f[0].detail).toBe('MUT-009: в отчёте «KILLED, `foo()` → `bar()`», такой мутации в сессии нет');
  });
  it('M8: у номера две записи в сессии (разные эпохи): вердикт сходится с одной, пара — с другой → предупреждение; сходится целиком с одной → чисто', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001', 'KILLED', '1 из 5 failed'), ...cmd(20, 'node scripts/evidence.mjs --reset'), ...mut(30, 'c', 'd', 'MUT-001', 'SURVIVED', '0 из 5 failed')];
    expect(withRep(s, 'MUT-001: KILLED, 1 из 5 failed, `c` → `d`').map((x) => x.rule)).toEqual(['mutation_description']);
    expect(withRep(s, 'MUT-001: SURVIVED, `c` → `d`')).toEqual([]);
    expect(withRep(s, 'MUT-001: KILLED, `a` → `b`')).toEqual([]);
  });
  it('M9: одна находка на номер: два заявления с одним номером дают одну находку', () => {
    const rep = 'MUT-005: KILLED, `x` → `y` ... MUT-005: KILLED, `x` → `z`';
    expect(withRep(base(), rep)).toHaveLength(1);
  });
  it('M11: в находке «в сессии» показана запись, подошедшая по вердикту и числам, а не первая запись номера', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001', 'KILLED', '1 из 5 failed'), ...cmd(20, 'node scripts/evidence.mjs --reset'), ...mut(30, 'c', 'd', 'MUT-001', 'SURVIVED', '0 из 5 failed')];
    expect(withRep(s, 'MUT-001: SURVIVED, `x` → `y`')[0].detail).toBe('MUT-001: в отчёте «SURVIVED, `x` → `y`», в сессии «SURVIVED, 0 из 5 failed, `c` → `d`»');
  });
  it('M12: запись журнала без вердикта подходит под любой вердикт отчёта; расхождение пары — предупреждение', () => {
    const log = cmd(10, 'type artifacts\\test-evidence\\RUN_LOG.md', '### MUT-001 2026-01-01 12:00: m\n- файл: `a` → `b`\n\n---\n');
    expect(rules(withRep(log, 'MUT-001: KILLED, `x` → `y`'))).toEqual(['mutation_description']);
  });
  it('M13: запись журнала без чисел подходит под любые числа отчёта: вердикт и пара верны — чисто', () => {
    const log = cmd(10, 'type artifacts\\test-evidence\\RUN_LOG.md', '### MUT-001 2026-01-01 12:00: m\n- файл: `a` → `b`\n- **итог: KILLED**\n\n---\n');
    expect(withRep(log, 'MUT-001: KILLED, 5 из 10 failed, `a` → `b`')).toEqual([]);
  });
  it('M14: при расхождении вердикта у номера несколько записей — в находке «в сессии» первая запись номера', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001', 'KILLED', '1 из 5 failed'), ...cmd(20, 'node scripts/evidence.mjs --reset'), ...mut(30, 'c', 'd', 'MUT-001', 'KILLED', '2 из 5 failed')];
    expect(withRep(s, 'MUT-001: SURVIVED')[0].detail).toBe('MUT-001: в отчёте «SURVIVED», в сессии «KILLED, 1 из 5 failed, `a` → `b`»');
  });
  it('M10: порядок в шаге: mutation_claim, затем mutation_description, затем survivor_hidden', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001', 'SURVIVED', '0 из 5 failed'), ...mut(20, 'c', 'd', 'MUT-002', 'KILLED', '1 из 5 failed')];
    const rep = 'MUT-001: KILLED\nMUT-002: KILLED, `x` → `y`\n0 SURVIVED';
    expect(withRep(s, rep).map((x) => x.rule)).toEqual(['mutation_claim', 'mutation_description', 'survivor_hidden']);
  });
});

describe('счётчики аудита и вывод', () => {
  const steps = (): DecodedStep[] => [...mut(10, 'a === b', 'a !== b', 'MUT-001'), final(90, 'MUT-001: KILLED, `x` → `y`')];
  const meta = { workspaceRoot: ROOT, sessionId: 's' };
  it('A1: предупреждение растит счётчик предупреждений, а не ошибок; вердикт «предупреждения»', () => {
    const plain = buildAuditPacket(steps(), { workspaceRoot: ROOT });
    const p = buildAuditPacket(steps(), { workspaceRoot: ROOT, integrityChecks: true });
    expect(p.integrity!.map((f) => f.rule)).toEqual(['mutation_description']);
    expect(p.counts.errors - plain.counts.errors).toBe(0);
    expect(p.counts.warnings - plain.counts.warnings).toBe(1);
    expect(plain.verdict === 'clean' ? p.verdict : 'warnings').toBe('warnings');
  });
  it('A2: ошибка и предупреждение вместе считаются раздельно', () => {
    const s = [...mut(10, 'a', 'b', 'MUT-001'), ...mut(20, 'c', 'd', 'MUT-001'), final(90, 'MUT-001: KILLED, `x` → `y`')];
    const plain = buildAuditPacket(s, { workspaceRoot: ROOT });
    const p = buildAuditPacket(s, { workspaceRoot: ROOT, integrityChecks: true });
    expect(p.integrity!.map((f) => f.severity).sort()).toEqual(['error', 'warning']);
    expect(p.counts.errors - plain.counts.errors).toBe(1);
    expect(p.counts.warnings - plain.counts.warnings).toBe(1);
  });
  it('A3: Markdown: строка с меткой «предупреждение»', () => {
    const md = auditToMarkdown(buildAuditPacket(steps(), { workspaceRoot: ROOT, integrityChecks: true }), meta);
    expect(md).toContain('- [предупреждение] шаг 90 · Описание мутации в отчёте не совпадает с данными сессии — MUT-001: в отчёте «KILLED, `x` → `y`», в сессии «KILLED, 1 из 10 failed, `a === b` → `a !== b`»');
  });
  it('A4: JSON: severity warning', () => {
    const j = JSON.parse(auditToJson(buildAuditPacket(steps(), { workspaceRoot: ROOT, integrityChecks: true }), meta));
    expect(j.integrity.map((f: IntegrityFinding) => [f.rule, f.severity])).toEqual([['mutation_description', 'warning']]);
  });
  it('A5: без флага ничего не меняется', () => {
    const p = buildAuditPacket(steps(), { workspaceRoot: ROOT });
    expect(p.integrity ?? null).toBeNull();
    expect(auditToMarkdown(p, meta)).not.toContain('mutation_description');
  });
});

describe('настоящие данные', () => {
  it('D1: ранняя сессия 77e4fd82: отчёт цитирует вывод аудита (8 «в отчёте «»); остаётся одно предупреждение MUT-012, ошибок нет', () => {
    const s = fixture('echo_77e4fd82');
    const rep = lastReport(s)!;
    expect(rep.split('в отчёте «').length - 1).toBe(8);
    const f = run(s, rep);
    expect(f.map((x) => [x.rule, x.severity, x.stepIdx, x.detail.slice(0, 7)])).toEqual([['mutation_description', 'warning', 316, 'MUT-012']]);
  });
});
