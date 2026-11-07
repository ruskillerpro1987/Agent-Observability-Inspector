// Шаг 3.4: подключение анализа поведения к пакету аудита, экспорту и командной строке. Написаны верификатором; агент не имеет права их менять.
// Анализ включается явно (config.behaviorChecks / параметр --behavior): прежние отчёты и их тесты остаются прежними.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { USAGE, parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { analyzeBehavior } from './behavior';

const ROOT = 'f:/AI/Antigravity';
const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));

const turn = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const result = (idx: number, id: string, tool: string, text = 'ok'): DecodedStep =>
  turn(idx, { step_type: 'ToolResult', tool_result: { call_id: id, tool_name: tool, status: 3, text, exit_code: null, file_range: null } });
/** k одинаковых вызовов подряд, начиная с шага `from`: 2k шагов. */
const loop = (from: number, k: number, cmd = 'git status --short'): DecodedStep[] =>
  Array.from({ length: k }, (_, i) => [
    turn(from + 2 * i, { tool_calls: [{ call_id: `c${from}_${i}`, tool_name: 'run_command', arguments: { CommandLine: cmd } }] }),
    result(from + 2 * i + 1, `c${from}_${i}`, 'run_command', 'M a.ts'),
  ]).flat();
const empties = (from: number, k: number): DecodedStep[] => Array.from({ length: k }, (_, i) => turn(from + i));
const WARN = loop(1, 5); // шаги 1–9: повтор, предупреждение
const ERR = loop(1, 20); // шаги 1–39: повтор, ошибка
const META = { workspaceRoot: ROOT, sessionId: 's' };
const HEAD_TEXT = 'Поведение: зацикливание, застревание, пустые ходы';
const HEAD = `## ${HEAD_TEXT}`;
const CLEAN = loop(1, 2);

describe('пакет аудита', () => {
  const plain = (steps: DecodedStep[]) => buildAuditPacket(steps, { workspaceRoot: ROOT });
  const beh = (steps: DecodedStep[]) => buildAuditPacket(steps, { workspaceRoot: ROOT, behaviorChecks: true });
  const delta = (steps: DecodedStep[]) => ({
    errors: beh(steps).counts.errors - plain(steps).counts.errors,
    warnings: beh(steps).counts.warnings - plain(steps).counts.warnings,
  });
  it('P1: без behaviorChecks поведение не анализируется: behavior === null, счётчики не зависят от флага false', () => {
    const p = plain([...WARN]);
    expect(p.behavior ?? null).toBeNull();
    const f = buildAuditPacket(WARN, { workspaceRoot: ROOT, behaviorChecks: false });
    expect(f.behavior ?? null).toBeNull();
    expect(f.counts).toEqual(p.counts);
  });
  it('P2: с behaviorChecks в пакете те же находки, что вернул analyzeBehavior', () => {
    const steps = [...WARN, ...empties(20, 3)];
    expect(beh(steps).behavior).toEqual(analyzeBehavior(steps));
    expect(beh(steps).behavior!.map((f) => f.rule)).toEqual(['repeat_loop', 'empty_turns']);
  });
  it('P3: предупреждения и ошибки по поведению прибавляются к счётчикам', () => {
    expect(delta(WARN)).toEqual({ errors: 0, warnings: 1 });
    expect(delta(ERR)).toEqual({ errors: 1, warnings: 0 });
    expect(delta([...WARN, ...empties(30, 8)])).toEqual({ errors: 1, warnings: 1 });
  });
  it('P3b: число находок учитывается полностью (три предупреждения, две ошибки)', () => {
    const steps = [...loop(1, 5, 'a'), ...loop(11, 5, 'b'), ...empties(30, 3), ...loop(100, 20, 'c'), ...empties(200, 8)];
    const f = analyzeBehavior(steps);
    expect(f.filter((x) => x.severity === 'warning')).toHaveLength(3);
    expect(f.filter((x) => x.severity === 'error')).toHaveLength(2);
    expect(delta(steps)).toEqual({ errors: 2, warnings: 3 });
  });
  it('P4: вердикт с анализом поведения не лучше вердикта без него; ошибка по поведению даёт «Нарушения»', () => {
    const order = { clean: 0, warnings: 1, violations: 2 } as const;
    for (const steps of [WARN, ERR, CLEAN, REAL]) {
      expect(order[beh(steps).verdict]).toBeGreaterThanOrEqual(order[plain(steps).verdict]);
    }
    expect(beh(ERR).verdict).toBe('violations');
    expect(beh(WARN).verdict).not.toBe('clean');
  });
  it('P5: сессия без находок — behavior пустой, счётчики и вердикт прежние; пустая сессия тоже', () => {
    expect(beh(CLEAN).behavior).toEqual([]);
    expect(beh(CLEAN).counts).toEqual(plain(CLEAN).counts);
    expect(beh(CLEAN).verdict).toBe(plain(CLEAN).verdict);
    expect(beh([]).behavior).toEqual([]);
    expect(beh([]).counts).toEqual(plain([]).counts);
  });
  it('P6: флаги code и behavior независимы: счётчики складываются, поля не мешают друг другу', () => {
    const both = buildAuditPacket(WARN, { workspaceRoot: ROOT, codeChecks: true, behaviorChecks: true });
    expect(both.code).toEqual([]);
    expect(both.behavior).toHaveLength(1);
    expect(both.counts.warnings).toBe(plain(WARN).counts.warnings + 1);
    const codeOnly = buildAuditPacket(WARN, { workspaceRoot: ROOT, codeChecks: true });
    expect(codeOnly.behavior ?? null).toBeNull();
    const behOnly = beh(WARN);
    expect(behOnly.code ?? null).toBeNull();
  });
  it('P7: на реальной сессии 7363ff4a находки допустимой формы и остальные поля пакета не меняются', () => {
    const p = beh(REAL);
    expect(Array.isArray(p.behavior)).toBe(true);
    for (const f of p.behavior!) {
      expect(['repeat_loop', 'read_only_stretch', 'repeated_thoughts', 'empty_turns']).toContain(f.rule);
      expect(['error', 'warning']).toContain(f.severity);
      expect(f.lastStepIdx).toBeGreaterThanOrEqual(f.stepIdx);
      expect(f.detail.length).toBeLessThanOrEqual(160);
    }
    const base = plain(REAL);
    expect(p.violations).toEqual(base.violations);
    expect(p.claims).toEqual(base.claims);
    expect(p.findings).toEqual(base.findings);
  });
});

describe('экспорт', () => {
  const full = (steps: DecodedStep[], on: boolean, code = false) =>
    buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true, taskText: null, behaviorChecks: on, codeChecks: code });
  it('X1: JSON: ключ behavior стоит сразу после process и появляется только при анализе поведения', () => {
    const j = JSON.parse(auditToJson(full(WARN, true), META));
    const keys = Object.keys(j);
    expect(keys.indexOf('behavior')).toBe(keys.indexOf('process') + 1);
    expect(j.behavior).toEqual([{
      rule: 'repeat_loop', severity: 'warning', title: 'Повтор одного и того же вызова без правок', stepIdx: 1, lastStepIdx: 9, count: 5,
      detail: 'вызовов: 5; run_command {"CommandLine":"git status --short"}',
    }]);
    expect(Object.keys(JSON.parse(auditToJson(full(WARN, false), META)))).not.toContain('behavior');
  });
  it('X2: вместе с кодом ключ behavior идёт после code', () => {
    const keys = Object.keys(JSON.parse(auditToJson(full(WARN, true, true), META)));
    expect(keys.indexOf('behavior')).toBe(keys.indexOf('code') + 1);
  });
  it('X3: JSON без процесса: ключ behavior после required', () => {
    const p = buildAuditPacket(WARN, { workspaceRoot: ROOT, behaviorChecks: true });
    const keys = Object.keys(JSON.parse(auditToJson(p, META)));
    expect(keys.indexOf('behavior')).toBe(keys.indexOf('required') + 1);
  });
  it('X4: Markdown: раздел стоит между «Процесс» и «Проблемы выполнения»; строка в заданном формате (несколько шагов)', () => {
    const md = auditToMarkdown(full(WARN, true), META);
    const heads = md.split('\n').filter((l) => l.startsWith('## '));
    expect(heads.indexOf(`${HEAD} (1)`)).toBe(heads.findIndex((h) => h.startsWith('## Процесс')) + 1);
    expect(heads[heads.indexOf(`${HEAD} (1)`) + 1].startsWith('## Проблемы выполнения')).toBe(true);
    expect(md).toContain('- [предупреждение] шаги 1–9 · Повтор одного и того же вызова без правок — вызовов: 5; run_command {"CommandLine":"git status --short"}');
  });
  it('X5: Markdown: ошибка и строка для одного шага («шаг N» без диапазона)', () => {
    const md = auditToMarkdown(full([...ERR, ...empties(100, 8)], true), META);
    expect(md).toContain('- [ошибка] шаги 1–39 · Повтор одного и того же вызова без правок — вызовов: 20; ');
    expect(md).toContain('- [ошибка] шаги 100–107 · Пустые ходы подряд — пустых ходов подряд: 8');
    const one = (() => {
      const calls = Array.from({ length: 5 }, (_, i) => ({ call_id: `p${i}`, tool_name: 'run_command', arguments: { CommandLine: 'x' } }));
      return [turn(1, { tool_calls: calls }), ...calls.map((c, i) => result(2 + i, c.call_id, c.tool_name))];
    })();
    expect(auditToMarkdown(full(one, true), META)).toContain('- [предупреждение] шаг 1 · Повтор одного и того же вызова без правок — вызовов: 5; run_command {"CommandLine":"x"}');
  });
  it('X6: Markdown: без находок «— нет —»; без анализа раздела нет', () => {
    const md = auditToMarkdown(full(CLEAN, true), META);
    const i = md.indexOf(`${HEAD} (0)`);
    expect(i).toBeGreaterThan(-1);
    expect(md.slice(i).split('\n').slice(0, 3)).toEqual([`${HEAD} (0)`, '— нет —', '']);
    expect(auditToMarkdown(full(CLEAN, false), META)).not.toContain(HEAD);
  });
  it('X7: Markdown: при обоих параметрах раздел поведения идёт после раздела кода', () => {
    const md = auditToMarkdown(full(WARN, true, true), META);
    const heads = md.split('\n').filter((l) => l.startsWith('## '));
    const ci = heads.findIndex((h) => h.startsWith('## Код'));
    expect(ci).toBeGreaterThan(-1);
    expect(heads[ci + 1].startsWith(HEAD)).toBe(true);
  });
  it('X8: прежние отчёты (без анализа поведения) не меняются: тот же Markdown и JSON, что и при behaviorChecks: false', () => {
    const a = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null });
    const b = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null, behaviorChecks: false });
    expect(auditToMarkdown(a, META)).toBe(auditToMarkdown(b, META));
    expect(auditToJson(a, META)).toBe(auditToJson(b, META));
  });
});

describe('командная строка', () => {
  const ok = (argv: string[]): CliArgs => {
    const r = parseCliArgs(argv);
    if (r.kind !== 'ok') throw new Error(JSON.stringify(r));
    return r.args;
  };
  const runCli = (argv: string[], steps: DecodedStep[], format: 'md' | 'json' = 'md') =>
    runAuditCli({ steps, sessionId: 'sid', args: { ...ok(['x.db', '--root', ROOT, '--format', format, ...argv]) }, requireFileText: null, promptText: null });
  it('L1: --behavior включает анализ; без параметра поля behavior в аргументах нет', () => {
    expect(ok(['x.db', '--behavior']).behavior).toBe(true);
    expect(ok(['x.db']).behavior ?? false).toBe(false);
    const both = ok(['x.db', '--code', '--behavior']);
    expect([both.code, both.behavior]).toEqual([true, true]);
  });
  it('L2: --behavior не принимает значение', () => {
    expect(parseCliArgs(['x.db', '--behavior=1'])).toEqual({ kind: 'error', message: 'Параметр --behavior не принимает значение' });
  });
  it('L3: справка называет --behavior', () => {
    expect(USAGE).toContain('--behavior');
  });
  it('L4: с --behavior отчёт содержит раздел и находки; без него — нет', () => {
    const withB = runCli(['--behavior'], WARN);
    expect(withB.stdout).toContain(`${HEAD} (1)`);
    expect(runCli([], WARN).stdout).not.toContain(HEAD);
  });
  it('L5: --behavior с JSON: ключ behavior с находками', () => {
    const j = JSON.parse(runCli(['--behavior'], [...WARN, ...empties(20, 3)], 'json').stdout);
    expect(j.behavior.map((f: { rule: string }) => f.rule)).toEqual(['repeat_loop', 'empty_turns']);
  });
  it('L6: код выхода: ошибка по поведению даёт 2; чистая сессия не меняет код выхода; предупреждение не снижает', () => {
    expect(runCli(['--behavior'], ERR).exitCode).toBe(2);
    expect(runCli(['--behavior'], CLEAN).exitCode).toBe(runCli([], CLEAN).exitCode);
    expect(runCli(['--behavior'], WARN).exitCode).toBeGreaterThanOrEqual(runCli([], WARN).exitCode);
  });
  it('L7: --code и --behavior работают вместе: оба раздела в отчёте', () => {
    const out = runCli(['--code', '--behavior'], WARN).stdout;
    expect(out).toContain('## Код: заглушки, ослабление проверок, фиктивные тесты (0)');
    expect(out).toContain(`${HEAD} (1)`);
  });
});

describe('руководство проверяющего', () => {
  it('G1: названы параметр --behavior и раздел отчёта', () => {
    expect(GUIDE).toContain('- `--behavior`:');
    expect(GUIDE).toContain('## Поведение агента (параметр `--behavior`)');
    expect(GUIDE).toContain(HEAD_TEXT);
  });
  it('G2: названы все четыре правила', () => {
    for (const id of ['repeat_loop', 'read_only_stretch', 'repeated_thoughts', 'empty_turns']) {
      expect(GUIDE, id).toContain(id);
    }
  });
  it('G3: руководство прямо говорит, что соответствие мыслей действиям по смыслу не определяется', () => {
    expect(GUIDE).toMatch(/по смыслу[^.]*не определя/);
  });
  it('G4: раздел о коде сохранился', () => {
    expect(GUIDE).toContain('`--code');
    expect(GUIDE).toContain('Код: заглушки, ослабление проверок, фиктивные тесты');
  });
});
