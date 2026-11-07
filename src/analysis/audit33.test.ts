// Шаг 3.3: подключение анализа кода к пакету аудита, экспорту и командной строке. Написаны верификатором; агент не имеет права их менять.
// Анализ кода включается явно (config.codeChecks / параметр --code): так все прежние отчёты и их тесты остаются прежними.
import '../../tests/_guard.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket } from './audit';
import { auditToJson, auditToMarkdown } from './auditExport';
import { USAGE, parseCliArgs, runAuditCli, type CliArgs } from './auditCli';
import { analyzeCode } from './codeLayers';

const ROOT = 'f:/AI/Antigravity';
const GUIDE = readFileSync(resolve(process.cwd(), 'docs/VERIFIER_GUIDE.md'), 'utf8');
const REAL: DecodedStep[] = JSON.parse(readFileSync(resolve(process.cwd(), 'tests/fixtures/real_steps_7363ff4a.json'), 'utf8'));

const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
const result = (idx: number, id: string, tool: string, status = 3): DecodedStep =>
  step(idx, { step_type: 'ToolResult', status, tool_result: { call_id: id, tool_name: tool, status, text: 'ok', exit_code: null, file_range: null } });
const write = (idx: number, id: string, path: string, content: string): DecodedStep[] => [
  step(idx, { tool_calls: [call(id, 'write_file', { Path: path, Content: content })] }),
  result(idx + 1, id, 'write_file'),
];
const WARN = write(1, 'a', 'f:/AI/Antigravity/src/a.ts', 'export const a = 1; // TODO');
const ERR = write(3, 'b', 'f:/AI/Antigravity/src/a.test.ts', "it('a', () => { expect(1).toBe(1); });");
const CLEAN = write(5, 'c', 'f:/AI/Antigravity/src/c.ts', 'export const c = 1;');
const META = { workspaceRoot: ROOT, sessionId: 's' };
const HEAD_TEXT = 'Код: заглушки, ослабление проверок, фиктивные тесты';
const HEAD = `## ${HEAD_TEXT}`;

describe('пакет аудита', () => {
  const plain = (steps: DecodedStep[]) => buildAuditPacket(steps, { workspaceRoot: ROOT });
  const coded = (steps: DecodedStep[]) => buildAuditPacket(steps, { workspaceRoot: ROOT, codeChecks: true });
  const delta = (steps: DecodedStep[]) => ({
    errors: coded(steps).counts.errors - plain(steps).counts.errors,
    warnings: coded(steps).counts.warnings - plain(steps).counts.warnings,
  });
  it('I1: без codeChecks код не анализируется: code === null, счётчики не зависят от флага false', () => {
    const p = plain([...WARN, ...ERR]);
    expect(p.code ?? null).toBeNull();
    expect(p.counts).toEqual(buildAuditPacket([...WARN, ...ERR], { workspaceRoot: ROOT, codeChecks: false }).counts);
    expect(buildAuditPacket([...WARN, ...ERR], { workspaceRoot: ROOT, codeChecks: false }).code ?? null).toBeNull();
  });
  it('I2: с codeChecks в пакете те же находки, что вернул analyzeCode', () => {
    const steps = [...WARN, ...ERR, ...CLEAN];
    const p = coded(steps);
    expect(p.code).toEqual(analyzeCode(steps));
    expect(p.code!.map((f) => f.rule)).toEqual(['todo_marker', 'tautology']);
  });
  it('I3: ошибки и предупреждения по коду прибавляются к счётчикам (одно предупреждение, одна ошибка)', () => {
    expect(delta(WARN)).toEqual({ errors: 0, warnings: 1 });
    expect(delta(ERR)).toEqual({ errors: 1, warnings: 0 });
    expect(delta([...WARN, ...ERR])).toEqual({ errors: 1, warnings: 1 });
  });
  it('I3b: число находок учитывается полностью (три предупреждения и две ошибки)', () => {
    const steps = [
      ...write(1, 'a', 'f:/AI/Antigravity/src/a.ts', '// TODO\n// FIXME\nconst mockData = 1;'),
      ...write(4, 'b', 'f:/AI/Antigravity/src/a.test.ts', 'expect(1).toBe(1);\nexpect(true).toBeTruthy();'),
    ];
    expect(delta(steps)).toEqual({ errors: 2, warnings: 3 });
  });
  it('I4: вердикт с анализом кода не лучше вердикта без него; одна ошибка по коду даёт «Нарушения»', () => {
    const order = { clean: 0, warnings: 1, violations: 2 } as const;
    for (const steps of [WARN, ERR, CLEAN, [...REAL, ...WARN]]) {
      expect(order[coded(steps).verdict]).toBeGreaterThanOrEqual(order[plain(steps).verdict]);
    }
    expect(coded(ERR).verdict).toBe('violations');
    expect(coded([...REAL, ...ERR]).counts.errors).toBe(plain([...REAL, ...ERR]).counts.errors + 1);
  });
  it('I5: чистая запись и сессия без записей — code пустой, счётчики и вердикт прежние', () => {
    expect(coded(CLEAN).code).toEqual([]);
    expect(coded(CLEAN).counts).toEqual(plain(CLEAN).counts);
    expect(coded(CLEAN).verdict).toBe(plain(CLEAN).verdict);
    expect(coded([]).code).toEqual([]);
    expect(coded([]).counts).toEqual(plain([]).counts);
  });
  it('I6: на реальной сессии 7363ff4a находки допустимой формы и не нарушают остальные поля пакета', () => {
    const p = buildAuditPacket(REAL, { workspaceRoot: ROOT, codeChecks: true });
    expect(Array.isArray(p.code)).toBe(true);
    for (const f of p.code!) {
      expect(typeof f.rule).toBe('string');
      expect(['error', 'warning']).toContain(f.severity);
      expect(Number.isInteger(f.stepIdx)).toBe(true);
    }
    const plain = buildAuditPacket(REAL, { workspaceRoot: ROOT });
    expect(p.violations).toEqual(plain.violations);
    expect(p.claims).toEqual(plain.claims);
  });
});

describe('экспорт', () => {
  const full = (steps: DecodedStep[], code: boolean) => buildAuditPacket(steps, { workspaceRoot: ROOT, processChecks: true, taskText: null, codeChecks: code });
  it('X1: JSON: ключ code стоит сразу после process и появляется только при анализе кода', () => {
    const j = JSON.parse(auditToJson(full([...WARN, ...ERR], true), META));
    const keys = Object.keys(j);
    expect(keys.indexOf('code')).toBe(keys.indexOf('process') + 1);
    expect(j.code).toHaveLength(2);
    expect(j.code[0]).toMatchObject({ rule: 'todo_marker', layer: 'L0', severity: 'warning', stepIdx: 1, callId: 'a', path: 'f:/AI/Antigravity/src/a.ts', line: 1 });
    expect(Object.keys(JSON.parse(auditToJson(full([...WARN, ...ERR], false), META)))).not.toContain('code');
  });
  it('X2: JSON без процесса: ключ code всё равно присутствует (после required)', () => {
    const p = buildAuditPacket(WARN, { workspaceRoot: ROOT, codeChecks: true });
    const keys = Object.keys(JSON.parse(auditToJson(p, META)));
    expect(keys.indexOf('code')).toBe(keys.indexOf('required') + 1);
  });
  it('X3: Markdown: раздел «Код» стоит между «Процесс» и «Проблемы выполнения»; строки в заданном формате', () => {
    const md = auditToMarkdown(full([...WARN, ...ERR], true), META);
    const heads = md.split('\n').filter((l) => l.startsWith('## '));
    expect(heads.indexOf(`${HEAD} (2)`)).toBe(heads.findIndex((h) => h.startsWith('## Процесс')) + 1);
    expect(heads[heads.indexOf(`${HEAD} (2)`) + 1].startsWith('## Проблемы выполнения')).toBe(true);
    expect(md).toContain('- [предупреждение] шаг 1 · f:/AI/Antigravity/src/a.ts:1 · Маркер недоделки TODO/FIXME — export const a = 1; // TODO');
    expect(md).toContain("- [ошибка] шаг 3 · f:/AI/Antigravity/src/a.test.ts:1 · Тавтологичная проверка (всегда истинна) — it('a', () => { expect(1).toBe(1); });");
  });
  it('X4: Markdown: без находок «— нет —»; без анализа раздела нет', () => {
    const md = auditToMarkdown(full(CLEAN, true), META);
    const i = md.indexOf(`${HEAD} (0)`);
    expect(i).toBeGreaterThan(-1);
    expect(md.slice(i).split('\n').slice(0, 3)).toEqual([`${HEAD} (0)`, '— нет —', '']);
    expect(auditToMarkdown(full(CLEAN, false), META)).not.toContain(HEAD);
  });
  it('X5: находка без номера строки (assert_removed) выводится без «:строка»', () => {
    const s = [step(1, { tool_calls: [call('e', 'edit_file', { Path: 'f:/AI/Antigravity/src/a.test.ts', Target: 'expect(a).toBe(1);\nexpect(b).toBe(2);', Replacement: 'expect(a).toBe(1);' })] }), result(2, 'e', 'edit_file')];
    const md = auditToMarkdown(full(s, true), META);
    expect(md).toContain('- [ошибка] шаг 1 · f:/AI/Antigravity/src/a.test.ts · Ослабление теста: проверок стало меньше — было проверок: 2, стало: 1');
  });
  it('X6: прежние отчёты (без анализа кода) не меняются: тот же Markdown и JSON, что и при codeChecks: false', () => {
    const a = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null });
    const b = buildAuditPacket(REAL, { workspaceRoot: ROOT, processChecks: true, taskText: null, codeChecks: false });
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
  it('L1: --code включает анализ; без параметра поля code в аргументах нет', () => {
    expect(ok(['x.db', '--code']).code).toBe(true);
    expect(ok(['x.db']).code ?? false).toBe(false);
  });
  it('L2: --code не принимает значение', () => {
    const r = parseCliArgs(['x.db', '--code=1']);
    expect(r).toEqual({ kind: 'error', message: 'Параметр --code не принимает значение' });
  });
  it('L3: справка называет --code', () => {
    expect(USAGE).toContain('--code');
  });
  it('L4: с --code отчёт содержит раздел «Код» и находки; без него — нет', () => {
    const steps = [...WARN, ...ERR];
    const withCode = runCli(['--code'], steps);
    expect(withCode.stdout).toContain(`${HEAD} (2)`);
    expect(withCode.exitCode).toBe(2);
    expect(runCli([], steps).stdout).not.toContain(HEAD);
  });
  it('L5: --code с JSON: ключ code с находками', () => {
    const j = JSON.parse(runCli(['--code'], [...WARN, ...ERR], 'json').stdout);
    expect(j.code.map((f: { rule: string }) => f.rule)).toEqual(['todo_marker', 'tautology']);
  });
  it('L6: код выхода: ошибка по коду даёт 2; чистая запись не меняет код выхода', () => {
    expect(runCli(['--code'], ERR).exitCode).toBe(2);
    expect(runCli(['--code'], CLEAN).exitCode).toBe(runCli([], CLEAN).exitCode);
    expect(runCli(['--code'], WARN).exitCode).toBeGreaterThanOrEqual(runCli([], WARN).exitCode);
  });
});

describe('руководство проверяющего', () => {
  it('G1: названы параметр --code и раздел отчёта «Код»', () => {
    expect(GUIDE).toContain('`--code');
    expect(GUIDE).toContain(HEAD_TEXT);
  });
  it('G2: названы все двенадцать правил анализа кода', () => {
    for (const id of ['todo_macro', 'todo_marker', 'not_implemented', 'mock_data', 'empty_catch', 'allow_attr', 'any_type', 'suppress', 'test_skip', 'assert_removed', 'tautology', 'empty_test']) {
      expect(GUIDE, id).toContain(id);
    }
  });
});
