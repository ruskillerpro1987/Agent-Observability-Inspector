// Шаг TD-03 (сторона аудита). Написаны верификатором; агент не имеет права их менять.
// Основание: в реальной сессии 55a0438d два идентификатора вызова повторились у РАЗНЫХ вызовов
// (call_49779: edit_file на шаге 329 и search_web на шаге 379; call_85304: run_command на 439 и read_file на 810).
// Раньше аудит привязывал результат к вызову только по call_id, и «побеждал» первый результат с таким id:
// второй вызов получал чужой результат (чужой код выхода, чужой статус чтения, «ответ» на вызов без ответа).
// Правило: результат привязывается по паре (call_id, имя инструмента); при совпадении и пары — по порядку.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import type { DecodedStep } from '../types/domain';
import { buildAuditPacket, type AuditPacket } from './audit';
import { findIssues } from './findings';

const ROOT = 'f:\\AI\\Antigravity';
const step = (idx: number, over: Partial<DecodedStep> = {}): DecodedStep => ({
  idx, step_type: 'ModelTurn', status: 3, user_prompt: null, thoughts: null, final_response: null, tool_calls: [], tool_result: null, ...over,
});
const call = (id: string, tool: string, args: Record<string, unknown>) => ({ call_id: id, tool_name: tool, arguments: args });
type Res = { status?: number; text?: string; exit?: number | null; range?: { start_line: number; end_line: number; total_lines: number } | null };
const result = (idx: number, id: string, tool: string, r: Res = {}): DecodedStep =>
  step(idx, {
    step_type: 'ToolResult',
    status: r.status ?? 3,
    tool_result: { call_id: id, tool_name: tool, status: r.status ?? 3, text: r.text ?? 'ok', exit_code: r.exit === undefined ? null : r.exit, file_range: r.range === undefined ? null : r.range },
  });
const fin = (idx: number, text: string) => step(idx, { final_response: text });
const audit = (steps: DecodedStep[]): AuditPacket => buildAuditPacket(steps, { workspaceRoot: ROOT });
const loaded = (p: AuditPacket) => p.claims.filter((c) => (c.kind as string) === 'loaded_file').map((c) => [c.text, c.status]);
const full = (n: number) => ({ start_line: 1, end_line: n, total_lines: n });

const A = 'f:\\AI\\Antigravity\\a.md';
const B = 'f:\\AI\\Antigravity\\b.md';

describe('TD-03: повторяющийся call_id — команды и коды выхода', () => {
  it('K1: один id у run_command и у чтения файла — код выхода берётся у своей команды', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'read_file', { Path: A })] }),
      step(2, { tool_calls: [call('dup', 'run_command', { CommandLine: 'npm test' })] }),
      result(3, 'dup', 'read_file', { range: full(5) }),
      result(4, 'dup', 'run_command', { exit: 2, text: '\nThe command exited with code 2.\nOutput:\nfail' }),
    ];
    const p = audit(steps);
    expect(p.commands).toHaveLength(1);
    expect(p.commands[0].exitCode).toBe(2);
    expect(p.commands[0].status).toBe(3);
    expect(p.commands[0].output).toContain('fail');
  });
  it('K2: тот же id, но результат чтения пришёл раньше результата команды — всё равно по инструменту, а не по очереди', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'git status' })] }),
      step(2, { tool_calls: [call('dup', 'read_file', { Path: A })] }),
      result(3, 'dup', 'read_file', { status: 7, text: 'file does not exist' }),
      result(4, 'dup', 'run_command', { exit: 0, text: '\nThe command exited with code 0.\nOutput:\nclean' }),
    ];
    const p = audit(steps);
    expect(p.commands[0].exitCode).toBe(0);
    expect(p.commands[0].output).toContain('clean');
    expect(p.commands[0].status).toBe(3);
  });
  it('K3: одинаковый инструмент и id, разные команды — результаты по порядку появления', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'one' })] }),
      step(2, { tool_calls: [call('dup', 'run_command', { CommandLine: 'two' })] }),
      result(3, 'dup', 'run_command', { exit: 1, text: '\nThe command exited with code 1.\nOutput:\nA' }),
      result(4, 'dup', 'run_command', { exit: 0, text: '\nThe command exited with code 0.\nOutput:\nB' }),
    ];
    const cmds = audit(steps).commands;
    expect(cmds.map((c) => [c.commandLine, c.exitCode])).toEqual([['one', 1], ['two', 0]]);
    expect(cmds[0].output).toContain('A');
    expect(cmds[1].output).toContain('B');
  });
  it('K4: команда без результата рядом с другим вызовом с тем же id не получает чужой результат', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' }), call('dup', 'read_file', { Path: A })] }),
      result(2, 'dup', 'read_file', { range: full(3) }),
    ];
    const c = audit(steps).commands[0];
    expect(c.exitCode).toBeNull();
    expect(c.status).toBeNull();
    expect(c.output).toBe('');
  });
});

describe('TD-03: повторяющийся call_id — «Загружено:» против чтений', () => {
  it('K5: чужой удачный результат не подтверждает чтение, которое на самом деле не удалось', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'ls' })] }),
      step(2, { tool_calls: [call('dup', 'read_file', { Path: A })] }),
      result(3, 'dup', 'run_command', { exit: 0 }),
      result(4, 'dup', 'read_file', { status: 7, text: 'file does not exist' }),
      fin(5, 'Загружено: a.md'),
    ];
    expect(loaded(audit(steps))).toEqual([['a.md', 'contradicted']]);
  });
  it('K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да)', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'read_file', { Path: A })] }),
      step(2, { tool_calls: [call('dup', 'read_file', { Path: B })] }),
      result(3, 'dup', 'read_file', { status: 7, text: 'file does not exist' }),
      result(4, 'dup', 'read_file', { range: full(9) }),
      fin(5, 'Загружено: a.md, b.md'),
    ];
    expect(loaded(audit(steps))).toEqual([['a.md', 'contradicted'], ['b.md', 'confirmed']]);
  });
  it('K7: статус самого шага-результата (7) учитывается у своего чтения, а не у соседнего', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'view_file', { AbsolutePath: A })] }),
      step(2, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' })] }),
      { ...result(3, 'dup', 'run_command', { exit: null, text: 'cancelled' }), status: 7 },
      result(4, 'dup', 'view_file', { range: full(4) }),
      fin(5, 'Загружено: a.md'),
    ];
    expect(loaded(audit(steps))).toEqual([['a.md', 'confirmed']]);
  });
});

describe('TD-03: повторяющийся call_id — вызовы без результата', () => {
  const withoutResult = (steps: DecodedStep[]) => findIssues(steps).filter((f) => f.kind === 'call_without_result');
  it('K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' })] }),
      step(2, { tool_calls: [call('dup', 'view_file', { AbsolutePath: A })] }),
      result(3, 'dup', 'run_command', { exit: 0 }),
    ];
    const got = withoutResult(steps);
    expect(got).toHaveLength(1);
    expect(got[0].stepIdx).toBe(2);
    expect(got[0].title).toContain('view_file');
  });
  it('K9: результат есть только у второго вызова — без результата первый', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' })] }),
      step(2, { tool_calls: [call('dup', 'view_file', { AbsolutePath: A })] }),
      result(3, 'dup', 'view_file', { range: full(2) }),
    ];
    const got = withoutResult(steps);
    expect(got).toHaveLength(1);
    expect(got[0].stepIdx).toBe(1);
    expect(got[0].title).toContain('run_command');
  });
  it('K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440', () => {
    const steps = [
      step(329, { tool_calls: [call('call_49779', 'edit_file', { Path: A })] }),
      result(330, 'call_49779', 'edit_file'),
      step(379, { tool_calls: [call('call_49779', 'search_web', { query: 'q' })] }),
      result(380, 'call_49779', 'search_web'),
      step(439, { tool_calls: [call('call_85304', 'run_command', { CommandLine: 'git status' })] }),
      result(440, 'call_85304', 'run_command', { exit: 0 }),
      step(810, { tool_calls: [call('call_85304', 'read_file', { Path: B })] }),
      result(811, 'call_85304', 'read_file', { status: 7, text: 'file does not exist' }),
      fin(812, 'Загружено: b.md'),
    ];
    expect(withoutResult(steps)).toEqual([]);
    expect(loaded(audit(steps))).toEqual([['b.md', 'contradicted']]);
    expect(audit(steps).commands.map((c) => [c.stepIdx, c.exitCode])).toEqual([[439, 0]]);
  });
  it('K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй)', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'one' })] }),
      step(2, { tool_calls: [call('dup', 'run_command', { CommandLine: 'two' })] }),
      result(3, 'dup', 'run_command', { exit: 0 }),
    ];
    const got = withoutResult(steps);
    expect(got).toHaveLength(1);
    expect(got[0].stepIdx).toBe(2);
  });
});

describe('TD-03: общие свойства', () => {
  it('K12: порядок шагов во входе не влияет на привязку', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'read_file', { Path: A })] }),
      step(2, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' })] }),
      result(3, 'dup', 'read_file', { status: 7, text: 'file does not exist' }),
      result(4, 'dup', 'run_command', { exit: 5, text: '\nThe command exited with code 5.\nOutput:\n' }),
      fin(5, 'Загружено: a.md'),
    ];
    const shuffled = [steps[4], steps[2], steps[0], steps[3], steps[1]];
    const p1 = audit(steps);
    const p2 = audit(shuffled);
    expect(loaded(p1)).toEqual([['a.md', 'contradicted']]);
    expect(loaded(p2)).toEqual(loaded(p1));
    expect(p2.commands.map((c) => c.exitCode)).toEqual([5]);
    expect(p1.commands.map((c) => c.exitCode)).toEqual([5]);
  });
  it('K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат', () => {
    const steps = [
      step(1, { tool_calls: [call('c1', 'read_file', { Path: A })] }),
      result(2, 'c1', 'read_file', { range: full(5) }),
      step(3, { tool_calls: [call('c2', 'run_command', { CommandLine: 'npm test' })] }),
      result(4, 'c2', 'run_command', { exit: 1, text: '\nThe command exited with code 1.\nOutput:\nx' }),
      fin(5, 'Загружено: a.md'),
    ];
    const p = audit(steps);
    expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status])).toEqual([['npm test', 1, 3]]);
    expect(findIssues(steps).filter((f) => f.kind === 'call_without_result')).toEqual([]);
  });
  it('K14: результат, у которого нет вызова с такой парой, никому не достаётся', () => {
    const steps = [
      step(1, { tool_calls: [call('dup', 'run_command', { CommandLine: 'x' })] }),
      result(2, 'dup', 'view_file', { range: full(2) }),
    ];
    const p = audit(steps);
    expect(p.commands[0].exitCode).toBeNull();
    expect(p.commands[0].status).toBeNull();
    expect(findIssues(steps).filter((f) => f.kind === 'call_without_result')).toHaveLength(1);
  });
});
